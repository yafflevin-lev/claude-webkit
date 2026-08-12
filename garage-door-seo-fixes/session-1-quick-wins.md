# Session 1 — Quick wins (items 1–6)

**Time:** ~45 min total · **Risk:** zero · **Plugins needed:** none

All six are text/menu edits reversible through Elementor revisions. Work top to bottom.

---

## ☐ 1. Replace the placeholder schema on `/reviews/`

Four literal placeholder strings are live in your structured data right now.

**Where:** `Pages → reviews → Edit with Elementor` → find the HTML widget containing the
`application/ld+json` block near the bottom of the page.

**Find:**

```json
"image": "[LOGO OR STOREFRONT IMAGE URL]",
"sameAs": [
  "https://www.yelp.com/biz/all-access-garage-doors-san-diego-2",
  "[FACEBOOK PAGE URL]",
  "[INSTAGRAM PROFILE URL]",
  "[YOUTUBE CHANNEL URL]",
  "[LINKEDIN PAGE URL]"
]
```

**Replace:**

```json
"image": "https://allaccessgaragedoors.com/wp-content/uploads/2025/05/rsw_1160h_733-1024x647.webp",
"sameAs": [
  "https://www.yelp.com/biz/all-access-garage-doors-san-diego-2",
  "https://www.facebook.com/AllAccessGaragedoorsSanDiego/",
  "https://www.instagram.com/allaccessgaragedoors/",
  "https://www.youtube.com/@AAGarageDoors",
  "https://www.linkedin.com/in/all-access-garage-doors-6b095144/",
  "https://x.com/allgaragedoor"
]
```

**Also** in this same block, change:

```
"url": "https://allaccessgaragedoors.com/reviews"
```
to (trailing slash, to match your canonical):
```
"url": "https://allaccessgaragedoors.com/reviews/"
```

**Done when:** no `[...]` placeholder strings remain in the block, all six `sameAs` URLs are real,
and the `url` ends in a slash. Update the widget → Publish.

---

## ☐ 2. Fix the broken phone number in the Los Angeles schema

**Where:** `Pages → Los Angeles → Edit with Elementor` → the `LocalBusiness` JSON-LD block.

**Find:** `"telephone": "+118335371818"`
**Replace:** `"telephone": "+18335371818"`

**Why:** the extra leading `1` makes the number unparseable. (San Diego and Bay Area are already
correct — no change needed there.)

**Done when:** the LA `telephone` reads `+18335371818`. Update → Publish.

---

## ☐ 3. Fix the empty `<h1>` on `/service-areas/`

The page renders two H1s and the first one is blank.

**Where:** `Pages → Service Areas → Edit with Elementor`. Find the empty heading widget **above**
"Our Service Areas".

**Do either:**
- Delete that empty heading widget, **or**
- In the widget's settings, change its HTML tag from `H1` to `div`
  (heading widget → `Advanced`/`Style` → HTML Tag selector).

**Done when:** the page has exactly one `<h1>` ("Our Service Areas"). Update → Publish.

---

## ☐ 4. Remove the duplicate inspection URL from your sitemap

`/san-diego/garage-door-inspection-2/` already canonicalizes correctly, but it is still being
submitted to Google.

**Where:** `Pages` → find **"Garage Door Inspection"** (the `-2` version) → open the **Yoast SEO
meta box** below the editor → **Advanced** tab → set **"Allow search engines to show this page in
search results?"** to **No**.

**Why:** that single toggle both applies `noindex` and drops the URL from `page-sitemap.xml`.

**Done when:** the Yoast Advanced toggle reads No. Update the page.

---

## ☐ 5. Add Austin to the Service Areas menu

`/austin-tx/` currently has zero internal links pointing to it — discoverable only through the XML
sitemap. Meanwhile `/reviews/` has an "AUSTIN, TX" tab and your footer names Austin.

**Where:** `Appearance → Menus` → select your **primary** menu → **Pages** panel → check
**"Austin TX"** → **Add to Menu** → drag it underneath **Service Areas** so it nests alongside
Bay Area / San Diego / Los Angeles → **Save Menu**.

**Done when:** "Austin TX" appears nested under Service Areas in the live nav.

---

## ☐ 6. Add Austin to the service-areas sentence on `/contact-us/`

**Where:** `Pages → Contact Us → Edit with Elementor`.

**Find:**
```
fast, reliable service across San Diego, Los Angeles, and the Bay Area.
```
**Replace:**
```
fast, reliable service across San Diego, Los Angeles, the Bay Area, and Austin, TX.
```

**Why:** your footer already lists all four metros; the contact page contradicts it.

**Done when:** the sentence names all four metros. Update → Publish.

---

### Session 1 checkout
- [ ] Items 1–6 published
- [ ] Spot-check `/reviews/`, `/los-angeles/`, `/service-areas/`, `/contact-us/` on the live site
- [ ] Tick items 1–6 in `README.md` progress tracker
