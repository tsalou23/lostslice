#!/usr/bin/env python3
"""Build the four Lost Slice Shopify themes from the original pitch files.

  python build/build.py            (run with the scratch venv python that has Pillow)

Sources:  src-overhaul/3-overhaul-latest-vercel  (v1-drop, v2-poster, v3-lookbook)
          src-solo/index.html                   (V5 "Outside the Box", single file)
Output:   themes/<theme>/  (layout, templates, sections, snippets, assets, config, locales)
"""
import base64, hashlib, json, re, shutil, sys
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / 'src-overhaul' / '3-overhaul-latest-vercel'
SOLO = ROOT / 'src-solo' / 'index.html'
OUT = ROOT / 'themes'
CACHE = ROOT / 'build' / '.img-cache'
BRIDGE = (ROOT / 'build' / 'ls-shopify.js').read_text()

THEMES = {
    'v1-drop':     ('lost-slice-01-neon-station',   'Lost Slice 01 · Neon Station', 'neon'),
    'v2-poster':   ('lost-slice-02-the-machine',    'Lost Slice 02 · The Machine',  'riso'),
    'v3-lookbook': ('lost-slice-03-lookbook',       'Lost Slice 03 · Lookbook',     None),
}
SOLO_THEME = ('lost-slice-04-outside-the-box', 'Lost Slice 04 · Outside the Box')


def die(msg):
    sys.exit('BUILD ERROR: ' + msg)


def sub1(s, old, new, label):
    """Replace exactly one occurrence, or stop the build."""
    n = s.count(old)
    if n != 1:
        die(f'{label}: expected 1 match, found {n}: {old[:80]!r}')
    return s.replace(old, new)


def resub(s, pat, new, label, flags=re.S, count=1):
    out, n = re.subn(pat, new, s, flags=flags)
    if n != count:
        die(f'{label}: expected {count} match(es), found {n}: {pat[:80]!r}')
    return out


def flat(p):
    """'neon/crops/x.jpg' -> 'neon__crops__x.webp' (Shopify assets are one flat folder)."""
    p = re.sub(r'^(\.\./)?assets/', '', p)
    return re.sub(r'\.(jpe?g|png)$', '.webp', p.replace('/', '__'), flags=re.I)


def to_webp(src: Path, dest: Path):
    CACHE.mkdir(parents=True, exist_ok=True)
    key = hashlib.sha1(f'{src}:{src.stat().st_mtime}'.encode()).hexdigest()
    cached = CACHE / f'{key}.webp'
    if not cached.exists():
        im = Image.open(src)
        im = im.convert('RGBA') if im.mode in ('P', 'LA', 'RGBA') or 'transparency' in im.info else im.convert('RGB')
        im.thumbnail((1800, 1800))
        im.save(cached, 'WEBP', quality=80, method=6)
    shutil.copyfile(cached, dest)


def static_data():
    d = {}
    for name in ('products', 'artwork', 'night', 'shop', 'instagram'):
        d[name] = json.loads((SRC / 'shared' / 'data' / f'{name}.json').read_text())
    return d


def data_snippet():
    """Liquid snippet: asset base URL, the static bilingual catalogue, and the live Shopify products."""
    static = json.dumps(static_data(), ensure_ascii=False, separators=(',', ':'))
    return ('<script>\n'
            "window.LS = window.LS || {}; LS.base = {{ 'ls-base.txt' | asset_url | split: 'ls-base.txt' | first | json }};\n"
            f'window.LS_STATIC = {static};\n'
            'window.LS_SHOP = [\n'
            '{%- for p in collections.all.products -%}\n'
            '{"handle":{{ p.handle | json }},"title":{{ p.title | json }},"variants":[\n'
            '{%- for v in p.variants -%}{"id":{{ v.id }},"option1":{{ v.option1 | json }},"price":{{ v.price | divided_by: 100.0 }},"available":{{ v.available }}}{% unless forloop.last %},{% endunless %}{%- endfor -%}\n'
            ']}{% unless forloop.last %},{% endunless %}\n'
            '{%- endfor -%}\n'
            '];\n'
            '</script>\n')


