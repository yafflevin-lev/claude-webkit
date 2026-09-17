#!/usr/bin/env node
// Click-through launch QA for brokersregulados.com (or any site).
// Rotates a few countries per run, clicks through buttons, menus and links,
// records console errors, failed requests, 404 links, mobile overflow and
// accessibility violations, and writes ONE self-contained HTML report with
// embedded screenshots. Never submits forms, never clicks destructive or
// outbound-affiliate controls.
//
// Usage:
//   node run-qa.mjs                      # next 3 countries + 5 brokers from rotation
//   node run-qa.mjs --countries 2 --brokers 3
//   node run-qa.mjs --pages /mx/,/mx/mexico/  # explicit list, rotation untouched
//   node run-qa.mjs --base http://localhost:8080 --pages /  # test against local page
//   node run-qa.mjs --out /path/to/GoogleDrive/BR-QA
//   node run-qa.mjs --dry               # print the page list and exit

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright";
import AxeBuilder from "@axe-core/playwright";

const here = path.dirname(fileURLToPath(import.meta.url));
const args = parseArgs(process.argv.slice(2));
const cfg = JSON.parse(fs.readFileSync(path.join(here, "rotation.json"), "utf8"));
const BASE = (args.base || cfg.base).replace(/\/$/, "");
const ORIGIN = new URL(BASE).origin;
const OUT_ROOT = args.out || path.join(here, "reports");
const N_COUNTRIES = num(args.countries, 3);
const N_BROKERS = num(args.brokers, 5);
const STATE_FILE = path.join(here, "state.json");
const SKIP_CLICK = new RegExp(cfg.skipClickText, "i");
const SKIP_LINK = new RegExp(cfg.skipLinkPath, "i");
const VIEWPORTS = [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 375, height: 812, isMobile: true, hasTouch: true },
];

// ---------- page selection ----------
const state = fs.existsSync(STATE_FILE)
  ? JSON.parse(fs.readFileSync(STATE_FILE, "utf8"))
  : { countryIndex: 0, brokerIndex: 0, runs: 0 };

let pages = [];
let picked = { countries: [], brokers: [] };
if (args.pages) {
  pages = String(args.pages).split(",").map((p) => p.trim()).filter(Boolean);
} else {
  pages = [...cfg.always];
  for (let i = 0; i < Math.min(N_COUNTRIES, cfg.countries.length); i++) {
    const c = cfg.countries[(state.countryIndex + i) % cfg.countries.length];
    picked.countries.push(c.code);
    pages.push(`/${c.code}/`, c.money);
  }
  for (let i = 0; i < Math.min(N_BROKERS, cfg.brokers.length); i++) {
    const b = cfg.brokers[(state.brokerIndex + i) % cfg.brokers.length];
    picked.brokers.push(b);
    pages.push(b);
  }
}
pages = [...new Set(pages)];

if (args.dry) {
  console.log(JSON.stringify({ base: BASE, picked, pages }, null, 2));
  process.exit(0);
}

// ---------- run ----------
const startedAt = new Date();
const runId = startedAt.toISOString().replace(/[:T]/g, "-").slice(0, 16);
const outDir = path.join(OUT_ROOT, runId);
fs.mkdirSync(outDir, { recursive: true });

const report = {
  runId,
  base: BASE,
  startedAt: startedAt.toISOString(),
  picked,
  pages: [],
  linkCache: {},
};

const browser = await chromium.launch({ headless: true, ...(process.env.QA_CHROMIUM ? { executablePath: process.env.QA_CHROMIUM } : {}) });
const linkStatusCache = new Map();

for (const p of pages) {
  const url = p.startsWith("http") ? p : BASE + p;
  const pageResult = { url, viewports: [], findings: [] };
  report.pages.push(pageResult);
  log(`\n=== ${url}`);
  for (const vp of VIEWPORTS) {
    const r = await auditPage(url, vp).catch((e) => ({
      viewport: vp.name,
      loaded: false,
      findings: [f("error", "page-load", `Page failed to load: ${e.message}`)],
    }));
    pageResult.viewports.push(r);
    pageResult.findings.push(...r.findings.map((x) => ({ ...x, viewport: vp.name })));
  }
  const errs = pageResult.findings.filter((x) => x.severity === "error").length;
  const warns = pageResult.findings.filter((x) => x.severity === "warning").length;
  log(`    -> ${errs} errors, ${warns} warnings`);
}

