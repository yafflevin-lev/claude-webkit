# Performance — plugins only, no code (Task T17)

Fixes: 55 slow pages, 15 oversized images, CSS uncompressed/too big on 93 pages. All via plugin
install + settings. Get owner approval before installing/activating (per CLAUDE.md).

## 1. Image compression + WebP
Install one image optimizer (e.g. a reputable compression plugin):
- Enable **automatic compression on upload** and **bulk-optimize** the existing library
  (this handles the 15 oversized images and shrinks the rest).
- Enable **WebP conversion** with fallback.
- Enable **lazy-load** for below-the-fold images (leave the hero/LCP image eager).

## 2. Caching + asset optimization
Install one caching plugin:
- Turn on **page caching**.
- **Minify + combine CSS** and enable **GZIP/Brotli compression** (fixes `css_uncompressed`,
  `css_big`). Test the site after — if layout breaks, disable "combine CSS" only.
- Enable **browser caching** headers.
- Defer non-critical JS if the plugin offers it, then re-test the pages.

## Cautions
- Change one setting group at a time and reload the site; Elementor pages can break with
  aggressive CSS/JS combining. Roll back the specific toggle if so.
- This site is behind **Sucuri CloudProxy** — after enabling caching, clear the Sucuri cache too,
  or the changes won't show. (Sucuri dashboard, owner may need to do this — flag it.)

## Verify
- Re-run the SE Ranking audit or PageSpeed Insights on 3 pages (home, a city hub, the spring
  page). `loading_speed`, `image_big`, `css_*` counts should drop.
