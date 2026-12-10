/* Lost Slice · v3 Lookbook: the night as six looks, from doors at 20:00 to the next evening.
   Each look is a spread: the photograph large, the hour, the line, and the pieces in it. A sticky rail jumps between looks. */
(async () => {
  await F.boot({ page: 'night' });
  const $ = id => document.getElementById(id);
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const from20 = t => (mins(t) - 1200 + 1440) % 1440;
  const scenes = [...F.data.night].sort((a, b) => from20(a.start) - from20(b.start));

  function render() {
    const now = F.athensNow(), cur = F.sceneAt(now);
    $('rail').setAttribute('aria-label', F.t('n.rail'));
    $('rail').innerHTML = `<ol>${scenes.map((s, i) => `<li><a href="#${s.id}"${s.id === cur.id ? ' aria-current="true"' : ''}><span class="rail__n">0${i + 1}</span><span class="rail__t">${s.start}</span></a></li>`).join('')}</ol>`;
    $('go-now').href = '#' + cur.id;
    $('scenes').innerHTML = scenes.map((s, i) => `<section class="spread${s.id === cur.id ? ' is-now' : ''}" id="${s.id}" aria-labelledby="${s.id}-h">
      <div class="wrap spread__in">
        <figure class="fr spread__photo"><span class="fr__core"><img src="${F.img(s.photo)}" alt="" loading="${i ? 'lazy' : 'eager'}" width="800" height="1000"></span><span class="fr__tag">${F.t('look')} 0${i + 1}</span></figure>
        <div class="spread__body" data-reveal>
          <p class="spread__time"><span>${s.start}–${s.end}</span>${s.id === cur.id ? `<span class="now">${F.t('night.now')} · ${now}</span>` : ''}</p>
          <h2 class="spread__title" id="${s.id}-h">${F.esc(F.loc(s.title))}</h2>
          <p class="spread__line">${F.esc(F.loc(s.line))}</p>
          <p class="eyebrow">${F.t('n.items')}</p>
          <div class="spread__items">${s.products.map(id => F.ui.card(F.product(id), { cls: 'card--sm' })).join('')}</div>
        </div>
      </div>
    </section>`).join('');
    watch(); F.reveal();
  }
  let io;
  function watch() {
    io?.disconnect();
    io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) document.querySelectorAll('#rail a').forEach(a => a.classList.toggle('is-lit', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-45% 0px -45% 0px' });
    document.querySelectorAll('.spread').forEach(el => io.observe(el));
  }
  render();
  F.on('lang', render);
  F.on('tick', () => { if (!document.querySelector(`.spread.is-now#${F.sceneAt(F.athensNow()).id}`)) render(); });
  if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
})();