def common_files(theme_dir: Path, title: str):
    for d in ('layout', 'templates', 'sections', 'snippets', 'assets', 'config', 'locales'):
        (theme_dir / d).mkdir(parents=True, exist_ok=True)
    (theme_dir / 'assets' / 'ls-base.txt').write_text('Lost Slice asset base\n')
    (theme_dir / 'assets' / 'ls-shopify.js').write_text(BRIDGE)
    (theme_dir / 'snippets' / 'ls-data.liquid').write_text(data_snippet())
    (theme_dir / 'config' / 'settings_schema.json').write_text(json.dumps([{
        'name': 'theme_info', 'theme_name': title.replace('Lost Slice ', 'LS '), 'theme_version': '1.0.0', 'theme_author': 'Lost Slice pitch',
        'theme_documentation_url': 'https://www.instagram.com/lost.slice/', 'theme_support_url': 'https://www.instagram.com/lost.slice/',
    }], indent=2))
    (theme_dir / 'config' / 'settings_data.json').write_text(json.dumps({'current': 'Default', 'presets': {'Default': {}}}, indent=2))
    (theme_dir / 'locales' / 'en.default.json').write_text(json.dumps({'general': {'title': title}}, indent=2))
    (theme_dir / '.shopifyignore').write_text('README.md\n')
    (theme_dir / '.gitignore').write_text('.DS_Store\n.shopify/\n')


def template(theme_dir, name, section_type):
    (theme_dir / 'templates' / f'{name}.json').write_text(json.dumps(
        {'sections': {'main': {'type': section_type, 'settings': {}}}, 'order': ['main']}, indent=2))


def schema(name):
    return '\n{% schema %}\n' + json.dumps({'name': name, 'settings': []}, indent=2) + '\n{% endschema %}\n'


# ------------------------------------------------------------------ v1–v3 (multi-page pitch)

def patch_core(js):
    js = sub1(js, "const ASSETS = '../assets/';", "", 'core ASSETS')
    js = sub1(js, "img(p) { return ASSETS + p; },", "img(p) { return LS.asset(p); },", 'core img')
    js = resub(js, r"async function loadData\(\) \{.*?\n  \}\n",
               "async function loadData() {\n"
               "    const S = window.LS_STATIC;\n"
               "    const products = LS.merge(S.products.products);\n"
               "    const categories = S.products.categories.map(c => ({ ...c, count: products.filter(p => p.category === c.id).length }));\n"
               "    F.data = { products, categories, artwork: S.artwork.artwork, night: S.night.scenes, shop: S.shop, instagram: S.instagram.posts };\n"
               "  }\n", 'core loadData')
    js = resub(js, r"  const cart = \{\n.*?\n  F\.cart = cart;\n",
               "  const cart = {\n"
               "    read() { return LS.cart.items(); },\n"
               "    write() {},\n"
               "    add(id, size, qty = 1) {\n"
               "      if (!F.product(id)?.sizes.some(s => s.size === size) || !Number.isInteger(qty) || qty < 1) return false;\n"
               "      return LS.cart.add(id, size, Math.min(20, qty));\n"
               "    },\n"
               "    setQty(id, size, qty) { LS.cart.setQty(id, size, qty); },\n"
               "    lines() {\n"
               "      return cart.read().map(i => { const p = F.product(i.id); if (!p) return null; const s = p.sizes.find(x => x.size === i.size) || p.sizes[0]; return { ...i, p, unit: s.price, total: s.price * i.qty }; }).filter(Boolean);\n"
               "    },\n"
               "    count() { return cart.read().reduce((n, i) => n + i.qty, 0); },\n"
               "  };\n"
               "  F.cart = cart;\n"
               "  LS.cart.use(() => (F.data ? F.data.products : []));\n"
               "  LS.cart.on(() => F.emit('cart'));\n", 'core cart')
    js = sub1(js, '<button type="button" class="btn btn-wide" aria-describedby="checkout-note" disabled>${F.t(\'cart.checkout\')}</button>',
              '<a class="btn btn-wide" href="${LS.root}checkout" aria-describedby="checkout-note">${F.t(\'cart.checkout\')}</a>', 'core checkout')
    js = resub(js, r"foot\.insertAdjacentHTML\('beforeend', `<div class=\"pitch-return\">.*?</div>`\); ", '', 'core pitch-return')
    js = resub(js, r"    addEventListener\('storage'.*?\n", '', 'core storage')
    js = sub1(js, "location.href = `product.html?id=${encodeURIComponent(id)}#pdp`;",
              "location.href = LS.route(`product.html?id=${encodeURIComponent(id)}#pdp`);", 'core redirect')
    js = sub1(js, "    setInterval(() => F.emit('tick'), 20000);\n",
              "    setInterval(() => F.emit('tick'), 20000);\n"
              "    LS.cart.sync().then(() => { if (window.LS_OPEN_CART) openCart(); });\n", 'core sync')
    return js