await browser.close();

report.finishedAt = new Date().toISOString();
report.summary = summarize(report);
fs.writeFileSync(path.join(outDir, "report.json"), JSON.stringify(stripShots(report), null, 2));
fs.writeFileSync(path.join(outDir, "report.html"), renderHtml(report));

if (!args.pages) {
  state.countryIndex = (state.countryIndex + N_COUNTRIES) % cfg.countries.length;
  state.brokerIndex = (state.brokerIndex + N_BROKERS) % cfg.brokers.length;
  state.runs += 1;
  state.lastRun = runId;
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2));
}

console.log(`\nRESULT: ${report.summary.status}  errors=${report.summary.errors} warnings=${report.summary.warnings}`);
console.log(`REPORT: ${path.join(outDir, "report.html")}`);
process.exit(0);

// =====================================================================
async function auditPage(url, vp) {
  const context = await browser.newContext({
    viewport: { width: vp.width, height: vp.height },
    isMobile: !!vp.isMobile,
    hasTouch: !!vp.hasTouch,
    userAgent: vp.isMobile
      ? "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1 BR-LaunchQA"
      : undefined,
    locale: "es-MX",
    ignoreHTTPSErrors: false,
  });
  const page = await context.newPage();
  const findings = [];
  const consoleErrors = [];
  const failedRequests = [];
  const badResponses = [];

  page.on("console", (m) => {
    if (m.type() !== "error") return;
    const text = m.text();
    if (/^Failed to load resource/.test(text)) return; // covered by bad-response / request-failed
    if (consoleErrors.some((c) => c.text === text)) return;
    consoleErrors.push({ text, loc: m.location()?.url || "" });
  });
  page.on("pageerror", (e) => consoleErrors.push({ text: `Uncaught: ${e.message}`, loc: url }));
  page.on("requestfailed", (r) => {
    const t = r.failure()?.errorText || "";
    if (/ERR_ABORTED|ERR_BLOCKED_BY_CLIENT/.test(t)) return; // navigations/adblock noise
    failedRequests.push({ url: r.url(), error: t, type: r.resourceType() });
  });
  page.on("response", (r) => {
    if (r.status() >= 400) badResponses.push({ url: r.url(), status: r.status(), type: r.request().resourceType() });
  });

  log(`  [${vp.name}] loading`);
  const resp = await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45000 });
  await page.waitForLoadState("networkidle", { timeout: 15000 }).catch(() => {});
  await dismissConsent(page);
  await page.waitForTimeout(800);

  const status = resp?.status() ?? 0;
  if (status >= 400) findings.push(f("error", "page-status", `Page returned HTTP ${status}`));
  const finalUrl = page.url();
  if (new URL(finalUrl).pathname !== new URL(url).pathname) {
    findings.push(f("info", "redirect", `Redirected to ${finalUrl}`));
  }

  const fullShot = await shot(page, { fullPage: true });

  // --- console + network, classified by origin ---
  for (const c of consoleErrors) {
    const third = c.loc && !c.loc.startsWith(ORIGIN);
    findings.push(f(third && cfg.thirdPartyAsWarning ? "warning" : "error", "console-error", c.text.slice(0, 500), { source: c.loc }));
  }
  for (const r of failedRequests) {
    const third = !r.url.startsWith(ORIGIN);
    findings.push(f(third && cfg.thirdPartyAsWarning ? "warning" : "error", "request-failed", `${r.type} ${r.url} (${r.error})`));
  }
  for (const r of badResponses) {
    const third = !r.url.startsWith(ORIGIN);
    findings.push(f(third && cfg.thirdPartyAsWarning ? "warning" : "error", "bad-response", `${r.type} ${r.url} returned ${r.status}`));
  }

  // --- structure sanity ---
  const h1s = await page.locator("h1").count();
  if (h1s === 0) findings.push(f("error", "structure", "No <h1> on page"));
  if (h1s > 1) findings.push(f("warning", "structure", `${h1s} <h1> elements (expected 1)`));
  const title = await page.title();
  if (!title.trim()) findings.push(f("error", "structure", "Empty <title>"));

  // --- links (desktop only, once per page) ---
  if (vp.name === "desktop") {
    const links = await page.$$eval("a[href]", (as, max) =>
      as.slice(0, max).map((a) => ({
        href: a.href,
        text: (a.innerText || a.getAttribute("aria-label") || a.querySelector("img")?.alt || "").trim().slice(0, 80),
      })), cfg.maxLinksPerPage);
    const seen = new Set();
    for (const l of links) {
      if (!/^https?:/.test(l.href)) continue;
      const clean = l.href.split("#")[0];
      if (!clean || seen.has(clean) || SKIP_LINK.test(clean)) continue;
      seen.add(clean);
      const internal = clean.startsWith(ORIGIN);
      const st = await linkStatus(context, clean);
      if (st.status >= 400 || st.status === 0) {
        findings.push(f(internal ? "error" : "warning", "broken-link",
          `Link "${l.text || "(no text)"}" -> ${clean} returned ${st.status || st.error}`,
          { shot: await shotOf(page, `a[href="${cssEscape(l.href)}"]`) }));
      }
      if (internal && !l.text) {
        findings.push(f("warning", "a11y", `Link to ${clean} has no accessible text`));
      }
    }
    const dupTitleLinks = links.filter((l) => /^(aquí|aqui|click here|leer más|leer mas|más|mas)$/i.test(l.text)).length;
    if (dupTitleLinks > 3) findings.push(f("info", "copy", `${dupTitleLinks} links use generic text like "aquí"`));
  }

  // --- menus ---
  await checkMenus(page, vp, findings);

  // --- buttons (click and watch for an observable effect) ---
  await checkButtons(page, url, vp, findings);

  // --- forms (never submitted; DOM checks, so desktop only) ---
  if (!vp.isMobile) await checkForms(page, context, findings);

  // --- mobile overflow ---
  if (vp.isMobile) {
    const ov = await page.evaluate(() => {
      const w = document.documentElement.clientWidth;
      const sw = document.documentElement.scrollWidth;
      const off = [];
      for (const el of document.body.querySelectorAll("*")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.right > w + 2 && getComputedStyle(el).position !== "fixed") {
          off.push({ tag: el.tagName.toLowerCase(), cls: (el.className || "").toString().slice(0, 60), right: Math.round(r.right) });
          if (off.length >= 5) break;
        }
      }
      return { w, sw, off };
    });
    if (ov.sw > ov.w + 2) {
      findings.push(f("error", "mobile-overflow",
        `Horizontal overflow at 375px: content is ${ov.sw}px wide. Offenders: ${ov.off.map((o) => `${o.tag}.${o.cls}`).join(", ")}`,
        { shot: fullShot }));
    }
    const tiny = await page.evaluate(() => {
      let n = 0;
      for (const el of document.querySelectorAll("a,button")) {
        const r = el.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && (r.width < 24 || r.height < 24)) n++;
      }
      return n;
    });
    if (tiny > 5) findings.push(f("warning", "mobile-touch", `${tiny} tap targets smaller than 24px at 375px`));
  }

  // --- accessibility ---
  try {
    const axe = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    for (const v of axe.violations) {
      if (!cfg.axeImpacts.includes(v.impact)) continue;
      const first = v.nodes[0];
      findings.push(f(v.impact === "critical" ? "error" : "warning", "a11y",
        `[${v.id}] ${v.help} (${v.nodes.length} element${v.nodes.length > 1 ? "s" : ""}). e.g. ${first?.target?.[0] || ""}`,
        { detail: v.helpUrl, shot: first ? await shotOf(page, first.target[0]) : null }));
    }
  } catch (e) {
    findings.push(f("info", "a11y", `axe did not run: ${e.message}`));
  }

  await context.close();
  return { viewport: vp.name, loaded: true, status, title, screenshot: fullShot, findings };
}

