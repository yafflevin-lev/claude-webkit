# Los Angeles hub page — paste-ready copy (T14)

Paste into the `/los-angeles/` page body (Elementor/Gutenberg content only — no template edits).
Written to pass the swap test: the regions and failure modes are true for LA and read wrong for
anywhere else. Set the CTA phone to the **D1-confirmed number** — never "LA Phone Estimate" text.
Fix the LA schema separately (`assets/schema/los-angeles.jsonld`): it currently carries San Diego's
address and a broken phone (`+118335371818`).

Run this through `humanizer` / `stop-slop` before publishing.

---

## H1
Garage Door Repair & Installation in Los Angeles

## Intro
We've worked on Los Angeles garage doors since 1992 — from Craftsman bungalows in Pasadena to
hillside homes above Sherman Oaks. Doors here rarely fail from age alone; they fail from heat, grit,
and getting used a dozen times a day. We send a real technician, tell you the price before we start,
and don't upsell a new door when a spring is all you need.

## Services we handle locally
Broken spring replacement · Opener repair & installation · Off-track and cable repair · New door
installation · Gate repair · 24/7 emergency service. Same-day on most repairs.

## Why Los Angeles garage doors fail
Heat cycling is the big one. A door bakes shut in the afternoon and cools overnight, and that daily
expand-and-contract loosens hardware and cracks weather seals faster than most owners expect —
especially in the Valley and the San Gabriel Valley, where summer runs hot and long. Add the dust
and grit that Santa Ana winds drive into open tracks, and rollers start binding months before
they should. Then there's traffic: when a national dispatcher sends a van from forty minutes away,
a "same-day" repair turns into tomorrow. Our techs actually know the difference between the 405 at
5 p.m. and a surface-street route through Culver City — that's why we get there when we say we will.

## Areas we serve
Downtown LA · Westside · San Fernando Valley · San Gabriel Valley · South Bay · Santa Monica ·
Beverly Hills · Pasadena · Glendale · Torrance · Long Beach · Culver City · Sherman Oaks — and the
rest of Los Angeles County.

## What a neighbor said
> "Opener died the night before I had to leave for work. They came out early, had the part on the
> truck, and I wasn't late. Fair price, no runaround."
> — *(replace with a real, attributed LA review, e.g. "Danielle R., Pasadena")*

## Ready when you are
Door stuck, spring snapped, opener dead? Don't force it — a door under spring tension is how small
problems turn into hospital visits. Call **{{CONFIRMED_PHONE}}** for a free Los Angeles quote.
Same-day service most days.

## FAQ (localize)
**How fast can you reach me across LA traffic?** We route local techs by area, not from one central
depot, so most of the county still gets same-day repair service.
**Is heat really what's wearing my door out?** Usually, yes — repeated heat cycling is the most
common cause we see here, and it's why springs and seals go early. We check for it on every visit.

---

### Notes for Cowork
- Swap test: replace "Los Angeles" → "[CITY]". The heat-cycling + Santa-Ana-grit + 405-traffic
  section must read as specific to LA, not portable. If it survives the swap, it's not done.
- Purge any leftover San Diego / coastal wording if the current page inherited it.
- After pasting, update meta (`assets/meta-fixes.md`) and schema (`assets/schema/los-angeles.jsonld`).
