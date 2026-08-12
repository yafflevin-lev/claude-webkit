# Session 3 — Dedupe pages + re-model SAB schema (items 8, 11)

**Time:** ~1 hr · **Risk:** medium (one page deleted, schema rewritten) · **Plugins needed:** Redirection

Take a backup before this session. Validate everything in the Rich Results Test at the end.

---

## ☐ 8. Merge the two San Diego gate-repair pages

`/san-diego/gate-repair/` and `/san-diego/gate-repair-services/` are 90.6% identical, both
self-canonical, with near-identical titles. They compete against each other.

1. **Pick the keeper:** `/san-diego/gate-repair/` — the cleaner URL.
2. **Move unique content over:** open both, copy any unique paragraphs from
   `/san-diego/gate-repair-services/` (the loser) into `/san-diego/gate-repair/` (the keeper).
3. **Trash the loser:** `Pages → San Diego Gate Repair Services → Move to Trash`.
4. **Add the 301 redirect:** `Tools → Redirection → Add new redirect`
   - **Source URL:** `/san-diego/gate-repair-services/`
   - **Target URL:** `/san-diego/gate-repair/`
   - **HTTP code:** 301
5. **Repoint internal links:** search your menus and page content for links to
   `/san-diego/gate-repair-services/` and repoint them to `/san-diego/gate-repair/`.

**Done when:** the loser is trashed, the 301 resolves (visit the old URL → lands on the keeper),
and no live link points at the old URL.

---

## ☐ 11. Re-model the three SAB city pages honestly

LA, Bay Area, and Austin have **no premises**, but their schema currently emits `LocalBusiness`
with a `PostalAddress`. That is the worst of both worlds: Google needs a real address for
`LocalBusiness` rich results, so the markup earns nothing *and* implies a location you don't have.

**Where:** each city page (`/los-angeles/`, `/bay-area/` — or its slug, `/austin-tx/`) → Elementor →
the JSON-LD block. Replace the **whole** `LocalBusiness` object with the `Service` object below.

**Los Angeles** (template — swap city name + `areaServed` per metro):
```json
{
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": "https://allaccessgaragedoors.com/los-angeles/#service",
  "name": "Garage Door Repair & Installation — Los Angeles",
  "serviceType": "Garage door repair, installation, and gate service",
  "url": "https://allaccessgaragedoors.com/los-angeles/",
  "provider": {
    "@type": "HomeAndConstructionBusiness",
    "@id": "https://allaccessgaragedoors.com/#organization",
    "name": "All Access Garage Doors",
    "telephone": "+18335371818",
    "url": "https://allaccessgaragedoors.com/",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "6260 Marindustry Drive, Unit B1",
      "addressLocality": "San Diego",
      "addressRegion": "CA",
      "postalCode": "92121",
      "addressCountry": "US"
    }
  },
  "areaServed": [
    { "@type": "City", "name": "Los Angeles" },
    { "@type": "City", "name": "Santa Monica" },
    { "@type": "City", "name": "Pasadena" },
    { "@type": "City", "name": "Burbank" },
    { "@type": "City", "name": "Glendale" },
    { "@type": "City", "name": "Torrance" }
  ]
}
```

**Bay Area:** same object, with `@id` → `.../bay-area/#service`, `url` → `.../bay-area/`,
`name` → "Garage Door Repair & Installation — Bay Area", and an `areaServed` list of Bay Area cities.

**Austin:** `@id` → `.../austin-tx/#service`, `url` → `.../austin-tx/`,
`name` → "Garage Door Repair & Installation — Austin", and `areaServed`:
```json
"areaServed": [
  { "@type": "City", "name": "Austin" },
  { "@type": "City", "name": "Round Rock" },
  { "@type": "City", "name": "Cedar Park" },
  { "@type": "City", "name": "Pflugerville" },
  { "@type": "City", "name": "Georgetown" },
  { "@type": "City", "name": "Leander" },
  { "@type": "City", "name": "Kyle" },
  { "@type": "City", "name": "Buda" }
]
```

### Also fix the San Diego page (it stays a real LocalBusiness)
San Diego is a real office, so it **keeps** `LocalBusiness`. Two edits:
- Swap the downtown-centroid coordinates `32.7157, -117.1611` for the **actual premises**:
  ```json
  "geo": { "@type": "GeoCoordinates", "latitude": 32.880509, "longitude": -117.179459 }
  ```
- Add `"@id": "https://allaccessgaragedoors.com/#organization"` to the block.

**Why:** right now your homepage and your San Diego page place the business ~19 km apart.

**Done when:** LA / Bay Area / Austin emit `Service` (no `PostalAddress` claiming a local premises),
San Diego keeps `LocalBusiness` with corrected coords + org `@id`.

---

## Validate (do not skip)

Run every page edited this session through **<https://search.google.com/test/rich-results>**:
- `/san-diego/gate-repair/` — resolves, old URL 301s to it
- `/los-angeles/`, `/bay-area/`, `/austin-tx/` — parse as **Service**, no errors
- `/san-diego/` — parses as **LocalBusiness**, coords `32.880509, -117.179459`

---

### Session 3 checkout
- [ ] Item 8: pages merged, loser trashed, 301 live, links repointed
- [ ] Item 11: LA/Bay/Austin re-modeled to Service; San Diego coords + `@id` fixed
- [ ] All edited URLs pass Rich Results Test with no errors
- [ ] Tick items 8, 11 in `README.md`
