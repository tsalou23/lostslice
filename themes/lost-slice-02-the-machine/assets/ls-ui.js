/* Lost Slice · v2 The machine — the site is the 24/7 Smart Pizza Station. Every product sits in a numbered
   slot (A1–B4) behind glass; you tap a slot or key in its code, the red button drops it into the tray and
   on into the bag. Every photo is a two-colour riso print (assets/riso/, see shared/tools/grade_riso.py).
   Markup for header, menu, footer, card and the machine; logic lives in shared/js/core.js. */
(() => {
  Object.assign(LS_I18N.el, {
    'title.home': 'Lost Slice: merch από το μπαρ της Βεάκη', 'title.shop': 'Το drop · Lost Slice', 'title.night': 'Το 24ωρο του μηχανήματος · Lost Slice',
    'nav.shop': 'Το drop', 'nav.night': 'Το 24ωρο', 'nav.bar': 'Το μπαρ',
    'hero.h1': 'Το drop είναι στο μηχάνημα.',
    'hero.lead': 'Μπλουζάκια, φούτερ, ποτήρια και κουτιά πίτσας σε οκτώ κουτάκια, όπως στο μηχάνημα έξω από το μπαρ.',
    'hero.fact': 'Το μηχάνημα πίτσας δουλεύει 24 ώρες, 7 μέρες.',
    'hero.cta': 'Δες όλο το drop',
 'step.1': '1. Διάλεξε κουτάκι', 'step.2': '2. Διάλεξε μέγεθος', 'step.3': '3. Πάτα «Στο καλάθι»',
    'pp.slot': 'Κουτάκι', 'pp.size': 'Μέγεθος', 'pp.add': 'Στο καλάθι', 'pp.more': 'Όλες οι λεπτομέρειες', 'pp.pick': 'Πάτα ένα κουτάκι για να το δεις εδώ.',
    'tray.empty': 'Το καλάθι σου είναι άδειο.', 'tray.n': n => `Στο καλάθι: ${n} ${n === 1 ? 'κομμάτι' : 'κομμάτια'}`, 'tray.open': 'Δες το καλάθι',
    'vm.sign': 'Smart Pizza Station', 'vm.glass': 'Τα οκτώ κουτάκια του drop', 'vm.keys': 'Πληκτρολόγιο κωδικού',
    'vm.pick': 'Διάλεξε κωδικό', 'vm.clear': 'Σβήσιμο', 'vm.bad': 'Άδειο κουτάκι. Δοκίμασε A1 ως B4.',
    'vm.vend': 'Ρίξ’ το στο καλάθι', 'vm.view': 'Δες το κομμάτι', 'vm.tray': 'Παραλαβή',
    'vm.dropped': t => `Το «${t}» έπεσε στο καλάθι.`, 'vm.slot': (c, t, pr) => `${c}: ${t}, ${pr}`,
    'newin.h': 'Καινούργια στο μηχάνημα', 'newin.lede': 'Τέσσερα κουτάκια ξαναγέμισαν για το Drop 01.', 'newin.more': 'Όλα τα κουτάκια',
    'cats.h': 'Ανά κατηγορία',
    'art.h': 'Τα τέσσερα σχέδια', 'art.lede': 'Από το μηχάνημα και την ταμπέλα του μπαρ, πάνω στα ρούχα.',
    'night.h': 'Το 24ωρο του μηχανήματος', 'night.lede': 'Ένα ενδεικτικό 24ωρο, εμπνευσμένο από το μπαρ και το μηχάνημα πίτσας.',
    'night.open': 'Διάβασε όλο το 24ωρο', 'night.now': 'Τώρα',
    'visit.h': 'Βρες το μηχάνημα', 'visit.lede': 'Στέκεται έξω από το μπαρ και δεν κλείνει ποτέ. Το μπαρ ανοίγει το βράδυ.',
    'visit.dir': 'Δες την περιοχή', 'visit.map': 'Σκίτσο της οδού Βεάκη με το μπαρ, όχι υπό κλίμακα',
    'insta.h': '@lost.slice', 'insta.follow': 'Ακολούθησε το @lost.slice',
    'news.h': 'Μάθε πότε ξαναγεμίζει', 'news.lede': 'Ένα email όταν μπαίνει καινούργιο κομμάτι στο μηχάνημα ή όταν έχει πάρτι.',
    'shop.h': 'Το drop, κουτάκι κουτάκι', 'shop.lede': 'Οκτώ κουτάκια στο τζάμι. Πάτα ένα και θα ανοίξει δίπλα, με μεγέθη και κουμπί για το καλάθι.',
    add: 'Πρόσθεσε', added: 'Έπεσε',
    'p.add': 'Στο καλάθι', 'p.night': 'Στο 24ωρο', 'p.code': 'Κουτάκι',
    'p.raw': 'Αληθινά χρώματα', 'p.rawNote': 'Οι φωτογραφίες του site είναι τυπωμένες σε ρίζο. Πάτα για τα αληθινά χρώματα.',
    'n.h': 'Το 24ωρο του μηχανήματος', 'n.lede': 'Ένα ενδεικτικό ημερολόγιο: ποιος περνάει από τη Βεάκη κάθε ώρα και τι βγάζει από το μηχάνημα.',
    'n.jump': 'Μετάβαση σε ώρα', 'n.now': 'Τώρα', 'n.items': 'Βγήκαν', 'n.total': n => `${n} κομμάτια σε αυτή τη βάρδια`,
    'n.sample': 'Ενδεικτικό ημερολόγιο. Οι ώρες του μπαρ είναι δοκιμαστικές, το μηχάνημα 24/7 είναι αληθινό.',
    'n.clock': 'Ώρα Αθήνας', 'n.receipt': 'Απόδειξη 24ώρου',
    'foot.about': 'Μπαρ και Smart Pizza Station 24/7 στη Βεάκη, στο Περιστέρι. Αυτό είναι το merch του.',
    'foot.mail': 'Γράψε μας',
    loadErr: 'Το μηχάνημα δεν φόρτωσε. Ανανέωσε τη σελίδα.',
  });
  Object.assign(LS_I18N.en, {
    'title.home': 'Lost Slice: merch from the bar on Veaki Street', 'title.shop': 'The drop · Lost Slice', 'title.night': 'The machine’s 24 hours · Lost Slice',
    'nav.shop': 'The drop', 'nav.night': 'The 24h log', 'nav.bar': 'The bar',
    'hero.h1': 'The drop is in the machine.',
    'hero.lead': 'Tees, hoodies, cups and pizza boxes in eight slots, like the machine outside the bar.',
    'hero.fact': 'The pizza machine runs 24 hours, 7 days.',
    'hero.cta': 'See the whole drop',
 'step.1': '1. Pick a slot', 'step.2': '2. Pick a size', 'step.3': '3. Press “Add to bag”',
    'pp.slot': 'Slot', 'pp.size': 'Size', 'pp.add': 'Add to bag', 'pp.more': 'All the details', 'pp.pick': 'Tap a slot to see it here.',
    'tray.empty': 'Your bag is empty.', 'tray.n': n => `In your bag: ${n} ${n === 1 ? 'piece' : 'pieces'}`, 'tray.open': 'Open the bag',
    'vm.sign': 'Smart Pizza Station', 'vm.glass': 'The eight slots of the drop', 'vm.keys': 'Code keypad',
    'vm.pick': 'Pick a code', 'vm.clear': 'Clear', 'vm.bad': 'Empty slot. Try A1 to B4.',
    'vm.vend': 'Drop it in the bag', 'vm.view': 'See the piece', 'vm.tray': 'Pick-up',
    'vm.dropped': t => `${t} dropped into your bag.`, 'vm.slot': (c, t, pr) => `${c}: ${t}, ${pr}`,
    'newin.h': 'New in the machine', 'newin.lede': 'Four slots restocked for Drop 01.', 'newin.more': 'Every slot',
    'cats.h': 'By category',
    'art.h': 'The four drawings', 'art.lede': 'Off the machine and the bar’s sign, onto the clothes.',
    'night.h': 'The machine’s 24 hours', 'night.lede': 'An imagined 24-hour log, inspired by the bar and its always-open pizza machine.',
    'night.open': 'Read the whole 24 hours', 'night.now': 'Now',
    'visit.h': 'Find the machine', 'visit.lede': 'It stands outside the bar and never closes. The bar opens at night.',
    'visit.dir': 'See the area', 'visit.map': 'Sketch of Veaki Street with the bar, not to scale',
    'insta.h': '@lost.slice', 'insta.follow': 'Follow @lost.slice',
    'news.h': 'Hear when it restocks', 'news.lede': 'One email when a new piece goes into the machine, or there is a party.',
    'shop.h': 'The drop, slot by slot', 'shop.lede': 'Eight slots behind the glass. Tap one and it opens beside them, with sizes and an add-to-bag button.',
    add: 'Add', added: 'Dropped',
    'p.add': 'Add to bag', 'p.night': 'In the 24h log', 'p.code': 'Slot',
    'p.raw': 'True colour', 'p.rawNote': 'Photos on this site are riso prints. Press for the true colours.',
    'n.h': 'The machine’s 24 hours', 'n.lede': 'A sample log: who comes by Veaki Street each hour, and what they take out of the machine.',
    'n.jump': 'Jump to an hour', 'n.now': 'Now', 'n.items': 'Out of the machine', 'n.total': n => `${n} pieces this shift`,
    'n.sample': 'A sample log. Bar times are sample data; the 24/7 machine is real.',
    'n.clock': 'Athens time', 'n.receipt': '24-hour receipt',
    'foot.about': 'A bar and 24/7 Smart Pizza Station on Veaki Street, Peristeri. This is its merch.',
    'foot.mail': 'Write to us',
    loadErr: 'The machine did not load. Refresh the page.',
  });

  // every picture is a riso print; the product page can still show the original
  F.img = p => LS.asset('riso/' + p);
  F.raw = p => LS.asset('' + p);

  // slot codes: two rows of four behind the glass
  F.code = p => { const i = F.data.products.indexOf(p); return 'AB'[i >> 2] + ((i % 4) + 1); };
  F.byCode = c => F.data.products.find(p => F.code(p) === c);

  const NAV = [['nav.shop', 'shop.html', 'shop'], ['nav.night', 'night.html', 'night'], ['nav.bar', 'index.html#visit', 'visit']];
  const cur = (page, id) => (page === id ? ' aria-current="page"' : '');
  const langSwitch = full => `<div class="lang" role="group" data-i18n-aria="lang">
      <button type="button" data-lang="el" aria-pressed="true">${full ? 'Ελληνικά' : 'ΕΛ'}</button>
      <button type="button" data-lang="en" aria-pressed="false">${full ? 'English' : 'EN'}</button>
    </div>`;

  F.ui = {
    menuBreak: 1025,
    // street and district only: the house number stays off the page
    adaptData: d => { d.shop.address.street = d.shop.address.streetNoNumber; },

    header: page => `<div class="nav__bar wrap">
      <a class="brand" href="index.html" data-i18n-aria="home"><img src="${LS.asset('crops/badge.png')}" alt="" width="44" height="44"><span class="brand__w">Lost Slice<small data-i18n="vm.sign"></small></span></a>
      <nav class="nav__links" data-i18n-aria="mainNav">${NAV.map(([k, h, id]) => `<a href="${h}"${cur(page, id)} data-i18n="${k}"></a>`).join('')}</nav>
      <div class="nav__end">
        ${langSwitch(false)}
        <button class="bag" type="button" aria-haspopup="dialog" aria-controls="cart">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h16l-1.4 11H5.4z"/><path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9"/></svg>
          <span class="count">0</span>
        </button>
        <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" data-i18n-aria="menuOpen">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path class="l1" d="M4 8.5h16"/><path class="l2" d="M4 15.5h16"/></svg>
        </button>
      </div>
    </div>`,

    mobileMenu: page => `<nav data-i18n-aria="mobileNav">
        ${[['nav.home', 'index.html', 'home'], ...NAV].map(([k, h, id]) => `<a href="${h}"${cur(page, id)} data-i18n="${k}"></a>`).join('')}
      </nav>
      <div class="menu__foot">
        <p><span data-loc-address></span><br><span data-i18n="visit.machine"></span>: <span data-loc-machine></span></p>
        ${langSwitch(true)}
      </div>`,

    footer: () => {
      const s = F.data.shop;
      return `<div class="foot wrap">
        <div class="foot__brand"><img src="${LS.asset('riso/crops/mascot.png')}" alt="" width="120" height="120" loading="lazy"><p data-i18n="foot.about"></p></div>
        <ul class="foot__links">
          <li><a href="shop.html" data-i18n="nav.shop"></a></li>
          <li><a href="night.html" data-i18n="nav.night"></a></li>
          <li><a href="index.html#visit" data-i18n="nav.bar"></a></li>
          <li><a href="${s.instagram}" rel="noopener">Instagram</a></li>
          <li><a href="mailto:${s.email}" data-i18n="foot.mail"></a></li>
        </ul>
        <p class="foot__addr"><a href="https://www.openstreetmap.org/search?query=${encodeURIComponent('Βεάκη, Περιστέρι')}" rel="noopener" data-loc-address></a><br><span data-i18n="visit.machine"></span>: <span data-loc-machine></span><br><span data-loc-hours data-assumed></span></p>
        <p class="foot__sample" data-i18n="foot.sample"></p>
      </div>
      <p class="foot__word" aria-hidden="true">Lost Slice</p>`;
    },

    // a product card is a slot: glass, a coil, the code and the price tag
    card: (p, opts = {}) => {
      if (document.body.dataset.cards === 'slots') return F.ui.slot(p);
      const art = p.images[0].kind === 'artwork';
      const label = F.addLabel(p);
      return `<article class="card${opts.cls ? ' ' + opts.cls : ''}" data-reveal>
        <a class="card__link" href="product.html?id=${p.id}">
          <span class="card__glass${art ? ' is-art' : ''}"><img src="${F.img(p.thumb)}" alt="" loading="lazy" width="640" height="640"><span class="coil" aria-hidden="true"></span></span>
          <span class="card__tag"><span class="card__code">${F.code(p)}</span><span class="card__price" data-assumed>${p.sizes.length > 1 ? F.t('from') + ' ' : ''}${F.money(p.from)}</span></span>
          <span class="card__name">${F.esc(F.loc(p.title))}</span>
          <span class="card__meta">${F.esc(F.loc(p.colour))}${p.isNew ? ` · <b>${F.t('newTag')}</b>` : ''}${art ? ` · ${F.t('artTag')}` : ''}</span>
        </a>
        <button type="button" class="card__add" data-add="${p.id}" data-label="${label}" aria-label="${F.esc(`${F.addLabel(p)}: ${F.loc(p.title)}`)}">${label}</button>
      </article>`;
    },
  };

  /* ---------- the machine: slots behind glass, a product panel, the tray ----------
     A slot is a button that opens its piece in the panel. The panel says everything in words:
     the slot, the piece, the price, the size, one red button "Add to bag", and a link to the full page.
     On wide screens the panel stands beside the glass; on narrow ones it slides up as a sheet. */
  F.sel = null;
  F.ui.slot = p => `<button type="button" class="slot" data-open="${p.id}" aria-pressed="${p.id === F.sel}" aria-controls="pp">
      <span class="slot__img${p.images[0].kind === 'artwork' ? ' is-art' : ''}"><img src="${F.img(p.thumb)}" alt="" width="320" height="320" loading="lazy"></span>
      <span class="coil" aria-hidden="true"></span>
      <span class="slot__tag"><span class="slot__row"><b>${F.code(p)}</b><span data-assumed>${p.sizes.length > 1 ? F.t('from') + ' ' : ''}${F.money(p.from)}</span></span><span class="slot__name">${F.esc(F.loc(p.title))}</span></span>
    </button>`;

  let ppSize = null, lastSlot = null;
  const narrow = () => matchMedia('(max-width: 1024px)').matches;
  const priceOf = p => (p.sizes.find(x => x.size === ppSize) || p.sizes[0]).price;
  F.panel = (id, { focus = false } = {}) => {
    const host = document.getElementById('pp'); if (!host) return;
    const p = F.product(id); if (!p) return;
    if (F.sel !== id) ppSize = p.sizes.length === 1 ? p.sizes[0].size : null;
    F.sel = id;
    document.querySelectorAll('.slot').forEach(s => s.setAttribute('aria-pressed', String(s.dataset.open === id)));
    const multi = p.sizes.length > 1;
    host.innerHTML = `
      <div class="pp__top"><p class="pp__code">${F.t('pp.slot')} <b>${F.code(p)}</b></p><button type="button" class="pp__close" data-pp-close aria-label="${F.esc(F.t('close'))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>
      <div class="pp__img${p.images[0].kind === 'artwork' ? ' is-art' : ''}"><img id="pp-img" src="${F.img(p.images[0].src)}" alt="${F.esc(F.loc(p.title))}"></div>
      <h2 class="pp__name" id="pp-h" tabindex="-1">${F.esc(F.loc(p.title))}</h2>
      <p class="pp__meta">${F.esc(F.loc(p.colour))}${p.images[0].kind === 'artwork' ? ` · ${F.t('p.artNote')}` : ''}</p>
      ${multi ? `<fieldset class="pp__sizes sizes"><legend>${F.t('pp.size')}</legend><div class="sizes__opts">${p.sizes.map(z => `<label><input type="radio" name="pp-size" value="${F.esc(z.size)}"${z.size === ppSize ? ' checked' : ''}><span>${F.esc(z.size)}</span></label>`).join('')}</div></fieldset>`
        : `<p class="pp__one">${F.t('pp.size')}: ${F.t('one')}</p>`}
      <button type="button" class="vm__pizza" data-vend${ppSize ? '' : ' disabled'}><span class="vm__pizza-w">${F.t('pp.add')}</span><span id="pp-price" data-assumed>${F.money(priceOf(p))}${multi ? ' · ' + (ppSize ? F.esc(ppSize) : F.t('chooseSize')) : ''}</span></button>
      <a class="link link--arrow pp__more" href="product.html?id=${p.id}"><span>${F.t('pp.more')}</span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 8h11M9 4l4 4-4 4"/></svg></a>`;
    step(multi && !ppSize ? 2 : 3);
    if (narrow() && focus) { host.classList.add('open'); host.setAttribute('role','dialog'); host.setAttribute('aria-modal','true'); document.body.classList.add('pp-open'); }
    if (focus && narrow()) requestAnimationFrame(() => document.getElementById('pp-h').focus());
  };
  const closePanel = () => {
    const host = document.getElementById('pp'); if (!host?.classList.contains('open')) return;
    host.classList.remove('open'); host.setAttribute('role','region'); host.removeAttribute('aria-modal'); document.body.classList.remove('pp-open');
    lastSlot?.focus();
  };
  const step = n => document.querySelectorAll('.steps li').forEach((li, i) => { li.classList.toggle('is-on', i + 1 === n); li.classList.toggle('is-done', i + 1 < n); });
  const trayMsg = () => document.querySelectorAll('[data-tray]').forEach(el => { const n = F.cart.count(); el.textContent = n ? F.t('tray.n', n) : F.t('tray.empty'); });

  document.addEventListener('click', e => {
    const s = e.target.closest('.slot[data-open]');
    if (s) { lastSlot = s; F.panel(s.dataset.open, { focus: true }); return; }
    if (e.target.closest('[data-pp-close]') || (e.target === document.body && document.body.classList.contains('pp-open'))) { closePanel(); return; }
    if (e.target.closest('.bag') && document.body.classList.contains('pp-open')) closePanel();
    if (e.target.closest('[data-open-cart]')) { closePanel(); F.openCart(); return; }
    if (e.target.closest('[data-vend]')) {
      const p = F.product(F.sel); if (!p || !ppSize) return;
      F.dispense(document.getElementById('pp-img'), narrow() ? null : document.getElementById('vm-flap'));
      F.cart.add(p.id, ppSize);
      F.toast(F.t('vm.dropped', F.loc(p.title)));
      step(4);
    }
  });
  document.addEventListener('change', e => {
    if (e.target.name !== 'pp-size') return;
    ppSize = e.target.value; const p = F.product(F.sel);
    document.getElementById('pp-price').textContent = `${F.money(priceOf(p))} · ${ppSize}`;
    document.querySelector('[data-vend]').disabled = false; step(3);
  });
  addEventListener('keydown', e => {
    const host = document.getElementById('pp'); if (!host?.classList.contains('open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closePanel(); }
    if (e.key === 'Tab') {
      const items = [...host.querySelectorAll('button:not(:disabled),a[href],input:not(:disabled)')].filter(x=>x.getClientRects().length);
      if (!items.length) return;
      const first=items[0],last=items.at(-1), active=document.activeElement;
      if (!host.contains(active) || (e.shiftKey && (active===first || active.id==='pp-h')) || (!e.shiftKey && active===last)) { e.preventDefault(); (e.shiftKey?last:first).focus(); }
    }
  });
  matchMedia('(max-width: 1024px)').addEventListener('change',()=>closePanel());

  F.machine = root => {
    const draw = () => {
      root.innerHTML = `
        <div class="cabinet-crown"><div class="crown-logo"><img src="${LS.asset('crops/badge.png')}" alt=""><span>LOST SLICE</span></div><span class="crown-label">SMART MERCH STATION<br>PERISTERI / 01</span><b>24/7</b></div>
        <ol class="steps"><li>${F.t('step.1')}</li><li>${F.t('step.2')}</li><li>${F.t('step.3')}</li></ol>
        <div class="vm__body">
          <div class="vm__glass" role="group" aria-label="${F.esc(F.t('vm.glass'))}">${F.data.products.map(F.ui.slot).join('')}</div>
          <div class="pp" id="pp" role="region" aria-labelledby="pp-h"></div>
        </div>
        <div class="vm__tray"><span class="vm__tray-k">${F.t('vm.tray')}</span><span class="vm__flap" id="vm-flap" aria-hidden="true"></span><span class="vm__tray-msg" data-tray></span><button type="button" class="btn btn--light" data-open-cart>${F.t('tray.open')}</button></div>`;
      F.panel(F.sel || F.data.products[0].id);
      document.getElementById('pp').classList.remove('open'); document.body.classList.remove('pp-open');
      step(F.sel && ppSize ? 3 : 2); trayMsg();
    };
    draw();
    F.on('lang', draw);
  };
  F.on('cart', trayMsg); F.on('lang', trayMsg);

  /* ---------- the dispense: the piece drops off its coil, into the tray, then on into the bag ---------- */
  F.dispense = (img, tray) => {
    const bag = [...document.querySelectorAll('.bag')].find(b => b.offsetParent);
    const bump = () => bag && bag.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.25)' }, { transform: 'scale(1)' }], { duration: 380, easing: 'cubic-bezier(.34,1.56,.64,1)' });
    if (!img || matchMedia('(prefers-reduced-motion: reduce)').matches || !img.animate) { bump(); return; }
    const r = img.getBoundingClientRect(), size = Math.min(r.width, r.height);
    const ghost = img.cloneNode(); ghost.className = 'ghost'; ghost.removeAttribute('loading');
    Object.assign(ghost.style, { left: r.left + (r.width - size) / 2 + 'px', top: r.top + (r.height - size) / 2 + 'px', width: size + 'px', height: size + 'px' });
    document.body.appendChild(ghost);
    const t = tray ? tray.getBoundingClientRect() : { left: r.left, top: r.bottom + 120, width: size, height: 20 };
    const dropY = Math.max(60, t.top + t.height / 2 - (r.top + r.height / 2));
    const dropX = (t.left + t.width / 2) - (r.left + r.width / 2);
    const b = bag ? bag.getBoundingClientRect() : { left: innerWidth - 40, top: 20, width: 20, height: 20 };
    const bx = (b.left + b.width / 2) - (r.left + r.width / 2), by = (b.top + b.height / 2) - (r.top + r.height / 2);
    const fall = ghost.animate([
      { transform: 'translate(0,0) rotate(0)' },
      { transform: 'translate(0,6px) rotate(-4deg)', offset: 0.12 },            // the coil turns and lets go
      { transform: `translate(${dropX}px,${dropY}px) rotate(7deg) scale(.7)`, offset: 0.55, easing: 'cubic-bezier(.5,0,.9,.4)' },
      { transform: `translate(${dropX}px,${dropY - 14}px) rotate(3deg) scale(.66)`, offset: 0.64 },   // a bounce in the tray
      { transform: `translate(${dropX}px,${dropY}px) rotate(5deg) scale(.66)`, offset: 0.72 },
      { transform: `translate(${bx}px,${by}px) rotate(0) scale(.12)`, opacity: 0.4 },
    ], { duration: 1250, easing: 'cubic-bezier(.4,0,.2,1)' });
    if (tray) setTimeout(() => tray.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(55deg)' }, { transform: 'rotateX(0)' }], { duration: 420 }), 600);
    fall.onfinish = () => { ghost.remove(); bump(); };
  };

  // every other add button (cards, the product page) also drops its picture into the bag
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-add], #add'); if (!b || b.disabled || (b.dataset.add && F.product(b.dataset.add)?.sizes.length > 1)) return;
    const img = b.closest('.card')?.querySelector('img') || (b.id === 'add' ? document.getElementById('stage-img') : null);
    F.dispense(img, null);
  }, true);
})();

