# Lost Slice — 4 Shopify themes

Four design directions for the Lost Slice merch shop, as Shopify themes for **lostslice.myshopify.com**.
All four read the same 8 Shopify products, use Shopify's cart and checkout, and keep the Greek / English switch.

| Theme | Folder | Branch |
|---|---|---|
| Lost Slice 01 · Neon Station | `themes/lost-slice-01-neon-station` | `theme-01-neon-station` |
| Lost Slice 02 · The Machine | `themes/lost-slice-02-the-machine` | `theme-02-the-machine` |
| Lost Slice 03 · Lookbook | `themes/lost-slice-03-lookbook` | `theme-03-lookbook` |
| Lost Slice 04 · Outside the Box | `themes/lost-slice-04-outside-the-box` | `theme-04-outside-the-box` |

## Switching designs in a meeting

Shopify admin → Online Store → Themes → **Preview** on any of the four (or **Publish** the one the client picks).
Prices, sizes and stock edited in Shopify admin show up in all four.

## Rebuilding after a design change

The themes are generated from the original pitch files in `src-overhaul/` and `src-solo/`:

```bash
python3 -m venv .venv && .venv/bin/pip install pillow
.venv/bin/python build/build.py
shopify theme push --store lostslice.myshopify.com --path themes/lost-slice-01-neon-station --theme "Lost Slice 01 · Neon Station"
```

`build/products.py <theme-assets-url>` creates or updates the 8 products and the `night` page (`shopify store auth` first).

Prices, specs, bar hours and the email are sample data from the pitch.