// ---------------------------------------------------------------------
async function checkMenus(page, vp, findings) {
  const nav = page.locator("header, nav, [role=navigation]").first();
  if ((await nav.count()) === 0) {
    findings.push(f("warning", "menu", "No <header>/<nav> landmark found"));
    return;
  }
  if (vp.isMobile) {
    const burger = page.locator([
      "header button[aria-label*='men' i]", "header button[aria-controls]", "header [aria-expanded]",
      "header button[class*='toggle' i]", "header [class*='hamburger' i]", "header [class*='burger' i]",
      "header [class*='menu-toggle' i]", "header [class*='mobile-menu' i] button", "[data-toggle='menu']",
      "nav button", "header button",
    ].join(", ")).first();
    if ((await burger.count()) === 0) {
      findings.push(f("error", "menu", "No mobile menu toggle found at 375px", { shot: await shot(page) }));
      return;
    }
    const visibleBefore = await visibleNavLinks(page);
    try {
      await burger.click({ timeout: 4000 });
      await page.waitForTimeout(700);
    } catch (e) {
      findings.push(f("error", "menu", `Mobile menu toggle not clickable: ${e.message.split("\n")[0]}`, { shot: await shot(page) }));
      return;
    }
    const visibleAfter = await visibleNavLinks(page);
    if (visibleAfter <= visibleBefore) {
      findings.push(f("error", "menu", `Mobile menu toggle clicked but no extra nav links became visible (${visibleBefore} before, ${visibleAfter} after)`, { shot: await shot(page) }));
    } else {
      findings.push(f("pass", "menu", `Mobile menu opens: ${visibleAfter} links visible`));
    }
    await page.keyboard.press("Escape").catch(() => {});
    return;
  }
  // desktop: hover each top-level item that has a submenu
  const items = page.locator("header li:has(ul), nav li:has(ul), header [aria-haspopup='true'], nav [aria-haspopup='true']");
  const n = Math.min(await items.count(), 12);
  let opened = 0;
  for (let i = 0; i < n; i++) {
    const it = items.nth(i);
    const label = ((await it.innerText().catch(() => "")) || "").split("\n")[0].trim().slice(0, 40);
    try {
      await it.hover({ timeout: 3000 });
      await page.waitForTimeout(400);
      let sub = it.locator("ul, [role=menu]").first();
      let vis = await sub.isVisible().catch(() => false);
      if (!vis) {
        await it.locator("a, button").first().click({ timeout: 2000, trial: false }).catch(() => {});
        await page.waitForTimeout(400);
        vis = await sub.isVisible().catch(() => false);
      }
      if (vis) opened++;
      else findings.push(f("error", "menu", `Dropdown "${label}" did not open on hover or click`, { shot: await shot(page) }));
    } catch (e) {
      findings.push(f("warning", "menu", `Could not test dropdown "${label}": ${e.message.split("\n")[0]}`));
    }
  }
  if (n > 0) findings.push(f("pass", "menu", `${opened}/${n} desktop dropdowns opened`));
}

