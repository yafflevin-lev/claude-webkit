# Master runbook — WP-admin fixes for allaccessgaragedoors.com

Execute top-to-bottom. Each task: **what**, **method**, **exact steps**, **asset**, **done-check**.
Legend: 🟥 critical · 🟧 high · 🟨 medium. Method = `UI` (browser automation in wp-admin) or
`API` (REST + Application Password) or `manual` (owner action outside wp-admin).

---

## Access setup (do once)

**Option A — Browser automation (recommended).** Use the `chrome-bridge-automation` or
`playwright-cli` skill. Log in at `https://allaccessgaragedoors.com/wp-admin`. Confirm you can
reach Yoast, Elementor, Media Library, Plugins. This method handles every task below.

**Option B — REST API (bulk reads / inventory).** Owner creates an Application Password
(Users → Profile → Application Passwords). Base URL: `https://allaccessgaragedoors.com/wp-json/`.
Useful for: listing all pages (`/wp/v2/pages?per_page=100`), listing media
(`/wp/v2/media?per_page=100`) to find missing alt text, reading current titles. Yoast meta and
Elementor content are awkward over REST — do those edits via Option A.

**Backup gate.** Before Task 1's first destructive step, confirm a backup plugin is installed
and has a recent restore point, or run Tools → Export. Do not proceed otherwise.

---

## Phase 0 — Owner decisions (blockers)

- [ ] **D1 Phone:** confirm ONE primary number — (833) 537-1818 or (510) 500-5939. → `assets/hours-worksheet.md`
- [ ] **D2 Hours:** confirm the real model (e.g. office 9–5 + 24/7 emergency). → `assets/hours-worksheet.md`
- [ ] **D3 Austin:** rewrite for real OR noindex now. → `city-pages/brief.md`
- [ ] **D4 Gate-repair:** which URL survives. → `assets/redirects.csv`

Do not run schema (Phase 4) or hours tasks until D1/D2 are answered.

---

## Phase 1 — 🟥 Stop the active damage

### T1 — Austin page: stop it leaking LA content `UI`
The Austin hub is a find-and-replace of the LA page (says "Downtown LA", "Beverly Hills",
"Call Now for an LA Phone Estimate", "coastal breezes"). It's indexable and orphaned.
- If **D3 = noindex:** Edit page → Yoast → Advanced → *Allow search engines to show this page?* = **No** → Update. Then Task T13 drops it from the sitemap automatically.
- If **D3 = rewrite:** do T14 (city-page rewrite) using `city-pages/brief.md` (Austin section) before re-indexing.
- **Done-check:** view-source shows `<meta name="robots" content="noindex...">` OR the LA leftovers are gone.

### T2 — Fix the /reviews/ placeholder schema `UI`
Live schema contains literal `[FACEBOOK PAGE URL]`, `[LOGO OR STOREFRONT IMAGE URL]` — it fails
Rich Results and looks spammy. Also remove `aggregateRating` + the review array (self-serving
markup earns no stars and the 17-vs-13 count mismatch is manual-action risk).
- Find where the JSON-LD is injected: check **WPCode / "Insert Headers and Footers" / Yoast** or a
  Custom-HTML/Elementor HTML widget on the /reviews/ page. Replace with `assets/schema/reviews.jsonld`.
- ⚠️ If the block is only in a theme `.php` file: STOP — move it into WPCode (no-code), then paste.
- **Done-check:** validator.schema.org shows no placeholders and no aggregateRating.

### T3 — Fix the LA schema phone typo + wrong address `UI`
`/los-angeles/garage-door-repair/` has `+118335371818` (extra 1) and carries **San Diego's**
address + coordinates in its LocalBusiness block.
- Replace that page's LocalBusiness JSON-LD with `assets/schema/los-angeles.jsonld`.
- **Done-check:** phone reads the confirmed number; addressLocality = "Los Angeles"; no SD coords.

---

## Phase 2 — 🟥 NAP + hours consistency

### T4 — Reconcile hours everywhere `UI`
Using D2's answer, make these agree: (a) the header/top-bar banner, (b) `/contact-us/` body text,
(c) every `openingHoursSpecification` in city schema. See `assets/hours-worksheet.md` for the
exact values and where each lives.
- **Done-check:** banner, contact page, and schema all state the same model.

