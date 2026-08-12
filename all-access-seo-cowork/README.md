# All Access Garage Doors — Claude Cowork WP Fix Kit

This folder is a **ready-to-run execution kit** for a Claude Cowork session to fix the
local-SEO issues on **allaccessgaragedoors.com** using your **WordPress admin credentials**.
Every task here is doable inside WP admin — **no PHP, no theme/template file edits.**

Data source: live crawl (12 Aug 2026) + SE Ranking project `12644348` (rankings, backlinks,
July-21 site audit, AI-search). See `findings-summary.md` for the numbers behind each task.

---

## How to run this in Claude Cowork

1. **Open a Cowork session** and attach this folder (or point Cowork at this repo/branch).
2. Tell Cowork: *"Read `CLAUDE.md` and `runbook.md`, then execute the runbook task by task.
   Pause for my approval before any DELETE, redirect, or content-replacement action."*
3. Give Cowork access to the site using **one** of these methods (see `runbook.md` → "Access setup"):
   - **Browser automation (recommended, works for everything):** Cowork drives your logged-in
     Chrome via the `chrome-bridge-automation` / `playwright-cli` skill against `/wp-admin`.
   - **REST API (fast for bulk reads/inventory):** create a WordPress **Application Password**
     (Users → Profile → Application Passwords) and give it to the session.
4. Work top-to-bottom through `runbook.md`. Each task links to the exact paste-ready asset here.

## What's in this kit

| File / folder | Purpose |
|---|---|
| `CLAUDE.md` | Role + guardrails for the Cowork session (read first) |
| `runbook.md` | The master ordered execution plan — every task, WP click-path, and method |
| `findings-summary.md` | The SE Ranking + crawl data behind each fix (evidence) |
| `assets/nap-footer.html` | Paste-ready NAP block for the site-wide footer |
| `assets/redirects.csv` | Import file for the Redirection plugin (source,target,type) |
| `assets/meta-fixes.md` | Title/description rewrite plan + Yoast steps |
| `assets/hours-worksheet.md` | Decide the ONE true hours model, then propagate |
| `assets/alt-text-process.md` | How Cowork adds the 93 missing alt texts |
| `assets/plugins-performance.md` | Caching + image-compression setup (no code) |
| `assets/schema/*.jsonld` | Corrected JSON-LD for /reviews/ + each city |
| `city-pages/brief.md` | Rules + correct geography to break the duplicate-content template |
| `city-pages/san-diego-example.md` | One fully worked hub-page rewrite as the pattern |
| `non-wp/*` | Critical items that are NOT WordPress (GBP, disavow, citations) |

## Decisions you must make before Cowork runs (2 minutes)

These are business facts only you can confirm — they're flagged with `⚠️ DECISION` in the files:

1. **Phone number.** Site shows **(833) 537-1818**; your GBP-linked record in SE Ranking shows
   **(510) 500-5939**. Pick the ONE real primary number. It must be identical on the site,
   in schema, on GBP, and in every citation. → `assets/hours-worksheet.md`
2. **Business hours.** Three values are live today (24/7 banner, 9–5 on contact page, 7–9 in
   schema). Pick the real model. → `assets/hours-worksheet.md`
3. **Austin.** Rewrite it for real (needs genuine Travis County service) **or** noindex it for
   now. → `city-pages/brief.md`
4. **Gate-repair duplicate.** Keep `/san-diego/gate-repair/` or `/gate-repair-services/`; the
   other gets 301'd. → `assets/redirects.csv`

## Safety

- Never edit `functions.php`, theme templates, or any `.php` file. If a fix seems to require it,
  stop and report it as out-of-scope (move the schema into a plugin instead).
- Back up before bulk actions: install a backup plugin or export via Tools → Export first.
- Get explicit approval before deleting pages, importing redirects, or replacing page content.