async function visibleNavLinks(page) {
  return page.evaluate(() => {
    let n = 0;
    for (const a of document.querySelectorAll("header a, nav a, [role=navigation] a, [class*='menu' i] a")) {
      const r = a.getBoundingClientRect();
      const s = getComputedStyle(a);
      if (r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.opacity !== "0" && r.left >= 0 && r.left < window.innerWidth) n++;
    }
    return n;
  });
}

// ---------------------------------------------------------------------
async function checkButtons(page, url, vp, findings) {
  const sel = "button, [role=button], input[type=button], summary, [aria-expanded]:not(a), [data-toggle], [data-tab], .tab, [role=tab]";
  const total = await page.locator(sel).count();
  const n = Math.min(total, cfg.maxButtonsPerPage);
  let tested = 0, dead = 0, skipped = 0;
  for (let i = 0; i < n; i++) {
    const btn = page.locator(sel).nth(i);
    if (!(await btn.isVisible().catch(() => false))) continue;
    const info = await btn.evaluate((el) => ({
      text: (el.innerText || el.value || el.getAttribute("aria-label") || el.title || "").trim().slice(0, 60),
      type: el.getAttribute("type"),
      inForm: !!el.closest("form"),
      hasOnclick: !!el.getAttribute("onclick") || typeof el.onclick === "function",
      href: el.closest("a")?.href || "",
      aria: el.getAttribute("aria-expanded"),
      tag: el.tagName.toLowerCase(),
      cls: (el.className || "").toString().slice(0, 80),
    })).catch(() => null);
    if (!info) continue;
    const label = info.text || `<${info.tag} class="${info.cls}">`;
    if (info.type === "submit" || (info.inForm && !info.text)) { skipped++; continue; }
    if (SKIP_CLICK.test(info.text) || SKIP_LINK.test(info.href)) { skipped++; continue; }

    const before = await domSnapshot(page);
    const reqs = [];
    const onReq = (r) => reqs.push(r.url());
    page.on("request", onReq);
    let dialog = false;
    const onDialog = (d) => { dialog = true; d.dismiss().catch(() => {}); };
    page.on("dialog", onDialog);
    let popup = null;
    const popupP = page.context().waitForEvent("page", { timeout: 1500 }).then((p) => (popup = p)).catch(() => {});
    try {
      await btn.click({ timeout: 4000 });
    } catch (e) {
      page.off("request", onReq); page.off("dialog", onDialog);
      findings.push(f("warning", "button", `Button "${label}" could not be clicked: ${e.message.split("\n")[0]}`, { shot: await shotOf(page, btn) }));
      continue;
    }
    await page.waitForTimeout(700);
    await popupP;
    page.off("request", onReq); page.off("dialog", onDialog);
    tested++;

    const after = await domSnapshot(page).catch(() => null);
    const navigated = !after || after.url !== before.url;
    const changed = navigated || dialog || popup || reqs.length > 0 ||
      after.visible !== before.visible || after.expanded !== before.expanded ||
      after.html !== before.html || after.scroll !== before.scroll || after.hash !== before.hash;

    if (!changed) {
      dead++;
      findings.push(f("error", "button", `Button "${label}" clicked with no observable effect (no navigation, DOM change, request, dialog or aria change)`, { shot: await shotOf(page, btn) }));
    }
    if (popup) { await popup.close().catch(() => {}); popup = null; }
    if (navigated) {
      await page.goBack({ waitUntil: "domcontentloaded", timeout: 20000 }).catch(() => page.goto(url, { waitUntil: "domcontentloaded" }));
      await page.waitForTimeout(500);
      await dismissConsent(page);
    } else {
      await page.keyboard.press("Escape").catch(() => {});
    }
  }
  findings.push(f("pass", "button", `${tested} buttons clicked, ${dead} dead, ${skipped} skipped (submit/destructive/affiliate), ${total} total`));
}

