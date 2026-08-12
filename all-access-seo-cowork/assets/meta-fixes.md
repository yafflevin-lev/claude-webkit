# Meta titles & descriptions (Task T12)

Audit found: 9 titles too long, 12 duplicate descriptions, 11 descriptions too long, 5 pages
emitting two `<meta name="description">` tags. All fixable in Yoast — no code.

## Step 1 — Stop double description tags (5 pages)
Two description tags almost always = the theme's built-in SEO output AND Yoast both firing.
- Appearance → Customize / Theme Options → SEO/Meta: **disable the theme's meta-description output**
  (leave SEO to Yoast). This clears all 5 at once. If the theme has no toggle, check for a second
  SEO plugin and deactivate it.
- Verify: view-source a fixed page → exactly one `<meta name="description">`.

## Step 2 — Rewrite over-long titles (target ≤ 60 chars) and de-duplicate
For each flagged page: Edit → Yoast snippet → Title. Keep the primary keyword near the front,
add the city, keep the brand at the end. Make every title unique.

Formula: `{Primary service} {City} | All Access Garage Doors`

Examples (adapt to the real page set — read current titles first):
- `Garage Door Repair San Diego | All Access Garage Doors`
- `Garage Door Installation Los Angeles | All Access Garage Doors`
- `Broken Garage Door Spring Repair | All Access Garage Doors`
- `Gate Repair San Diego | All Access Garage Doors`

## Step 3 — Rewrite descriptions (target 140–155 chars, unique, with a CTA)
For each flagged page: Yoast snippet → Meta description. One benefit + city + action. No two pages
share a description.

Examples:
- San Diego: `Same-day garage door repair in San Diego since 1992. Springs, openers, off-track doors. Licensed, insured, 24/7 emergency. Call for a free quote.`
- LA: `Garage door repair & installation across Los Angeles. Fast local techs, licensed & insured, same-day service. Get a free estimate today.`
- Spring page: `Broken garage door spring? Don't force the door. Our San Diego techs replace torsion & extension springs safely, same day. Free quote.`

## How Cowork should work this
1. Pull the exact flagged URLs from SE Ranking audit (issues: `title_long`, `description_long`,
   `description_duplicate`, `description_multiple`) — or read current values via Yoast.
2. For each, propose the new title/description, then apply in the Yoast snippet fields.
3. Verify the snippet preview shows no truncation warning and each is unique across the site.
