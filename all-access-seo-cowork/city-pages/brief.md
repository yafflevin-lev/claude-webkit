# City hub-page rewrite brief (Task T14)

The four city hub pages are **62–84% duplicate** — the Austin page is a find-and-replace of the LA
page (it still names Downtown LA, Beverly Hills, Redondo Beach; CTA reads "Call Now for an LA Phone
Estimate"). Google treats this as doorway content; it's the single biggest risk on the domain.

**Goal:** each hub page > 60% unique. Rewrite body copy only (Elementor/Gutenberg content — no
template edits). Use `san-diego-example.md` as the pattern.

## The swap test (apply after every rewrite)
Replace the city name with a neutral token. If the page still reads correctly for any city, it's
**not done** — it's still generic. It passes only when the neighborhoods, failure modes,
testimonials, and details are true for that metro and nowhere else.

## The 5 differentiators that survive the swap test
1. **Real neighborhoods with correct geography** (lists below).
2. **Region-specific failure modes** — the local reason garage doors fail here.
3. **Local photos of actual jobs** (see `assets/alt-text-process.md` for handling).
4. **City-attributed testimonials** ("— María R., Chula Vista"). Use only real reviews; if none
   per city, use a genuine review and attribute honestly, or omit — never fabricate.
5. **Local pricing / response context** (typical spring-repair range, drive-time note).

## Correct geography per metro

### San Diego (real HQ — Sorrento Valley)
Neighborhoods: Sorrento Valley, La Jolla, Del Mar, Carmel Valley, Rancho Bernardo, Poway,
Encinitas, Chula Vista, El Cajon, Coronado, Point Loma, Clairemont.
Failure modes: **coastal salt-air corrosion** on springs/hinges/tracks near the coast; sun/UV on
west-facing doors; marine-layer humidity. County: San Diego County.

### Los Angeles
Regions: Downtown LA, Westside, San Gabriel Valley, South Bay, San Fernando Valley.
Neighborhoods/cities: Santa Monica, Beverly Hills, Pasadena, Glendale, Torrance, Long Beach,
Culver City, Sherman Oaks. Failure modes: **heat cycling** on the door, dust/grit in tracks,
**traffic-driven response times** (why local techs matter). County: Los Angeles County.

### Bay Area (tracked market — Berkeley/Oakland)
Cities: Berkeley, Oakland, Alameda, Fremont, Hayward, San Leandro, Walnut Creek, Danville,
Richmond, and San Francisco. Failure modes: **seismic bracket/hardware checks**, hillside &
older homes with non-standard door sizes, coastal fog/rust in bayfront areas. Region: Alameda /
Contra Costa counties + SF.

### Austin, TX (⚠️ REAL geography — the current page is 100% wrong)
Areas: Downtown Austin, Westlake Hills, Cedar Park, Round Rock, Pflugerville, Lakeway, Bee Cave,
Manor, Dripping Springs, Leander, Georgetown. Failure modes: **Texas heat cycling** (extreme
summer temps stress panels/openers), **expansive clay soil** shifting slab/frame alignment,
**hard water** deposits on rollers/tracks. County: **Travis County** (NOT "Austin County"; NOT
LA regions). Austin is ~200 miles inland — **no coastal/"coastal breezes" language.**
**Remove every LA term** from this page: Downtown LA, Beverly Hills, Venice, Marina del Rey,
San Gabriel, South Bay, Redondo Beach, Manhattan Beach, El Segundo, Hawthorne, Koreatown,
Los Feliz, Pacific Palisades, Palms, "LA County", "LA neighborhoods", "LA Phone Estimate".

## Per-page section template (keep structure, make content local)
1. H1: `Garage Door Repair & Installation in {City}` (or the service focus)
2. Intro (2–3 sentences, local, since-1992 trust)
3. Services offered locally (springs, openers, off-track, installation, gates)
4. **"Why {City} garage doors fail"** — the region-specific failure modes (this section is what
   breaks the template most)
5. Neighborhoods/areas served (real list above)
6. City-attributed testimonial(s)
7. Local CTA with the **confirmed phone** (D1) — never "LA Phone Estimate" on a non-LA page
8. FAQ (localize 1–2 answers)

## Paste-ready copy (all four drafted)
- `san-diego-example.md` — the pattern
- `los-angeles.md` — heat cycling / Santa-Ana grit / traffic-driven response
- `bay-area.md` — seismic bracket checks / bayfront fog-rust / older custom doors
- `austin.md` — Texas heat cycling / expansive clay / hard water (⚠️ has a D3 publish-vs-noindex gate)

Each still needs: the D1-confirmed phone dropped into `{{CONFIRMED_PHONE}}`, a real
city-attributed review swapped into the testimonial (never fabricate), and a pass through
`humanizer` / `stop-slop` before publishing.

## Cowork workflow
Do San Diego first (or paste the example), confirm the pattern with the owner, then LA → Bay Area
→ Austin. Run the swap test on each before marking T14 done. If D3 = noindex Austin, skip the
Austin rewrite and rely on T1.
