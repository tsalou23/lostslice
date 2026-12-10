/* Lost Slice · v1 Neon station — tech brutalism. Markup for header, menu, footer and product card;
   logic lives in shared/js/core.js. Every photo is served from assets/neon/ (one cyan grade, see shared/tools/grade_neon.py). */
(() => {
  // v1 voice: short, technical, signage
  Object.assign(LS_I18N.el, {
    'title.home': 'Lost Slice: merch από το μπαρ που δεν κλείνει', 'title.shop': 'Το drop · Lost Slice', 'title.night': 'Η Νύχτα · Lost Slice', 'title.product': 'Lost Slice',
    'hero.tag': 'Smart Pizza Station · 24/7 · Drop 01',
    'hero.h1': 'Δεν χαθήκαμε ποτέ.',
    'hero.lead': 'Μπλουζάκια, φούτερ, ποτήρια και κουτιά πίτσας από το Lost Slice στη Βεάκη. Οκτώ κομμάτια, ένα drop.',
    'hero.cam': 'Αρχείο 01 · Βεάκη 8', 'hero.live': 'Ώρα Αθήνας', 'hero.online': 'Smart Pizza Station · φωτογραφία',
    'hero.m1': 'Κομμάτια', 'hero.m2': 'Από', 'hero.m3': 'Μεγέθη', 'hero.m4': 'Ωράριο',
    'hero.p1': 'Μπλουζάκι Never Really Lost', 'hero.p2': 'Ποτήρια με λογότυπο, 4 τεμ.', 'hero.p3': 'Ροζ κουτί πίτσας Chef',
    dropLabel: 'Από το drop', ticker: 'Κυλιόμενο μήνυμα', pause: 'Παύση κίνησης', play: 'Συνέχεια κίνησης',
    altTee: 'Η πλάτη του λευκού μπλουζακιού με το We were never really lost, στο μπαρ',
    altCup: 'Ποτήρι Lost Slice που γεμίζει μπροστά σε νέον',
    altBox: 'Κουτί πίτσας με τη μασκότ του σεφ, στο πάτωμα',
    altVend: 'Το μηχάνημα πίτσας του Lost Slice, φωτισμένο τη νύχτα',
    'newin.lede': 'Τα τέσσερα καινούργια του Drop 01.', 'night.k': '24 ώρες', 'visit.k': 'Επίσκεψη',
    'p.raw': 'Αληθινά χρώματα', 'p.graded': 'Νέον', 'p.rawNote': 'Οι φωτογραφίες του site έχουν ένα κοινό φίλτρο. Πάτα για τα αληθινά χρώματα.',
    clock: 'Ώρα Αθήνας', 'insta.h': '@lost.slice',
  });
  Object.assign(LS_I18N.en, {
    'title.home': 'Lost Slice: merch from the bar that never closes', 'title.shop': 'The drop · Lost Slice', 'title.night': 'The Night · Lost Slice', 'title.product': 'Lost Slice',
    'hero.tag': 'Smart Pizza Station · 24/7 · Drop 01',
    'hero.h1': 'Never really lost.',
    'hero.lead': 'Tees, hoodies, cups and pizza boxes from Lost Slice on Veaki Street. Eight pieces, one drop.',
    'hero.cam': 'Archive 01 · Veaki 8', 'hero.live': 'Athens time', 'hero.online': 'Smart Pizza Station · photo',
    'hero.m1': 'Pieces', 'hero.m2': 'From', 'hero.m3': 'Sizes', 'hero.m4': 'Hours',
    'hero.p1': '“Never Really Lost” tee', 'hero.p2': 'Logo cups, set of 4', 'hero.p3': 'Pink Chef pizza box',
    dropLabel: 'From the drop', ticker: 'Scrolling message', pause: 'Pause motion', play: 'Resume motion',
    altTee: 'The back of the white tee, “We were never really lost”, worn at the bar',
    altCup: 'A Lost Slice cup being filled in front of a neon sign',
    altBox: 'A pizza box with the chef mascot, standing on the floor',
    altVend: 'The Lost Slice pizza vending machine, lit up at night',
    'newin.lede': 'The four new pieces in Drop 01.', 'night.k': '24 hours', 'visit.k': 'Visit',
    'p.raw': 'True colour', 'p.graded': 'Neon', 'p.rawNote': 'Photos on this site share one grade. Press for the true colours.',
    clock: 'Athens time', 'insta.h': '@lost.slice',
  });

  // one grade for every picture; the product page can still show the original
  F.img = p => LS.asset('neon/' + p);
  F.raw = p => LS.asset('' + p);

  const NAV = [['nav.shop', 'shop.html', 'shop'], ['nav.night', 'night.html', 'night'], ['nav.bar', 'index.html#visit', 'visit']];
  const cur = (page, id) => (page === id ? ' aria-current="page"' : '');
  const num = i => String(i + 1).padStart(2, '0');
  const langSwitch = full => `<div class="lang" role="group" data-i18n-aria="lang">
      <button type="button" data-lang="el" aria-pressed="true">${full ? 'Ελληνικά' : 'ΕΛ'}</button>
      <button type="button" data-lang="en" aria-pressed="false">${full ? 'English' : 'EN'}</button>
    </div>`;

  F.ui = {
    menuBreak: 1025,
    header: page => `<div class="nav__bar">
      <a class="brand" href="index.html" data-i18n-aria="home"><img src="${LS.asset('crops/badge.png')}" alt="" width="36" height="36"><span class="brand__w">Lost Slice</span><span class="brand__jp" lang="ja" aria-hidden="true">ロスト・スライス</span></a>
      <nav class="nav__links" data-i18n-aria="mainNav">${NAV.map(([k, h, id], i) => `<a href="${h}"${cur(page, id)}><span class="nav__n" aria-hidden="true">${num(i)}</span><span data-i18n="${k}"></span></a>`).join('')}</nav>
      <p class="nav__clock"><span class="sr" data-i18n="clock"></span><span aria-hidden="true">ATH</span> <time data-clock></time></p>
      ${langSwitch(false)}
      <button class="bag" type="button" aria-haspopup="dialog" aria-controls="cart">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 7h12l-1 10H5z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="miter"/><path d="M7.5 7V4.5h5V7" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>
        <span class="count">0</span>
      </button>
      <button class="menu-btn" type="button" aria-expanded="false" aria-controls="mobile-menu" data-i18n-aria="menuOpen">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path class="l1" d="M3 7h14" stroke="currentColor" stroke-width="2"/><path class="l2" d="M3 13h14" stroke="currentColor" stroke-width="2"/></svg>
      </button>
    </div>`,

    mobileMenu: page => `<nav data-i18n-aria="mobileNav">
        ${[['nav.home', 'index.html', 'home'], ...NAV].map(([k, h, id], i) => `<a href="${h}"${cur(page, id)}><span class="nav__n" aria-hidden="true">${num(i)}</span><span data-i18n="${k}"></span></a>`).join('')}
      </nav>
      <div class="menu__foot">
        <p><span data-loc-address></span><br><span data-loc-hours></span></p>
        ${langSwitch(true)}
      </div>`,

    footer: () => {
      const s = F.data.shop;
      return `<div class="foot">
        <div class="foot__cell foot__brand"><img src="${LS.asset('crops/badge.png')}" alt="" width="48" height="48"><p data-i18n="foot.about"></p></div>
        <ul class="foot__cell foot__links">
          <li><a href="shop.html" data-i18n="foot.shop"></a></li>
          <li><a href="night.html" data-i18n="nav.night"></a></li>
          <li><a href="index.html#visit" data-i18n="nav.bar"></a></li>
          <li><a href="${s.instagram}" rel="noopener" data-i18n="foot.ig"></a></li>
          <li><a href="mailto:${s.email}" data-i18n="foot.mail"></a></li>
        </ul>
        <p class="foot__cell foot__addr"><span data-loc-address></span><br><span data-loc-hours></span><br><span data-i18n="visit.machine"></span>: <span data-loc-machine></span></p>
        <p class="foot__sample" data-i18n="foot.sample"></p>
        <p class="foot__slogan" aria-hidden="true"><span>We were never really lost</span><span lang="ja">ピザ 24時間</span></p>
      </div>`;
    },

    card: (p, opts = {}) => {
      const art = p.images[0].kind === 'artwork';
      const label = F.addLabel(p);
      const i = F.data.products.indexOf(p);
      return `<article class="card${opts.cls ? ' ' + opts.cls : ''}" data-reveal>
        <a class="card__link" href="product.html?id=${p.id}">
          <span class="card__img${art ? ' is-art' : ''}"><img src="${F.img(p.thumb)}" alt="" loading="lazy" width="640" height="640"></span>
          <span class="card__meta"><span class="card__no">LS-${num(i)}</span><span class="card__tags">${p.isNew ? `<span class="pill pill--acid">${F.t('newTag')}</span>` : ''}${art ? `<span class="pill">${F.t('artTag')}</span>` : ''}</span></span>
          <span class="card__name">${F.esc(F.loc(p.title))}</span>
          <span class="card__row"><span class="card__colour">${F.esc(F.loc(p.colour))}</span><span class="card__price">${p.sizes.length > 1 ? F.t('from') + ' ' : ''}${F.money(p.from)}</span></span>
        </a>
        <button type="button" class="card__add" data-add="${p.id}" data-label="${label}" aria-label="${F.esc(`${F.addLabel(p)}: ${F.loc(p.title)}`)}">${label}</button>
      </article>`;
    },
  };

  // the header clock: Athens time, every 20 s
  const tick = () => document.querySelectorAll('[data-clock]').forEach(el => { el.textContent = F.athensNow(); });
  document.addEventListener('DOMContentLoaded', () => { tick(); setInterval(tick, 20000); });
  // ticker pause (WCAG 2.2.2)
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-ticker-toggle]'); if (!b) return;
    const paused = b.getAttribute('aria-pressed') !== 'true';
    b.setAttribute('aria-pressed', String(paused));
    document.querySelectorAll('.ticker').forEach(t => t.classList.toggle('is-paused', paused));
  });
})();

// Overhaul edition copy
Object.assign(LS_I18N.el, {"over.story": "Η νύχτα δεν τελειώνει εδώ.", "over.desc": "Από τη Βεάκη μέχρι το πρωί. Μια συλλογή από το μπαρ, για όσους μένουν λίγο ακόμα."});
Object.assign(LS_I18N.en, {"over.story": "The night doesn’t end here.", "over.desc": "From Veaki Street until sunrise. A collection from the bar, for the ones who stay a little longer."});
