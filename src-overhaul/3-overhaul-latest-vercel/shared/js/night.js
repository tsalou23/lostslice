/* Lost Slice — The Night: a 24-hour dial with one arc per scene, the scene for the Athens time now,
   and every scene with its photo and the pieces for that hour. Optional override: F.ui.scene(s, isNow). */
(async () => {
  await F.boot({ page: 'night' });
  const $ = id => document.getElementById(id);

  const sceneHTML = F.ui.scene || ((s, isNow) => `<section class="scene${isNow ? ' is-now' : ''}" id="${s.id}" aria-labelledby="${s.id}-h" data-reveal>
      <figure class="scene__photo"><img src="${F.img(s.photo)}" alt="" loading="lazy"></figure>
      <div class="scene__body">
        <p class="scene__time"><span>${s.start}–${s.end}</span>${isNow ? ` <span class="pill pill--pink">${F.t('n.now')}</span>` : ''}</p>
        <h2 class="scene__title" id="${s.id}-h">${F.esc(F.loc(s.title))}</h2>
        <p class="scene__line">${F.esc(F.loc(s.line))}</p>
        <p class="scene__for">${F.t('n.items')}</p>
        <div class="scene__items">${s.products.map(id => F.ui.card(F.product(id), { cls: 'card--sm' })).join('')}</div>
      </div>
    </section>`);

  function render() {
    const now = F.athensNow(), cur = F.sceneAt(now);
    $('dial').innerHTML = F.dialSVG({ size: 440, now, active: cur.id });
    $('jump').innerHTML = F.data.night.map(s => `<li><a href="#${s.id}"${s.id === cur.id ? ' aria-current="true"' : ''}><span>${s.start}</span>${F.esc(F.loc(s.title))}</a></li>`).join('');
    // start the list at the scene happening now, then go round the clock
    const i = F.data.night.indexOf(cur);
    const order = [...F.data.night.slice(i), ...F.data.night.slice(0, i)];
    $('scenes').innerHTML = order.map(s => sceneHTML(s, s.id === cur.id)).join('');
    $('now-time').textContent = now;
    $('now-title').textContent = F.loc(cur.title);
    F.reveal();
  }
  // hovering or focusing an arc lights its row in the list
  document.addEventListener('pointerover', e => {
    const a = e.target.closest('.d-link'); if (!a) return;
    const id = a.getAttribute('href').slice(1);
    document.querySelectorAll('#jump a').forEach(l => l.classList.toggle('is-lit', l.getAttribute('href') === '#' + id));
  });

  render();
  F.on('lang', render);
  F.on('tick', () => { const now = F.athensNow(); $('now-time').textContent = now; $('dial').innerHTML = F.dialSVG({ size: 440, now, active: F.sceneAt(now).id }); });
  if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
})();
