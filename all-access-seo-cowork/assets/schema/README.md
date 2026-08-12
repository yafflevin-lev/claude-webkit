# Schema blocks — how to use (Tasks T2, T3, T10)

These are the corrected JSON-LD blocks. They fix: shipped placeholders, the LA phone typo, the LA
page carrying San Diego's address, missing `@id`/`branchOf`, "California" vs "CA", 4-decimal geo,
and self-serving `aggregateRating`.

## Where they go
Find how JSON-LD is injected on each page — usually **WPCode / "Insert Headers and Footers"**, a
**Custom-HTML / Elementor HTML widget**, or Yoast. Replace the existing block with the matching
file here. **If a block lives only in a theme `.php` file, STOP** — move it into WPCode (no-code)
first, then paste. Do not edit PHP.

## Fill-ins before pasting (2 fields)
1. **`telephone`** — every file currently reads `+18335371818` (the site's toll-free). If D1 chose
   **(510) 500-5939**, replace all `"telephone"` values with `+15105005939`. Must match GBP + NAP.
2. **`openingHoursSpecification`** — every file uses Mon–Sun **09:00–17:00** as a placeholder.
   Set it to the D2-confirmed office hours. (Model 24/7 emergency as page prose, not as 24/7
   `openingHours`, unless the office is genuinely staffed round the clock.)

## Design decisions baked in
- **One real address.** Only San Diego (6260 Marindustry Dr, Unit B1) is a physical premises, so
  every block uses that real address + real geo (32.880509, -117.179459). City pages are marked as
  **`branchOf`** the parent org and use **`areaServed`** for their metro — this tells Google "the
  San Diego business serves LA/Bay Area", instead of faking a local street address (which would be
  a doorway/false-location signal).
- **Reviews block drops `aggregateRating` + the review array.** Self-collected reviews earn no
  rich-result stars for LocalBusiness and the 17-vs-13 mismatch is manual-action risk. Keep the
  reviews as visible HTML on the page — that's where their conversion value is.
- **Austin** (`austin.jsonld`) is provided for the *rewrite* path only (D3). If Austin is
  noindexed instead, do not add schema to it.

## Validate
After pasting each: run https://validator.schema.org/ and Google Rich Results Test. Confirm no
placeholders, phone matches D1, `branchOf` resolves to `#organization`.
