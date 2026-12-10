/* Lost Slice → Shopify bridge, shared by all four themes.
   - LS.asset(path): original "assets/…" path → flat Shopify theme asset URL (images are served as .webp)
   - LS.merge(staticProducts): the bilingual catalogue from the pitch + live Shopify titles, sizes, prices, variant ids
   - LS.cart: the real Shopify cart (Ajax API), mapped back to { id, size, qty, key }
   - page links of the static pitch (index.html, shop.html, product.html?id=…, night.html) → Shopify routes */
(() => {
  const LS = window.LS = window.LS || {};
  LS.root = (window.Shopify && Shopify.routes && Shopify.routes.root) || '/';

  LS.asset = p => LS.base + String(p).replace(/^(\.\.\/)?assets\//, '').replace(/\//g, '__').replace(/\.(jpe?g|png)$/i, '.webp');

  LS.merge = list => {
    const live = window.LS_SHOP || [];
    if (!live.length) return list; // no products imported yet: show the designed catalogue so the page still renders
    return list.map(p => {
      const s = live.find(x => x.handle === p.id);
      if (!s || !s.variants.length) return null;
      const single = s.variants.length === 1 && s.variants[0].option1 === 'Default Title';
      const sizes = s.variants.map(v => ({ size: single ? 'one' : v.option1, price: v.price, variantId: v.id, available: v.available }));
      return { ...p, title: { ...p.title, en: s.title }, sizes, from: Math.min(...sizes.map(x => x.price)) };
    }).filter(Boolean);
  };

  /* ---------- links ---------- */
  const PAGES = { 'index.html': '', 'shop.html': 'collections/all', 'night.html': 'pages/night' };
  LS.route = href => {
    const m = /^(?:\.\/)?(index|shop|product|night)\.html(\?[^#]*)?(#.*)?$/.exec(href || '');
    if (!m) return null;
    const [, page, query = '', hash = ''] = m;
    if (page === 'product') {
      const id = new URLSearchParams(query).get('id');
      return keepPreview(id ? `${LS.root}products/${encodeURIComponent(id)}${hash}` : `${LS.root}collections/all`);
    }
    return keepPreview(LS.root + PAGES[page + '.html'] + query + hash);
  };
  /* Shopify keeps the previewed theme in one cookie per browser. When this theme is a preview (not the live one),
     every link in the store carries its own preview id, so four tabs can show four themes side by side. */
  const T = window.Shopify && Shopify.theme;
  const previewId = T && (T.role !== 'main' || new URLSearchParams(location.search).has('preview_theme_id')) ? T.id : null;
  const keepPreview = href => {
    if (!previewId || !href || !href.startsWith('/') || href.startsWith('//') || /preview_theme_id=|^\/(checkout|cart\/)/.test(href)) return href;
    const [path, hash = ''] = href.split('#');
    return `${path}${path.includes('?') ? '&' : '?'}preview_theme_id=${previewId}${hash ? '#' + hash : ''}`;
  };
  const fix = root => {
    if (root.nodeType !== 1) return;
    const list = root.matches && root.matches('a[href]') ? [root] : [];
    root.querySelectorAll && list.push(...root.querySelectorAll('a[href]'));
    list.forEach(a => {
      const h = a.getAttribute('href'), r = LS.route(h);
      const next = keepPreview(r !== null ? r : h);
      if (next !== h) a.setAttribute('href', next);
    });
  };
  new MutationObserver(ms => ms.forEach(m => {
    if (m.type === 'attributes') fix(m.target); else m.addedNodes.forEach(fix);
  })).observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['href'] });
  document.addEventListener('DOMContentLoaded', () => fix(document.documentElement));

  /* ---------- cart ---------- */
  const json = (url, body) => fetch(LS.root + url, body ? {
    method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body),
  } : { headers: { Accept: 'application/json' } }).then(r => r.json());
  let items = [], products = () => [];
  const listeners = [];
  LS.cart = {
    use(getProducts) { products = getProducts; },
    on(fn) { listeners.push(fn); },
    items() { return items.map(i => ({ ...i })); },
    variant(id, size) { const p = products().find(x => x.id === id); return p && p.sizes.find(s => s.size === size); },
    async sync(cart) {
      try { cart = cart && cart.items ? cart : await json('cart.js'); } catch (e) { return; }
      items = cart.items.map(i => {
        const p = products().find(x => x.sizes.some(s => s.variantId === i.variant_id));
        if (!p) return null;
        const s = p.sizes.find(x => x.variantId === i.variant_id);
        return { id: p.id, size: s.size, qty: i.quantity, key: i.key };
      }).filter(Boolean);
      listeners.forEach(fn => fn());
    },
    add(id, size, qty = 1) {
      const v = LS.cart.variant(id, size);
      if (!v || !v.variantId) { alert('This product is not in the Shopify store yet.'); return false; }
      const hit = items.find(i => i.id === id && i.size === size);
      if (hit) hit.qty += qty; else items.push({ id, size, qty, key: null });
      listeners.forEach(fn => fn());
      json('cart/add.js', { items: [{ id: v.variantId, quantity: qty }] }).finally(() => LS.cart.sync());
      return true;
    },
    setQty(id, size, qty) {
      const hit = items.find(i => i.id === id && i.size === size); if (!hit) return;
      qty = Math.max(0, Math.min(20, qty));
      hit.qty = qty; if (!qty) items = items.filter(i => i !== hit);
      listeners.forEach(fn => fn());
      const key = hit.key;
      (key ? json('cart/change.js', { id: key, quantity: qty }) : Promise.resolve()).then(c => LS.cart.sync(c)).catch(() => LS.cart.sync());
    },
  };
  LS.checkout = () => { location.href = LS.root + 'checkout'; };
})();
