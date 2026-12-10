/* Lost Slice — home: new in, categories, artwork, The Night teaser, the bar, Instagram, newsletter.
   Fills containers by id; each version lays them out. Optional per-version overrides: F.ui.catTile, F.ui.artTile, F.ui.sceneTeaser. */
(async () => {
  await F.boot({ page: 'home' });
  const $ = id => document.getElementById(id);
  const { products, categories, artwork, shop, instagram } = F.data;

  const catTile = F.ui.catTile || ((c, lead) => `<a class="cat" href="shop.html?cat=${c.id}" data-reveal>
      <span class="cat__img"><img src="${F.img(lead.thumb)}" alt="" loading="lazy" width="640" height="640"></span>
      <span class="cat__row"><span class="cat__name">${F.esc(F.catName(c))}</span><span class="cat__n">${c.count}</span></span>
    </a>`);
  const artTile = F.ui.artTile || ((a, n) => `<article class="art" data-reveal>
      <div class="art__img"><img src="${F.img(a.image)}" alt="" loading="lazy" width="400" height="400"></div>
      <p class="art__kind">${F.esc(F.loc(a.kind))}</p>
      <h3 class="art__name">${F.esc(F.loc(a.name))}</h3>
      <p class="art__about">${F.esc(F.loc(a.about))}</p>
      <a class="link" href="shop.html?art=${a.id}">${F.t('art.shop')} <span class="art__n">(${F.t('art.pieces', n)})</span></a>
    </article>`);
  const sceneTeaser = F.ui.sceneTeaser || ((s, now) => `
      <div class="nt__dial">${F.dialSVG({ size: 360, now, active: s.id, mini: false })}</div>
      <div class="nt__scene">
        <p class="nt__now"><span class="pill pill--pink">${F.t('night.now')} · ${now}</span> <span class="nt__span">${s.start}–${s.end}</span></p>
        <h3 class="nt__title">${F.esc(F.loc(s.title))}</h3>
        <p class="nt__line">${F.esc(F.loc(s.line))}</p>
        <figure class="nt__photo"><img src="${F.img(s.photo)}" alt="" loading="lazy"></figure>
        <p class="nt__for">${F.t('night.for')}</p>
        <ul class="nt__items">${s.products.map(id => { const p = F.product(id); return `<li><a href="product.html?id=${p.id}"><img src="${F.img(p.thumb)}" alt="" width="56" height="56" loading="lazy"><span>${F.esc(F.loc(p.title))}</span><span class="nt__price">${F.money(p.from)}</span></a></li>`; }).join('')}</ul>
        <a class="btn btn--ghost" href="night.html">${F.t('night.open')}</a>
      </div>`);

  function visitMap() {
    // a sketch, not a map: one street, the bar on it, side streets unnamed (we do not invent geography)
    return `<svg class="vmap" viewBox="0 0 560 360" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${F.esc(F.t('visit.map'))}">
      <rect class="vm-ground" width="560" height="360"/>
      <g class="vm-side">${[70, 190, 330, 470].map((x, i) => `<path d="M${x},0 L${x + (i % 2 ? 24 : -18)},360"/>`).join('')}</g>
      <path class="vm-street" d="M-10,210 C140,196 300,222 570,190"/>
      <text class="vm-name" x="190" y="244">${F.lang === 'el' ? 'ΒΕΑΚΗ' : 'VEAKI ST'}</text>
      <g class="vm-pin" transform="translate(300,205)"><circle r="22"/><circle class="vm-core" r="7"/></g>
      <text class="vm-label" x="300" y="160" text-anchor="middle">Lost Slice · 24/7</text>
    </svg>`;
  }

  function render() {
    const newIn = products.filter(p => p.isNew);
    $('newin-grid').innerHTML = newIn.map(p => F.ui.card(p)).join('');
    $('cats').innerHTML = categories.map(c => catTile(c, products.find(p => p.category === c.id))).join('');
    $('art').innerHTML = artwork.map(a => artTile(a, products.filter(p => p.artwork.includes(a.id)).length)).join('');
    renderNight();
    const s = shop;
    $('visit-info').innerHTML = `
      <div class="vi"><p class="vi__k">${F.t('visit.addr')}</p><p class="vi__v">${F.esc(F.loc(s.address.street))}, ${F.esc(F.loc(s.address.district))}</p>
        <a class="link" href="https://www.openstreetmap.org/search?query=${encodeURIComponent(s.mapQuery)}" rel="noopener">${F.t('visit.dir')}</a></div>
      <div class="vi"><p class="vi__k">${F.t('visit.bar')}</p><ul class="vi__hours">${s.hours.bar.map(h => `<li><span>${F.esc(F.loc(h.days))}</span><span>${h.open ? `${h.open}–${h.close}` : F.t('visit.closed')}</span></li>`).join('')}</ul></div>
      <div class="vi"><p class="vi__k">${F.t('visit.machine')}</p><p class="vi__v">${F.esc(F.loc(s.hours.machine))}</p></div>
      <div class="vi"><p class="vi__k">${F.t('visit.write')}</p><p class="vi__v"><a class="link" href="mailto:${s.email}">${s.email}</a></p></div>`;
    $('visit-map').innerHTML = visitMap();
    $('insta').innerHTML = instagram.map((src, i) => `<li><a href="${s.instagram}" rel="noopener"><img src="${F.img(src)}" alt="${F.esc(F.t('insta.alt', i + 1))}" loading="lazy" width="400" height="500"></a></li>`).join('');
    $('insta-follow').href = s.instagram;
  }
  function renderNight() {
    const now = F.athensNow(), s = F.sceneAt(now);
    $('night-teaser').innerHTML = sceneTeaser(s, now);
  }

  // newsletter mock: validates, never claims a subscription
  const form = $('news-form');
  if (form) form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input'), msg = $('news-msg');
    const ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(input.value.trim());
    input.setAttribute('aria-invalid', String(!ok));
    msg.textContent = F.t(ok ? 'news.ok' : 'news.err');
    msg.className = 'news__msg ' + (ok ? 'is-ok' : 'is-err');
    if (!ok) input.focus();
  });

  render(); F.reveal();
  F.on('lang', () => { render(); F.reveal(); });
  F.on('tick', renderNight);
})();