def patch_i18n(js):
    js = sub1(js, "'cart.checkout': 'Ταμείο: στο πλήρες site'", "'cart.checkout': 'Ταμείο'", 'i18n el checkout')
    js = sub1(js, "'cart.checkout': 'Checkout: on the full site'", "'cart.checkout': 'Checkout'", 'i18n en checkout')
    js = resub(js, r"('cart\.checkoutNote': )'Είναι δοκιμαστική[^']*'", r"\1'Ασφαλής πληρωμή μέσω Shopify. Οι τιμές είναι ενδεικτικές.'", 'i18n el note')
    js = sub1(js, "'cart.checkoutNote': 'This is a pitch preview, so nothing is charged.'",
              "'cart.checkoutNote': 'Secure checkout by Shopify. Prices are samples.'", 'i18n en note')
    return js


def patch_assets_js(js, label):
    # F.img = p => '../assets/neon/' + p   ->   F.img = p => LS.asset('neon/' + p)
    js = re.sub(r"'\.\./assets/([^']*)' \+ p", r"LS.asset('\1' + p)", js)
    # src="../assets/crops/badge.png" inside template literals
    js = re.sub(r'"\.\./assets/([^"]+)"', lambda m: '"${LS.asset(\'%s\')}"' % m.group(1), js)
    if '../assets/' in js:
        die(f'{label}: unhandled ../assets/ path left')
    return js


def liquid_assets(html, used):
    def rep(m):
        used.add(m.group(1))
        return "{{ '%s' | asset_url }}" % flat(m.group(1))
    return re.sub(r'\.\./assets/([A-Za-z0-9_./-]+\.(?:jpe?g|png|webp|svg))', rep, html)


def image_refs(texts):
    out = set()
    for s in texts:
        for m in re.findall(r'[A-Za-z0-9_./-]+\.(?:jpg|jpeg|png|webp)', s):
            m = re.sub(r'^(\.\./)?assets/', '', m)
            out.add(m)
    return out


SCRIPT_NAMES = {
    '../shared/js/i18n.js': 'ls-i18n.js', '../shared/js/core.js': 'ls-core.js', 'js/ui.js': 'ls-ui.js',
    '../shared/js/dial.js': 'ls-dial.js', '../shared/js/home.js': 'ls-home.js', '../shared/js/shop.js': 'ls-shop.js',
    '../shared/js/product.js': 'ls-product.js', '../shared/js/night.js': 'ls-night.js',
    'js/home.js': 'ls-v-home.js', 'js/log.js': 'ls-v-log.js', 'js/night.js': 'ls-v-night.js', 'js/home-extra.js': 'ls-v-home-extra.js',
    'assets/moments/moments.js': 'moments.js',
}
PAGES = {'index': ('ls-home', 'Home', 'title.home'), 'shop': ('ls-shop', 'Shop', 'title.shop'),
         'product': ('ls-product', 'Product', 'title.product'), 'night': ('ls-night', 'The Night', 'title.night')}


