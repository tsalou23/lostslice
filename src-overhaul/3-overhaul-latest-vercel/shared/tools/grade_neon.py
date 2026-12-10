"""v1 neon grade: every photo the v1 pages show gets one tritone (black, deep teal, cyan, near white),
so bar photos, product shots and artwork panels read as one feed. Line art becomes acid-yellow ink.
Writes assets/neon/<same path>. Originals stay untouched (the product page can show them)."""
import json, re, sys
from pathlib import Path
from PIL import Image, ImageOps, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
A, OUT = ROOT / 'assets', ROOT / 'assets' / 'neon'
STOPS = [(0.0, (6, 7, 10)), (0.42, (10, 58, 72)), (0.78, (25, 200, 230)), (1.0, (232, 255, 251))]
ACID = (215, 255, 30)
LINE_ART = {'crops/slogan.png', 'crops/slogan-white.png', 'crops/mascot.png', 'crops/mascot-white.png'}
EXTRA = ['crops/vending.jpg']

def lut():
    out = []
    for c in range(3):
        for i in range(256):
            x = i / 255
            x = x * x * (3 - 2 * x)  # a little more contrast
            for (a, ca), (b, cb) in zip(STOPS, STOPS[1:]):
                if a <= x <= b:
                    t = (x - a) / (b - a); out.append(round(ca[c] + (cb[c] - ca[c]) * t)); break
    return out
LUT = lut()

def grade(src):
    im = Image.open(src)
    alpha = im.getchannel('A') if im.mode in ('RGBA', 'LA', 'P') and 'A' in im.convert('RGBA').getbands() else None
    rgba = im.convert('RGBA')
    flat = Image.new('RGB', rgba.size, STOPS[0][1]); flat.paste(rgba, mask=rgba.getchannel('A'))
    g = ImageOps.autocontrast(flat.convert('L'), cutoff=1)
    # light artwork panels would glare on a black page: flip them to ink-on-night
    if sum(i * n for i, n in enumerate(g.histogram())) / (g.width * g.height) > 140: g = ImageOps.invert(g)
    out = Image.merge('RGB', [g.point(LUT[i * 256:(i + 1) * 256]) for i in range(3)])
    if src.suffix == '.png' and alpha is not None and alpha.getextrema()[0] < 255:
        out = out.convert('RGBA'); out.putalpha(rgba.getchannel('A'))
    return out

def ink(src):
    rgba = Image.open(src).convert('RGBA')
    a = rgba.getchannel('A')
    out = Image.new('RGBA', rgba.size, ACID + (0,)); out.putalpha(a)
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
    im = ink(src) if p in LINE_ART else grade(src)
    if dst.suffix == '.jpg': im.convert('RGB').save(dst, quality=84, optimize=True, progressive=True)
    else: im.save(dst, optimize=True)
print(f'{len(paths)} images graded into assets/neon/')
