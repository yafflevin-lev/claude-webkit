# Alt text for 93 images (Task T15)

All fixable in the Media Library — no code.

## Get the list
- **Media Library:** Media → List view → the "Alt text" column shows blanks. Or filter/sort.
- **REST (bulk):** `GET /wp-json/wp/v2/media?per_page=100&_fields=id,source_url,alt_text,title` —
  every item with empty `alt_text` needs one. Paginate until all ~media covered.
- **From audit:** SE Ranking audit issue `image_no_alt` lists the pages/images.

## Writing rules
- Describe what the image actually shows; be specific and natural.
- Add location/service context where true (helps local + image search) — but never keyword-stuff.
- Decorative-only images (dividers, background flourishes): set alt to empty (`alt=""`) so screen
  readers skip them. Don't write "image of…".
- Keep under ~125 characters.

## Examples
| Image | Good alt text |
|---|---|
| Tech installing a sectional door | `Technician installing a new sectional garage door on a San Diego home` |
| Broken torsion spring close-up | `Broken garage door torsion spring above the door track` |
| Van with company branding | `All Access Garage Doors service van parked at a Sorrento Valley job` |
| Before/after of a dented door | `Dented garage door before and after repair` |
| Logo | `All Access Garage Doors logo` |
| Background texture | `` (empty — decorative) |

## Cowork procedure
1. Build the missing-alt list (method above).
2. For each image, open it in Media Library, look at the thumbnail, write alt text per the rules,
   save. Batch in groups of ~10, then pause for a quick spot-check.
3. Re-run the audit; confirm `image_no_alt` → 0.
