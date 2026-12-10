/* Lost Slice — the 24-hour dial for The Night: drawn SVG, one arc per scene, a hand at the Athens time.
   F.dialSVG({ size, now, active, labels, mini, id }) -> svg string. Midnight at the top, clockwise. */
(() => {
  const mins = t => +t.slice(0, 2) * 60 + +t.slice(3, 5);
  const ang = m => (m / 1440) * 360 - 90;
  const pt = (cx, cy, r, a) => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)];
  function arc(cx, cy, r, m0, m1) {
    if (m1 <= m0) m1 += 1440;
    const a0 = ang(m0) + 0.9, a1 = ang(m1) - 0.9;
    const [x0, y0] = pt(cx, cy, r, a0), [x1, y1] = pt(cx, cy, r, a1);
    return `M${x0.toFixed(2)},${y0.toFixed(2)} A${r},${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)},${y1.toFixed(2)}`;
  }
  F.dialSVG = (opts = {}) => {
    const S = opts.size || 420, c = S / 2, R = S * 0.38, now = opts.now || F.athensNow();
    const scenes = F.data.night, active = opts.active || F.sceneAt(now).id;
    const ticks = Array.from({ length: 24 }, (_, h) => {
      const a = ang(h * 60), big = h % 6 === 0;
      const [x0, y0] = pt(c, c, R + (big ? 18 : 14), a), [x1, y1] = pt(c, c, R + 24, a);
      const lab = big && !opts.mini ? (() => { const [lx, ly] = pt(c, c, R + 40, a); return `<text class="d-hour" x="${lx.toFixed(1)}" y="${(ly + 4).toFixed(1)}" text-anchor="middle">${String(h).padStart(2, '0')}</text>`; })() : '';
      return `<line class="d-tick${big ? ' big' : ''}" x1="${x0.toFixed(1)}" y1="${y0.toFixed(1)}" x2="${x1.toFixed(1)}" y2="${y1.toFixed(1)}"/>${lab}`;
    }).join('');
    const arcs = scenes.map(s => {
      const d = arc(c, c, R, mins(s.start), mins(s.end));
      const on = s.id === active ? ' is-on' : '';
      const label = `${s.start}–${s.end} ${F.loc(s.title)}`;
      return opts.mini
        ? `<path class="d-arc${on}" d="${d}" data-scene="${s.id}"/>`
        : `<a class="d-link" href="#${s.id}" aria-label="${F.esc(label)}"><path class="d-hit" d="${d}"/><path class="d-arc${on}" d="${d}" data-scene="${s.id}"/></a>`;
    }).join('');
    const m = mins(now), [hx, hy] = pt(c, c, R - 18, ang(m)), [dx, dy] = pt(c, c, R, ang(m));
    return `<svg class="dial${opts.mini ? ' dial--mini' : ''}" viewBox="0 0 ${S} ${S}" role="img" aria-label="${F.esc(F.t('n.dial', now))}">
      <circle class="d-face" cx="${c}" cy="${c}" r="${R + 26}"/>
      <circle class="d-track" cx="${c}" cy="${c}" r="${R}"/>
      ${ticks}${arcs}
      <line class="d-hand" x1="${c}" y1="${c}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}"/>
      <circle class="d-dot" cx="${dx.toFixed(1)}" cy="${dy.toFixed(1)}" r="${opts.mini ? 5 : 7}"/>
      <circle class="d-pin" cx="${c}" cy="${c}" r="4"/>
      ${opts.mini ? '' : `<text class="d-now" x="${c}" y="${c + R * 0.42}" text-anchor="middle">${now}</text>`}
    </svg>`;
  };
})();
