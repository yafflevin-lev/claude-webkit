# Session 4 — Purge the Los Angeles geography from the Austin page (item 12)

**Time:** ~1 hr · **Risk:** low (visible-text edits) · **Plugins needed:** none

The Austin page is a find-and-replace of the LA page, and the replacement missed most of the place
names. Fix every row below on `/austin-tx/`.

**Where:** `Pages → Austin TX → Edit with Elementor`. Work through each text/heading widget.

---

## Find → Replace table

| Live text (find) | Should be (replace) |
|---|---|
| `the entire Austin, TX County` | `the entire Austin metro area` |
| `including Downtown LA, Westside, Travis County Valley, San Gabriel Valley, and South Bay` | `including Downtown Austin, South Congress, East Austin, and the Hill Country` |
| `If your home or business is in LA County, we likely serve you.` | `If your home or business is in the greater Austin area, we likely serve you.` |
| `Beverly Hills & West Austin` | `Westlake Hills & West Austin` |
| `Brentwood & Pacific Palisades` | `Brentwood & Crestview` |
| `Westlake Hills, Venice & Marina del Rey` | `Westlake Hills, Rollingwood & Bee Cave` |
| `Manor & Palms` | `Manor & Elgin` |
| `Bee Cave, Redondo Beach & Manhattan Beach` | `Bee Cave, Lakeway & Dripping Springs` |
| `El Segundo & Hawthorne` | `Buda & Kyle` |
| `Cedar Park & Lakewood` | `Cedar Park & Leander` |
| `Alhambra, Monterey Park & San Gabriel` | `Pflugerville, Hutto & Round Rock` |
| `Arcadia, Monrovia & Glendora` | `Georgetown, Liberty Hill & Jarrell` |
| `Woodland Hills & Calabasas` | `Lago Vista & Jonestown` |
| `Georgetown & Reseda` | `Georgetown & Wells Branch` |
| `Do We Serve Your Austin, TX ZIP Code? LA Coverage` | `Do We Serve Your Austin, TX ZIP Code? Austin Coverage` |
| `Call Now for an LA Phone Estimate` | `Call Now for an Austin Phone Estimate` |
| `technicians who know LA neighborhoods and traffic patterns` | `technicians who know Austin neighborhoods and traffic patterns` |
| `coastal breezes in Westlake Hills` | `Hill Country heat` |
| parts `rated for coastal conditions` | parts `rated for extreme heat and humidity` |
| `South Bay & San Gabriel Valley` (section heading) | `South Austin & Williamson County` |

---

## Sweep for stragglers

Austin is ~200 miles inland — **every "coastal" reference must go.** After the table above,
search the page text for each of these tokens and fix anything the table missed:

- `LA`
- `Bay`
- `Valley`
- `coastal`

**Done when:** no California place names, counties, or coastal references remain anywhere on
`/austin-tx/`; every geographic reference is an Austin-area place. Update → Publish.

---

### Session 4 checkout
- [ ] All rows in the table applied
- [ ] `LA` / `Bay` / `Valley` / `coastal` sweep returns nothing
- [ ] Tick item 12 in `README.md`

> ⚠️ Item 12 fixes the **factual errors** on Austin — it does **not** make the four city hub pages
> substantively different from each other. See `session-5-followups-and-flags.md` for the
> duplicate-content risk this leaves open.
