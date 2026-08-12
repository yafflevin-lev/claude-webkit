# Backlink disavow (N2) — likely the real ranking blocker

The profile is toxic: Domain Trust 15, 988 links / 318 referring domains, only 1 homepage link.
The candidate list has already been generated from SE Ranking data — files are in
**`non-wp/disavow/`**. Disavow is uploaded in **Google Search Console**, not WordPress.

## What was found
318 referring domains classified. The overwhelming majority are one link-scheme / PBN injection —
`*directory.com` / `*seo*` / `*rank*` names, abuse TLDs (.sbs .top .xyz .monster .cfd .icu),
URL-shorteners, throwaway `pages.dev` / `vercel.app` subdomains, and hundreds of off-topic foreign
sites all using the **same generic anchors** ("read more about this topic", "explore further
insights here", "discover expert strategies here", "Start Own SEO business"). That shared anchor
footprint is the proof they're coordinated, not organic.

| Bucket | Count | Meaning |
|---|---|---|
| **DISAVOW** (high-confidence) | **270** | Scheme domain names, PBN anchor footprint, abuse TLDs, shorteners, free-host spam |
| **REVIEW** (glance first) | 19 | Dofollow from off-topic sites but with generic/branded anchors ("here", "allaccessgaragedoors") |
| **KEEP** (legit / niche / own) | 29 | Angi, Yellow Pages, ThreeBestRated, Pinterest, garage-door directories, the site's own blogspot, etc. |

## Files
- **`disavow/disavow.txt`** — ready to upload. 270 `domain:` entries (Bucket A). Safe to submit as-is.
- **`disavow/disavow-review.csv`** — the 19 Bucket B candidates with anchor + date + example URL.
  Glance at each; append the ones you agree are spam to `disavow.txt` (most of the generic-anchor
  "here" links from 2026 off-topic sites are the same network — likely disavow; the few **branded**
  anchors like `wayranks.com`, `webscountry.com`, `fduty.com`, `articlement.com` may be genuine
  citations — keep those unless you recognize them as spam).
- **`disavow/backlink-classification.csv`** — every domain with bucket, reason, dofollow, first-seen,
  authority, and anchor. Full transparency / audit trail.

## Upload (owner, in GSC)
1. Verify the property in Google Search Console if not already.
2. Go to the **Disavow links tool** (`https://search.google.com/search-console/disavow-links`).
3. Select the property, upload `disavow/disavow.txt`.
4. Disavow is slow — it applies as Google recrawls the linking pages (weeks). Pair it with the
   on-page + GBP fixes; don't expect an overnight change.

## Guardrail
Disavowing good links hurts. The KEEP list (29) was excluded on purpose — confirm none of your
real citations were missed. Review the 19 Bucket B rows before adding them. When in doubt on a
specific domain, leave it out.

## Regenerating (if the profile grows)
A Cowork/analyst session can refresh this: pull `DATA_getAllBacklinks`
(target `allaccessgaragedoors.com`, mode `domain`, per_domain 1, order_by `domain_inlink_rank`),
then re-run the same classification (name-pattern + anchor-footprint + TLD rules) to rebuild the
three files.