async function domSnapshot(page) {
  return page.evaluate(() => {
    let visible = 0;
    for (const el of document.body.querySelectorAll("*")) {
      const r = el.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) visible++;
    }
    const expanded = [...document.querySelectorAll("[aria-expanded]")].map((e) => e.getAttribute("aria-expanded")).join("");
    return {
      url: location.href.split("#")[0], hash: location.hash, visible, expanded,
      html: document.body.innerHTML.length, scroll: Math.round(window.scrollY / 50),
    };
  });
}

// ---------------------------------------------------------------------
async function checkForms(page, context, findings) {
  const forms = page.locator("form");
  const n = await forms.count();
  for (let i = 0; i < n; i++) {
    const fm = forms.nth(i);
    const meta = await fm.evaluate((el) => {
      const inputs = [...el.querySelectorAll("input:not([type=hidden]):not([type=submit]):not([type=button]), textarea, select")];
      const unlabeled = inputs.filter((inp) => {
        const id = inp.id;
        const byFor = id && el.ownerDocument.querySelector(`label[for="${CSS.escape(id)}"]`);
        return !(byFor || inp.closest("label") || inp.getAttribute("aria-label") || inp.getAttribute("aria-labelledby"));
      }).map((inp) => inp.name || inp.id || inp.type);
      return {
        action: el.action || "", method: (el.method || "get").toUpperCase(),
        isSearch: el.getAttribute("role") === "search" || !!el.querySelector("input[type=search], input[name*='s' i][type=text]:only-of-type"),
        inputs: inputs.length, unlabeled,
        hasSubmit: !!el.querySelector("button[type=submit], input[type=submit], button:not([type])"),
        id: el.id || el.className || `form#${[...el.ownerDocument.forms].indexOf(el)}`,
      };
    });
    if (meta.inputs === 0) continue;
    const label = `Form ${meta.id}`;
    if (!meta.hasSubmit && !meta.isSearch) findings.push(f("error", "form", `${label} has no submit button`, { shot: await shotOf(page, fm) }));
    if (meta.unlabeled.length) findings.push(f("warning", "form", `${label}: ${meta.unlabeled.length} input(s) without a visible label: ${meta.unlabeled.join(", ")}`));
    if (meta.action && /^https?:/.test(meta.action) && !meta.isSearch) {
      const st = await linkStatus(context, meta.action, meta.method === "POST" ? "OPTIONS" : "GET");
      if (st.status >= 500 || st.status === 0) findings.push(f("error", "form", `${label}: action ${meta.action} unreachable (${st.status || st.error})`));
    }
    // Fill with obvious test data to trigger client-side validation UI, never submit.
    try {
      await fm.locator("input[type=text], input:not([type])").first().fill("QA Test").catch(() => {});
      await fm.locator("input[type=email]").first().fill("qa-test@example.com").catch(() => {});
      await fm.locator("textarea").first().fill("Automated QA check. Not submitted.").catch(() => {});
      const valid = await fm.evaluate((el) => el.checkValidity());
      findings.push(f("pass", "form", `${label}: ${meta.inputs} fields, filled with test data, checkValidity=${valid}, NOT submitted`));
    } catch {}
  }
}