// product page: the slot code beside the category, and the coil under the stage
document.addEventListener('DOMContentLoaded', () => {
  const pdp = document.getElementById('pdp'); if (!pdp) return;
  new MutationObserver(() => {
    if (!F.data) return;
    const p = F.product(new URLSearchParams(location.search).get('id')) || F.data.products[0];
    const cat = pdp.querySelector('.buy__cat');
    if (cat && !cat.querySelector('.buy__code')) cat.insertAdjacentHTML('afterbegin', `<span class="buy__code"><span class="sr">${F.t('p.code')} </span>${F.code(p)}</span>`);
    const st = pdp.querySelector('.stage');
    if (st && !st.querySelector('.coil')) st.insertAdjacentHTML('beforeend', '<span class="coil" aria-hidden="true"></span>');
  }).observe(pdp, { childList: true });
});

// Overhaul edition copy
Object.assign(LS_I18N.el, {"hero.h1": "Διάλεξε το κομμάτι σου.", "hero.lead": "Οκτώ κομμάτια από το Lost Slice. Διάλεξε θέση, μέγεθος και βάλε το στο καλάθι."});
Object.assign(LS_I18N.en, {"hero.h1": "Pick your slice.", "hero.lead": "Eight pieces from Lost Slice. Pick a slot, choose your size and add it to your bag."});
