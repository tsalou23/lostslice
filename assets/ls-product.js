/* Lost Slice — product: gallery, explicit size picker, live price, quantity, specs,
   the artwork it carries, its hour in The Night, and more with the same artwork. */
(async () => {
  await F.boot({ page: 'product' });
  const $ = id => document.getElementById(id);
  const id = window.LS_PRODUCT || new URLSearchParams(location.search).get('id');
  const p = F.product(id);
  if (!p) {
    const missing = () => { $('crumbs').innerHTML = `<a href="shop.html">${F.t('nav.shop')}</a>`; $('pdp').innerHTML = `<div class="missing-product"><h1>${F.t('p.notfound')}</h1><p><a class="btn" href="shop.html">${F.t('cart.browse')}</a></p></div>`; ['art-about','more-grid'].forEach(id => { const el=$(id); if(el) { const section=el.closest('section') || el; section.style.display='none'; } }); };
    missing(); F.on('lang',missing); return;
  }
  let size = p.sizes.length === 1 ? p.sizes[0].size : null, qty = 1, shown = 0, raw = false;
  // a version that grades its photos (F.raw) offers the true colours on the product page
  const src = i => (raw && F.raw ? F.raw : F.img)(p.images[i].src);

  const altFor = i => (p.images[i].kind === 'artwork' ? F.t('p.altArt', F.loc(p.title)) : F.t('p.altPhoto', F.loc(p.title)));
  const priceOf = () => (p.sizes.find(s => s.size === size) || p.sizes[0]).price;

  function render() {
    const cat = F.category(p.category), title = F.loc(p.title), scene = F.sceneFor(p.id);
    const arts = p.artwork.map(F.art);
    document.title = `${title} · Lost Slice`;
    $('crumbs').innerHTML = `<a href="shop.html">${F.t('nav.shop')}</a><span aria-hidden="true">/</span><a href="shop.html?cat=${cat.id}">${F.esc(F.catName(cat))}</a><span aria-hidden="true">/</span><span aria-current="page">${F.esc(title)}</span>`;
    const imgs = p.images;
    $('pdp').innerHTML = `
      <div class="gallery">
        <figure class="stage${imgs[shown].kind === 'artwork' ? ' is-art' : ''}" id="stage">
          <img id="stage-img" src="${src(shown)}" alt="${F.esc(altFor(shown))}">
          <figcaption class="stage__note" id="stage-note"${imgs[shown].kind === 'artwork' ? '' : ' hidden'}>${F.t('p.artNote')}</figcaption>
        </figure>
        ${F.raw ? `<button type="button" class="stage__raw" id="raw" aria-pressed="${raw}" aria-describedby="raw-note">${F.t('p.raw')}</button><p class="stage__rawnote" id="raw-note">${F.t('p.rawNote')}</p>` : ''}
        ${imgs.length > 1 ? `<div class="thumbs" role="group" aria-label="${F.esc(title)}">${imgs.map((im, i) => `
          <button type="button" data-img="${i}" aria-pressed="${i === shown}" aria-label="${F.esc(F.t('p.photo', i + 1))}"><img src="${F.img(im.src)}" alt="" width="80" height="80"></button>`).join('')}</div>` : ''}
      </div>
      <div class="buy">
        <p class="buy__cat"><a href="shop.html?cat=${cat.id}">${F.esc(F.catName(cat))}</a>${p.isNew ? ` <span class="pill pill--pink">${F.t('newTag')}</span>` : ''}</p>
        <h1 class="buy__title">${F.esc(title)}</h1>
        <p class="buy__price" id="price" aria-live="polite">${F.money(priceOf())}</p>
        <p class="buy__desc">${F.esc(F.loc(p.desc))}</p>
        ${p.sizes.length > 1 ? `<fieldset class="sizes"><legend>${F.t('p.size')}</legend><div class="sizes__opts">
          ${p.sizes.map(s => `<label><input type="radio" name="size" value="${F.esc(s.size)}"${s.size === size ? ' checked' : ''}><span>${F.esc(s.size)}${s.price !== p.from ? `<small>${F.money(s.price)}</small>` : ''}</span></label>`).join('')}
        </div></fieldset>` : `<p class="sizes__one">${F.t('p.size')}: ${F.t('one')}</p>`}
        <div class="buy__row">
          <div class="qty" role="group" aria-label="${F.t('p.qty')}">
            <button type="button" data-step="-1" aria-label="${F.t('p.dec')}"${qty <= 1 ? ' disabled' : ''}>−</button>
            <output id="qty" aria-live="polite">${qty}</output>
            <button type="button" data-step="1" aria-label="${F.t('p.inc')}"${qty >= 20 ? ' disabled' : ''}>+</button>
          </div>
          <button type="button" class="btn btn--add" id="add"${size ? '' : ' disabled'}>${F.t('p.add')} · <span id="add-price">${F.money(priceOf() * qty)}</span></button>
        </div>
        ${p.sizes.length > 1 ? `<p class="size-hint" id="size-hint"${size ? ' hidden' : ''}>${F.t('pickSize')}</p>` : ''}
        <dl class="specs">
          <div><dt>${F.t('p.colour')}</dt><dd>${F.esc(F.loc(p.colour))}</dd></div>
          <div><dt>${F.t('p.details')}</dt><dd>${p.specs.map(s => F.esc(F.loc(s))).join('<br>')}</dd></div>
          <div><dt>${F.t('p.ship')}</dt><dd>${F.esc(F.loc(F.data.shop.shipping.pickup))}<br>${F.esc(F.loc(F.data.shop.shipping.greece))}</dd></div>
        </dl>
        ${scene ? `<a class="night-link" href="night.html#${scene.id}"><span class="night-link__k">${F.t('p.night')} · ${scene.start}–${scene.end}</span><span class="night-link__v">${F.esc(F.loc(scene.title))}</span></a>` : ''}
      </div>`;

    $('art-about').innerHTML = `<div class="wrap"><h2 class="sec-h" id="art-about-h">${F.t('p.artwork')}</h2>
      <div class="about-art">${arts.map(a => `<article class="art art--row">
        <div class="art__img"><img src="${F.img(a.image)}" alt="" loading="lazy" width="240" height="240"></div>
        <div><p class="art__kind">${F.esc(F.loc(a.kind))}</p><h3 class="art__name">${F.esc(F.loc(a.name))}</h3><p class="art__about">${F.esc(F.loc(a.about))}</p>
        <a class="link" href="shop.html?art=${a.id}">${F.t('art.shop')}</a></div></article>`).join('')}</div></div>`;

    const main = arts[0];
    const pool = F.data.products.filter(x => x.id !== p.id && x.artwork.includes(main.id));
    const fill = F.data.products.filter(x => x.id !== p.id && !pool.includes(x));
    $('more-h').textContent = F.t('p.more', F.loc(main.name));
    $('more-link').textContent = F.t('cart.browse');
    $('more-link').href = `shop.html?art=${main.id}`;
    $('more-grid').innerHTML = [...pool, ...fill].slice(0, 4).map(x => F.ui.card(x)).join('');
  }
  function refresh() {
    $('price').textContent = F.money(priceOf());
    $('add-price').textContent = F.money(priceOf() * qty);
    $('qty').textContent = qty;
    $('add').disabled = !size; if ($('size-hint')) $('size-hint').hidden = !!size;
    document.querySelector('[data-step="-1"]').disabled = qty <= 1;
    document.querySelector('[data-step="1"]').disabled = qty >= 20;
  }
  $('pdp').addEventListener('change', e => { if (e.target.name === 'size') { size = e.target.value; refresh(); } });
  $('pdp').addEventListener('click', e => {
    const step = e.target.closest('[data-step]');
    if (step) { qty = Math.max(1, Math.min(20, qty + Number(step.dataset.step))); refresh(); }
    const th = e.target.closest('[data-img]');
    if (th) {
      shown = Number(th.dataset.img);
      document.querySelectorAll('[data-img]').forEach(b => b.setAttribute('aria-pressed', String(b === th)));
      const img = $('stage-img'), art = p.images[shown].kind === 'artwork';
      img.style.opacity = 0;
      setTimeout(() => { img.src = src(shown); img.alt = altFor(shown); img.style.opacity = 1; $('stage').classList.toggle('is-art', art); $('stage-note').hidden = !art; }, 140);
    }
    if (e.target.closest('#raw')) {
      raw = !raw; const b = $('raw'); b.setAttribute('aria-pressed', String(raw)); 
      $('stage-img').src = src(shown);
    }
    if (e.target.closest('#add') && size) { F.cart.add(p.id, size, qty); F.openCart(); }
  });

  render(); F.reveal();
  F.on('lang', () => { render(); F.reveal(); });
})();
