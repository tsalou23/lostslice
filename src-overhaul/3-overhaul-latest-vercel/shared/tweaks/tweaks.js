/* Lost Slice pitch · Tweaks panel
   A bottom-right panel for live design tweaks: heading/body font, sizes, accent colours, spacing, motion.
   Changes apply live and persist per version in localStorage ("lostslice-tweaks-<version>").
   Usage: <script src="../shared/tweaks/tweaks.js" data-version="v1"></script> (after the page's own scripts) */
(() => {
  if (window.top !== window) return; // not inside the launcher's previews
  const script = document.currentScript;
  const version = script?.dataset.version || 'v1';
  const KEY = `lostslice-overhaul-tweaks-${version}`;

  // Every face here includes Greek (checked against the Google Fonts greek subsets).
  const FONTS = {
    'Sofia Sans Extra Condensed': 'Sofia+Sans+Extra+Condensed:wght@700;800;900',
    'Fira Sans Extra Condensed': 'Fira+Sans+Extra+Condensed:wght@700;800;900',
    'Noto Sans Display': 'Noto+Sans+Display:wdth,wght@62.5..100,400..900',
    'Noto Serif Display': 'Noto+Serif+Display:wdth,wght@62.5..100,400..900',
    'Geologica': 'Geologica:wght@400..800',
    'Commissioner': 'Commissioner:wght@400..800',
    'Sofia Sans': 'Sofia+Sans:wght@400;500;600;700',
    'Manrope': 'Manrope:wght@400..800',
    'Fira Sans': 'Fira+Sans:wght@400;500;600;700',
  };
  const DISPLAY = ['Sofia Sans Extra Condensed', 'Fira Sans Extra Condensed', 'Noto Sans Display', 'Noto Serif Display', 'Geologica', 'Commissioner'];
  const BODY = ['Sofia Sans', 'Commissioner', 'Geologica', 'Manrope', 'Fira Sans'];

  // Per version: the custom properties that carry the faces and accents, the section padding rule, and which headings scale.
  // Width-fitted wordmarks (v3 .word, .foot__word) are left out of heading size, so they never overflow.
  const CONFIG = {
    v1: {
      name: 'Neon station',
      displayVar: '--f-disp', bodyVar: '--f-sans', display: 'Sofia Sans Extra Condensed', body: 'Sofia Sans',
      accents: [['--acid', '#dfff32', 'Signal'], ['--cyan', '#7cdeed', 'Highlight'], ['--red', '#ff3d2e', 'Live dot']],
      space: k => `.sec { padding-block: calc(clamp(64px, 9vw, 120px) * ${k}) !important; }`,
      headings: 'h1, h2, h3',
    },
    v2: {
      name: 'The machine',
      displayVar: '--f-display', bodyVar: '--f-text', display: 'Dela Gothic One', body: 'Geologica',
      accents: [['--pink', '#ff90c2', 'Cabinet pink'], ['--red', '#ce2036', 'Red button'], ['--ink', '#10163e', 'Navy']],
      space: k => `.sec { padding-block: calc(clamp(56px, 8vh, 96px) * ${k}) !important; }`,
      headings: 'h1, h2, h3',
    },
    v3: {
      name: 'Lookbook',
      displayVar: '--f-word', bodyVar: '--f-text', display: 'Noto Sans Display', body: 'Commissioner',
      accents: [['--pink', '#ff71ad', 'Pink fills'], ['--pink-ink', '#b72062', 'Pink text'], ['--ink', '#191916', 'Ink']],
      space: k => `.sec { padding-top: calc(clamp(96px, 11vw, 160px) * ${k}) !important; } .band { margin-top: calc(clamp(96px, 11vw, 160px) * ${k}) !important; }`,
      headings: 'h2, h3, .page-h',
    },
  };
  const C = CONFIG[version] || CONFIG.v1;
  const DEFAULTS = { display: C.display, body: C.body, head: 100, text: 100, space: 100, motion: 2, accents: Object.fromEntries(C.accents.map(([v, c]) => [v, c])) };

  let state;
  try { state = { ...DEFAULTS, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; state.accents = { ...DEFAULTS.accents, ...(state.accents || {}) }; }
  catch (e) { state = structuredClone(DEFAULTS); }

  const el = (tag, attrs = {}, html = '') => { const n = document.createElement(tag); Object.entries(attrs).forEach(([k, v]) => n.setAttribute(k, v)); n.innerHTML = html; return n; };
  const loaded = new Set();
  function loadFont(name) {
    if (loaded.has(name) || !FONTS[name]) return; loaded.add(name);
    document.head.appendChild(el('link', { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=${FONTS[name]}&display=swap` }));
  }

  // one style element carries every tweak, so a reset is just emptying it
  const style = el('style', { id: 'tweaks-style' });
  document.head.appendChild(style);
  function apply() {
    const r = [];
    const root = [];
    if (state.display !== C.display) { loadFont(state.display); root.push(`${C.displayVar}: "${state.display}", system-ui, sans-serif`); }
    if (state.body !== C.body) { loadFont(state.body); root.push(`${C.bodyVar}: "${state.body}", system-ui, sans-serif`); }
    Object.entries(state.accents).forEach(([v, c]) => { if (c.toLowerCase() !== DEFAULTS.accents[v].toLowerCase()) root.push(`${v}: ${c}`); });
    if (root.length) r.push(`:root { ${root.join('; ')}; }`);
    if (state.head !== 100) r.push(`${C.headings} { zoom: ${state.head / 100}; }`);
    if (state.text !== 100) r.push(`body { font-size: ${state.text}%; } p, li, dd, dt, label, .deck, .lede, .sec-lede, .band-lede { zoom: ${state.text / 100}; }`);
    if (state.space !== 100) r.push(C.space(state.space / 100));
    if (state.motion === 0) r.push(`*, *::before, *::after { animation: none !important; transition: none !important; } [data-reveal], html.enter .up, html.enter .in, .m-enter [data-enter] .hero__copy > *, .m-enter [data-enter] .vm { opacity: 1 !important; transform: none !important; filter: none !important; }`);
    if (state.motion === 1) r.push(`*, *::before, *::after { animation-duration: .25s !important; animation-delay: 0s !important; transition-duration: .2s !important; transition-delay: 0s !important; } html.rv [data-reveal] { transform: none !important; filter: none !important; }`);
    style.textContent = r.join('\n');
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
  }

  // ---------- panel ----------
  const opt = (list, cur) => list.map(f => `<option value="${f}"${f === cur ? ' selected' : ''}>${f}</option>`).join('');
  const toggle = el('button', { type: 'button', class: 'tw-toggle', 'aria-label': 'Design tweaks', 'aria-expanded': 'false', 'aria-controls': 'tw-panel' },
    `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/></svg><span>Tweaks</span>`);
  const panel = el('section', { class: 'tw-panel', id: 'tw-panel', 'aria-label': 'Design tweaks', hidden: '' });
  panel.innerHTML = `
    <header class="tw-head"><p><b>Tweaks</b> <span>${C.name}</span></p>
      <button type="button" class="tw-x" aria-label="Close tweaks"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button></header>
    <div class="tw-body">
      <fieldset><legend>Type</legend>
        <label>Heading font<select data-k="display">${opt(DISPLAY.includes(C.display) ? DISPLAY : [C.display, ...DISPLAY], state.display)}</select></label>
        <label>Body font<select data-k="body">${opt(BODY.includes(C.body) ? BODY : [C.body, ...BODY], state.body)}</select></label>
        <label>Heading size <output data-o="head">${state.head}%</output><input type="range" min="75" max="130" step="5" data-k="head" value="${state.head}"></label>
        <label>Body size <output data-o="text">${state.text}%</output><input type="range" min="90" max="125" step="5" data-k="text" value="${state.text}"></label>
      </fieldset>
      <fieldset><legend>Accent colours</legend>
        ${C.accents.map(([v, , label]) => `<label class="tw-color">${label}<span><input type="color" data-accent="${v}" value="${state.accents[v]}"><code>${state.accents[v].toUpperCase()}</code></span></label>`).join('')}
      </fieldset>
      <fieldset><legend>Layout</legend>
        <label>Section spacing <output data-o="space">${state.space}%</output><input type="range" min="60" max="150" step="10" data-k="space" value="${state.space}"></label>
      </fieldset>
      <fieldset><legend>Motion strength</legend>
        <div class="tw-seg" role="radiogroup" aria-label="Motion strength">
          ${['Off', 'Calm', 'Full'].map((l, i) => `<label><input type="radio" name="tw-motion" value="${i}"${state.motion === i ? ' checked' : ''}><span>${l}</span></label>`).join('')}
        </div>
      </fieldset>
    </div>
    <footer class="tw-foot"><button type="button" class="tw-reset">Reset to the pitch design</button><p>Saved in this browser.</p></footer>`;

  function setOpen(open) {
    toggle.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
    if (open) panel.querySelector('select').focus(); else toggle.focus();
  }
  toggle.addEventListener('click', () => setOpen(panel.hidden));
  panel.querySelector('.tw-x').addEventListener('click', () => setOpen(false));
  panel.addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); setOpen(false); } });
  panel.addEventListener('input', e => {
    const t = e.target;
    if (t.dataset.k) {
      state[t.dataset.k] = t.type === 'range' ? Number(t.value) : t.value;
      const o = panel.querySelector(`[data-o="${t.dataset.k}"]`); if (o) o.textContent = `${t.value}%`;
    }
    if (t.dataset.accent) { state.accents[t.dataset.accent] = t.value; t.nextElementSibling.textContent = t.value.toUpperCase(); }
    if (t.name === 'tw-motion') state.motion = Number(t.value);
    apply();
  });
  panel.querySelector('.tw-reset').addEventListener('click', () => {
    state = structuredClone(DEFAULTS); apply();
    panel.querySelector('[data-k="display"]').value = state.display;
    panel.querySelector('[data-k="body"]').value = state.body;
    ['head', 'text', 'space'].forEach(k => { panel.querySelector(`[data-k="${k}"]`).value = state[k]; panel.querySelector(`[data-o="${k}"]`).textContent = `${state[k]}%`; });
    panel.querySelectorAll('[data-accent]').forEach(i => { i.value = state.accents[i.dataset.accent]; i.nextElementSibling.textContent = i.value.toUpperCase(); });
    panel.querySelector(`input[name="tw-motion"][value="${state.motion}"]`).checked = true;
  });

  const host = el('div', { class: 'tw-host' });
  host.append(panel, toggle);
  const mount = () => { document.body.appendChild(host); apply(); };
  if (document.body) mount(); else addEventListener('DOMContentLoaded', mount);
})();
