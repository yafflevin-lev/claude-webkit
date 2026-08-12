# Findings summary — evidence behind each fix

Sources: live crawl 12 Aug 2026 + SE Ranking project `12644348` (pulled 12 Aug 2026):
rankings, backlinks summary, domain overview, July-21 site audit (id 256876), AI-search overview.

## Rankings / visibility (SE Ranking project 12644348)
- 15 tracked local keywords across San Diego, Berkeley/Bay Area, LA, Austin.
- Aug 5–12: **all 15 at position 0 / depth 100** — none in the top 100. Visibility **0%**.
- Domain-wide organic: ~130 keywords but **~6 visits/month**; nearly all at position 45–98.
- Only visible terms are branded ("all access garage doors" #30 + local pack; "access garage
  doors san diego" local pack #1). Non-branded commercial terms = gone.
- `/garage-door-broken-spring/` ranks for a spring-keyword cluster (vol 110–4,400) but at
  position 45–77 — the strongest buried asset.
- Stale: ranks in a **Las Vegas** local pack (#9) via an old `http://www.` URL.

## NAP / phone (SE Ranking local trackers, GBP-linked)
- Business phone on all four metro trackers: **(510) 500-5939** — a Bay Area code, not the
  (833) 537-1818 on the site/Yelp, not a San Diego number. Likely the real GBP phone. → D1.

## Backlinks (SE Ranking backlinks summary)
- Domain Trust **15**; 988 backlinks / 318 ref domains; only 1 homepage backlink.
- Spam/scheme anchor profile: "Start Own SEO business" (47 domains), "explore advanced guides and
  tips" (39), "discover expert strategies here" (32), "find out more about this approach" (30),
  "explore further insights here" (27), "learn about our tailored solutions" (25).
- Foreign geo skew: Germany 138, US 101, Finland 19, NL 17, FR 12. Spam TLDs: .monster .sbs .top
  .xyz .info. → disavow candidate (non-WP, `non-wp/disavow.md`).

## AI search (SE Ranking AI overview, US)
- brand_presence null, link_presence 0, AI opportunity traffic 0 — no AI-answer visibility.

## Technical audit (SE Ranking audit 256876, 21 Jul 2026, 146 pages) — score 76/100
| Issue | Count | Task |
|---|---|---|
| Images missing alt text | 93 | T15 |
| Multiple H1 per page | 45 | T11 |
| Duplicate H1 | 54 | T11 |
| Empty H1 (/service-areas/) | 1 | T11 |
| Internal links to 3XX | 92 | T8 |
| External links to 4XX (site-wide element) | 93 | T9 |
| Pages returning 3XX | 14 | T7 |
| Redirect URLs in sitemap | 3 | T13 |
| Titles too long | 9 | T12 |
| Duplicate descriptions | 12 | T12 |
| Descriptions too long | 11 | T12 |
| Pages with 2 description tags | 5 | T12 |
| Orphaned pages (no inbound links) | 9 | T16 |
| Pages with only 1 inbound link | 8 | T16 |
| Slow pages | 55 | T17 |
| Oversized images | 15 | T17 |
| CSS uncompressed / too big | 93 | T17 |
| Pages noindexed / nofollowed | 39 / 39 | T18 |

## Crawl-confirmed correctness bugs
- /reviews/ schema shipped with literal placeholders → T2.
- LA schema phone `+118335371818` + SD address on LA page → T3.
- Austin hub = find-and-replace of LA (LA neighborhoods, "Call Now for an LA Phone Estimate") → T1/T14.
- Gate-repair duplicate pair, both self-canonical → T6.
- City hub pages 62–84% duplicate content → T14.

## Fixed business facts (use verbatim)
- Name: **All Access Garage Doors**
- Address: **6260 Marindustry Drive, Unit B1, San Diego, CA 92121** (Sorrento Valley)
- Geo (real premises): **32.880509, -117.179459**
- Phone: **⚠️ D1 — confirm** (833) 537-1818 [`+18335371818`] vs (510) 500-5939 [`+15105005939`]
- Since 1992 (34+ years); "Licensed & fully insured" (publish CSLB # to substantiate)
- Yelp: `all-access-garage-doors-san-diego-2`
