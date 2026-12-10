# Lost Slice · v2 The machine

The whole site is the bar's 24/7 Smart Pizza Station. The pink cabinet runs round every page: the header is its crown, the page is its front panel, the footer its base. Every product sits in a numbered slot behind glass (A1 to B4). Tap a slot and it opens in the product panel beside the glass (a sheet that slides up on phones): photo, name, price, size, and one red **Add to bag** button. The piece drops into the pick-up tray, and the tray says what is in the bag. A line of three steps above the glass (pick a slot, pick a size, press Add to bag) lights up as you go. The Night becomes the machine's 24-hour log: a receipt of who comes by each hour and what comes out.

**v2.1, after the first review.** The user liked the look but found the clicks confusing. Changes: the keypad and the unlabelled "Pizza" button are gone; slots now show their piece's name; a slot opens a labelled product panel; the tray shows the bag; every page sits inside the machine; the log's add buttons say "Add". A real bug made it worse: the closed phone menu was drawn invisibly over the whole page and caught taps, so clicks on the machine opened menu links. It is now hidden until opened.

Every photo is reprinted as a two-colour riso flyer in the machine's navy and pink-red. Bar shots, product shots and artwork panels sit side by side as one print run.

Static HTML, CSS and vanilla JS, so it ports to Shopify later. Greek is the primary language, English the second; the choice is remembered.

## Pages

