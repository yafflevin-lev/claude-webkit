# Decisions worksheet — phone (D1) & hours (D2)

Fill these in, then every other file/task uses these exact values. Nothing in Phase 4 (schema)
should run until this is complete.

## D1 — Primary phone (pick ONE)

| Candidate | Source | Notes |
|---|---|---|
| (833) 537-1818 → `+18335371818` | website, homepage schema, Yelp | toll-free; weaker local signal |
| (510) 500-5939 → `+15105005939` | SE Ranking GBP-linked tracker | Bay Area code; likely current GBP |

**Chosen display:** `__________________`  **E.164:** `__________________`

> The chosen number must be byte-identical on: site header, `/contact-us/`, footer NAP, all city
> schema, GBP, Yelp, Yahoo, Bing, Apple. A single consistent number is what local ranking needs —
> whichever you keep, update the *other* surfaces to match, don't leave both live.

## D2 — Hours model (pick ONE)

Three values are live today and contradict each other:
- Header banner / title / meta: "24 HOURS EMERGENCY", "24/7 Service"
- `/contact-us/` text: Mon–Sun 09:00–17:00, "normal business hours"
- City schema `openingHoursSpecification`: Mon–Sun 07:00–21:00

**Recommended model (edit if wrong):** office hours **Mon–Sun 09:00–17:00** + a clearly worded
**24/7 emergency dispatch** statement. This keeps the 24/7 selling point without the contact page
contradicting it.

**Chosen office hours:** `__________________`
**Emergency availability statement:** `__________________`

### Where the hours live (update all three to match — Task T4)
1. **Header/top-bar banner** — Appearance → Customize (Header) OR the Elementor header template's
   text element OR the top-bar plugin. Change the "24 HOURS" text to the chosen statement.
2. **/contact-us/ page** — edit the body text block; replace "normal business hours" wording.
3. **City schema** — set `openingHoursSpecification` in each `assets/schema/*.jsonld` to the chosen
   office hours before pasting (Task T10). Model emergency dispatch as prose on the page, not as
   24/7 `openingHours`, unless the office is genuinely staffed 24/7.

### openingHoursSpecification snippet (office 9–5 example — adjust to D2)
```json
"openingHoursSpecification": [{
  "@type": "OpeningHoursSpecification",
  "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
  "opens": "09:00",
  "closes": "17:00"
}]
```