// ---------------------------------------------------------------------
async function linkStatus(context, url, method = "HEAD") {
  if (linkStatusCache.has(url)) return linkStatusCache.get(url);
  let res;
  try {
    let r = await context.request.fetch(url, { method, maxRedirects: 5, timeout: 15000, failOnStatusCode: false });
    if (method === "HEAD" && (r.status() === 405 || r.status() === 403 || r.status() === 404)) {
      r = await context.request.fetch(url, { method: "GET", maxRedirects: 5, timeout: 15000, failOnStatusCode: false });
    }
    res = { status: r.status(), final: r.url() };
  } catch (e) {
    res = { status: 0, error: e.message.split("\n")[0].slice(0, 120) };
  }
  linkStatusCache.set(url, res);
  report.linkCache[url] = res;
  return res;
}

async function dismissConsent(page) {
  const sel = [
    "button:has-text('Aceptar')", "button:has-text('Acepto')", "button:has-text('Accept')", "button:has-text('Aceitar')",
    "button:has-text('Entendido')", "button:has-text('OK')", "[id*='cookie' i] button", "[class*='cookie' i] button",
    "[class*='consent' i] button", "#onetrust-accept-btn-handler", ".cky-btn-accept",
  ];
  for (const s of sel) {
    const b = page.locator(s).first();
    if (await b.isVisible().catch(() => false)) { await b.click({ timeout: 2000 }).catch(() => {}); await page.waitForTimeout(300); return; }
  }
}

