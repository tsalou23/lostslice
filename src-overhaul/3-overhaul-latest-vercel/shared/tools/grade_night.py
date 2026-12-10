"""v3 night grade: every photo keeps its true colours, with one shared look so they sit together on a black page:
deep blacks, a soft S-curve, warm highlights, slightly cooler shadows, and whites pulled down a touch so light
artwork panels do not glare. Grain is added on screen (a fixed overlay), not baked in.
Writes assets/night/<same path>. Originals stay untouched.  Needs Pillow:  python -I shared/tools/grade_night.py"""
import json, re
from pathlib import Path
from PIL import Image, ImageEnhance

ROOT = Path(__file__).resolve().parents[2]
A, OUT = ROOT / 'assets', ROOT / 'assets' / 'night'
LINE_ART = {'crops/slogan.png', 'crops/slogan-white.png', 'crops/mascot.png', 'crops/mascot-white.png'}
EXTRA = ['crops/vending.jpg', 'crops/neon247.jpg', 'crops/hero-mask.jpg', 'crops/sign.jpg', 'crops/party-1.jpg', 'crops/pizza.jpg', 'crops/graffiti-wall.jpg']
MAX_W = 1600

def curve(lo, hi, gamma, lift):
    out = []
    for i in range(256):
        x = min(1, max(0, (i / 255 - lo) / (hi - lo)))
        x = x * x * (3 - 2 * x) * 0.55 + x * 0.45      # a soft S
        x = x ** gamma
        out.append(round(255 * (lift + x * (1 - lift))))
    return out

# per channel: red a little warmer in the highlights, blue a little cooler in the shadows, whites capped at ~238
R = [min(240, v) for v in curve(0.05, 0.97, 1.05, 0.0)]
G = [min(234, v) for v in curve(0.06, 1.00, 1.10, 0.0)]
B = [min(226, v) for v in curve(0.04, 1.04, 1.18, 0.018)]

def grade(src):
    im = Image.open(src)
    rgba = im.convert('RGBA')
    if rgba.width > MAX_W: rgba = rgba.resize((MAX_W, round(rgba.height * MAX_W / rgba.width)), Image.LANCZOS)
    rgb = Image.new('RGB', rgba.size, (5, 5, 7)); rgb.paste(rgba, mask=rgba.getchannel('A'))
    rgb = ImageEnhance.Color(rgb).enhance(1.08)
    r, g, b = rgb.split()
    out = Image.merge('RGB', (r.point(R), g.point(G), b.point(B)))
    if src.suffix == '.png' and rgba.getchannel('A').getextrema()[0] < 255:
        out = out.convert('RGBA'); out.putalpha(rgba.getchannel('A'))
    return out

paths = set(EXTRA)
def walk(o):
    for v in (o.values() if isinstance(o, dict) else o if isinstance(o, list) else []):
        if isinstance(v, str) and re.search(r'\.(jpg|png)$', v): paths.add(v)
        else: walk(v)
for f in ['products', 'artwork', 'night', 'shop', 'instagram']: walk(json.loads((ROOT / f'shared/data/{f}.json').read_text()))

for p in sorted(paths):
    src, dst = A / p, OUT / p
    dst.parent.mkdir(parents=True, exist_ok=True)
    im = Image.open(src).convert('RGBA') if p in LINE_ART else grade(src)   # line art keeps its own ink
    if dst.suffix == '.jpg': im.convert('RGB').save(dst, quality=84, optimize=True, progressive=True)
    else: im.save(dst, optimize=True)
print(f'{len(paths)} images graded into assets/night/')
