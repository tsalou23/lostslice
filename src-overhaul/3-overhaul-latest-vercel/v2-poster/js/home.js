/* Lost Slice · v2 home: the machine, where it stands, the new slots, the four drawings,
   the log for this hour, @lost.slice and the restock email. */
(async () => {
  await F.boot({ page: 'home' });
  const $ = id => document.getElementById(id);
  const { products, categories, artwork, shop, instagram } = F.data;
  F.machine($('vm'));

  const mapURL = `https://www.openstreetmap.org/search?query=${encodeURIComponent('Βεάκη, Περιστέρι')}`;
  // logged minutes inside a shift: a sample log, the same every visit
  const stamp = (s, k) => { const m = (+s.start.slice(0, 2) * 60 + 17 + k * 53) % 1440; return `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };
  F.stamp = stamp;

  function visitMap() {
    // a sketch, not a map: the one street the brief gives, the bar on it, side streets unnamed
    return `<svg class="vmap" viewBox="0 0 600 450" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${F.esc(F.t('visit.map'))}">
      <rect class="vm-ground" width="600" height="450"/>
      <g class="vm-side">${[80, 210, 360, 500].map((x, i) => `<path d="M${x},0 L${x + (i % 2 ? 26 : -20)},450"/>`).join('')}</g>
      <path class="vm-street" d="M-10,262 C150,246 320,276 610,236"/>
      <text class="vm-name" x="120" y="304">${F.lang === 'el' ? 'ΒΕΑΚΗ' : 'VEAKI ST'}</text>
      <g transform="translate(330,256)"><circle class="vm-pin" r="30"/><rect class="vm-core" x="-9" y="-12" width="18" height="24"/></g>
      <text class="vm-label" x="330" y="196" text-anchor="middle">Lost Slice 24/7</text>
    </svg>`;
  }

  function render() {
    const s = shop;
    $('visit-info').innerHTML = `
      <div class="vi"><p class="vi__k">${F.t('visit.machine')}</p><p class="vi__v vi__big">${F.esc(F.loc(s.hours.machine))}</p></div>
      <div class="vi"><p class="vi__k">${F.t('visit.bar')}</p><ul class="vi__hours" data-assumed>${s.hours.bar.map(h => `<li><span>${F.esc(F.loc(h.days))}</span><span>${h.open ? `${h.open}–${h.close}` : F.t('visit.closed')}</span></li>`).join('')}</ul></div>
      <a class="btn btn--line" href="${mapURL}" rel="noopener">${F.t('visit.dir')}</a>`;
    $('visit-place').innerHTML = `<a href="${mapURL}" rel="noopener">${F.esc(F.loc(s.address.street))}, ${F.esc(F.loc(s.address.district))}</a>`;
    $('visit-map').innerHTML = visitMap();

    $('cats').innerHTML = categories.map(c => `<a class="chip" href="shop.html?cat=${c.id}">${F.esc(F.catName(c))} <span>${c.count}</span></a>`).join('');
    $('newin-grid').innerHTML = products.filter(p => p.isNew).map(p => F.ui.card(p)).join('');

    $('art').innerHTML = artwork.map((a, i) => `<a class="art art--${i}" href="shop.html?art=${a.id}" data-reveal>
      <span class="art__img"><img src="${F.img(a.image)}" alt="" loading="lazy" width="400" height="400"></span>
      <span class="art__name">${F.esc(F.loc(a.name))}</span>
      <span class="art__about">${F.esc(F.loc(a.about))}</span>
      <span class="art__n">${F.t('art.pieces', products.filter(p => p.artwork.includes(a.id)).length)}</span>
    </a>`).join('');

    renderLog();
    $('insta').innerHTML = instagram.slice(0, 6).map((src, i) => `<li><a href="${s.instagram}" rel="noopener"><img src="${F.img(src)}" alt="${F.esc(F.t('insta.alt', i + 1))}" loading="lazy" width="400" height="500"></a></li>`).join('');
    $('insta-follow').href = s.instagram;
  }

  function renderLog() {
    const now = F.athensNow(), sc = F.sceneAt(now);
    $('log-now').innerHTML = `<span class="pill">${F.t('night.now')} · ${now}</span> ${sc.start}–${sc.end}`;
    $('log-title').textContent = F.loc(sc.title);
    $('log-line').textContent = F.loc(sc.line);
    $('log-items').innerHTML = sc.products.map((id, k) => { const p = F.product(id); return `<li><a href="product.html?id=${p.id}"><span class="r-t">${stamp(sc, k)}</span><span class="r-c">${F.code(p)}</span><span class="r-n">${F.esc(F.loc(p.title))}</span><span class="r-p" data-assumed>${F.money(p.from)}</span></a></li>`; }).join('');
    const img = $('log-photo');
    if (!img.getAttribute('src') || !img.src.endsWith(sc.photo)) img.src = F.img(sc.photo);
  }

  // restock email mock: validates, never claims a sign-up
  const form = $('news-form');
  form.addEventListener('submit', e => {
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
  F.on('tick', renderLog);
})();
