# /pitch brief: Lost Slice merch e-shop

Brief for the `/pitch` skill (`~/.claude/skills/pitch`). Start it with:

```
/pitch ~/Desktop/projects/eshops/pizza-slice/PITCH-BRIEF.md
```

## Client
- **Name:** Lost Slice (Instagram @lost.slice, 22 posts, ~1,150 followers)
- **What it is:** bar + 24/7 "Smart Pizza Station" vending machine
- **Address:** Veaki 8 (Βεάκη 8), Peristeri, Greece
- **What the shop sells:** merch only, not pizza

## Catalogue (from the prototype in `site/js/data.js`, prices are placeholders in EUR)
| Product | Price | Sizes |
|---|---|---|
| "Never Really Lost" Tee (white, navy graffiti slogan) | €32 | S–XL |
| Round Badge Hoodie (navy, round logo on back) | €69 | S–XL |
| Logo Cups, 4-pack (clear, logo + slogan) | €14 | one size |
| Pink Chef Pizza Box (collectible, flat) | €9 | one size |
| Chef Mascot Tote | €22 | one size |
| Sticker Pack (4 vinyl) | €6 | one size |

Seen on Instagram but not yet in the prototype: black tee with red logo (reels/01 frame 4), black/white checkered pizza box.

## Audience
Young West-Athens nightlife crowd: hip-hop sets, graffiti, friends who stay till sunrise. Regulars and party-goers who already see the crew wearing the merch.

## Languages
Greek (primary) and English. Fonts must have Greek glyphs.

## Brand look (README.md)
- Running chef mascot holding a pizza; chunky "LOST SLICE" wordmark with a pizza-slice "O"
- Palette: pink, red, navy, electric-blue neon
- Graffiti/tag lettering, checkerboard pattern, "24/7H" neon
- Slogan: "WE WERE NEVER REALLY LOST"

## Photos
- `posts/` (15 posts, carousels split), `reels/` (covers + frames), `highlights/` (partys, friends, pizza), `profile/`
- Prototype crops already in `site/assets/img/` (tees, hoodies, cups, boxes, mascot, crowd, neon, vending machine)
- Note: the catalogue is small (6–8 items), so the skill's "~40 products" target does not fit. Plan for a drop-style shop.

## Three directions (proposed, to confirm)
- **v1 `minimalist-ui`:** clean streetwear drop page, lots of white, navy type, the product photos do the work.
- **v2 `design-taste-frontend`:** loud poster/graffiti: pink + checkerboard, tag lettering, stickers, ticker.
- **v3 `high-end-visual-design`:** after-dark neon: near-black ground, electric-blue/pink glow, night photography.

## Signature feature (proposed, to confirm)
**"The Night" / 24/7 clock:** the shop shifts with the hour (the machine never closes). Alternatives: a party/drop calendar linked to the merch, or a "find the machine" map from the shop door at Veaki 8.

## Guardrails
Pitch defaults: no purple/blue gradients, no Inter, no 3D blobs, no emoji icons, no generic Shopify look. Real photos only; invented prices, hours and contacts flagged as sample data.

## Open questions (Phase 0)
1. Sample prices, or real ones from the client?
2. Catalogue scope: only the 6 prototype items, or add the black tee and checkered box?
3. Opening hours and contact (phone/email) for the bar, or sample?
4. Confirm the three directions and the signature feature above.
5. Should the existing `site/` prototype be kept as-is, reused, or replaced by the pitch?