def build_multi(vdir):
    folder, title, grade = THEMES[vdir]
    src = SRC / vdir
    td = OUT / folder
    if td.exists():
        shutil.rmtree(td)
    common_files(td, title)
    A = td / 'assets'
    used = set()

    pages = {p: (src / f'{p}.html').read_text() for p in PAGES}
    scripts = {p: [s for s in re.findall(r'<script[^>]*src="([^"]+)"', h.split('</main>', 1)[1]) if 'tweaks' not in s] for p, h in pages.items()}
    common = [s for s in scripts['index'] if all(s in scripts[p] for p in PAGES)]

    # ---- layout
    idx = pages['index']
    html_tag = re.search(r'<html[^>]*>', idx).group(0)
    head = idx.split('<head>', 1)[1].split('</head>', 1)[0]
    head = re.sub(r'<title.*?</title>\n?|<meta name="description"[^>]*>\n?|<meta name="robots"[^>]*>\n?|<link rel="stylesheet" href="\.\./shared/tweaks/tweaks\.css">\n?', '', head, flags=re.S)
    head = re.sub(r'<link rel="modulepreload"[^>]*>', '', head)
    mo = re.search(r"<script>document\.documentElement\.classList\.add\('mo-js'\).*?</script>\n?", head)
    if mo:
        head = head.replace(mo.group(0), "{% if template.name == 'index' %}" + mo.group(0).strip() + '{% endif %}\n')
    head = sub1(head, '<link rel="stylesheet" href="css/style.css">', "{{ 'ls-style.css' | asset_url | stylesheet_tag }}", 'layout css')
    head = liquid_assets(head, used)
    desc = re.search(r'<meta name="description" content="([^"]*)"', idx).group(1)
    titles = {p: (re.search(r'<title(?: data-i18n="([^"]+)")?>', h).group(1) or f'title.{p}', None) for p, h in pages.items()}
    body = idx.split('<body', 1)[1]
    pre = body.split('>', 1)[1].split('<main', 1)[0]
    pre = re.sub(r'<!--.*?-->\n?', '', pre, flags=re.S).strip()
    foot = re.search(r'<footer[^>]*></footer>', body).group(0)
    shop_body = re.search(r'<body([^>]*)>', pages['shop']).group(1)
    body_attr = f"{{% if template.name == 'collection' or template.name == 'search' or template.name == 'list-collections' %}}{shop_body}{{% endif %}}" if shop_body else ''

    layout = f"""<!doctype html>
{html_tag}
<head>
{head.strip()}
{{%- liquid
  case template.name
    when 'index'
      assign ls_title_key = '{titles['index'][0]}'
    when 'product'
      assign ls_title_key = '{titles['product'][0]}'
    when 'page'
      if template.suffix == 'night'
        assign ls_title_key = '{titles['night'][0]}'
      endif
    when 'collection', 'list-collections', 'search', 'cart'
      assign ls_title_key = '{titles['shop'][0]}'
  endcase
-%}}
<title>{{{{ page_title }}}}{{% unless page_title contains shop.name %}} · {{{{ shop.name }}}}{{% endunless %}}</title>
<meta name="description" content="{{{{ page_description | default: '{desc}' | escape }}}}">
<script src="{{{{ 'ls-shopify.js' | asset_url }}}}"></script>
{{% render 'ls-data' %}}
{''.join(f"<script src=\"{{{{ '{SCRIPT_NAMES[s]}' | asset_url }}}}\" defer></script>" for s in common)}
{{{{ content_for_header }}}}
</head>
<body{body_attr}>
{pre}
{{{{ content_for_layout }}}}
{foot}
</body>
</html>
"""
    (td / 'layout' / 'theme.liquid').write_text(layout)

    # ---- sections + templates
    for p, (sec, label, _) in PAGES.items():
        h = pages[p]
        main = re.search(r'<main.*?</main>', h, flags=re.S).group(0)
        main = liquid_assets(main, used)
        own = [s for s in scripts[p] if s not in common]
        tags = []
        for s in own:
            if s not in SCRIPT_NAMES:
                die(f'{vdir}/{p}: unknown script {s}')
            mod = re.search(r'<script type="module" src="%s"' % re.escape(s), h)
            tags.append(f"<script{' type=\"module\"' if mod else ''} src=\"{{{{ '{SCRIPT_NAMES[s]}' | asset_url }}}}\"{'' if mod else ' defer'}></script>")
        extra = ''
        if p == 'product':
            extra = '<script>window.LS_PRODUCT = {{ product.handle | json }};</script>\n'
        if p == 'shop':
            extra = "{% if template.name == 'cart' %}<script>window.LS_OPEN_CART = true;</script>{% endif %}\n"
        (td / 'sections' / f'{sec}.liquid').write_text(extra + main + '\n' + '\n'.join(tags) + '\n' + schema(label))

    # generic page (Shopify pages other than the Night, and 404)
    (td / 'sections' / 'ls-page.liquid').write_text(
        '<main id="main" tabindex="-1"><section class="sec"><div class="wrap">\n'
        '<h1 class="sec-h">{% if template.name == "404" %}404{% else %}{{ page.title }}{% endif %}</h1>\n'
        '<div class="rte" style="max-width:68ch;margin-top:24px">{% if template.name == "404" %}<p><a class="btn" href="{{ routes.all_products_collection_url }}">Shop</a></p>{% else %}{{ page.content }}{% endif %}</div>\n'
        '</div></section></main>\n'
        "<script src=\"{{ 'ls-page.js' | asset_url }}\" defer></script>\n" + schema('Page'))
    (A / 'ls-page.js').write_text("(async () => { await F.boot({ page: 'page' }); F.reveal && F.reveal(); })();\n")

    for name, sec in [('index', 'ls-home'), ('collection', 'ls-shop'), ('list-collections', 'ls-shop'), ('search', 'ls-shop'),
                      ('cart', 'ls-shop'), ('product', 'ls-product'), ('page.night', 'ls-night'), ('page', 'ls-page'), ('404', 'ls-page')]:
        template(td, name, sec)

    # ---- scripts and css
    texts = list(pages.values())
    for s in set(sum(scripts.values(), [])):
        if s.startswith('assets/moments'):
            continue
        js = (src / s).read_text()
        texts.append(js)
        if s.endswith('core.js'):
            js = patch_core(js)
        elif s.endswith('i18n.js'):
            js = patch_i18n(js)
        elif s.endswith('product.js'):
            js = sub1(js, "const id = new URLSearchParams(location.search).get('id');",
                      "const id = window.LS_PRODUCT || new URLSearchParams(location.search).get('id');", 'product id')
        js = patch_assets_js(js, s)
        (A / SCRIPT_NAMES[s]).write_text(js)
    css = (src / 'css' / 'style.css').read_text()
    if re.search(r'url\((?!["\']?data:)', css):
        die(f'{vdir}: css has external url()')
    (A / 'ls-style.css').write_text(css)

    mom = src / 'assets' / 'moments'
    if mom.exists():
        m = (mom / 'moments.js').read_text()
        m = sub1(m, "from './lib.js'", "from './moments-lib.js'", 'moments lib')
        m = sub1(m, "new URL(`${id}/moment.css`, BASE)", "new URL(`moment-${id}.css`, BASE)", 'moments css')
        m = sub1(m, "import(new URL(`${id}/moment.js`, BASE).href)", "import(new URL(`moment-${id}.js`, BASE).href)", 'moments js')
        (A / 'moments.js').write_text(m)
        shutil.copyfile(mom / 'lib.js', A / 'moments-lib.js')
        for d in mom.iterdir():
            if d.is_dir():
                shutil.copyfile(d / 'moment.js', A / f'moment-{d.name}.js')
                shutil.copyfile(d / 'moment.css', A / f'moment-{d.name}.css')

    # ---- images: every path the pages, scripts or data mention, plus this version's graded copy
    texts += [(SRC / 'shared' / 'data' / f).read_text() for f in ('products.json', 'artwork.json', 'night.json', 'instagram.json')]
    refs = image_refs(texts) | used
    n = 0
    for r in refs:
        base = re.sub(r'^(neon|riso)/', '', r)
        for c in [base] + ([f'{grade}/{base}'] if grade else []) + ([r] if r != base else []):
            f = SRC / 'assets' / c
            if f.is_file() and not (A / flat(c)).exists():
                to_webp(f, A / flat(c)) if f.suffix.lower() in ('.jpg', '.jpeg', '.png') else shutil.copyfile(f, A / flat(c))
                n += 1
    (SRC / 'assets' / 'crops' / 'badge.png').exists() or die('badge missing')
    return td, n