| Page | File | What it does |
|---|---|---|
| Home | `index.html` | **The machine** as the hero: the three steps, eight labelled slots behind glass, the product panel with the red Add to bag button, and the pick-up tray with the bag count and an Open the bag button. Then where to find it (the street set large, the machine and bar hours, a sketch of the street), new in the machine with the category chips, the four drawings, the log for this hour (a receipt beside the hour's photograph), @lost.slice and the restock email |
| Shop | `shop.html` | The machine's full glass: filters on the left (category, artwork, size, price; kept in the URL, removable chips, empty state, a full-screen sheet on phones), sorting, every product as a labelled slot, and the product panel and tray on the right |
| Product | `product.html?id=…` | The photo behind glass with its slot code, a **True colour** switch for the original photo, size picker with live price (opens on the smallest size), quantity, the red Add to bag button, specs, its hour in the log, the artwork behind it, more with the same artwork |
| The 24h log | `night.html` | A strip of the 24 hours from doors at 20:00, with a red hand at the Athens time now. Below it, one long receipt: each shift with who comes by, timed lines of what comes out of the machine (code, piece, price, a + to add it), and the shift's photograph beside it, changing as you scroll |

Every page has the language toggle, a phone menu, and the bag drawer (stored in localStorage, focus kept inside, Escape closes, quantity stepper, subtotal, checkout shown as a mock). Every add button plays the drop: the picture falls, bounces in the tray and flies into the bag. With reduced motion on, it does not.

## The riso print

`../shared/tools/grade_riso.py` writes a printed copy of every picture the pages use into `../assets/riso/`, keeping the same paths. The originals are untouched.

- Two inks on cream stock: navy for the shadows, pink-red for the mid-tones, each as a halftone screen at its own angle.
- The pink drum sits a few pixels out of register, and a few dots skip, like a real riso run.
- Night photos are opened up first, so the pink shows.
- Line art (slogan, mascot) becomes flat red ink.

`js/ui.js` points `F.img` at `assets/riso/` and `F.raw` at the originals, for the True colour switch. Run it again after adding photos (it needs Pillow and numpy):

```bash
python -I shared/tools/grade_riso.py
```

## Skills

- `design-taste-frontend` (kind: place). The palette is the client's own (the brand route): the machine's livery. Its dealt moment, `picture-develops`, runs on the log photograph on the home page. The copy was linted on every page and as one draft of all injected copy: 0 FAIL, 0 WARN.
- `impeccable` for the product record (`../PRODUCT.md`) and the audit.

## Fonts

All four include Greek (checked against the Google Fonts `greek` subsets).

| Role | Font |
|---|---|
| Headlines, slot codes | Dela Gothic One |
| Text and UI | Geologica |
| Prices, times, the receipt | JetBrains Mono |
| The machine's display | Tiny5 |

Dela Gothic One draws the small Greek chi (χ) like a capital X. It is loaded without that one letter, so χ falls back to Geologica at weight 800.

## Palette

From the machine itself: its pink wrap, navy line drawing, red PIZZA button and black-and-white checker.

| Token | Hex | Use |
|---|---|---|
| `--paper` | `#f3efe6` | Page ground, the riso stock |
| `--paper-2` | `#e9e2d4` | The visit panel |
| `--ink` | `#000e35` | Headlines, borders, hard shadows, the log band |
| `--ink-2` | `#2b3456` | Body text (10.6:1 on cream) |
| `--muted` | `#4a5272` | Labels and notes (7.2:1) |
| `--pink` | `#ff8fc1` | The cabinet, the new-in band, the footer |
| `--red` | `#e5262b` | The red button, add buttons, selected slot |
| `--red-ink` | `#b3131a` | Red text on cream (6.1:1) |
| `--glass` | `#0b1640` | Behind the glass |

## Taste gate

The gate result below is from the first build; its three rounds were used up then, so v2.1 was checked by hand (below).


`GATE: OPEN 37 (rounds used up)`, after 3 rounds. Fixed along the way: every home section is now one screen tall, the scroll fade is gone (everything stands at rest), split columns are top-aligned, headings have one size per level, the street name lost its band-like underline, the footer wordmark sits on the container lines, and the machine's keys and slots got clear focus rings.

Waived (`.taste-skill/waivers.json`): uniform product cards, because every product is a slot in the same machine (the same waiver as the Flâneur pitch). Four more waivers were written for the hero visual, the keypad below the fold on phones, the two button styles and the motion layer, but the gate did not match them to their findings, so those stay listed as open.

Left open on purpose:
- **Page structure** (container-edges, edge, nav, section-height): the checker expects the kit's starter skeleton (`footer.closing`, `.hero-text`, its nav). This pitch shares one runtime across three versions, so it keeps its own header and footer.
- **The hero** (no-visual, fold-action, hero-fold): the hero picture is the HTML machine with eight photographs, not an image frame. On a phone, the keypad and red button sit one short scroll below the slots.
- **Button styles**: the printed button and the machine's red push button are both part of the concept.
- **One section a screen** around the footer and the @lost.slice strip, and the 390px neighbours: the pitch asks for more home sections than the place plan allows (as on Flâneur).

## Review and audit

Checked in the app's built-in browser at 1440, 820 and 390 pixels wide, in both languages: no horizontal overflow, no broken images, no console errors, tap targets of 44px or more, the slot, keypad and red-button flow, the drop into the bag, and the bag count.

| Found while building | Changed |
|---|---|
| The first riso pass was too dark: everything read maroon | Navy only in the shadows, pink capped, night photos opened up |
| Riso files were 15 MB | No per-pixel grain, smaller sizes for thumbnails and Instagram, PNGs reduced to 48 colours: 10 MB |
| Dela Gothic One's χ looked like a capital X | Loaded without χ, which falls back to Geologica |
| Filter labels slid out of the panel | Legend no longer floated |
| The idle toast peeked at the bottom of the screen | Hidden until it shows |
| The closed phone menu sat invisibly over the page and caught clicks | Hidden until it opens |
| Keypad and unlabelled buttons confused the first review | Labelled slots, steps, one product panel, a tray that shows the bag |
| The language buttons in the phone menu were 40px tall | 44px |

## Tweaks

Every page has a **Tweaks** button (bottom right) for trying changes live with the client: heading and body font (all with Greek), heading and body size, the three accent colours, section spacing and motion (off, calm, full). Changes are saved in this browser per version (`lostslice-tweaks-vN`) and one button resets to the pitch design. The panel lives in `../shared/tweaks/`; it hides while the bag or the phone menu is open and inside the launcher previews.

## Sample data

This is a pitch preview. The following are **sample data**, flagged `"sample": true` in the data and named in the footer line on every page:

- all prices, sizes and specs
- the bar's opening hours (the 24/7 machine is real)
- the 24h log: who comes by and the timed lines are illustrative
- the email `hello@lostslice.example` (linked, never printed)
- shipping terms

Real: the street (Veaki Street, Peristeri; the house number is left off the page), the 24/7 pizza machine, the Instagram account and every photo (from @lost.slice, reprinted as riso for this version). The hoodie, tote, stickers and black tee have no photos yet, so they are shown as artwork panels and labelled that way. No artist is named: ask Lost Slice who drew the artwork before crediting anyone.

## Run it

From the project folder:

```bash
npx -y serve -l 4173 .
```

Then open http://localhost:4173/v2-poster/index.html.

## Overhaul edition

The new homepage, typography, section composition and shop styling supersede the earlier design description above. See `../START-HERE.md` for the current edition overview. The underlying data and page routes remain compatible.
