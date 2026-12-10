"""v2 riso grade: every photo the v2 pages show is reprinted as a two-colour risograph, navy and
pink-red halftone on cream paper, the pink a few pixels out of register, with paper grain. Bar photos,
product shots and artwork panels then sit side by side as one run of flyers. Line art becomes flat red ink.
Writes assets/riso/<same path>. Originals stay untouched (the product page can show them).
Needs Pillow and numpy:  python -I shared/tools/grade_riso.py"""
import json, re
from pathlib import Path
import numpy as np
from PIL import Image, ImageOps, ImageFilter

ROOT = Path(__file__).resolve().parents[2]
A, OUT = ROOT / 'assets', ROOT / 'assets' / 'riso'
PAPER = np.array([243, 239, 230], float) / 255     # cream stock
NAVY = np.array([16, 26, 74], float) / 255          # the machine's navy, a touch lifted as riso ink
PINK = np.array([238, 72, 112], float) / 255        # the machine's pink-red
RED = (229, 38, 43)
LINE_ART = {'crops/slogan.png', 'crops/slogan-white.png', 'crops/mascot.png', 'crops/mascot-white.png'}
EXTRA = ['crops/vending.jpg']
MAX_W = 1200

def screen(cov, cell, angle, shift=(0, 0)):
    """Amplitude-modulated halftone: ink where coverage beats the dot threshold, soft by one pixel."""
    h, w = cov.shape
    y, x = np.mgrid[0:h, 0:w].astype(float)
    x -= shift[0]; y -= shift[1]
    a = np.deg2rad(angle)
    u = (x * np.cos(a) + y * np.sin(a)) / cell
    v = (-x * np.sin(a) + y * np.cos(a)) / cell
    thr = 0.5 - 0.25 * (np.cos(2 * np.pi * u) + np.cos(2 * np.pi * v))   # 0 at dot centres, 1 between
    return np.clip((cov - thr) * cell * 0.9 + 0.5, 0, 1)

def shift(a, dx, dy):
    return np.roll(np.roll(a, dy, axis=0), dx, axis=1)

def grade(src):
    im = Image.open(src)
    rgba = im.convert('RGBA')
    cap = 640 if '/thumbs/' in str(src) else 900 if '/ig/' in str(src) else MAX_W
    if rgba.width > cap: rgba = rgba.resize((cap, round(rgba.height * cap / rgba.width)), Image.LANCZOS)
    if False: rgba = rgba.resize((MAX_W, round(rgba.height * MAX_W / rgba.width)), Image.LANCZOS)
    flat = Image.new('RGB', rgba.size, (243, 239, 230)); flat.paste(rgba, mask=rgba.getchannel('A'))
    g = ImageOps.autocontrast(flat.convert('L'), cutoff=1)
    g = Image.blend(g, ImageOps.equalize(g), 0.45).filter(ImageFilter.GaussianBlur(0.6))  # open up night shots
    L = (np.asarray(g, float) / 255) ** 0.8             # lift the mids so the pink shows
    d = 1 - L                                           # darkness
    w = flat.width
    cell = max(4.5, w / 140)                            # about 140 dots across, whatever the size
    navy = screen(np.clip((d - 0.42) / 0.58, 0, 1) ** 1.15, cell, 45)   # navy: shadows only
    pink = screen(np.clip(d * 1.25 - 0.05, 0, 0.72), cell * 1.15, 15)    # pink: mids and up, never solid
    off = max(2, round(w / 400))                        # misregistration: the pink drum sits a little off
    pink = shift(pink, off, -round(off * 0.6))
    rng = np.random.default_rng(len(str(src)))
    tooth = (rng.random(L.shape) < 0.012) * 0.35       # specks where the ink skipped
    navy = np.clip(navy * (1 - tooth), 0, 1); pink = np.clip(pink * (1 - tooth), 0, 1)
    out = PAPER[None, None, :] * np.ones(L.shape + (3,))
    out *= 1 - pink[..., None] * 0.92 * (1 - PINK)     # multiply, like ink on ink
    out *= 1 - navy[..., None] * 0.96 * (1 - NAVY)
    img = Image.fromarray((np.clip(out, 0, 1) * 255).astype('uint8'), 'RGB')
    if src.suffix == '.png' and rgba.getchannel('A').getextrema()[0] < 255:
        img = img.convert('RGBA'); img.putalpha(rgba.getchannel('A'))
    return img

def ink(src):
    rgba = Image.open(src).convert('RGBA')
    out = Image.new('RGBA', rgba.size, RED + (0,)); out.putalpha(rgba.getchannel('A'))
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
    if dst.suffix == '.jpg': im.convert('RGB').save(dst, quality=78, optimize=True, progressive=True, subsampling=2)
    elif im.mode == 'RGB': im.quantize(48, dither=Image.Dither.NONE).save(dst, optimize=True)   # a riso print has few colours
    else: im.save(dst, optimize=True)
print(f'{len(paths)} images printed into assets/riso/')
