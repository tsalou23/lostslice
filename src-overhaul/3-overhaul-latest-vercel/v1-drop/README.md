# Lost Slice · v1 Neon station

Pizza-tech brutalism for the merch of Lost Slice, the bar with the 24/7 Smart Pizza Station on Veaki Street, Peristeri. A black station grid, one acid-yellow signal colour, hard edges, mono data, and the vending machine on a live "camera" in the hero. Every photo on the site shares one cyan grade, so bar photos, product shots and artwork panels read as a single feed.

This replaces the first v1 ("Clean drop", bone white and navy serif), which the user turned down. To keep it apart from v3 After dark (soft glass, glows, luxury), v1 has no blur, no radius and no glow: it is raw and technical.

Static HTML, CSS and vanilla JS, so it ports to Shopify later. Greek is the primary language, English the second; the choice is remembered.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | Hero with the headline, the vending machine as a live camera feed (Athens clock), a spec strip, three products and a pausable ticker; then new in, categories, the four artwork designs, The Night teaser with the 24-hour dial, the bar (photo, street sketch, hours), the @lost.slice photo strip, newsletter mock |
| Shop | `shop.html` | Filters for category, artwork, size and price, plus sorting. Filters live in the URL (`?cat=tees&art=badge`), show as removable chips, have an empty state, and open as a full-screen sheet on phones |
| Product | `product.html?id=…` | Gallery with a **True colour** switch that shows the original photo, artwork panels labelled "not a photo", size picker with live price (opens on the first, cheapest size), quantity, specs, the artwork behind it, its hour in The Night, more pieces with the same artwork |
| The Night | `night.html` | The signature feature: a 24-hour dial, one arc per scene, a hand at the Athens time now. Six scenes from doors at 20:00 to daylight, each with a bar photo and the pieces for that hour, starting with the scene happening now |

Every page has the language toggle, a phone menu, and the bag drawer (stored in localStorage, focus kept inside, Escape closes, quantity stepper, subtotal, checkout shown as a mock).

## The photo grade

`../shared/tools/grade_neon.py` writes a graded copy of every picture the pages use into `../assets/neon/`, keeping the same paths. The originals are untouched.

- Photos: one tritone, black → deep teal → cyan → near white, with a little extra contrast.
- Light artwork panels are flipped to light lines on black, so nothing glares on the dark page.
- Line art (slogan, mascot) becomes acid-yellow ink on transparent.
- On screen, a fine scanline sits over the hero camera, product stage, scene and visit photos.

`js/ui.js` points `F.img` at `assets/neon/` and `F.raw` at the originals. The product page uses `F.raw` for the True colour switch, so buyers can still see the real colours. Run it again after adding photos:

```bash
python -I shared/tools/grade_neon.py
```

It needs Pillow.

## Skills

- The direction was briefed by the user in words, not by a Taste skill; `minimalist-ui` no longer fits it.
- `impeccable` for the product record (`../PRODUCT.md`) and the audit.

## References

From `~/inspiration/library.json`, matched for feel, nothing copied:

| Ref | Why |
|---|---|
| acronym | Coded product numbers, spec rows, zero decoration |
| aaron-brimhall | Camera HUD meets dark terminal: the live vending-machine cam |
| kinoria | Viewfinder labels and tiny mono data over the picture |
| josue-pichot | Heavy condensed type on a strict grid |

## Fonts

All three include Greek (checked against the Google Fonts `greek` subsets). Headlines are set uppercase; in Greek the browser drops the accents, as Greek capitals should.

| Role | Font |
|---|---|
| Headlines, names, big numbers | Sofia Sans Extra Condensed (800/900) |
| Text and UI | Sofia Sans (400–600) |
| Prices, codes, labels, times | Fira Code (400/500) |
| Katakana accents (decorative, hidden from screen readers) | Noto Sans JP, loaded only for the characters used |