async function shot(page, opts = {}) {
  try {
    const buf = await page.screenshot({ type: "jpeg", quality: 55, fullPage: !!opts.fullPage, timeout: 15000 });
    return "data:image/jpeg;base64," + buf.toString("base64");
  } catch { return null; }
}
async function shotOf(page, target) {
  try {
    const loc = typeof target === "string" ? page.locator(target).first() : target;
    await loc.scrollIntoViewIfNeeded({ timeout: 3000 }).catch(() => {});
    const box = await loc.boundingBox().catch(() => null);
    if (!box) return shot(page);
    const vp = page.viewportSize();
    const pad = 80;
    const clip = {
      x: Math.max(0, box.x - pad), y: Math.max(0, box.y - pad),
      width: Math.min(vp.width, box.width + pad * 2), height: Math.min(vp.height, box.height + pad * 2),
    };
    const buf = await page.screenshot({ type: "jpeg", quality: 60, clip, timeout: 15000 });
    return "data:image/jpeg;base64," + buf.toString("base64");
  } catch { return shot(page); }
}

function f(severity, category, message, extra = {}) {
  return { severity, category, message, ...extra };
}
function summarize(r) {
  let errors = 0, warnings = 0, passes = 0;
  const byCategory = {};
  for (const p of r.pages) for (const x of p.findings) {
    if (x.severity === "error") errors++;
    else if (x.severity === "warning") warnings++;
    else if (x.severity === "pass") passes++;
    if (x.severity === "error" || x.severity === "warning") byCategory[x.category] = (byCategory[x.category] || 0) + 1;
  }
  return { status: errors ? "FAIL" : warnings ? "PASS_WITH_WARNINGS" : "PASS", errors, warnings, passes, byCategory, pagesChecked: r.pages.length };
}
function stripShots(r) {
  return { ...r, pages: r.pages.map((p) => ({ ...p, viewports: p.viewports.map(({ screenshot, ...v }) => v), findings: p.findings.map(({ shot, ...x }) => x) })) };
}