# ------------------------------------------------------------------ V5 solo (single page)

def build_solo():
    folder, title = SOLO_THEME
    td = OUT / folder
    if td.exists():
        shutil.rmtree(td)
    common_files(td, title)
    A = td / 'assets'
    s = SOLO.read_text()

    # embedded images
    em = re.search(r'const embedded=(\{.*?\});\n', s, flags=re.S)
    embedded = json.loads(em.group(1))
    by_uri = {}
    for key, uri in embedded.items():
        name = flat(key)
        (A / name).write_bytes(base64.b64decode(uri.split(',', 1)[1]))
        by_uri[uri] = name
    s = s.replace(em.group(0), '')
    inline_n = [0]

    def inline(uri):
        if uri in by_uri:
            return by_uri[uri]
        inline_n[0] += 1
        ext = {'image/webp': 'webp', 'image/png': 'png', 'image/jpeg': 'jpg', 'image/svg+xml': 'svg'}[uri[5:].split(';')[0]]
        name = f'v5__inline-{inline_n[0]}.{ext}'
        (A / name).write_bytes(base64.b64decode(uri.split(',', 1)[1]))
        by_uri[uri] = name
        return name

    style = re.search(r'<style>(.*?)</style>', s, flags=re.S).group(1)
    (A / 'ls5.css').write_text(style)
    body = s.split('<body data-film="print">', 1)[1]
    markup, rest = body.split('<script>window.LS_DATA', 1)
    markup = re.sub(r'src="(data:image/[^"]+)"', lambda m: "src=\"{{ '%s' | asset_url }}\"" % inline(m.group(1)), markup)
    script = re.search(r'</script><script>(.*)</script></body>', rest, flags=re.S).group(1)
    script = re.sub(r'src="(data:image/[^"]+)"', lambda m: "src=\"${LS.asset('%s')}\"" % inline(m.group(1)).replace('__', '/'), script)

    # text: from "demo" to the real store
    for old, new in [
        ('data-en="Demo only. Shipping and taxes are not calculated." data-el="Δοκιμή. Δεν υπολογίζονται μεταφορικά και φόροι.">Demo only. Shipping and taxes are not calculated.',
         'data-en="Shipping and taxes are calculated at checkout." data-el="Τα μεταφορικά και οι φόροι υπολογίζονται στο ταμείο.">Shipping and taxes are calculated at checkout.'),
        ('data-en="Preview checkout ↗" data-el="Δοκιμή ολοκλήρωσης ↗">Preview checkout ↗', 'data-en="Checkout ↗" data-el="Ταμείο ↗">Checkout ↗'),
        ('data-en="V5 concept · Shopify integration pending" data-el="Σχεδιασμός V5 · Εκκρεμεί η σύνδεση Shopify">V5 concept · Shopify integration pending',
         'data-en="Sample prices · Shopify store" data-el="Ενδεικτικές τιμές · Κατάστημα Shopify">Sample prices · Shopify store'),
    ]:
        markup = sub1(markup, old, new, 'solo text')

    # script: data, images and cart from Shopify
    script = sub1(script, "asset=p=>embedded['assets/'+p.replace(/\\.[^.]+$/,'.webp')]", 'asset=p=>LS.asset(p)', 'solo asset')
    script = sub1(script, "let cart=store.get('cart',[]);if(!Array.isArray(cart))cart=[];cart=cart.filter(x=>products.some(p=>p.id===x.id&&p.sizes.some(s=>s.size===x.size))&&Number.isInteger(x.qty)&&x.qty>0);",
                  "let cart=[];LS.cart.use(()=>products);LS.cart.on(()=>{cart=LS.cart.items();renderCart()});", 'solo cart init')
    script = resub(script, r"function add\(id,size\)\{.*?store\.set\('cart',cart\);renderCart\(\);(showToast\([^}]*\))\}",
                   r"function add(id,size){if(!LS.cart.add(id,size,1))return;\1}", 'solo add')
    script = sub1(script, "const i=Number(b.dataset.qty);cart[i].qty+=Number(b.dataset.delta);cart=cart.filter(x=>x.qty>0);store.set('cart',cart);renderCart()",
                  "const i=Number(b.dataset.qty);LS.cart.setQty(cart[i].id,cart[i].size,cart[i].qty+Number(b.dataset.delta))", 'solo qty')
    script = resub(script, r"\$\('#checkout'\)\.onclick=\(\)=>\{if\(!cart\.length\)return;.*?\)\};",
                   "$('#checkout').onclick=()=>{if(cart.length)LS.checkout()};", 'solo checkout')
    script = sub1(script, "renderHero();renderFrames();setFilm(store.get('film','print'));langUI();tick();setInterval(tick,15000);",
                  "renderHero();renderFrames();setFilm(store.get('film','print'));langUI();tick();setInterval(tick,15000);\n"
                  "LS.cart.sync().then(()=>{if(window.LS_OPEN_CART)$('#cartDialog').showModal()});\n"
                  "if(window.LS_PRODUCT)openProduct(window.LS_PRODUCT);\n"
                  "if(window.LS_SCROLL)requestAnimationFrame(()=>document.getElementById(window.LS_SCROLL)?.scrollIntoView());", 'solo init')
    if 'embedded' in script or 'data:image' in script:
        die('solo: embedded data left in script')
    (A / 'ls5.js').write_text(
        "window.LS_DATA = { ...window.LS_STATIC, products: { ...window.LS_STATIC.products, products: LS.merge(window.LS_STATIC.products.products) } };\n" + script)

    head = s.split('<head>', 1)[1].split('<style>', 1)[0]
    head = re.sub(r'<title>.*?</title>|<meta name="description"[^>]*>', '', head)
    layout = f"""<!doctype html>
<html lang="en">
<head>
{head.strip()}
<title>{{{{ page_title }}}}{{% unless page_title contains shop.name %}} · {{{{ shop.name }}}}{{% endunless %}}</title>
<meta name="description" content="{{{{ page_description | default: 'Lost Slice — Outside the Box. Independent goods from Peristeri.' | escape }}}}">
{{{{ 'ls5.css' | asset_url | stylesheet_tag }}}}
<script src="{{{{ 'ls-shopify.js' | asset_url }}}}"></script>
{{% render 'ls-data' %}}
{{{{ content_for_header }}}}
</head>
<body data-film="print">
{{{{ content_for_layout }}}}
</body>
</html>
"""
    (td / 'layout' / 'theme.liquid').write_text(layout)
    flags = ("{%- case template.name -%}\n"
             "{%- when 'product' -%}<script>window.LS_PRODUCT = {{ product.handle | json }};</script>\n"
             "{%- when 'collection', 'list-collections', 'search' -%}<script>window.LS_SCROLL = 'shop';</script>\n"
             "{%- when 'cart' -%}<script>window.LS_OPEN_CART = true;</script>\n"
             "{%- when 'page' -%}{% if template.suffix == 'night' %}<script>window.LS_SCROLL = 'journal';</script>{% endif %}\n"
             "{%- endcase -%}\n")
    (td / 'sections' / 'ls5-home.liquid').write_text(
        flags + markup.strip() + "\n<script src=\"{{ 'ls5.js' | asset_url }}\" defer></script>\n" + schema('Outside the Box'))
    for name in ('index', 'collection', 'list-collections', 'search', 'cart', 'product', 'page', 'page.night', '404'):
        template(td, name, 'ls5-home')
    return td, len(list(A.glob('*.webp')))


if __name__ == '__main__':
    OUT.mkdir(exist_ok=True)
    for v in THEMES:
        td, n = build_multi(v)
        size = sum(f.stat().st_size for f in td.rglob('*') if f.is_file())
        print(f'{td.name}: {n} images, {size / 1e6:.1f} MB')
    td, n = build_solo()
    size = sum(f.stat().st_size for f in td.rglob('*') if f.is_file())
    print(f'{td.name}: {n} images, {size / 1e6:.1f} MB')
