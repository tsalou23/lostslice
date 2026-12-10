# Lost Slice · v3 Lookbook

A streetwear drop on warm white. The bar's own photographs run at full height in their own colours, and LOST SLICE is set in black condensed capitals across the page. Black type throughout, with one hot pink for the bag count, the arrows and the New tags. It replaces the first v3 (After dark), which the user found flat. Those files were removed.

Static HTML, CSS and vanilla JS on the shared runtime (`../shared/js/core.js`), so it ports to Shopify later. Greek first, English second; the choice is remembered.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | A line on the drop with two buttons, three looks at full height, and the wordmark across the page. Then new in, a band of three photos under "We were never really lost", categories, the four drawings, the look for the hour now, the bar (hours, a photo, a street sketch), @lost.slice and the restock email |
| Shop | `shop.html` | Filters (category, artwork, size, price; kept in the URL, removable chips, empty state, a full-screen sheet on phones), sorting, every product in a frame |
| Product | `product.html?id=…` | The photo in a frame, thumbnails, size picker with live price (opens on the smallest size), quantity, add to bag, specs, its look in the night, the artwork, more with the same artwork |
| Lookbook | `night.html` | The night as six looks, from doors at 20:00 to the next evening: each a spread with the photo large, the hours, the line and the pieces in it. A sticky rail of look numbers jumps between them and lights the one in view; the look for the hour now is marked |

Every page has the language toggle, a floating bar that becomes a full-screen menu on phones and tablets (the burger turns into an X, the links slide up in turn), and the bag drawer (localStorage, focus kept inside, Escape closes, quantity stepper, subtotal, checkout shown as a mock).

## Design

- **Skill:** `high-end-visual-design`, soft structuralism (light ground, airy frames). Layouts: a wordmark over a row of looks (hero), and alternating spreads on the Lookbook.
- **Frames:** every photo sits in a tray (3.5% black, hairline) holding a plate with its own smaller radius.
- **Buttons:** black pills; the main ones nest the arrow in a pink circle that moves up and right on hover; everything presses to 98%.
- **Motion:** custom springs, transform and opacity only; the hero enters once, sections fade up as they scroll in; blur only on the fixed nav, rail, menu and drawer. With reduced motion on, everything stands still.
- **Photos:** the originals in `../assets/`, no grade. On white they carry the colour of the night themselves. No photo repeats within the home page or between the home page and the night's looks.

## Fonts

All three include Greek (checked against the Google Fonts `greek` subsets).

| Role | Font |
|---|---|
| Wordmark, headings | Noto Sans Display, width 62.5, weight 900 |
| Text and UI | Commissioner |
| Prices, labels, times | Noto Sans Mono |

## Palette

| Token | Value | Use |
|---|---|---|
| `--bg` | `#f7f6f2` | Page ground |
| `--paper` | `#ffffff` | Drawer, artwork plates |
| `--ink` | `#0b0b0c` | Type, buttons, the newsletter panel |
| `--muted` | `#5c5a55` | Secondary text (6.6:1) |
| `--pink` | `#ff3d9a` | Fills only: bag count, arrow circles, New tags |
| `--pink-ink` | `#c8126c` | Pink text: eyebrows, piece counts (5.3:1) |

## Checked

In the app's built-in browser at 1280/1440, 820 and 390 px, in Greek and English: no horizontal overflow, no clipped text, no broken images, no console errors, tap targets of 44 px or more. Clicked through: add to bag from a card, the bag drawer, the size picker, the phone filter sheet (Tees filter, chip, URL), the menu, and the Lookbook rail.

| Found while building | Changed |
|---|---|
| The wordmark did not fill the width | Sized from the page width |
| The footer wordmark ran 1–2 px wide | Slightly smaller, same tracking as the hero |
| The pizza-box photo appeared in the hero and in New in | Hero look 3 is the hoodies photo; the band and the visit block use photos no look uses |

## Tweaks

Every page has a **Tweaks** button (bottom right) for trying changes live with the client: heading and body font (all with Greek), heading and body size, the three accent colours, section spacing and motion (off, calm, full). Changes are saved in this browser per version (`lostslice-tweaks-vN`) and one button resets to the pitch design. The panel lives in `../shared/tweaks/`; it hides while the bag or the phone menu is open and inside the launcher previews.

## Sample data

A pitch preview. **Sample data**, flagged `"sample": true` in the data and named in the footer line on every page: all prices, sizes and specs; the bar's hours (the 24/7 machine is real); who comes by in each look of the night; the email `hello@lostslice.example` (linked, never printed); shipping terms.

Real: the street (Veaki Street, Peristeri; no house number), the 24/7 pizza machine, the Instagram account and every photo (from @lost.slice). The hoodie, tote, stickers and black tee have no photos yet, so they are shown as artwork panels and labelled that way. No artist is named.

## Run it

```bash
npx -y serve -l 4173 .
```

Then open http://localhost:4173/v3-lookbook/index.html.

## Overhaul edition

The new homepage, typography, section composition and shop styling supersede the earlier design description above. See `../START-HERE.md` for the current edition overview. The underlying data and page routes remain compatible.
