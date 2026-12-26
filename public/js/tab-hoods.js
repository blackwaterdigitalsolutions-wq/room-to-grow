// Room to Grow: Neighborhood board on the hotel Run tab. Drawing only; reads from hoodView() in hoods.js.
TABS.hood = U => {
  const { sec } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  // 5 visual grades keyed directly to hoodTier().k so demand and looks always agree
  const scene = k => {
    const pal = {
      rough:  { sky: '#9aa0a2', b1: '#6e6a66', b2: '#7a726c', awn: '#7b6f66', road: '#4d4f50', glow: 0, trees: 0, lamps: 1 },
      tired:  { sky: '#b5b8b4', b1: '#868078', b2: '#948b81', awn: '#9a7a62', road: '#555859', glow: 0, trees: 1, lamps: 2 },
      steady: { sky: '#c9d7d8', b1: '#b8a996', b2: '#a4b3b2', awn: '#2f7f86', road: '#575f63', glow: .3, trees: 2, lamps: 2 },
      rising: { sky: '#b9dbe0', b1: '#d8c3a5', b2: '#8fb4ba', awn: '#2c8a57', road: '#4f5a5f', glow: .7, trees: 3, lamps: 3 },
      prime:  { sky: '#a8d5de', b1: '#f0dec0', b2: '#7ab0bb', awn: '#c93a26', road: '#465257', glow: 1, trees: 4, lamps: 4 },
    }[k] || { sky: '#c9d7d8', b1: '#b8a996', b2: '#a4b3b2', awn: '#2f7f86', road: '#575f63', glow: .3, trees: 2, lamps: 2 };
    const treeX = [26, 98, 178, 250].slice(0, pal.trees);
    const lampX = [60, 140, 218, 286].slice(0, pal.lamps);
    const trees = treeX.map(x => `<rect x="${x - 2}" y="52" width="4" height="12" fill="#6d4c35"/><circle cx="${x}" cy="48" r="9" fill="#4f8f5b"/>`).join('');
    const lamps = lampX.map(x => `<rect x="${x - 1}" y="44" width="2" height="20" fill="#3a4549"/><circle cx="${x}" cy="43" r="${pal.glow > .5 ? 4 : 3}" fill="${pal.glow > 0 ? '#ffd34d' : '#7b8285'}" opacity="${pal.glow > 0 ? .55 + pal.glow * .45 : .6}"/>`).join('');
    const win = (x, y, lit) => `<rect x="${x}" y="${y}" width="8" height="10" rx="1" fill="${lit ? '#ffe8a3' : '#4a5a60'}"/>`;
    const cracks = k === 'rough' ? '<path d="M22 69l12 2-6 4M188 70l10 3M260 69l8 4" stroke="#2d3032" stroke-width="1.2" fill="none"/>' : '';
    const flags = k === 'prime' ? '<path d="M110 24q20 6 40 0q20 6 40 0" stroke="#e0a02e" stroke-width="1.5" fill="none"/>' : '';
    return `<svg class="hood-svg hood-${k}" viewBox="0 0 320 82" width="320" height="82" role="img" aria-label="Street condition: ${esc(k)}">
      <rect width="320" height="64" fill="${pal.sky}"/>
      <rect y="64" width="320" height="18" fill="${pal.road}"/>
      <rect y="62" width="320" height="3" fill="#cfc9be"/>
      <rect x="34" y="24" width="54" height="38" fill="${pal.b1}"/>
      <rect x="110" y="18" width="60" height="44" fill="${pal.b2}"/>
      <rect x="192" y="28" width="52" height="34" fill="${pal.b1}"/>
      <rect x="262" y="20" width="44" height="42" fill="${pal.b2}"/>
      <rect x="32" y="48" width="58" height="6" rx="1" fill="${pal.awn}"/>
      <rect x="108" y="44" width="64" height="6" rx="1" fill="${pal.awn}"/>
      <rect x="190" y="48" width="56" height="6" rx="1" fill="${pal.awn}"/>
      ${win(42, 30, pal.glow >= .3)}${win(56, 30, pal.glow >= .7)}${win(70, 30, pal.glow >= 1)}
      ${win(118, 26, pal.glow >= .3)}${win(136, 26, pal.glow >= .7)}${win(154, 26, pal.glow >= .3)}
      ${win(200, 34, pal.glow >= .7)}${win(214, 34, pal.glow >= .3)}${win(228, 34, pal.glow >= 1)}
      ${win(272, 28, pal.glow >= .7)}${win(288, 28, pal.glow >= .3)}
      ${flags}${trees}${lamps}${cracks}
    </svg>`;
  };
  return {
    html: h => {
      if (!h || h.o !== 'you') return '';
      const v = hoodView(U.S, h.d);
      const demTxt = v.demPct === 0 ? 'Normal demand' : `${v.demPct > 0 ? '+' : ''}${v.demPct.toFixed(1)}% demand`;
      const demCls = v.demPct > 0 ? 'good' : v.demPct < 0 ? 'bad' : 'soft';
      const trendTxt = v.trend === 'rising' ? 'Heading up' : v.trend === 'fading' ? 'Slipping' : 'Holding steady';
      const priceNote = v.pricePct < -0.5 ? ` Property sells about ${Math.abs(v.pricePct).toFixed(1)}% cheaper here.` : '';
      return `${sec('street', 'Neighborhood', v.tier.n)}<div class="hood-card hood-${v.tier.k}" data-hood="${v.tier.k}">
        ${scene(v.tier.k)}
        <div class="hood-meta">
          <p><b>${esc(v.name)}</b>: ${esc(v.tier.d)}${priceNote}</p>
          <dl>
            <div><dt>Guests</dt><dd class="${demCls}">${demTxt}</dd></div>
            <div><dt>Trend</dt><dd>${trendTxt}</dd></div>
            <div><dt>Street upkeep</dt><dd>${v.quality} of 100</dd></div>
          </dl>
        </div>
      </div>`;
    },
    act: {},
  };
};
