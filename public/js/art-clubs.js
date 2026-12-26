// Room to Grow: the twelve clubs' badges, and players in their club's kit. Only draws, from what it is given.
// each badge has a mark of its own on a 60 by 60 field, in the club's trim. Baseball has round badges, basketball shields, soccer pennants
const CRESTAT = { base: 'M30 2a28 28 0 110 56 28 28 0 010-56z', hoop: 'M4 5h52v28q0 17-26 25Q4 50 4 33z', foot: 'M5 3h50v36L30 58 5 39z' };
const cln = (d, c, w = 3) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
const CRESTMARK = {
  dock: (a, b) => cln('M30 11v10M30 21q10 3 10 13a10 10 0 01-20 0', b, 5) + P('M14 31l6 8 6-8z', b) + aCirc(30, 13, 4, b) + aCirc(30, 13, 1.6, a) + P('M16 46h28v3H16z', b),
  mesa: (a, b) => cln('M20 40q-7-16 5-23 12-5 17 4 2 6-3 8', b, 5) + P('M40 24l-8 8 9 2z', b) + `<ellipse cx="25" cy="42" rx="11" ry="6" fill="${b}"/>` + cln('M34 40l8-4 4 4M34 44l9 2 3-4', b, 2.6) + cln('M18 46l-3 4M24 48l-1 4M30 47l2 4', b, 2.4),
  rail: (a, b) => P('M18 16q0-5 12-5t12 5v24H18z', b) + R(22, 17, 16, 8, a, 'rx="2"') + aCirc(30, 33, 4, a) + P('M16 42h28l4 7H12z', b) + cln('M22 42v7M30 42v7M38 42v7', a, 1.8),
  crown: (a, b) => P('M17 13h6v5h4v-5h6v5h4v-5h6v12h-3v17H20V25h-3z', b) + P('M26 42v-7q0-4 4-4t4 4v7z', a) + R(24, 25, 3, 5, a) + R(33, 25, 3, 5, a) + P('M15 43h30v4H15z', b),
  owls: (a, b) => P('M14 12l8 5h16l8-5v18q0 16-16 20-16-4-16-20z', b) + aCirc(23, 27, 6.5, '#fff') + aCirc(37, 27, 6.5, '#fff') + aCirc(24, 27, 3, a) + aCirc(36, 27, 3, a) + P('M27 33h6l-3 6z', a) + cln('M24 43l3 2 3-2 3 2 3-2', a, 1.8),
  volts: (a, b) => cln(aSpan(8, i => { const t = i * Math.PI / 4; return `M${aNum(30 + 15 * Math.cos(t))} ${aNum(28 + 15 * Math.sin(t))}L${aNum(30 + 19 * Math.cos(t))} ${aNum(28 + 19 * Math.sin(t))}`; }).join(''), b, 5) + aCirc(30, 28, 15.5, b) + P('M33 16l-11 14h7l-2 11 11-15h-7z', a),
  sol: (a, b) => P('M12 38a18 18 0 0136 0z', b) + cln(aSpan(7, i => { const t = Math.PI * (1 + (i + .5) / 7); return `M${aNum(30 + 21 * Math.cos(t))} ${aNum(37 + 21 * Math.sin(t))}L${aNum(30 + 27 * Math.cos(t))} ${aNum(37 + 27 * Math.sin(t))}`; }).join(''), b, 3.2) + cln('M13 43h34M20 48h20', b, 3),
  stag: (a, b) => P('M23 27h14l-2 13q-5 7-10 0z', b) + cln('M25 27q-1-7-9-8M20 21l-1-9M15 19l-4-5M35 27q1-7 9-8M40 21l1-9M45 19l4-5', b, 3) + P('M23 28l-7-2 6 6zM37 28l7-2-6 6z', b) + aCirc(27, 32, 1.3, a) + aCirc(33, 32, 1.3, a),
  surf: (a, b) => P('M8 40Q12 14 34 13q12 1 13 11-6-6-12-3-8 5-2 13 5 6 17 6l-8 7q-12 8-26-3z', b) + cln('M14 36q4-14 15-17M21 39q1-8 6-12', a, 2),
  rover: (a, b) => cln('M17 44L41 14', b, 7) + aLine('M22 37.7h.01M26.500 32h.01M31 26.500h.01M35.500 21h.01', a, 3) + P('M38 10l8 6-4 5-8-6z', b) + cln('M38 42v-9l7-2v9', b, 2.4) + aCirc(36, 42, 2.8, b) + aCirc(43, 40, 2.8, b),
  reef: (a, b) => P('M14 37h32l-5 9H19z', b) + P('M29 11v24H15q9-8 14-24zM32 15q10 6 13 20H32z', b) + cln('M12 50q4-3 8 0t8 0 8 0 8 0', b, 2.2) };