### T5 — Put full NAP in the site-wide footer `UI`
NAP is on 1 of 16 pages today. Add it to the footer so it renders on every page.
- Appearance → Widgets (Footer area) **or** Elementor → Templates → Footer (edit the footer
  template's Text/HTML element — content only, not a PHP file). Paste `assets/nap-footer.html`
  and set the confirmed phone.
- **Done-check:** load 3 random pages; footer shows name, address w/ Unit B1, `tel:` link, hours.

---

## Phase 3 — 🟧 Kill duplicates & clean crawl paths

### T6 — Consolidate gate-repair duplicates `UI`+`API`
`/san-diego/gate-repair/` and `/san-diego/gate-repair-services/` are 90.6% identical, both
self-canonical. Keep D4's winner; 301 the loser to it; remove the loser from any menu.
- Check which has backlinks/rankings first (SE Ranking or GSC). Add the redirect via
  `assets/redirects.csv` (Redirection plugin → Tools → Import). Trash the loser page after the
  redirect is live.
- **Done-check:** loser URL 301s to winner; winner canonical points to itself.

### T7 — Import the redirect map `UI`
Install/confirm the **Redirection** plugin (Tools → Redirection). Import `assets/redirects.csv`.
Covers: gate-repair consolidation, stale `garage-door-inspection-2`, legacy San Francisco /
Danville / Las Vegas URLs, and the off-pattern Hayward URL.
- **Done-check:** spot-check 3 source URLs return 301 to the intended targets.

### T8 — Fix internal links pointing at redirects (92) `UI`
Audit found 92 internal links to 3XX pages. Re-point them to final URLs so link equity isn't
wasted. Pull the list from SE Ranking audit (issue: `links3xx`) or crawl. Most are likely a few
repeated menu/footer/CTA links — fix those elements once.
- **Done-check:** re-crawl or re-run audit; `links3xx` count drops toward 0.

### T9 — Fix the site-wide broken external link (93×) `UI`
`extlinks4xx = 93` across all pages = one broken external link repeated in header/footer/widget.
Find it (view-source one page, locate the 4XX URL), then fix or remove it in that element.
- **Done-check:** the 4XX URL no longer appears in page source.

---

## Phase 4 — 🟧 Schema completeness (after D1/D2)

### T10 — Standardize + link the city LocalBusiness blocks `UI`
For San Diego, LA, Bay Area (and Austin if rewritten), replace each city's JSON-LD with the
matching file in `assets/schema/`. These add `@id` + `branchOf` (so Google reads ONE business
with branches), use `HomeAndConstructionBusiness`, `"CA"` (not "California"), 5-decimal geo, the
confirmed phone, and the correct per-city `openingHoursSpecification`.
- **Done-check:** each city page validates; branchOf resolves to `#organization`.

---

## Phase 5 — 🟧 On-page hygiene

### T11 — Fix H1 problems `UI`
Audit: 1 empty H1 (`/service-areas/`), 45 pages with multiple H1s, 54 duplicate H1s.
- Fill the empty `/service-areas/` H1 with a real heading.
- On multi-H1 pages, keep ONE H1 (the page's main heading) and switch the extras to H2/H3 in the
  Elementor heading widget / Gutenberg block (content change, not template).
- **Done-check:** each page has exactly one H1; audit `h1_*` counts drop.

### T12 — Meta titles & descriptions `UI`
Fix 9 long titles, 12 duplicate descriptions, 11 long descriptions, and 5 pages emitting two
description tags (theme + Yoast both output — disable the theme's SEO meta). Follow
`assets/meta-fixes.md`.
- **Done-check:** Yoast snippet preview green; no page has two `<meta name="description">`.

### T13 — Clean the XML sitemap `UI`
Ensure noindexed/trashed pages (Austin if noindexed, inspection-2, gate-repair loser) leave the
Yoast sitemap. Then GSC → Sitemaps → resubmit `page-sitemap.xml`.
- **Done-check:** sitemap no longer lists the removed URLs.

### T14 — Rewrite the 4 city hub pages `UI`
Break the 62–84% duplicate template. For each metro, replace body copy per `city-pages/brief.md`
(and follow `city-pages/san-diego-example.md` as the pattern): real neighborhoods with correct
geography, region-specific failure modes, city-attributed testimonials, local pricing context.
Apply the **swap test** after each — if you can swap the city name and it still reads right, it's
not done.
- **Done-check:** re-run the shingle/swap comparison; pairwise duplication < 60%.

### T15 — Add alt text to 93 images `UI`+`API`
Follow `assets/alt-text-process.md`: pull the missing-alt list (Media Library filter or REST
`/wp/v2/media`), write descriptive, location-aware alt text, save each.
- **Done-check:** audit `image_no_alt` → 0.

### T16 — Fix orphaned pages (9) + one-link pages (8) `UI`
Add the 9 orphans to navigation and interlink them from related city/service pages so each has ≥2
inbound internal links. Get the list from the audit (issue: `no_inlinks`).
- **Done-check:** audit `no_inlinks` → 0.

---

## Phase 6 — 🟨 Performance (no code)

### T17 — Install caching + image compression `UI`
Fixes 55 slow pages, 15 oversized images, uncompressed CSS on 93 pages. Follow
`assets/plugins-performance.md` (plugin choices + settings). No code, no template edits.
- **Done-check:** re-audit shows fewer `loading_speed` / `image_big` / `css_*` flags; PSI improves.

### T18 — Audit the 39 noindex / 39 nofollow pages `UI`+`API`
Confirm none are real service pages accidentally hidden. Pull the list (audit issue:
`blocked_by_noindex`). Un-noindex any legitimate page in Yoast.
- **Done-check:** only intended pages (tag/date archives, thank-you pages) remain noindexed.

---

## Phase 7 — 🟥 Not WordPress, but do not skip `manual`

These can't be done from wp-admin. Surface them to the owner with the files in `non-wp/`:
- **N1 GBP** — reconcile the phone (D1), set/verify primary category, align hours. → `non-wp/gbp.md`
- **N2 Disavow** — the backlink profile looks toxic; build + submit a disavow file in GSC.
  Cowork CAN generate the candidate list from SE Ranking. → `non-wp/disavow.md`
- **N3 Citations** — Bing Places, Apple Business Connect, fix the 92102 ZIP on Yahoo, add Unit B1
  consistently, expand/answer reviews. → `non-wp/citations.md`

---

## Completion report

When done, give the owner: a table of every task (✅/⏭️/❌ + URL touched), before/after audit
score, a note on which decisions are still open, and the Phase-7 items awaiting their action.
