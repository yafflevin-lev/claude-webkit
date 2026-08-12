# Session 2 — Hours, footer NAP, LA address bug (items 7, 9, 10)

**Time:** ~1 hr · **Risk:** low · **Plugins needed:** none

---

## ☐ 7. Resolve the business-hours contradiction

Right now the site gives three different answers, and GBP probably gives a fourth:

| Source | Says |
|---|---|
| Header banner + page titles | 24 HOURS EMERGENCY / 24/7 |
| `/contact-us/` visible text | Mon–Sun 09:00–17:00, "normal business hours" |
| City page `openingHoursSpecification` | Mon–Sun 07:00–21:00 |

Hours are a top-5 local-pack factor. A customer reading "24/7" in your header and "normal business
hours" on your contact page trusts neither.

**Decision (the real answer):** office hours for quotes/scheduling **plus** genuine round-the-clock
emergency dispatch. Align all four places to this.

### a. `/contact-us/` visible text
**Where:** `Pages → Contact Us → Edit with Elementor`.

**Find:** `We're here to help during normal business hours`
**Replace with:**
```
Office hours: Mon–Sun, 9:00 am – 5:00 pm — for quotes, scheduling, and general questions.
Emergency dispatch: 24/7 — call (833) 537-1818 any time for urgent garage door or gate failures.
```

### b. Each city page's JSON-LD
**Where:** each city page → Elementor → JSON-LD block. Replace the `openingHoursSpecification` block
with your true office hours:
```json
"openingHoursSpecification": {
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
  "opens": "09:00",
  "closes": "17:00"
}
```
> Note: Session 3 (item 11) re-models the LA / Bay Area / Austin schema to `Service`, which drops
> the hours block from those three entirely. If you are doing Session 3 in the same pass, you only
> need to apply this hours block to the **San Diego** page. Otherwise apply it to all city pages now.

### c. Google Business Profile
**Where:** `Google Business Profile → Edit profile → Hours`. Set Mon–Sun 9:00 am – 5:00 pm.
Add **"24/7 emergency service available"** to the GBP **description** field — not the hours field.

**Done when:** header, contact page, city schema, and GBP all express the same "office hours +
24/7 emergency" story.

---

## ☐ 9. Put your NAP in the footer, sitewide

Your name/address/phone currently appears on 1 of 16 pages (`/contact-us/`). It should be on every
page.

**Where:** `Appearance → Widgets → Footer widget area` — **or** `Elementor → Theme Builder → Footer`
if your footer is an Elementor template. Add a **Text / HTML** widget:

```html
<strong>All Access Garage Doors</strong><br>
6260 Marindustry Drive, Unit B1<br>
San Diego, CA 92121<br>
<a href="tel:+18335371818">(833) 537-1818</a><br>
Office: Mon–Sun 9:00 am – 5:00 pm · 24/7 emergency dispatch
```

**Note "Unit B1"** — it is on your Yelp listing but missing from your website and schema. Pick this
one canonical address string and use it everywhere (footer, contact page, and all schema `address`
blocks in Sessions 2–3).

**Done when:** the NAP block renders in the footer on every page, and the address matches the
"Unit B1" version used in schema.

---

## ☐ 10. Fix the wrong-city schema on the LA repair page

`/los-angeles/garage-door-repair/` carries the **San Diego** business block — San Diego street
address and San Diego coordinates — on a Los Angeles page.

**Where:** `Pages → Los Angeles Garage Door Repair → Edit with Elementor` → the
`HomeAndConstructionBusiness` JSON-LD block.

**Delete** the `"address"`, `"geo"`, and `"hasMap"` properties from that block entirely, and
**replace** them with:
```json
"areaServed": { "@type": "City", "name": "Los Angeles" },
"provider": { "@id": "https://allaccessgaragedoors.com/#organization" }
```

**Why:** you are dispatch-served in LA, so no address belongs on that page at all.

**Done when:** the block has no `address`/`geo`/`hasMap`, and instead has `areaServed` + `provider`.
Update → Publish → spot-check in Rich Results Test.

---

### Session 2 checkout
- [ ] Item 7: header, contact page, city schema, and GBP hours all agree
- [ ] Item 9: footer NAP live sitewide, "Unit B1" canonical
- [ ] Item 10: LA repair page no longer carries a San Diego address
- [ ] Tick items 7, 9, 10 in `README.md`
