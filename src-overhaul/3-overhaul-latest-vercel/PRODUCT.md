# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML, CSS and vanilla JS (set by the `/pitch` workflow), so it ports to Shopify later. Served locally with `npx serve`, deployed to Vercel with no build step. Three parallel versions (`v1-…/`, `v2-…/`, `v3-…/`) share `/assets` and `/shared/data`.

## Users

- **Primary:** the young West-Athens nightlife crowd around Lost Slice: regulars and party-goers from the hip-hop sets, graffiti scene and "stay till sunrise" nights. They already see the crew wearing the merch and want the same piece. Mostly on phones, often at night, often in Greek.
- **Pitch audience:** the Lost Slice owners, who judge whether the shop feels like their place.

## Product Purpose

An online merch shop for Lost Slice, a bar with a 24/7 "Smart Pizza Station" vending machine at Βεάκη 8, Περιστέρι. It sells branded merch only, not pizza. Success: a fan can find a piece, pick a size and add it to the bag in under a minute, and the shop reads unmistakably as Lost Slice.

## Positioning

The merch of a neighbourhood bar whose pizza machine never closes. "24/7" is literal here, and the slogan "WE WERE NEVER REALLY LOST" is already worn by the staff and painted on the bar sign. A generic streetwear shop cannot claim either.

## Operating Context

- Drop-style catalogue: 8 items (see Capabilities). Small enough that every item gets room.
- Signature feature: **"The Night" / 24/7 clock**: the shop shifts with the visitor's hour, because the machine never closes.
- Visit block points to the bar and machine at Βεάκη 8, Περιστέρι.

## Capabilities and Constraints

- Bilingual: **Greek primary**, English secondary, real copy in both. Every font must include Greek glyphs.
- Catalogue (placeholder EUR prices, sample): "Never Really Lost" Tee white €32 S–XL; Black Logo Tee (red logo) S–XL; Round Badge Hoodie navy €69 S–XL; Logo Cups 4-pack €14; Pink Chef Pizza Box €9; Checkered Pizza Box; Chef Mascot Tote €22; Sticker Pack €6.
- Pages per version: Home, Shop (filters in URL), Product, The Night (feature), cart drawer in localStorage, mock checkout clearly labelled.
- Responsive, working mobile menu, language toggle on every page.
- The existing `site/` prototype stays untouched as reference; its crops may be reused.

## Brand Commitments

- Name **Lost Slice**, handle @lost.slice.
- Running chef mascot holding a pizza; chunky "LOST SLICE" wordmark with a pizza-slice "O".
- Slogan: "WE WERE NEVER REALLY LOST".
- Brand palette seen on the shop: pink, red, navy, electric-blue neon; graffiti/tag lettering; checkerboard; "24/7H" neon.

## Evidence on Hand

- Real photos only: `posts/`, `reels/`, `highlights/` (partys, friends, pizza), `profile/`, and prototype crops in `site/assets/img/`.
- **Sample data, must stay flagged:** all prices, bar opening hours, phone and email (on `.example`), shipping terms. Flag with `"sample": true` in data, a footer line and every README.
- No testimonials, press, sales numbers or customer quotes exist. Do not invent any.

## Product Principles

1. It belongs to the bar: the crew, the crowd and the machine are the proof, not stock imagery.
2. Night-native: designed for a phone at 3 a.m. as much as a laptop at noon.
3. Few products, each one shown properly; no filler items.
4. Greek first, never a translated afterthought.
5. Honest mock: every invented fact is labelled as sample.

## Accessibility & Inclusion

WCAG AA contrast (including on neon and pink grounds), tap targets of 44px or more, reduced-motion behaviour for the clock and reveals, keyboard-usable cart drawer and menu.
