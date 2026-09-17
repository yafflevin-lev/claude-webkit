---
name: br-launch-qa
description: Daily click-through launch QA for brokersregulados.com. Runs the Playwright checker in qa/ against the next few countries in the rotation, saves a self-contained HTML bug report with screenshots to Google Drive, and summarises what broke. Use when asked to "run the BR QA", "check brokersregulados", "launch readiness check", or when the scheduled daily QA task fires.
---

# BR Launch QA

You are running a scheduled site check. Do not ask questions. Run, save, summarise.

## What the checker does

`qa/run-qa.mjs` opens each page at 1440px and 375px in headless Chromium and records:

- JS console errors and uncaught exceptions
- Failed network requests and 4xx/5xx responses
- Internal links that return 404 (external ones are warnings)
- Buttons that produce no observable effect when clicked
- Desktop dropdowns that do not open, mobile hamburger that does not reveal links
- Forms: missing submit button, unlabeled inputs, unreachable action. Forms are filled with test data and NEVER submitted
- Horizontal overflow and tiny tap targets at 375px
- axe-core WCAG 2.0/2.1 A and AA violations at serious and critical impact

It never clicks anything matching submit, buy, delete, sign up, or the `/landing-redirect/` affiliate links.

Rotation lives in `qa/rotation.json`. The pointer lives in `qa/state.json` and advances after every non-explicit run, so each day covers the next 3 countries and next 5 broker or platform pages. Homepage, `/contacto/`, `/confiable/` and `/plataformas/` run every day.

## Steps

1. From the repo root:
   ```bash
   cd qa
   test -d node_modules || npm run setup
   node run-qa.mjs --dry
   ```
   If `--dry` fails, stop and report the error. Do not schedule anything else.

2. Run the daily batch, writing straight into the Google Drive folder:
   ```bash
   node run-qa.mjs --out "$BR_QA_OUT"
   ```
   `BR_QA_OUT` is set in `qa/.env.local` (see README). If it is not set, fall back to `qa/reports/` and say so.
   If Chromium cannot launch, retry once with `npx playwright install chromium`, then run again.
   If the Drive folder is not mounted in this sandbox, write to `qa/reports/` and upload `report.html` with the Google Drive connector's create_file (base64Content, contentMimeType `text/html`, disableConversionToGoogleType true) into the `BR-QA` folder.

3. Open `report.json` from the run folder printed on the `REPORT:` line. Build the summary from `summary` and from every finding with `severity: "error"`.

4. Deliver a short summary (chat, or the channel the scheduled task is configured to notify):
   - First line: `BR QA <date>: <STATUS>, <n> errors, <n> warnings across <n> pages (countries: mx, ar, co)`
   - Then a bullet per page that has errors, with the top 3 error messages verbatim
   - Then the path or Drive link to `report.html`
   - If STATUS is PASS, one line only. Do not pad it.

5. Do not fix anything on the live site. Do not open tickets. Do not re-run to "confirm" a failure unless the whole run crashed before producing a report.

## Explicit runs

- One country now: `node run-qa.mjs --pages /mx/,/mx/mexico/ --out "$BR_QA_OUT"` (does not advance the rotation)
- Everything, roughly 45 minutes: `npm run qa:all -- --out "$BR_QA_OUT"`
- Local Chromium override, if Playwright's download is blocked: `QA_CHROMIUM=/path/to/chrome node run-qa.mjs`

## Known limits

- "Button with no observable effect" is a heuristic. A button whose only job is analytics can be a false positive. Report it anyway and let the owner decide.
- Forms are never submitted, so "forms that don't submit" is checked by presence of a submit control, labels, and a reachable action URL, not by an actual send.
- Third-party ad and tracking failures are warnings, not errors, on purpose.