The katakana are ロスト・スライス (Lost Slice) and ピザ 24時間 (pizza, 24 hours).

## Palette

| Token | Hex | Use |
|---|---|---|
| `--bg` | `#07080a` | Page ground |
| `--panel` | `#0d0f12` | Image wells, tinted section, cart summary |
| `--panel-2` | `#14171b` | Hover fills |
| `--line` | `#262a30` | The grid and every border |
| `--line-2` | `#3d424a` | Inputs, secondary buttons |
| `--ink` | `#eef0ea` | Headlines |
| `--ink-2` | `#c3c7c1` | Body text |
| `--muted` | `#8f949c` | Labels (6.2:1 on the ground) |
| `--acid` | `#d7ff1e` | The signal: buttons, prices, "now", selected states |
| `--cyan` | `#19e3ff` | The grade's highlight, button offset shadow, hovers |
| `--red` | `#ff3d2e` | The "live" dot only |

## Structure

- `../shared/js/i18n.js`: all copy in both languages. `js/ui.js` adds v1's own lines.
- `../shared/js/core.js`: language, data, bag, drawer, phone menu, scroll reveal, Athens clock.
- `js/ui.js`: v1's header (with the Athens clock), phone menu, footer, product card, image paths, ticker pause.
- `../shared/js/dial.js`: the 24-hour dial (drawn SVG).
- `../shared/js/home.js`, `shop.js`, `product.js`, `night.js`: one script per page.
- `../shared/data/*.json`: products, artwork, night scenes, shop details, Instagram picks. They are generated by `../shared/tools/build_data.py`, which also checks every image path and cross-link.

## Review and audit

Checked in the app's built-in browser on all four pages at 1440, 820 and 390 pixels wide, in both languages: colour contrast, tap targets, alt text, form labels, horizontal overflow, console errors, and the keyboard behaviour of the phone menu, bag drawer and filter sheet. Nothing fails.

| Found while building | Changed |
|---|---|
| Vertical katakana beside the logo was clipped | Set small under the wordmark |
| Visit map label was cut off by the frame | Moved over the pin |
| Product titles ran to four lines | Smaller size |
| Greek in the ticker kept its accents in English mode | Marked as Greek |
| Card code and tags crowded on phones | Code hidden on phones |
| The category link on product pages was 16px tall | 44px |

Motion: the ticker can be paused (and stops on hover); with reduced motion on, the ticker, the blinking dots, the scroll reveal and the hero entrance are all off. If the data fails to load, a plain message with the email address appears at the top of the page.

## Tweaks

Every page has a **Tweaks** button (bottom right) for trying changes live with the client: heading and body font (all with Greek), heading and body size, the three accent colours, section spacing and motion (off, calm, full). Changes are saved in this browser per version (`lostslice-tweaks-vN`) and one button resets to the pitch design. The panel lives in `../shared/tweaks/`; it hides while the bag or the phone menu is open and inside the launcher previews.

## Sample data

This is a pitch preview. The following are **sample data**, flagged `"sample": true` in the data and named in the footer line on every page:

- all prices, sizes and specs
- the bar's opening hours (the 24/7 machine is real)
- the email `hello@lostslice.example`
- shipping terms
- the map coordinates (approximate; the map is a sketch, not to scale)

Real: the address (Βεάκη 8, Περιστέρι), the 24/7 pizza machine, the Instagram account and every photo (from @lost.slice, graded for this version). The hoodie, tote, stickers and black tee have no photos yet, so they are shown as artwork panels and labelled that way. No artist is named: ask Lost Slice who drew the artwork before crediting anyone.

## Run it

From the project folder:

```bash
npx -y serve -l 4173 .
```

Then open http://localhost:4173/v1-drop/index.html.

## Overhaul edition

The new homepage, typography, section composition and shop styling supersede the earlier design description above. See `../START-HERE.md` for the current edition overview. The underlying data and page routes remain compatible.
