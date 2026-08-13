# Austin, TX hub page — paste-ready copy (T14)

⚠️ **Decision gate (D3 in the runbook):** the *current* Austin page is 100% wrong — it's a
find-and-replace of LA and still names Downtown LA, Beverly Hills, Redondo Beach, "Travis County
Valley", and a "Call Now for an LA Phone Estimate" button, while claiming Austin service. Two valid
paths:
- **If there is no real Austin presence yet → do NOT publish this. Noindex the page (T1) and pull
  it from the sitemap.** Ranking a service-area page with no local presence is the doorway pattern
  that got the site here.
- **If Austin service is genuine →** replace the entire page body with the copy below. Every LA term
  must be gone. Set the CTA phone to the **D1-confirmed number** — never "LA Phone Estimate". Add
  real LocalBusiness schema (`assets/schema/austin.jsonld`); the page currently has none.

Run through `humanizer` / `stop-slop` before publishing.

---

## H1
Garage Door Repair & Installation in Austin, TX

## Intro
We work on Austin garage doors from Downtown to the Hill Country — Westlake Hills, Cedar Park, and
the fast-growing edges out toward Leander and Georgetown. Central Texas is hard on a garage door in
ways the coasts aren't: brutal summer heat, shifting clay soil, and hard water that quietly chews up
the moving parts. We quote before we start and fix what's broken, not what sells.

## Services we handle locally
Broken spring replacement · Opener repair & installation · Off-track and cable repair · New door
installation · Gate repair · 24/7 emergency service. Same-day on most repairs.

## Why Austin garage doors fail
Heat is the headline. A Texas summer runs a metal door through extreme daily temperature swings, and
that constant expansion and contraction fatigues springs and warps lighter panels faster than a
milder climate ever would. Then there's the ground itself: Central Texas sits on expansive clay that
swells and shrinks with the rain, and as a slab or frame shifts even slightly, the door's tracks
fall out of square and it starts binding or catching. Hard water is the third culprit — the mineral
content around here leaves deposits on rollers and tracks that stiffen everything up over time. None
of this is coastal wear; Austin is roughly 200 miles inland, so anyone blaming "sea air" on your
door has never worked here.

## Areas we serve
Downtown Austin · Westlake Hills · Cedar Park · Round Rock · Pflugerville · Lakeway · Bee Cave ·
Manor · Dripping Springs · Leander · Georgetown — across Travis County and the surrounding area.

## What a neighbor said
> "Spring went in July, of course. They came the same day, had the parts, and were straight about
> the cost. Door's been smooth since."
> — *(replace with a real, attributed Austin review, e.g. "Kayla M., Round Rock")*

## Ready when you are
Broken spring, door off track, dead opener? Don't wrestle it — a door under tension can hurt you.
Call **{{CONFIRMED_PHONE}}** for a free Austin quote. Same-day service most days.

## FAQ (localize)
**Why does Austin heat wear doors out so fast?** Extreme summer temperature swings cycle the metal
hard every day, and that fatigue is the most common reason springs and panels fail here.
**My door started sticking after a wet season — why?** Expansive clay soil shifts the slab and
frame, which pulls the tracks out of alignment. We re-square the tracks and check the hardware.

---

### Notes for Cowork
- Swap test: replace "Austin" → "[CITY]". The heat-cycling + expansive-clay + hard-water +
  "200 miles inland" section must read as wrong for a coastal metro. If it survives, it's not done.
- **Zero LA terms.** Search the drafted/pasted content for: Downtown LA, Beverly Hills, Venice,
  Marina del Rey, San Gabriel, South Bay, Redondo Beach, Manhattan Beach, El Segundo, Hawthorne,
  Koreatown, Los Feliz, Pacific Palisades, Palms, "LA County", "coastal", "sea air". All must be 0.
- Correct county is **Travis County** — never "Austin County" or "Travis County Valley".
- After pasting, update meta (`assets/meta-fixes.md`) and schema (`assets/schema/austin.jsonld`).
