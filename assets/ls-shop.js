/* Lost Slice — shop: filters (category, artwork, price, size) and sorting, kept in the URL, with removable chips */
(async () => {
  await F.boot({ page: 'shop' });
  const { products, categories, artwork } = F.data;
  const $ = id => document.getElementById(id);
  const SIZES = ['S', 'M', 'L', 'XL', 'one'];
  const maxPrice = Math.max(...products.map(p => p.from));
  const minPrice = Math.min(...products.map(p => p.from));

  const q = new URLSearchParams(location.search);
  const state = {
    cat: new Set(q.getAll('cat')), art: new Set(q.getAll('art')), size: new Set(q.getAll('size')),
    max: Math.min(maxPrice, Number(q.get('max')) || maxPrice), sort: q.get('sort') || 'featured',
  };
  const range = $('f-price'); range.min = minPrice; range.max = maxPrice; range.step = 1; range.value = state.max;
  $('sort').value = state.sort;

  const sizesOf = p => p.sizes.map(s => s.size);
  function matches(p, skip) {
    if (skip !== 'cat' && state.cat.size && !state.cat.has(p.category)) return false;
    if (skip !== 'art' && state.art.size && !p.artwork.some(a => state.art.has(a))) return false;
    if (skip !== 'size' && state.size.size && !sizesOf(p).some(s => state.size.has(s))) return false;
    if (p.from > state.max) return false;
    return true;
  }
  function checks(name, items, countFn) {
    return items.map(([val, label]) => {
      const n = countFn(val);
      return `<label class="check${n ? '' : ' is-zero'}"><input type="checkbox" name="${name}" value="${val}"${state[name].has(val) ? ' checked' : ''}><span>${F.esc(label)}</span><small>${n}</small></label>`;
    }).join('');
  }
  function renderFilters() {
    $('f-cat').innerHTML = checks('cat', categories.map(c => [c.id, F.catName(c)]), v => products.filter(p => p.category === v && matches(p, 'cat')).length);
    $('f-art').innerHTML = checks('art', artwork.map(a => [a.id, F.loc(a.name)]), v => products.filter(p => p.artwork.includes(v) && matches(p, 'art')).length);
    $('f-size').innerHTML = checks('size', SIZES.map(s => [s, s === 'one' ? F.t('f.one') : s]), v => products.filter(p => sizesOf(p).includes(v) && matches(p, 'size')).length);
    $('f-price-out').textContent = F.money(state.max);
    range.setAttribute('aria-valuetext', F.money(state.max));
  }
  function sorted(list) {
    const by = {
      featured: (a, b) => (b.isNew - a.isNew) || products.indexOf(a) - products.indexOf(b),
      low: (a, b) => a.from - b.from, high: (a, b) => b.from - a.from,
      az: (a, b) => F.loc(a.title).localeCompare(F.loc(b.title), F.lang),
    }[state.sort] || (() => 0);
    return [...list].sort(by);
  }
  function renderGrid() {
    const list = sorted(products.filter(p => matches(p)));
    $('results-count').textContent = F.t('count', list.length);
    $('filters-apply').textContent = F.t('f.show', list.length);
    $('grid').innerHTML = list.length ? list.map(p => F.ui.card(p)).join('')
      : `<div class="empty"><p class="empty__h">${F.t('none')}</p><p>${F.t('none.b')}</p><button type="button" class="btn" id="empty-clear">${F.t('f.clear')}</button></div>`;
    F.reveal($('grid'));
  }
  function syncURL() {
    const u = new URLSearchParams();
    state.cat.forEach(v => u.append('cat', v)); state.art.forEach(v => u.append('art', v)); state.size.forEach(v => u.append('size', v));
    if (state.max < maxPrice) u.set('max', state.max);
    if (state.sort !== 'featured') u.set('sort', state.sort);
    history.replaceState(null, '', u.toString() ? `?${u}` : location.pathname);
  }
  function renderActive() {
    const chips = [
      ...[...state.cat].map(v => ['cat', v, F.catName(F.category(v)) || v]),
      ...[...state.art].map(v => ['art', v, F.loc(F.art(v)?.name) || v]),
      ...[...state.size].map(v => ['size', v, v === 'one' ? F.t('f.one') : v]),
      ...(state.max < maxPrice ? [['max', '', F.t('f.under', F.money(state.max))]] : []),
    ];
    const el = $('active'); el.hidden = !chips.length;
    el.innerHTML = chips.length ? `<span class="active__k">${F.t('showing')}:</span> ${chips.map(([k, v, l]) =>
      `<button type="button" class="chip" data-k="${k}" data-v="${F.esc(v)}" aria-label="${F.esc(F.t('f.remove', l))}">${F.esc(l)} <span aria-hidden="true">×</span></button>`).join('')}
      <button type="button" class="active__clear" data-clear>${F.t('f.clear')}</button>` : '';
  }
  function update() { renderFilters(); renderActive(); renderGrid(); syncURL(); }

  $('active').addEventListener('click', e => {
    if (e.target.closest('[data-clear]')) { clearAll(); $('results-count').focus(); return; }
    const c = e.target.closest('.chip'); if (!c) return;
    if (c.dataset.k === 'max') { state.max = maxPrice; range.value = maxPrice; } else state[c.dataset.k].delete(c.dataset.v);
    update(); $('results-count').focus();
  });
  $('filters').addEventListener('change', e => {
    const el = e.target; if (el.type !== 'checkbox') return;
    state[el.name][el.checked ? 'add' : 'delete'](el.value);
    const fv = el.value, fn = el.name;
    update();
    document.querySelector(`input[name="${fn}"][value="${fv}"]`)?.focus();
  });
  range.addEventListener('input', () => { state.max = Number(range.value); update(); });
  $('sort').addEventListener('change', e => { state.sort = e.target.value; renderGrid(); syncURL(); });
  function clearAll() { state.cat.clear(); state.art.clear(); state.size.clear(); state.max = maxPrice; range.value = maxPrice; update(); }
  $('f-clear').addEventListener('click', clearAll);
  document.addEventListener('click', e => { if (e.target.id === 'empty-clear') { clearAll(); $('results-count').focus(); } });

  // phone: the filters open as a full-screen sheet
  const sheet = $('filters'), openBtn = $('filters-open');
  function setSheet(open) {
    sheet.classList.toggle('open', open); openBtn.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    ['grid', 'site-header', 'site-footer'].forEach(id => { const el = $(id); if (el) el.inert = open; });
    if (open) $('filters-close').focus(); else openBtn.focus();
  }
  openBtn.addEventListener('click', () => setSheet(true));
  $('filters-close').addEventListener('click', () => setSheet(false));
  $('filters-apply').addEventListener('click', () => setSheet(false));
  addEventListener('keydown', e => { if (e.key === 'Escape' && sheet.classList.contains('open')) setSheet(false); });
  matchMedia('(min-width: 901px)').addEventListener('change', e => { if (e.matches && sheet.classList.contains('open')) setSheet(false); });

  update();
  F.on('lang', update);
})();
