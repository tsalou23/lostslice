/* Lost Slice — shared runtime (from the pitch template): language, data, cart, drawer, menu, reveal, night clock.
   Each version sets F.ui = { header(page), mobileMenu(page), footer(), card(p, opts), cartLines(lines, sub) } in its own ui.js
   before a page script calls F.boot({ page }). */
(() => {
  const T = window.LS_I18N;
  const DATA = '../shared/data/';
  const ASSETS = '../assets/';
  const CART_KEY = 'lostslice-cart', LANG_KEY = 'lostslice-lang';
  const listeners = { lang: [], cart: [], tick: [] };

  const F = window.F = {
    lang: 'el', data: null, ui: window.F?.ui || {},
    on(ev, fn) { listeners[ev].push(fn); },
    emit(ev) { listeners[ev].forEach(fn => fn()); },
    t(key, ...args) { const v = T[F.lang][key] ?? T.el[key] ?? key; return typeof v === 'function' ? v(...args) : v; },
    loc(obj) { return obj ? (obj[F.lang] ?? obj.el ?? obj.en) : ''; },
    money(n) { return `€${Number(n).toLocaleString(T[F.lang].locale, { minimumFractionDigits: n % 1 ? 2 : 0 })}`; },
    img(p) { return ASSETS + p; },
    esc(s) { return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); },
    product(id) { return F.data.products.find(p => p.id === id); },
    art(id) { return F.data.artwork.find(a => a.id === id); },
    category(id) { return F.data.categories.find(c => c.id === id); },
    catName(c) { return c ? c[F.lang] : ''; },
    sizeLabel(s) { return s === 'one' ? F.t('one') : s; },
  };

  try { const saved = localStorage.getItem(LANG_KEY); if (saved === 'en' || saved === 'el') F.lang = saved; } catch (e) {}

  async function loadData() {
    const names = ['products', 'artwork', 'night', 'shop', 'instagram'];
    const [p, a, n, s, i] = await Promise.all(names.map(x => fetch(`${DATA}${x}.json`).then(r => { if (!r.ok) throw new Error(x); return r.json(); })));
    F.data = { products: p.products, categories: p.categories, artwork: a.artwork, night: n.scenes, shop: s, instagram: i.posts };
  }

  /* ---------- Athens clock and the night scene for an hour ---------- */
  const hm = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Athens', hour: '2-digit', minute: '2-digit', hour12: false });
  F.athensNow = () => hm.format(new Date()).replace(/^24/, '00');
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  F.sceneAt = (time = F.athensNow()) => {
    const m = mins(time);
    return F.data.night.find(s => { const a = mins(s.start), b = mins(s.end); return a < b ? m >= a && m < b : m >= a || m < b; }) || F.data.night[0];
  };
  F.sceneFor = pid => F.data.night.find(s => s.products.includes(pid));
  F.hoursText = () => F.data.shop.hours.bar.map(h => `${F.loc(h.days)} ${h.open ? `${h.open}–${h.close}` : F.t('visit.closed')}`);

  /* ---------- static copy ---------- */
  function applyCopy(root = document) {
    root.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = F.t(el.dataset.i18n); });
    root.querySelectorAll('[data-i18n-html]').forEach(el => { el.innerHTML = F.t(el.dataset.i18nHtml); });
    root.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', F.t(el.dataset.i18nAria)); });
    root.querySelectorAll('[data-i18n-ph]').forEach(el => { el.setAttribute('placeholder', F.t(el.dataset.i18nPh)); });
    root.querySelectorAll('[data-i18n-alt]').forEach(el => { el.alt = F.t(el.dataset.i18nAlt); });
  }
  F.applyCopy = applyCopy;

  function setLang(l) {
    F.lang = l;
    document.documentElement.lang = l;
    try { localStorage.setItem(LANG_KEY, l); } catch (e) {}
    document.querySelectorAll('[data-lang]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.lang === l)));
    applyCopy();
    updateBag();
    renderCart();
    F.emit('lang');
  }
  F.setLang = setLang;

  /* ---------- cart ---------- */
  const cart = {
    read() { try {
      const stored = JSON.parse(localStorage.getItem(CART_KEY));
      if (!Array.isArray(stored)) return [];
      return stored.filter(i => i && typeof i.id === 'string' && typeof i.size === 'string' && Number.isInteger(i.qty) && i.qty > 0 && (!F.data || F.product(i.id)?.sizes.some(s => s.size === i.size))).map(i => ({id:i.id,size:i.size,qty:Math.min(20,i.qty)}));
    } catch (e) { return []; } },
    write(items) { try { localStorage.setItem(CART_KEY, JSON.stringify(items)); } catch (e) {} F.emit('cart'); },
    add(id, size, qty = 1) {
      if (!F.product(id)?.sizes.some(s => s.size === size) || !Number.isInteger(qty) || qty < 1) return false;
      qty = Math.min(20, qty);
      const items = cart.read(); const hit = items.find(i => i.id === id && i.size === size);
      if (hit) hit.qty = Math.min(20, hit.qty + qty); else items.push({ id, size, qty });
      cart.write(items);
    },
    setQty(id, size, qty) { cart.write(cart.read().map(i => (i.id === id && i.size === size ? { ...i, qty: Math.min(20, qty) } : i)).filter(i => i.qty > 0)); },
    lines() {
      return cart.read().map(i => { const p = F.product(i.id); if (!p) return null; const s = p.sizes.find(x => x.size === i.size) || p.sizes[0]; return { ...i, p, unit: s.price, total: s.price * i.qty }; }).filter(Boolean);
    },
    count() { return cart.read().reduce((n, i) => n + i.qty, 0); },
  };
  F.cart = cart;

  function updateBag() {
    const n = cart.count();
    document.querySelectorAll('.bag .count').forEach(el => { el.textContent = n; });
    document.querySelectorAll('.bag').forEach(el => el.setAttribute('aria-label', F.t('bagAria', n)));
  }

  function renderCart() {
    const body = document.getElementById('cart-body'); if (!body || !F.data) return;
    const lines = cart.lines();
    if (!lines.length) {
      body.innerHTML = `<div class="cart-empty"><p>${F.t('cart.empty')}</p><a class="btn" href="shop.html">${F.t('cart.browse')}</a></div>`;
      return;
    }
    const sub = lines.reduce((n, l) => n + l.total, 0);
    body.innerHTML = `<ul class="cart-lines">${lines.map(l => `
      <li class="cart-line" data-id="${l.id}" data-size="${F.esc(l.size)}">
        <a href="product.html?id=${l.id}" class="cl-img" tabindex="-1" aria-hidden="true"><img src="${F.img(l.p.thumb)}" alt="" width="80" height="80"></a>
        <div class="cl-info">
          <a href="product.html?id=${l.id}" class="cl-title">${F.esc(F.loc(l.p.title))}</a>
          <p class="cl-meta">${F.esc(F.sizeLabel(l.size))} · ${F.money(l.unit)}</p>
          <div class="qty" role="group" aria-label="${F.t('cart.qty')}">
            <button type="button" data-q="-1" aria-label="${F.t('p.dec')}">−</button>
            <output aria-live="polite">${l.qty}</output>
            <button type="button" data-q="1" aria-label="${F.t('p.inc')}"${l.qty >= 20 ? ' disabled' : ''}>+</button>
          </div>
        </div>
        <div class="cl-end"><p class="cl-total">${F.money(l.total)}</p><button type="button" class="cl-remove">${F.t('cart.remove')}</button></div>
      </li>`).join('')}</ul>
      <div class="cart-sum">
        <p class="cart-subtotal"><span>${F.t('cart.sub')}</span><b>${F.money(sub)}</b></p>
        <p class="cart-note">${F.t('cart.shipnote')}</p>
        <button type="button" class="btn btn-wide" aria-describedby="checkout-note" disabled>${F.t('cart.checkout')}</button>
        <p class="cart-note" id="checkout-note">${F.t('cart.checkoutNote')}</p>
      </div>`;
  }

  let lastFocus = null;
  function openCart() {
    const d = document.getElementById('cart'); lastFocus = document.activeElement;
    d.hidden = false; document.body.classList.add('cart-open');
    ['main', 'site-footer', 'site-header'].forEach(id => { const el = document.getElementById(id); if (el) el.inert = true; });
    requestAnimationFrame(() => requestAnimationFrame(() => d.classList.add('open')));
    d.querySelector('.cart-close').focus();
  }
  function closeCart() {
    const d = document.getElementById('cart'); d.classList.remove('open'); document.body.classList.remove('cart-open');
    ['main', 'site-footer', 'site-header'].forEach(id => { const el = document.getElementById(id); if (el) el.inert = false; });
    setTimeout(() => { if (!d.classList.contains('open')) d.hidden = true; }, 350);
    if (lastFocus) lastFocus.focus();
  }
  F.openCart = openCart;

  let toastTimer;
  F.toast = msg => {
    if (document.body.classList.contains('cart-open')) return;
    const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer); toastTimer = setTimeout(() => el.classList.remove('show'), 2600);
  };
  F.addToCart = (id, size, qty = 1) => {
    const p = F.product(id); if (!p) return false;
    if (!size && p.sizes.length > 1) { location.href = `product.html?id=${encodeURIComponent(id)}#pdp`; return false; }
    cart.add(id, size || p.sizes[0].size, qty);
    F.toast(F.t('cart.added', F.loc(p.title))); return true;
  };
  F.addLabel = p => F.t(p.sizes.length > 1 ? 'chooseSize' : 'add');

  /* ---------- scroll reveal (IntersectionObserver; hidden state only under html.rv) ---------- */
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }) : null;
  F.reveal = (root = document) => root.querySelectorAll('[data-reveal]:not(.in)').forEach((el, i) => {
    el.style.setProperty('--ri', i % 4);
    if (io) io.observe(el); else el.classList.add('in');
  });

  /* ---------- boot ---------- */
  F.boot = async ({ page }) => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('rv');
    document.documentElement.lang = F.lang;
    document.body.insertAdjacentHTML('beforeend', `
      <div class="menu" id="mobile-menu" hidden></div>
      <aside class="drawer" id="cart" role="dialog" aria-modal="true" aria-labelledby="cart-h" hidden>
        <div class="drawer-panel">
          <div class="drawer-head"><h2 id="cart-h" data-i18n="cart.h"></h2>
            <button type="button" class="cart-close" data-i18n-aria="close"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
          <div class="drawer-body" id="cart-body"></div>
        </div>
      </aside>
      <div class="toast" id="toast" role="status" aria-live="polite"></div>`);
    document.getElementById('site-header').innerHTML = F.ui.header(page);
    document.getElementById('mobile-menu').innerHTML = F.ui.mobileMenu(page);
    try { await loadData(); } catch (err) {
      document.getElementById('main').insertAdjacentHTML('afterbegin', `<p class="load-error" role="alert">${F.t('loadErr')}</p>`);
      applyCopy(); throw err;
    }
    if (F.ui.adaptData) F.ui.adaptData(F.data);   // a version may trim what it shows (v2: no house number)
    const foot = document.getElementById('site-footer'); if (foot) { foot.innerHTML = F.ui.footer(); foot.insertAdjacentHTML('beforeend', `<div class="pitch-return"><a href="../index.html" data-i18n="pitchBack"></a><span>LOST SLICE / DESIGN PREVIEW</span></div>`); }

    document.addEventListener('click', e => {
      const lb = e.target.closest('[data-lang]'); if (lb) setLang(lb.dataset.lang);
      if (e.target.closest('.bag')) openCart();
      const add = e.target.closest('[data-add]');
      if (add && F.addToCart(add.dataset.add)) { add.textContent = F.t('added'); setTimeout(() => { add.textContent = add.dataset.label; }, 1600); }
    });
    const drawer = document.getElementById('cart');
    drawer.addEventListener('click', e => {
      if (e.target === drawer || e.target.closest('.cart-close')) return closeCart();
      const line = e.target.closest('.cart-line'); if (!line) return;
      const { id, size } = line.dataset; const cur = cart.read().find(i => i.id === id && i.size === size); if (!cur) return;
      const q = e.target.closest('[data-q]');
      if (q) { cart.setQty(id, size, cur.qty + Number(q.dataset.q)); const again = document.querySelector(`.cart-line[data-id="${id}"][data-size="${size}"] [data-q="${q.dataset.q}"]`); (again && !again.disabled ? again : document.querySelector('.cart-close')).focus(); }
      if (e.target.closest('.cl-remove')) { cart.setQty(id, size, 0); document.querySelector('.cart-close').focus(); }
    });
    addEventListener('keydown', e => {
      if (e.key !== 'Escape') return;
      if (!drawer.hidden) closeCart();
      else if (!document.getElementById('mobile-menu').hidden) setMenu(false);
    });
    drawer.addEventListener('keydown', e => {
      if (e.key !== 'Tab') return;
      const f = [...drawer.querySelectorAll('a[href], button:not([disabled]), input')].filter(el => el.offsetParent !== null && el.tabIndex !== -1);
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });
    F.on('cart', () => { updateBag(); renderCart(); });
    addEventListener('storage', e => { if (e.key === CART_KEY) F.emit('cart'); });

    const btn = document.querySelector('.menu-btn'), menu = document.getElementById('mobile-menu');
    let menuTimer;
    function setMenu(open) {
      clearTimeout(menuTimer);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', F.t(open ? 'menuClose' : 'menuOpen'));
      document.getElementById('site-header').classList.toggle('menu-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) { menu.hidden = false; requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('open'))); }
      else { menu.classList.remove('open'); menuTimer = setTimeout(() => { menu.hidden = true; }, 400); }
    }
    btn.addEventListener('click', () => setMenu(btn.getAttribute('aria-expanded') !== 'true'));
    new MutationObserver(() => {
      const open = !menu.hidden;
      ['main', 'site-footer'].forEach(id => { const el = document.getElementById(id); if (el) el.inert = open; });
      if (open) setTimeout(() => menu.querySelector('a, button')?.focus(), 60);
      else if (!document.activeElement || document.activeElement === document.body || menu.contains(document.activeElement)) btn.focus();
    }).observe(menu, { attributes: true, attributeFilter: ['hidden'] });
    menu.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });
    matchMedia(`(min-width: ${F.ui.menuBreak || 1025}px)`).addEventListener('change', e => { if (e.matches) setMenu(false); });
    F.on('lang', () => btn.setAttribute('aria-label', F.t(btn.getAttribute('aria-expanded') === 'true' ? 'menuClose' : 'menuOpen')));

    F.on('lang', () => {
      document.querySelectorAll('[data-loc-address]').forEach(el => { el.textContent = `${F.loc(F.data.shop.address.street)}, ${F.loc(F.data.shop.address.district)}`; });
      document.querySelectorAll('[data-loc-hours]').forEach(el => { el.textContent = F.hoursText().join(' · '); });
      document.querySelectorAll('[data-loc-machine]').forEach(el => { el.textContent = F.loc(F.data.shop.hours.machine); });
    });
    setLang(F.lang);
    F.on('lang', () => requestAnimationFrame(() => F.reveal()));
    // the clock moves: pages that show the time listen to 'tick'
    setInterval(() => F.emit('tick'), 20000);
  };
})();
