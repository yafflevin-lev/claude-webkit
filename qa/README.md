# BR Launch QA

Click-through launch QA for brokersregulados.com. Built to run from Claude Cowork on a schedule, a few countries per day, with reports landing in Google Drive.

## What you get per run

One folder per run, named by timestamp, containing:

- `report.html`: self-contained bug report. Summary, findings by type, per-page tables with severity, viewport, explanation, and an embedded screenshot for each visual finding. Opens in any browser, no server needed.
- `report.json`: the same data without screenshots, for diffing runs.

## Rotation

`rotation.json` lists 16 countries (guide page plus money page each), 60 broker and platform pages, and 4 pages that run every day. Defaults: 3 countries and 5 broker pages per run, so the full country list cycles every 6 days and the broker list every 12. Change the pace with `--countries N --brokers N`. The pointer is stored in `state.json`, which is gitignored.

## Cowork setup (one time)

1. **Clone this repo somewhere Cowork can see.** `~/Projects/claude-webkit` is fine. Do not put it inside Google Drive: `node_modules` has thousands of files and Drive sync will choke.

2. **Create the report folder in Google Drive** using Google Drive for desktop, for example
   `~/Library/CloudStorage/GoogleDrive-you@gmail.com/My Drive/BR-QA`.

3. **Tell the checker where that is.** Create `qa/.env.local`:
   ```
   BR_QA_OUT=/Users/you/Library/CloudStorage/GoogleDrive-you@gmail.com/My Drive/BR-QA
   ```
   The skill reads this file. Cowork needs access to both the repo folder and the Drive folder, so add both when it asks for folder access.

4. **Open Cowork, point it at the repo folder, and say:**
   > Set up the BR launch QA: run `npm run setup` in qa/, then a dry run, then check one country.

   Cowork will install Playwright and Chromium inside its sandbox (a one-time download of roughly 150 MB), print the page list, and run Mexico end to end. Confirm a `report.html` appeared in the Drive folder. If Chromium refuses to install in the sandbox, that is the one blocker worth reporting back before scheduling.

5. **Schedule it.** In the same Cowork conversation type `/schedule` and answer:
   - Frequency: daily
   - Time: pick a quiet hour, 07:00 local works
   - Prompt:
     > Use the br-launch-qa skill. Run the daily BR QA batch and save the report to the Google Drive folder from qa/.env.local. Summarise errors only.

   Cowork runs each firing as a fresh session. If the Mac was asleep, it runs when the app next opens.

## Manual runs

```bash
cd qa
node run-qa.mjs                         # next batch, advances rotation
node run-qa.mjs --dry                   # show what the next batch would cover
node run-qa.mjs --pages /ar/,/ar/argentina/   # one country, rotation untouched
npm run qa:all                          # everything, about 45 minutes
```

## Severity rules

| Finding | Severity |
|---|---|
| Console error or uncaught exception from your own domain | error |
| Same from a third-party script | warning |
| Internal link returns 404 or 5xx | error |
| External link returns 4xx | warning |
| Button clicked, nothing changed | error |
| Dropdown or hamburger does not open | error |
| Horizontal overflow at 375px | error |
| Form with no submit button | error |
| Input without a label | warning |
| axe critical | error |
| axe serious | warning |

Run status is FAIL on any error, PASS_WITH_WARNINGS on warnings only, PASS otherwise.

## What it will never do

Submit a form, click buy, sign up, delete, log in, download, or follow `/landing-redirect/` affiliate links. Test data is only typed into fields to trigger client-side validation.