function renderHtml(r) {
  const s = r.summary;
  const color = s.status === "FAIL" ? "#b3261e" : s.status === "PASS" ? "#1b6e3a" : "#8a5a00";
  const esc = (t) => String(t ?? "").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const sevBadge = (sev) => `<span class="sev ${sev}">${sev}</span>`;
  const pageBlocks = r.pages.map((p, i) => {
    const errs = p.findings.filter((x) => x.severity === "error");
    const warns = p.findings.filter((x) => x.severity === "warning");
    const others = p.findings.filter((x) => x.severity !== "error" && x.severity !== "warning");
    const row = (x) => `<tr>
      <td>${sevBadge(x.severity)}</td><td><code>${esc(x.category)}</code></td><td>${esc(x.viewport)}</td>
      <td>${esc(x.message)}${x.source ? `<br><small>${esc(x.source)}</small>` : ""}${x.detail ? `<br><a href="${esc(x.detail)}" target="_blank" rel="noopener">how to fix</a>` : ""}
      ${x.shot ? `<details><summary>screenshot</summary><img loading="lazy" src="${x.shot}"></details>` : ""}</td></tr>`;
    return `<section id="p${i}">
      <h2>${esc(p.url)} <span class="count ${errs.length ? "bad" : "good"}">${errs.length} errors, ${warns.length} warnings</span></h2>
      ${[...errs, ...warns].length ? `<table><thead><tr><th>Severity</th><th>Type</th><th>Viewport</th><th>Detail</th></tr></thead><tbody>${[...errs, ...warns].map(row).join("")}</tbody></table>` : "<p class=ok>No errors or warnings on this page.</p>"}
      <details><summary>Checks that passed and notes (${others.length})</summary><ul>${others.map((x) => `<li>${sevBadge(x.severity)} ${esc(x.viewport)}: ${esc(x.message)}</li>`).join("")}</ul></details>
      <details><summary>Full-page screenshots</summary>${p.viewports.map((v) => v.screenshot ? `<figure><figcaption>${v.viewport} (${esc(v.title || "")})</figcaption><img loading="lazy" src="${v.screenshot}"></figure>` : "").join("")}</details>
    </section>`;
  }).join("");
  const toc = r.pages.map((p, i) => {
    const e = p.findings.filter((x) => x.severity === "error").length;
    return `<li><a href="#p${i}">${esc(new URL(p.url).pathname)}</a> <span class="count ${e ? "bad" : "good"}">${e}</span></li>`;
  }).join("");
  const cats = Object.entries(s.byCategory).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<tr><td><code>${esc(k)}</code></td><td>${v}</td></tr>`).join("");
  return `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>BR Launch QA ${esc(r.runId)}</title>
<style>
:root{--fg:#1d1d1f;--muted:#6b6b70;--line:#e3e3e6;--bg:#fff;--card:#f6f6f8}
@media(prefers-color-scheme:dark){:root{--fg:#ececef;--muted:#a0a0a8;--line:#333;--bg:#141416;--card:#1e1e22}}
body{margin:0;padding:24px 16px;font:15px/1.5 system-ui,-apple-system,Segoe UI,sans-serif;color:var(--fg);background:var(--bg);max-width:1100px;margin-inline:auto}
h1{font-size:26px;margin:0 0 4px}h2{font-size:17px;margin:32px 0 8px;word-break:break-all}
.status{display:inline-block;padding:4px 12px;border-radius:6px;color:#fff;font-weight:600;background:${color}}
.meta{color:var(--muted);font-size:13px}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;vertical-align:top;padding:8px;border-bottom:1px solid var(--line)}
th{font-size:12px;text-transform:uppercase;letter-spacing:.04em;color:var(--muted)}
.sev{font-size:11px;font-weight:700;text-transform:uppercase;padding:2px 6px;border-radius:4px;color:#fff;background:#888}
.sev.error{background:#b3261e}.sev.warning{background:#8a5a00}.sev.pass{background:#1b6e3a}.sev.info{background:#3b5bdb}
.count{font-size:12px;padding:1px 8px;border-radius:10px;background:var(--card);color:var(--muted)}.count.bad{color:#b3261e;font-weight:700}
img{max-width:100%;border:1px solid var(--line);border-radius:6px;margin-top:6px}
details summary{cursor:pointer;color:var(--muted);font-size:13px}
.grid{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:16px 0}@media(max-width:700px){.grid{grid-template-columns:1fr}}
.card{background:var(--card);padding:12px 16px;border-radius:8px}
ul{padding-left:20px}code{font-size:13px}small{color:var(--muted)}.ok{color:#1b6e3a}
figure{margin:12px 0}figcaption{font-size:13px;color:var(--muted)}
</style></head><body>
<h1>Launch QA: ${esc(new URL(r.base).host)}</h1>
<p class="meta">Run ${esc(r.runId)} · ${esc(r.startedAt)} → ${esc(r.finishedAt)} · ${s.pagesChecked} pages · viewports 1440 &amp; 375</p>
<p><span class="status">${s.status}</span> &nbsp; <strong>${s.errors}</strong> errors · <strong>${s.warnings}</strong> warnings · ${s.passes} checks passed</p>
<div class="grid">
<div class="card"><strong>Pages in this run</strong><ul>${toc}</ul>${r.picked?.countries?.length ? `<p class="meta">Countries: ${r.picked.countries.join(", ")}</p>` : ""}</div>
<div class="card"><strong>Findings by type</strong><table><tbody>${cats || "<tr><td>none</td></tr>"}</tbody></table>
<p class="meta">Severity rules: same-origin console errors, failed requests, 404 internal links, dead buttons, broken menus, mobile overflow and critical axe violations are <b>errors</b>. Third-party script noise, external 404s and serious axe violations are <b>warnings</b>. Forms are filled but never submitted. Affiliate and destructive controls are skipped.</p></div>
</div>
${pageBlocks}
</body></html>`;
}

function parseArgs(a) {
  const o = {};
  for (let i = 0; i < a.length; i++) {
    if (a[i].startsWith("--")) {
      const k = a[i].slice(2);
      const v = a[i + 1] && !a[i + 1].startsWith("--") ? a[++i] : true;
      o[k] = v;
    }
  }
  return o;
}
function num(v, d) { const n = parseInt(v, 10); return Number.isFinite(n) ? n : d; }
function log(m) { if (!args.quiet) console.log(m); }
function cssEscape(s) { return s.replace(/["\\]/g, "\\$&"); }
