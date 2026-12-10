/* Lost Slice · v3 Lookbook (high-end-visual-design, soft structuralism). A streetwear drop on white:
   full-bleed photographs of the bar in their own colours, tight black type, one pink.
   Markup for header, menu and footer; logic lives in shared/js/core.js. */
(() => {
  Object.assign(LS_I18N.el, {
    'title.home': 'Lost Slice · Drop 01: merch από το μπαρ που δεν κλείνει ποτέ',
    'nav.shop': 'Το drop', 'nav.night': 'Lookbook', 'nav.bar': 'Το μπαρ',
    'hero.k': 'Drop 01', 'hero.where': 'Βεάκη, Περιστέρι',
    'hero.h1small': 'Merch από το μπαρ που δεν κλείνει ποτέ.',
    'hero.lead': 'Μπλουζάκια, φούτερ, ποτήρια και κουτιά πίτσας, φτιαγμένα για όσους μένουν μέχρι το πρωί.',
    'hero.cta': 'Δες το drop', 'hero.find': 'Το lookbook', 'hero.pieces': '8 κομμάτια',
    'hero.look1': 'Δες το drop', 'hero.look2': 'Never Really Lost Tee', 'hero.look3': 'Round Badge Hoodie', 'look': 'Look', 'cart.short': 'Καλάθι',
    'title.shop': 'Το drop · Lost Slice', 'title.night': 'Lookbook: η νύχτα · Lost Slice',
    'newin.k': 'Drop 01', 'newin.h': 'Καινούργια', 'newin.lede': 'Τέσσερα κομμάτια για τη νύχτα και την επόμενη μέρα.',
    'band.line': 'We were never really lost',
    'cats.k': 'Κατηγορίες', 'art.k': 'Σχέδια', 'night.k': 'Τώρα στο μπαρ', 'night.h': 'Η σκηνή αυτή την ώρα',
    'night.lede': 'Το μηχάνημα δεν κλείνει, οπότε ούτε το drop. Κάθε ώρα της νύχτας έχει το δικό της look.',
    'night.open': 'Όλο το lookbook', 'visit.k': 'Επίσκεψη', 'insta.k': 'Instagram', 'news.k': 'Νέα',
    'n.k': 'Lookbook', 'n.h': 'Η νύχτα, look με look', 'n.lede': 'Από τις 20:00 ως το επόμενο βράδυ: έξι looks, ένα για κάθε κομμάτι της νύχτας, με ό,τι φοριέται και ό,τι πίνεται.',
    'n.go': 'Πήγαινε στο look τώρα', 'n.items': 'Σε αυτό το look', 'n.rail': 'Τα looks της νύχτας',
    'foot.k': 'Lost Slice', 'foot.slogan': 'We were never really lost',
  });
  Object.assign(LS_I18N.en, {
    'title.home': 'Lost Slice · Drop 01: merch from the bar that never closes',
    'nav.shop': 'The drop', 'nav.night': 'Lookbook', 'nav.bar': 'The bar',
    'hero.k': 'Drop 01', 'hero.where': 'Veaki Street, Peristeri',
    'hero.h1small': 'Merch from the bar that never closes.',
    'hero.lead': 'Tees, hoodies, cups and pizza boxes, made for the ones who stay till sunrise.',
    'hero.cta': 'Shop the drop', 'hero.find': 'The lookbook', 'hero.pieces': '8 pieces',
    'hero.look1': 'Explore the drop', 'hero.look2': 'Never Really Lost Tee', 'hero.look3': 'Round Badge Hoodie', 'look': 'Look', 'cart.short': 'Bag',
    'title.shop': 'The drop · Lost Slice', 'title.night': 'Lookbook: the night · Lost Slice',
    'newin.k': 'Drop 01', 'newin.h': 'New in', 'newin.lede': 'Four pieces for the night and the morning after.',
    'band.line': 'We were never really lost',
    'cats.k': 'Categories', 'art.k': 'Artwork', 'night.k': 'At the bar now', 'night.h': 'The scene this hour',
    'night.lede': 'The machine never closes, so neither does the drop. Every hour of the night has its own look.',
    'night.open': 'The whole lookbook', 'visit.k': 'Visit', 'insta.k': 'Instagram', 'news.k': 'News',
    'n.k': 'Lookbook', 'n.h': 'The night, look by look', 'n.lede': 'From 20:00 to the next evening: six looks, one for each part of the night, with what gets worn and what gets poured.',
    'n.go': 'Go to the look now', 'n.items': 'In this look', 'n.rail': 'The looks of the night',
    'foot.k': 'Lost Slice', 'foot.slogan': 'We were never really lost',
  });

  F.img = p => LS.asset('' + p);      // true colour: the photos as the bar posted them

  const NAV = [['nav.shop', 'shop.html', 'shop'], ['nav.night', 'night.html', 'night'], ['nav.bar', 'index.html#visit', 'visit']];
  const cur = (page, id) => (page === id ? ' aria-current="page"' : '');
  const langSwitch = () => `<div class="lang" role="group" data-i18n-aria="lang">
      <button type="button" data-lang="el" aria-pressed="true">ΕΛ</button>
      <button type="button" data-lang="en" aria-pressed="false">EN</button>
    </div>`;
  F.arrow = '<span class="cta__icon" aria-hidden="true"><svg viewBox="0 0 12 12"><path d="M3 9 9 3M4 3h5v5" fill="none" stroke="currentColor" stroke-width="1.3"/></svg></span>';

  F.ui = {
    menuBreak: 1025,
    adaptData: d => { d.shop.address.street = d.shop.address.streetNoNumber; },

    header: page => `<div class="bar">
      <a class="brand" href="index.html" data-i18n-aria="home">LOST SLICE</a>
      <nav class="bar__links" data-i18n-aria="mainNav">${NAV.map(([k, h, id]) => `<a href="${h}"${cur(page, id)} data-i18n="${k}"></a>`).join('')}</nav>
      <div class="bar__end">
        ${langSwitch()}
        <button class="bag" type="button" aria-haspopup="dialog" aria-controls="cart"><span data-i18n="cart.short">Bag</span><span class="count">0</span></button>
        <button class="menu-btn burger" type="button" aria-expanded="false" aria-controls="mobile-menu" data-i18n-aria="menuOpen"><span></span><span></span></button>
      </div>
    </div>`,

    mobileMenu: page => `<nav data-i18n-aria="mobileNav">
        ${[['nav.home', 'index.html', 'home'], ...NAV].map(([k, h, id], i) => `<a href="${h}"${cur(page, id)} style="--d:${i}"><span data-i18n="${k}"></span></a>`).join('')}
      </nav>
      <div class="menu__foot" style="--d:4"><p data-loc-address></p>${langSwitch()}</div>`,

    footer: () => {
      const s = F.data.shop;
      return `<div class="wrap foot">
        <p class="foot__word" aria-hidden="true">LOST SLICE</p>
        <div class="foot__cols">
          <div><p class="foot__about" data-i18n="foot.about"></p></div>
          <ul class="foot__links">
            <li><a href="shop.html" data-i18n="nav.shop"></a></li>
            <li><a href="night.html" data-i18n="nav.night"></a></li>
            <li><a href="index.html#visit" data-i18n="nav.bar"></a></li>
            <li><a href="${s.instagram}" rel="noopener">Instagram</a></li>
            <li><a href="mailto:${s.email}" data-i18n="foot.mail"></a></li>
          </ul>
          <p class="foot__addr"><span data-loc-address></span><br><span data-loc-hours data-assumed></span><br><span data-i18n="visit.machine"></span>: <span data-loc-machine></span></p>
        </div>
        <p class="foot__sample" data-i18n="foot.sample"></p>
      </div>`;
    },

    // a product: the frame, the name and price on one line, an add pill
    card: (p, opts = {}) => {
      const art = p.images[0].kind === 'artwork';
      const label = F.addLabel(p);
      return `<article class="card${opts.cls ? ' ' + opts.cls : ''}" data-reveal>
        <a class="card__link" href="product.html?id=${p.id}">
          <span class="fr"><span class="fr__core${art ? ' is-art' : ''}"><img src="${F.img(p.thumb)}" alt="" loading="lazy" width="640" height="640"></span>${p.isNew ? `<span class="fr__tag">${F.t('newTag')}</span>` : ''}</span>
          <span class="card__row"><span class="card__name">${F.esc(F.loc(p.title))}</span><span class="card__price" data-assumed>${p.sizes.length > 1 ? F.t('from') + ' ' : ''}${F.money(p.from)}</span></span>
          <span class="card__meta">${F.esc(F.loc(p.colour))}${art ? ` · ${F.t('artTag')}` : ''}</span>
        </a>
        <button type="button" class="card__add" data-add="${p.id}" data-label="${label}" aria-label="${F.esc(`${F.addLabel(p)}: ${F.loc(p.title)}`)}">${label}</button>
      </article>`;
    },

    catTile: (c, lead) => `<a class="cat" href="shop.html?cat=${c.id}" data-reveal>
      <span class="fr"><span class="fr__core${lead.images[0].kind === 'artwork' ? ' is-art' : ''}"><img src="${F.img(lead.thumb)}" alt="" loading="lazy" width="640" height="640"></span></span>
      <span class="cat__row"><span class="cat__name">${F.esc(F.catName(c))}</span><span class="cat__n">${c.count}</span></span>
    </a>`,

    artTile: (a, n) => `<a class="art" href="shop.html?art=${a.id}" data-reveal>
      <span class="fr"><span class="fr__core is-art"><img src="${F.img(a.image)}" alt="" loading="lazy" width="400" height="400"></span></span>
      <span class="art__name">${F.esc(F.loc(a.name))}</span>
      <span class="art__about">${F.esc(F.loc(a.about))}</span>
      <span class="art__n">${F.t('art.pieces', n)}</span>
    </a>`,

    // the look for the hour now
    sceneTeaser: (s, now) => `<figure class="fr fr--tall"><span class="fr__core"><img src="${F.img(s.photo)}" alt="" loading="lazy"></span><span class="fr__tag fr__tag--dark">${F.t('night.now')} · ${now}</span></figure>
        <div class="nt__body">
          <p class="nt__time">${s.start}–${s.end}</p>
          <h3 class="nt__title">${F.esc(F.loc(s.title))}</h3>
          <p class="nt__line">${F.esc(F.loc(s.line))}</p>
          <div class="nt__items">${s.products.map(id => F.ui.card(F.product(id), { cls: 'card--sm' })).join('')}</div>
          <a class="cta cta--line" href="night.html#${s.id}"><span>${F.t('night.open')}</span></a>
        </div>`,
  };
})();

// Overhaul edition copy
Object.assign(LS_I18N.el, {"over.story": "Η στολή της νύχτας.", "over.desc": "Από το μπαρ στον δρόμο. Δύο στιγμές από το Περιστέρι."});
Object.assign(LS_I18N.en, {"over.story": "The after-hours uniform.", "over.desc": "From the bar to the street. Two frames from Peristeri."});