function clubCrest(k, sz = 40) {
  const C = CLUBS[k], [a, b] = C.col; if (k === 'team') return `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" aria-hidden="true">${gull(1)}</svg>`;
  return `<svg viewBox="0 0 60 60" width="${sz}" height="${sz}" aria-hidden="true"><path d="${CRESTAT[C.sp]}" fill="${a}" stroke="${b}" stroke-width="3.500"/>${CRESTMARK[k](a, b)}</svg>`;
}
// the usual portrait with the club's kit on top: cap and buttoned shirt, headband and vest, or a collared shirt with a stripe
function clubFace(p, k, sz) {
  const { sp, col: [a, b] } = CLUBS[k], f = face({ ...p, c: a }, sz), i = f.lastIndexOf('</svg>'), line = (d, w = 2) => `<path d="${d}" fill="none" stroke="${b}" stroke-width="${w}"/>`;
  const kit = sp === 'base' ? P('M12 60q1-13 11-15l7 6 7-6q10 2 11 15z', '#fffaf0') + `<path d="M23 45l7 6 7-6M30 51v9" fill="none" stroke="${k === 'team' ? b : a}" stroke-width="2"/>` + P('M17.500 21q0-14 12.500-14t12.500 14z', a) + P('M15 20.500q15-5 30 0v3q-15-4-30 0z', b)
    : sp === 'hoop' ? P('M12 60q1-13 11-15 7 13 14 0 10 2 11 15z', a) + line('M23 45q7 13 14 0', 2.4) + P('M18 18.500q12-4 24 0v4q-12-4-24 0z', b)
      : P('M12 60q1-13 11-15l7 7 7-7q10 2 11 15z', a) + P('M22.500 44.500l7.500 7.500-5 4-5-10zM37.500 44.500l-7.500 7.500 5 4 5-10z', b) + line('M17 60V49M43 60V49', 3);
  return f.slice(0, i) + kit + f.slice(i);
}
// the paper's picture for the other two sports
const aArena = () => R(-20, -6, 120, 80, '#24323c') + aLine(aDots(aSpan(60, i => [-16 + i % 20 * 6 + (i / 20 | 0) * 3, 4 + (i / 20 | 0) * 7])), '#f3b48f', 3.4) + P('M-20 32h120v42H-20z', '#c98a4b') + P('M22 40h36l12 34H10z', '#a5512b') + cln('M22 40h36l12 34M22 40L10 74M-20 40H100M30 40q10 14 20 0', '#fff', 1.4) + R(28, 10, 24, 16, '#fff', 'rx="1"') + cln('M35 15h10v7H35z', '#c93a26', 1.4) + cln('M35 25h10', '#e8742c', 2) + cln('M36 26l2 7h4l2-7', '#fff', 1) + aCirc(40, 21, 3.4, '#e8742c');
const aPitch = () => R(-20, -6, 120, 80, 'var(--s2)') + P('M-20 12h120v16H-20z', '#35626b') + aLine(aDots(aSpan(40, i => [-16 + i % 20 * 6 + (i / 20 | 0) * 3, 17 + (i / 20 | 0) * 6])), '#f3b48f', 3.2) + P('M-20 28h120v46H-20z', '#5f9f6b') + P('M-20 36h120v8H-20zM-20 54h120v9H-20z', '#6fae7a') + cln('M-2 74l12-34h60l12 34M24 40l-4 14h40l-4-14', '#fff', 1.3) + cln('M28 40V24h24v16', '#fff', 2.4) + cln('M32 25v14M36 25v14M40 25v14M44 25v14M48 25v14M29 29h22M29 34h22', '#ffffff90', .7) + aCirc(48, 62, 4.2, '#fff') + P('M48 59.600l2.400 1.800-.900 2.700h-3l-.900-2.700z', '#1f3340');
