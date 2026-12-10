/* Lost Slice · v2 the 24h log: the machine's receipt for one turn of the clock, from doors at 20:00.
   Each shift says who comes by and what comes out of the machine (a sample log), with a strip of the
   24 hours, a hand at the Athens time now, and the shift's riso photograph beside the receipt. */
(async () => {
  await F.boot({ page: 'night' });
  const $ = id => document.getElementById(id);
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const len = s => ((mins(s.end) - mins(s.start)) + 1440) % 1440;
  const from20 = t => (mins(t) - 1200 + 1440) % 1440;        // minutes since doors at 20:00
  const scenes = [...F.data.night].sort((a, b) => from20(a.start) - from20(b.start));
  const stamp = (s, k) => { const m = (mins(s.start) + 17 + k * Math.floor(len(s) / (s.products.length + 1))) % 1440; return `${String(m / 60 | 0).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`; };

  function render() {
    const now = F.athensNow(), cur = F.sceneAt(now);
    $('strip').innerHTML = scenes.map(s => `<a href="#${s.id}" style="grid-column: span ${len(s) / 60}"${s.id === cur.id ? ' aria-current="true"' : ''} title="${s.start}–${s.end}">${F.esc(F.loc(s.title))}</a>`).join('')
      + `<span class="strip__hand" id="hand" aria-hidden="true"></span>`;
    $('jump').setAttribute('aria-label', F.t('n.jump'));
    let total = 0;
    $('shifts').innerHTML = scenes.map(s => {
      total += s.products.length;
      return `<section class="shift${s.id === cur.id ? ' is-now' : ''}" id="${s.id}" aria-labelledby="${s.id}-h" data-photo="${s.photo}">
        <p class="shift__time"><span>${s.start}–${s.end}</span>${s.id === cur.id ? `<span class="pill">${F.t('n.now')} · ${now}</span>` : ''}</p>
        <h2 class="shift__title" id="${s.id}-h">${F.esc(F.loc(s.title))}</h2>
        <p class="shift__line">${F.esc(F.loc(s.line))}</p>
        <figure class="shift__photo"><img src="${F.img(s.photo)}" alt="" loading="lazy" width="800" height="600"></figure>
        <ul class="receipt__rows shift__rows" aria-label="${F.esc(F.t('n.items'))}">${s.products.map((id, k) => { const p = F.product(id); return `<li>
          <a href="product.html?id=${p.id}"><span class="r-t">${stamp(s, k)}</span><span class="r-c">${F.code(p)}</span><span class="r-n">${F.esc(F.loc(p.title))}</span><span class="r-p" data-assumed>${F.money(p.from)}</span></a>
          <button type="button" class="row-add" data-add="${p.id}" data-label="${F.addLabel(p)}" aria-label="${F.esc(`${F.addLabel(p)}: ${F.loc(p.title)}`)}">${F.addLabel(p)}</button></li>`; }).join('')}</ul>
        <p class="shift__total"><span>${F.t('n.total', s.products.length)}</span></p>
      </section>`;
    }).join('');
    $('log-total').textContent = F.t('n.total', total).replace(/ σε αυτή τη βάρδια| this shift/, '');
    tick();
    watch();
  }
  function tick() {
    const now = F.athensNow();
    $('now-time').textContent = now;
    $('hand').style.left = `calc(${(from20(now) / 1440) * 100}% - 1.5px)`;
  }

  // the photograph beside the receipt follows the shift in view
  let io;
  function watch() {
    io?.disconnect();
    const img = $('log-photo'), cap = $('log-photo-cap');
    io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const s = scenes.find(x => x.id === e.target.id);
      if (img.dataset.src === s.photo) return;
      img.dataset.src = s.photo; img.style.opacity = 0;
      setTimeout(() => { img.src = F.img(s.photo); img.style.opacity = 1; cap.textContent = `${s.start}–${s.end} · ${F.loc(s.title)}`; }, 180);
      document.querySelectorAll('#strip a').forEach(a => a.classList.toggle('is-lit', a.getAttribute('href') === '#' + s.id));
    }), { rootMargin: '-40% 0px -50% 0px' });
    document.querySelectorAll('.shift').forEach(el => io.observe(el));
  }

  render();
  F.on('lang', render);
  F.on('tick', () => { const c = F.sceneAt(F.athensNow()); if (!document.querySelector(`.shift.is-now#${c.id}`)) render(); else tick(); });
  if (location.hash) requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView());
})();
