// Room to Grow: city drawings. Each city is 1560 units wide, three districts of 520, street level at y 500.
const OWN = { you: '#cf3f2b', mer: '#23568c', cro: '#6a4596', ind: '#7d6234' };
const WALL = [['#f7ead2', '#dcc6a2'], ['#efc09f', '#d19b78'], ['#bfe0d8', '#92bdb5'], ['#f5d489', '#d8b15f'], ['#e39a86', '#c27562'], ['#cddcec', '#a3b8ce'], ['#f4f1ea', '#d2cbbd']];
const LIT = 'var(--lit)', DARK = 'var(--pane)';
const R = (x, y, w, h, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${o}/>`;
const P = (d, f, o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
const slotX = h => h.d % 3 * 520 + 18 + h.slot * 99;
function panes(h, x, y, w, rows, cols, rh, ww, hh, arch) {
  let s = ''; const n = rows * cols, lit = Math.round(h.occ * n), gap = w / cols;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) { const i = (r * 7 + c * 5 + h.id * 3 + r * c) % n; s += R(+(x + c * gap + (gap - ww) / 2).toFixed(1), y + r * rh, ww, hh, i < lit ? LIT : DARK, arch ? `rx="${ww / 2.4}"` : 'rx="1"'); }
  return s;
}
const flag = (x, y, c, n = 26) => P(`M${x} ${y}V${y - n}`, 'none', 'stroke="#3b4a4f" stroke-width="2"') + `<path class="wave" d="M${x} ${y - n}q9-5 18 0t8 0v12q-9 5-18 0t-8 0z" fill="${c}"/>`;
function tower(h, snow) {
  const x = slotX(h), v = h.id % 3, o = OWN[h.o], [a, b] = WALL[h.paint === undefined ? (h.id * 3 + h.d) % WALL.length : h.paint], big = Math.floor((h.rooms - 50) / 25); let s = '', top = 0, w = 0, X = x, rf = 0;
  if (h.t === 1) {
    w = 92; const H = 62; top = 500 - H; rf = top - 4; const door = ['#2f7f86', '#cf6a4a', '#e0a63d'][v];
    s += R(x, top, w, H, a) + R(x + 74, top, 18, H, b) + R(x - 4, top - 6, w + 8, 9, b) + R(x - 4, top - 6, w + 8, 3, '#fff', 'opacity=".5"');
    for (let f = 0; f < 2; f++) { const y = top + 7 + f * 31; for (let i = 0; i < 3; i++) { const on = (i + f * 3 + h.id) % 6 < Math.round(h.occ * 6); s += R(x + 5 + i * 24, y + 1, 9, 19 + f * 2, door) + R(x + 16 + i * 24, y + 3, 9, 9, on ? LIT : DARK); } }
    s += R(x, top + 27, 74, 3, b) + Array.from({ length: 13 }, (_, i) => R(x + i * 6, top + 19, 1.5, 9, '#fff', 'opacity=".75"')).join('') + R(x, top + 18, 74, 2, '#fff');
    s += R(x + 78, top + 34, 11, 28, LIT);
    s += R(x + 9, top - 64, 4, 60, '#4b5a5e') + `<path d="M${x} ${top - 86}h40l12 13-12 13h-40z" fill="${o}"/><path d="M${x + 4} ${top - 82}h34l8.500 9-8.500 9h-34z" fill="none" stroke="var(--lit)" stroke-width="2" stroke-dasharray="3 3"/>` + P(`M${x + 18} ${top - 79}l2 4 5 .5-3.500 3.200 1 4.600-4.500-2.300-4.500 2.300 1-4.600-3.500-3.200 5-.5z`, '#fff');
    top -= 86;
  } else if (h.t === 2) {
    const f = 6 + clamp(big, 0, 3), rh = 25; w = 78; X = x + 7; const H = f * rh + 44; top = 500 - H; rf = top;
    s += R(X, top, w, H, a) + R(X + w - 16, top, 16, H, b);
    if (v === 0) { s += R(X + 12, top - 12, w - 24, 12, a) + R(X + 24, top - 24, w - 48, 12, b) + [14, 38, 62].map(i => R(X + i - 1, top, 3, H - 40, b, 'opacity=".7"')).join('') + panes(h, X + 2, top + 10, w - 4, f, 3, rh, 13, 14); top -= 24; }
    if (v === 1) { s += R(X - 4, top - 7, w + 8, 9, b) + R(X - 2, top + rh * 2 + 2, w + 4, 3, b) + panes(h, X + 2, top + 10, w - 6, f, 4, rh, 10, 15, 1); top -= 7; }
    if (v === 2) { s += R(X, top - 4, w, 5, b) + R(X + 10, top - 14, 22, 11, b) + Array.from({ length: f }, (_, i) => R(X + 5, top + 8 + i * rh, w - 24, 16, DARK)).join('') + panes(h, X + 5, top + 9, w - 24, f, 3, rh, 16, 14); top -= 14; }
    s += R(X + 4, 468, w - 8, 32, '#39454a') + R(X + 8, 472, 24, 28, LIT) + R(X + 44, 472, 24, 28, LIT) + R(X + 34, 470, 9, 30, '#2b3437') + P(`M${X - 3} 466h${w + 6}l4 10H${X - 7}z`, o) + Array.from({ length: 6 }, (_, i) => P(`M${X + 2 + i * 14} 466h6l1 10h-7z`, '#fff', 'opacity=".55"')).join('');
    s += R(X - 13, 500 - H + 14, 13, 64, o, 'rx="2"') + [0, 1, 2, 3].map(i => `<circle cx="${X - 6.5}" cy="${500 - H + 24 + i * 14}" r="2.600" fill="var(--lit)"/>`).join('');
  } else {
    const f = 9 + clamp(big, 0, 3), rh = 24; w = 80; X = x + 6; const H = f * rh + 62; top = 500 - H; rf = top;
    s += R(X, top, w, H, a) + R(X + w - 18, top, 18, H, b) + panes(h, X + 4, top + 12, w - 8, f, 4, rh, 10, 14, v === 1) + [0, .5].map(k => R(X - 3, top + Math.round(f * k) * rh + 4, w + 6, 4, b)).join('');
    if (v === 0) { s += P(`M${X + 8} ${top}q4-40 32-42 28 2 32 42z`, '#5d9c95') + P(`M${X + 40} ${top - 42}q28 2 32 42h-16q-2-30-16-42z`, '#437a75') + R(X + 36, top - 54, 8, 14, a); s += flag(X + 40, top - 52, o); top -= 80; }
    if (v === 1) { s += R(X + 8, top - 16, w - 16, 16, a) + P(`M${X + 14} ${top - 16}l26-46 26 46z`, '#8d5b4c') + P(`M${X + 40} ${top - 62}l26 46h-16z`, '#6e4439') + flag(X + 40, top - 58, o); top -= 86; }
    if (v === 2) { s += [4, w - 24].map(i => R(X + i, top - 24, 20, 24, a) + P(`M${X + i - 3} ${top - 24}l13-16 13 16z`, '#46616a')).join('') + R(X + 24, top - 8, w - 48, 8, b) + flag(X + 40, top - 6, o, 34); top -= 44; }
    s += R(X - 8, 452, w + 16, 48, a) + R(X - 11, 446, w + 22, 8, b) + [0, 1, 2, 3, 4, 5].map(i => R(X - 4 + i * 16, 456, 6, 44, '#fff', 'opacity=".85"')).join('') + R(X + 30, 464, 20, 36, LIT) + [6, 57].map(i => R(X + i + 1, 466, 14, 24, LIT)).join('') + P(`M${X + 18} 462h44l5 9H${X + 13}z`, o) + R(X + 30, 497, 20, 6, o);
  }
  if (h.am.includes('roof') && h.t > 1) { const y = h.t === 3 ? 446 : rf - 4, a = h.t === 3 ? [-10, 72] : [0, 60]; s += a.map((i, n) => P(`M${X + i} ${y - 11}q9-10 18 0z`, n ? '#fff' : o) + P(`M${X + i + 9} ${y - 12}v13`, 'none', 'stroke="#4b5a5e" stroke-width="1.500"')).join(''); }
  if (h.cond < 45) s += P(`M${x + 20} 470l5-14 6 4 4-13M${x + 60} 452l-4 11 7 5-3 12`, 'none', 'stroke="#5a4636" stroke-width="2" opacity=".55"') + R(X, 440, w, 60, '#6b5a43', 'opacity=".13"');
  if (snow) s += P(`M${X - 4} ${rf - 2}q${w / 2 + 4}-9 ${w + 8} 0v5q-6 6-14 2-8 6-18 0-10 6-20 0-9 6-18 0-12 4-${w - 62}-2z`, '#fff') + (h.t > 1 ? P(`M${X - 4} 465h${w + 8}v4q-22 4-44 0t-${w - 36} 0z`, '#fff') : '');
  return { s, top, X, w };
}
function hotelArt(h, sel, snow) {
  const x = slotX(h), o = OWN[h.o]; let b;
  if (h.work && h.work.k === 'build') { const k = 1 - h.work.w / 14, H = 30 + 130 * k; b = { top: 300, X: x + 7, w: 78, s: R(x + 7, 500 - H, 78, H, '#c9b79c') + Array.from({ length: Math.floor(H / 25) }, (_, i) => R(x + 7, 500 - (i + 1) * 25, 78, 4, '#9c8868')).join('') + R(x + 60, 310, 6, 190, '#e0a02e') + R(x - 2, 310, 98, 6, '#e0a02e') + P(`M${x + 14} 316v40`, 'none', 'stroke="#444" stroke-width="2"') + R(x + 5, 356, 18, 11, '#8a6d4a') + R(x + 56, 318, 14, 14, '#cf3f2b') }; }
  else b = tower(h, snow);
  let s = `<ellipse cx="${x + 48}" cy="501" rx="56" ry="7" fill="#08343c" opacity=".28"/>${b.s}`;
  if (h.work && h.work.k !== 'build') s += `<g stroke="#fff" stroke-width="2.500" opacity=".92"><path d="M${b.X - 5} 500V${Math.max(b.top, 230)}M${b.X + b.w + 5} 500V${Math.max(b.top, 230)}M${b.X + b.w / 2} 500V${Math.max(b.top, 230)}"/>${Array.from({ length: 8 }, (_, i) => 480 - i * 30).filter(y => y > b.top).map(y => `<path d="M${b.X - 8} ${y}h${b.w + 16}"/>`).join('')}</g>`;
  if (h.am.includes('pool') && !h.work) s += `<ellipse cx="${x + 76}" cy="507" rx="21" ry="6" fill="#fff"/><ellipse cx="${x + 76}" cy="507" rx="18" ry="4.500" fill="#3fc1cf"/>`;
  const words = h.name.split(' '), l = h.name.length > 11 && words.length > 1 ? [words.slice(0, -1).join(' '), words[words.length - 1]] : [h.name];
  s += R(x - 1, 516, 95, l.length > 1 ? 38 : 22, o, 'rx="5"') + l.map((t, i) => `<text x="${x + 46.5}" y="${532 + i * 16}" text-anchor="middle" font-size="${t.length > 12 ? 12 : 14.5}" font-weight="600" fill="#fff">${t}</text>`).join('');
  if (sel) s += `<path d="M${x + 38} ${b.top - 24}h18l-9 13z" fill="#fff" class="bob"/><rect x="${x - 3.5}" y="513.500" width="100" height="${l.length > 1 ? 43 : 27}" rx="7" fill="none" stroke="#fff" stroke-width="2.500"/>`;
  if (h.ask) s += `<g class="bob"><rect x="${x + 11}" y="${b.top - 44}" width="72" height="25" rx="5" fill="#fff"/><path d="M${x + 41} ${b.top - 20}h12l-6 7z" fill="#fff"/><text x="${x + 47}" y="${b.top - 26}" text-anchor="middle" font-size="15" font-weight="800" fill="#b93522">For sale</text></g>`;
  if (h.party) s += `<g class="bob">${[[8, '#cf3f2b'], [22, '#ffd34d'], [74, '#2f7f86'], [88, '#fff']].map(([i, c], n) => P(`M${x + i} ${b.top + 30}q4 -14 0 -26`, 'none', 'stroke="#4b5a5e" stroke-width="1.200"') + `<ellipse cx="${x + i}" cy="${b.top - 4 - n % 2 * 8}" rx="8" ry="10" fill="${c}"/>`).join('')}</g>`;
  if (h.flag) s += flag(x + 90, b.top + 12, OWN.you, 34);
  if (h.war) s += `<g><circle cx="${x + 84}" cy="${b.top + 8}" r="15" fill="#ffd34d"/><text x="${x + 84}" y="${b.top + 14}" text-anchor="middle" font-size="17" font-weight="800" fill="#6a2a10">%</text></g>`;
  return `<g role="button" tabindex="0" data-a="sel" data-v="${h.id}" aria-label="${h.name}, ${CO[h.o]}, ${Math.round(h.occ * 100)}% full">${R(x - 2, Math.min(b.top, 380) - 20, 98, 580 - Math.min(b.top, 380), 'transparent')}${s}</g>`;
}
// ---------- scenery ----------
const pine = (x, y, k, snow) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-3, -12, 6, 12, '#6b4a33')}${P('M0-70l17 28h-8l13 20H8l12 14h-40l12-14h-14l13-20h-8z', 'var(--pine)')}${snow ? P('M0-70l9 15q-5 4-9 0-5 4-9 0zM-13-22l5-8q8 5 16 0l5 8q-7 5-13 0-7 5-13 0z', '#fff') : ''}</g>`;
const palm = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">${P('M-3 0q6-34 0-66l6-1q7 34 3 67z', '#a9744b')}${['M2-66q-26-16-38 6 20-10 38-6z', 'M2-66q24-20 40 2-20-8-40-2z', 'M2-66q-20-28-34-16 20 2 34 16z', 'M2-66q14-30 30-20-18 4-30 20z', 'M2-66q-20 4-22 26 8-18 22-26z', 'M2-66q22 2 24 26-10-18-24-26z'].map((d, i) => P(d, i % 2 ? 'var(--palm)' : 'var(--palm2)')).join('')}</g>`;
const tree = (x, y, k, c) => `<g transform="translate(${x} ${y}) scale(${k})">${R(-3, -26, 6, 26, '#7a5638')}<circle cy="-42" r="21" fill="${c}"/><circle cx="-13" cy="-32" r="14" fill="${c}"/><circle cx="13" cy="-32" r="14" fill="${c}"/><circle cx="-6" cy="-47" r="11" fill="#fff" opacity=".14"/></g>`;
const lamp = x => `<g>${R(x, 458, 3, 46, '#33474d')}${R(x - 5, 455, 13, 4, '#33474d')}<circle cx="${x + 1.5}" cy="463" r="5" fill="var(--lit)"/><circle cx="${x + 1.5}" cy="463" r="17" fill="var(--lit)" opacity="var(--glow)"/></g>`;
const cloud = (x, y, k, n) => `<g class="cloud c${n}"><path transform="translate(${x} ${y}) scale(${k})" d="M0 0q-2-16 15-17 5-18 24-14 16-12 27 5 18-2 19 13 12 2 9 13z" fill="#fff" opacity="var(--cl)"/></g>`;
const block = (x, y, w, f) => R(x, y, w, 500 - y, f);
function skyline(from, to, hi, lo, f, step) { let s = ''; for (let x = from, i = 0; x < to; i++) { const w = step * (.7 + ((i * 53) % 10) / 14), y = 500 - lo - ((i * 97 + 31) % 100) / 100 * (hi - lo); s += block(x, y, w - 3, f); if (i % 4 === 1) s += R(x + w / 2 - 2, y - 22, 3, 22, f); if (i % 5 === 2) s += P(`M${x} ${y}l${(w - 3) / 2}-18 ${(w - 3) / 2} 18z`, f); x += w; } return s; }
const car = (n, c, bus) => `<g class="car k${n}">${bus ? R(0, 556, 74, 27, c, 'rx="5"') + [6, 22, 38, 54].map(i => R(i, 561, 12, 10, '#cfe9ee', 'rx="2"')).join('') : P('M4 572q0-6 8-6l7-9q2-2 5-2h15q4 0 6 3l7 8q8 0 8 7v7H4z', c) + P('M20 565l5-7h7v7zM35 558h5l5 7H35z', '#cfe9ee')}<circle cx="16" cy="582" r="6" fill="#1d2b30"/><circle cx="${bus ? 58 : 47}" cy="582" r="6" fill="#1d2b30"/><circle cx="16" cy="582" r="2" fill="#aab"/><circle cx="${bus ? 58 : 47}" cy="582" r="2" fill="#aab"/></g>`;
const walker = (n, c, k) => `<g class="walk w${n}"><circle cx="0" cy="488" r="4" fill="${k}"/><path d="M-4 494q4-4 8 0l1 11h-10z" fill="${c}"/><path d="M-2 504v6M2 504v6" stroke="#2b3a40" stroke-width="2.200"/><rect x="6" y="502" width="6" height="8" rx="1" fill="#6b4a33"/></g>`;
function scene(ci, wk) {
  const q = Math.floor((wk - 1) % 52 / 13), winter = q === 0, fall = q === 3, snow = ci === 1 && (winter || q === 3);
  const leaf = ci === 1 && winter ? '#b9ccd0' : fall ? 'var(--fall)' : winter ? '#8aa07a' : 'var(--leaf)';
  let s = `<defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient><linearGradient id="sea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--sea1)"/><stop offset="1" stop-color="var(--sea2)"/></linearGradient></defs>` + R(0, 0, 1560, 510, 'url(#sky)') + R(0, -400, 1560, 401, 'var(--s1)');
  s += `<circle cx="${[1190, 760, 420][ci]}" cy="190" r="48" fill="var(--sun)"/><circle cx="${[1190, 760, 420][ci]}" cy="190" r="74" fill="var(--sun)" opacity=".22"/>` + cloud(120, 130, 1.1, 1) + cloud(620, 90, .9, 2) + cloud(1040, 150, 1.2, 3);
  if (ci === 0) {
    s += P('M0 420Q140 330 330 395T700 372T1060 410T1300 380V500H0z', 'var(--h1)') + skyline(470, 1050, 270, 90, 'var(--h2)', 48) + P('M0 455Q180 392 420 446T820 440T1050 460V500H0z', 'var(--h3)');
    s += `<g>${R(404, 366, 14, 134, 'var(--h2)')}${P('M392 340h38l-5 28h-28z', 'var(--pane)')}${R(389, 334, 44, 7, 'var(--h2)')}${R(410, 312, 2, 22, 'var(--h2)')}</g>`;
    s += R(1036, 404, 524, 100, 'url(#sea)') + [[1070, 420, 60], [1180, 436, 40], [1300, 424, 70], [1440, 440, 60], [1120, 456, 50], [1370, 462, 60]].map(([x, y, w]) => R(x, y, w, 2, '#fff', 'opacity=".45"')).join('');
    s += P('M1470 404q30-20 90-16v16z', 'var(--h3)') + P('M1508 392l5-74h16l5 74z', '#fff') + R(1511, 346, 21, 13, '#cf3f2b') + R(1512, 308, 17, 11, 'var(--lit)') + P('M1509 308l11-12 12 12z', '#cf3f2b');
    s += `<g class="boat">${P('M1100 428h56l-9 13h-39z', '#fff')}${P('M1126 424v-42l24 42z', '#fff')}${P('M1122 424v-34l-17 34z', '#cf3f2b')}</g>`;
    s += `<g class="plane"><path d="M150 206l64-7 34-22 12 1-14 22 46-4 12-13 8 1-5 20-26 7-60 6-36 24-10-1 16-24-38 1z" fill="#fff"/></g>`;
    s += [8, 508, 1012].map((x, i) => palm(x, 503, .95 + i * .06)).join('') + palm(1546, 503, 1.15);
  } else if (ci === 1) {
    const cap = (x, y, k) => P(`M${x} ${y}l${-46 * k} ${64 * k} ${18 * k} ${-10 * k} ${12 * k} ${14 * k} ${16 * k} ${-16 * k} ${16 * k} ${14 * k} ${14 * k} ${-12 * k} ${16 * k} ${10 * k}z`, '#fff', 'opacity=".95"');
    s += P('M-20 440L190 210 330 350 500 190 690 390 860 230 1060 400 1230 120 1580 440V500H-20z', 'var(--h1)') + P('M1230 120L1580 440V500H1300z', 'var(--h2)') + P('M190 210L330 350 300 500H240z', 'var(--h2)') + P('M500 190l190 200-40 110H560z', 'var(--h2)') + P('M860 230l200 170-20 100H920z', 'var(--h2)') + cap(190, 210, .9) + cap(500, 190, 1.05) + cap(860, 230, .85) + cap(1230, 120, 1.5);
    s += P('M0 462Q240 400 520 452T1000 446T1560 420V500H0z', snow ? 'var(--snow)' : 'var(--h3)') + P('M1240 260q30 90 130 130t190 60v50h-420q90-90 100-240z', snow ? 'var(--snow)' : 'var(--leaf)', 'opacity=".95"');
    s += P('M1080 390L1500 236', 'none', 'stroke="#33474d" stroke-width="2"') + [0, 1, 2, 3].map(i => `<g transform="translate(${1130 + i * 100} ${372 - i * 36.7})"><path d="M0 0v16h-7v12h14" fill="none" stroke="#33474d" stroke-width="2.500"/><circle cx="-1" cy="16" r="4" fill="${['#cf3f2b', '#e0a63d', '#23568c', '#cf3f2b'][i]}"/></g>`).join('') + R(1296, 311, 5, 90, '#33474d');
    s += Array.from({ length: 26 }, (_, i) => pine(20 + i * 61 + (i * 37) % 24, 470 - (i * 29) % 30, .55 + (i * 13 % 10) / 28, snow)).join('') + [8, 508, 1014, 1548].map(x => pine(x, 503, 1.15, snow)).join('');
  } else {
    s += P('M0 430Q300 380 700 420T1560 400V500H0z', 'var(--h1)') + skyline(0, 1560, 330, 150, 'var(--h1)', 58) + skyline(480, 1080, 400, 220, 'var(--h2)', 52) + skyline(0, 500, 200, 80, 'var(--h2)', 60);
    s += `<g>${R(236, 286, 48, 214, 'var(--h3)')}${P('M230 286h60l-30-52z', 'var(--h2)')}<circle cx="260" cy="318" r="17" fill="#fff"/><path d="M260 318v-11M260 318l8 5" stroke="#33474d" stroke-width="2.500"/></g>`;
    s += `<g>${R(1200, 420, 220, 80, 'var(--h3)')}${R(1262, 390, 96, 32, 'var(--h3)')}${P('M1268 390q4-54 42-56 38 2 42 56z', 'var(--dome)')}${R(1306, 308, 8, 28, 'var(--dome)')}${Array.from({ length: 11 }, (_, i) => R(1208 + i * 19.500, 432, 7, 68, '#fff', 'opacity=".4"')).join('')}</g>`;
    s += R(0, 452, 500, 6, 'var(--h2)') + `<g class="train">${[0, 78, 156].map((x, i) => R(x - 240, 428, 74, 24, i === 2 ? '#cf3f2b' : '#f4f1ea', 'rx="5"') + [8, 28, 48].map(k => R(x - 240 + k, 433, 14, 9, '#3a5a66', 'rx="2"')).join('')).join('')}</g>` + Array.from({ length: 7 }, (_, i) => R(20 + i * 74, 458, 9, 42, 'var(--h2)')).join('');
    s += [8, 508, 1012, 1548].map(x => tree(x, 503, 1.1, leaf)).join('') + [1110, 1190, 1440, 1500].map((x, i) => tree(x, 498, .8 + i % 2 * .2, leaf)).join('');
  }
  s += bird + (ci === 0 && q === 3 || ci === 2 && q === 1 ? rain : ''); s += R(0, 500, 1560, 58, 'var(--walk)') + R(0, 500, 1560, 4, '#fff', 'opacity=".5"') + R(0, 554, 1560, 5, 'var(--kerb)') + R(0, 559, 1560, 400, 'var(--road)') + Array.from({ length: 26 }, (_, i) => R(12 + i * 60, 598, 32, 4, 'var(--dash)')).join('');
  if (snow) s += R(0, 498, 1560, 7, '#fff') + `<g class="snowfall">${Array.from({ length: 70 }, (_, i) => `<circle cx="${(i * i * 37 + i * 211) % 1560}" cy="${(i * i * 53 + i * 131) % 520 - 20}" r="${1.500 + i % 3}" fill="#fff" opacity=".85"/>`).join('')}</g>`;
  return s;
}
const lamps = () => [112, 312, 412, 632, 832, 932, 1152, 1352, 1452].map(lamp).join('');
const life = ci => walker(1, '#cf3f2b', '#8d5b3c') + walker(2, '#23568c', '#f0c9a4') + walker(3, '#e0a63d', '#c68a5e') + walker(4, '#2f7f86', '#5d3a26') + car(1, '#cf3f2b') + car(2, '#f4f1ea') + car(3, ['#e0a63d', '#2f7f86', '#23568c'][ci], 1);
function face(p, sz = 52) {
  const f = p.face, sk = ['#f2cda8', '#d79f74', '#a86f48', '#7a4a2e'][f % 4], hr = ['#2c221e', '#5b3a22', '#a5632f', '#8b8b8b', '#1c1c22'][(f >> 2) % 5], cl = { ops: '#2f7f86', fin: '#23568c', mkt: '#cf3f2b', dev: '#b8791f' }[p.r] || p.c || '#2f7f86', st = /^(Nora|Priya|Ines|Amara|Wen|Odette|Salma|Mei|Yara|Helena|Marguerite) /.test(p.name || '') ? [1, 3][(f >> 5) % 2 ? 0 : 1] : [0, 2][(f >> 6) % 2];
  return `<svg width="${sz}" height="${sz}" viewBox="0 0 60 60" aria-hidden="true"><rect width="60" height="60" rx="14" fill="${cl}" opacity=".22"/>${st === 1 ? P('M15 28q0-20 15-20t15 20v18H15z', hr) : ''}${P('M10 60q2-15 20-15t20 15z', cl)}${P('M25 38h10v9q-5 5-10 0z', sk)}<ellipse cx="30" cy="29" rx="11" ry="13" fill="${sk}"/>${[P('M18 28q-1-17 12-17t12 17q-4-9-12-9t-12 9z', hr), P('M18 30q0-19 12-19t12 19q-6-3-9-11-4 8-15 11z', hr), P('M18 25q2-15 13-14 12 1 11 14-9-2-13-7-3 5-11 7z', hr), `<circle cx="30" cy="10" r="6" fill="${hr}"/>` + P('M18 27q0-16 12-16t12 16q-5-8-12-8t-12 8z', hr)][st]}<circle cx="26" cy="30" r="1.500" fill="#222"/><circle cx="34" cy="30" r="1.500" fill="#222"/>${P('M26 36q4 3 8 0', 'none', 'stroke="#7a3b2c" stroke-width="1.600" stroke-linecap="round"')}${(f >> 8) % 3 === 0 ? '<g fill="none" stroke="#333" stroke-width="1.300"><circle cx="26" cy="30" r="4"/><circle cx="34" cy="30" r="4"/></g>' : ''}</svg>`;
}
// ---------- inside a hotel ----------
function inside(h, s) {
  const o = h.deco ? DECO[h.deco.k].c[2] : OWN[h.o], t = h.t, W = 400, wall = h.deco ? DECO[h.deco.k].c : [null, ['#f0d9ae', '#e8cb98'], ['#d5e6e1', '#c5dad4'], ['#efdcd0', '#e4cbbb']][t], dc = h.deco && DECO[h.deco.k].c, wood = [null, '#b98754', '#8f6a4c', '#6d4a3a'][t], fl = t === 1 ? 2 : 3, cw = 60, rh = 54;
  const roof = h.am.includes('roof') ? 46 : 14, under = ['pool', 'spa'].filter(k => h.am.includes(k)), H = roof + fl * rh + 72 + (under.length ? 54 : 0) + 8, n = fl * 6, full = Math.round(h.occ * n), worn = h.cond < 50, wk = h.work && h.work.k;
  let g = R(0, 0, W, H, 'var(--s1)') + R(0, 0, W, H * .6, 'url(#in1)') + R(0, roof + fl * rh + 66, W, H, '#6e5846');
  const x0 = 20, y0 = roof, man = (x, y, c, k, q = 1) => `<g transform="translate(${x} ${y}) scale(${q})"><circle cy="-24" r="4.500" fill="${k}"/><path d="M-5-17q5-4 10 0l1.500 11h-13z" fill="${c}"/><path d="M-2.500-6v6M2.500-6v6" stroke="#2b3a40" stroke-width="2.600"/></g>`, SK = ['#f2cda8', '#8d5b3c', '#d79f74', '#5d3a26'], CL = ['#cf3f2b', '#23568c', '#e0a63d', '#2f7f86', '#8c5aa8'];
  if (h.am.includes('roof')) { g += [70, 170, 270].map((x, i) => P(`M${x} ${y0 - 26}q22-16 44 0z`, i % 2 ? '#fff' : o) + R(x + 21, y0 - 26, 2, 26, '#5b4a3c') + R(x + 8, y0 - 9, 28, 3, wood) + man(x + 4, y0, CL[i], SK[i], .8) + man(x + 41, y0, CL[i + 1], SK[i + 1], .8)).join('') + P(`M20 ${y0 - 34}q90 14 180 0t180 0`, 'none', 'stroke="#5b4a3c"') + Array.from({ length: 12 }, (_, i) => `<circle cx="${35 + i * 30}" cy="${y0 - 32 + (i < 6 ? 28 : -28) * ((15 + i % 6 * 30) / 180) * (1 - (15 + i % 6 * 30) / 180)}" r="2.500" fill="#ffe28a"/>`).join(''); }
  g += R(x0 - 6, y0 - 6, 372, 7, '#5b4a3c');
  for (let r = 0; r < fl; r++) for (let c = 0; c < 6; c++) {
    const i = r * 6 + c, on = (i * 7 + h.id * 5 + s.week * 5) % n < full, x = x0 + c * cw, y = y0 + r * rh, sk = SK[(i + s.week) % 4], shut2 = wk && (wk !== 'amen') && (wk !== 'refresh' || i % 2);
    g += R(x, y, cw, rh, wall[(r + c) % 2]) + (t === 3 ? [8, 18, 28, 38, 48].map(k => R(x + k, y, 1.500, 48, '#fff', 'opacity=".5"')).join('') : '') + R(x, y + rh - 6, cw, 6, wood);
    if (shut2) { g += P(`M${x + 14} ${y + 48}l8-38h6l8 38M${x + 18} ${y + 30}h14M${x + 16} ${y + 39}h18`, 'none', 'stroke="#c98a2b" stroke-width="2.500"') + R(x + 40, y + 38, 12, 10, '#e8e2d5') + R(x + 40, y + 38, 12, 3, o); }
    else {
      g += R(x + 36, y + 8, 16, 17, '#fff') + R(x + 38, y + 10, 12, 13, on ? '#9fd3dc' : '#54727c') + R(x + 35, y + 6, 5, 21, o, 'opacity=".75"') + R(x + 48, y + 6, 5, 21, o, 'opacity=".75"');
      g += R(x + 5, y + 26, 4, 22, wood) + R(x + 6, y + 37, 34, 8, '#fff') + R(x + 17, y + 35, 23, 10, on ? o : t === 1 ? '#7f9c98' : '#c9b18a', 'rx="2"') + R(x + 8, y + 45, 3, 4, wood) + R(x + 36, y + 45, 3, 4, wood) + R(x + 8, y + 33, 9, 5, '#fff', 'rx="2"') + R(x + 45, y + 36, 9, 12, wood) + R(x + 49, y + 30, 1.500, 6, '#555') + P(`M${x + 45} ${y + 31}l2-6h5l2 6z`, on ? '#ffe28a' : '#d8cdb8');
      if (on) g += i % 3 === 0 ? man(x + 43, y + 48, CL[i % 5], sk, .95) : `<circle cx="${x + 13}" cy="${y + 32}" r="4.500" fill="${sk}"/><path d="M${x + 9} ${y + 31}q4-6 8 0z" fill="#3b2a20"/>`; else g += R(x, y, cw, rh - 6, '#1f3c47', 'opacity=".3"');
      if (worn && (i * 3 + h.id) % 4 < 2) g += P(`M${x + 24} ${y}l3 8-4 5 5 8`, 'none', 'stroke="#7a5b3a" stroke-width="1.500"') + `<ellipse cx="${x + 20}" cy="${y + 12}" rx="8" ry="4" fill="#8a6a3e" opacity=".35"/>`;
    }
    g += R(x - 1, y, 2, rh, '#5b4a3c');
  }
  const y = y0 + fl * rh, side = ['bfast', 'dine', 'conf'].filter(k => h.am.includes(k)), lw = 360 - side.length * 78;
  g += R(x0, y, 360, 66, wall[0]) + R(x0, y + 60, 360, 6, t === 1 ? wood : '#e9e2d6') + R(x0, y - 2, 360, 3, '#5b4a3c') + R(x0 + 10, y + 14, 26, 46, '#bfe3ea') + R(x0 + 22, y + 14, 2, 46, '#fff') + R(x0 + 6, y + 10, 34, 4, o);
  const dk = x0 + lw - 78; g += R(dk, y + 36, 58, 24, wood) + R(dk - 3, y + 33, 64, 5, '#fff', 'opacity=".85"') + P(`M${dk + 12} ${y + 33}q0-6 6-6t6 6z`, '#e8b84b') + R(dk + 4, y + 10, 50, 13, o, 'rx="3"') + `<text x="${dk + 29}" y="${y + 20}" text-anchor="middle" font-size="10" font-weight="600" fill="#fff">Welcome</text>`;
  if (!shut(h)) { for (let i = 0; i <= h.staff; i++) g += `<g transform="translate(${dk + 34 + i * 9} ${y + 33})"><circle cy="-10" r="4" fill="${SK[(i + h.id) % 4]}"/><path d="M-4.500-4q4.500-4 9 0v4h-9z" fill="#24434c"/></g>`; const q = Math.min(4, Math.round(h.occ * 3.4) + (h.staff ? 0 : 1)); for (let i = 0; i < q; i++) if (dk - 14 - i * 17 > x0 + 44) g += man(dk - 14 - i * 17, y + 60, CL[(i + s.week) % 5], SK[(i + s.week) % 4], 1.05) + R(dk - 8 - i * 17, y + 52, 6, 8, '#6b4a33', 'rx="1"'); }
  if (t > 1) g += P(`M${x0 + 72} ${y}v10m-12 6q12 10 24 0`, 'none', 'stroke="#b98f3c" stroke-width="2"') + [-12, 0, 12].map(k => `<circle cx="${x0 + 72 + k}" cy="${y + 16 + (k ? 0 : 4)}" r="3" fill="#ffe28a"/>`).join('');
  side.forEach((k, i) => { const x = x0 + lw + i * 78; g += R(x, y, 78, 60, k === 'dine' ? '#7d3b35' : k === 'conf' ? '#c9d5dc' : '#f6e3b5') + R(x - 1, y, 2, 60, '#5b4a3c');
    if (k === 'conf') g += R(x + 14, y + 9, 50, 20, '#fff') + P(`M${x + 20} ${y + 24}l10-8 9 4 15-8`, 'none', `stroke="${o}" stroke-width="2"`) + R(x + 8, y + 42, 62, 5, wood) + R(x + 14, y + 47, 3, 13, wood) + R(x + 60, y + 47, 3, 13, wood) + [18, 38, 58].map((q, j) => `<circle cx="${x + q}" cy="${y + 36}" r="4" fill="${SK[j]}"/>`).join('');
    else g += [16, 50].map((q, j) => R(x + q - 8, y + 42, 26, 4, '#fff') + R(x + q + 3, y + 46, 3, 14, wood) + `<circle cx="${x + q - 5}" cy="${y + 33}" r="4" fill="${SK[(j + 1) % 4]}"/><circle cx="${x + q + 15}" cy="${y + 33}" r="4" fill="${SK[(j + 2) % 4]}"/>` + (k === 'dine' ? P(`M${x + q + 1} ${y + 14}l4-8 4 8z`, '#ffe28a') + R(x + q + 4, y, 1.500, 7, '#ddd') : R(x + q + 2, y + 37, 5, 5, '#cf6a4a'))).join(''); });
  under.forEach((k, i) => { const w = 360 / under.length, x = x0 + i * w, yy = y + 68; g += R(x, yy, w, 52, k === 'pool' ? '#bfe6ea' : '#d9c7b4') + (k === 'pool' ? R(x + 14, yy + 28, w - 28, 24, '#38b3c4') + [0, 1, 2].map(j => P(`M${x + 24 + j * (w / 3.4)} ${yy + 36}q6-5 12 0t12 0`, 'none', 'stroke="#fff" stroke-width="2"')).join('') + `<circle cx="${x + w * .45}" cy="${yy + 27}" r="5" fill="#8d5b3c"/><circle cx="${x + w * .62}" cy="${yy + 28}" r="7" fill="none" stroke="${o}" stroke-width="4"/>` + man(x + w - 24, yy + 28, CL[2], SK[0], .8) : R(x + 24, yy + 34, w - 60, 5, '#fff') + R(x + 28, yy + 39, 3, 13, wood) + R(x + w - 44, yy + 39, 3, 13, wood) + `<circle cx="${x + 30}" cy="${yy + 30}" r="4.500" fill="${SK[2]}"/>` + R(x + 36, yy + 28, w - 84, 6, '#8fc0b0', 'rx="3"') + [0, 1, 2].map(j => R(x + w - 30 + j * 7, yy + 40 - j * 3, 4, 12 + j * 3, '#f4e6c8') + `<circle cx="${x + w - 28 + j * 7}" cy="${yy + 37 - j * 3}" r="2" fill="#ffb547"/>`).join('')) + R(x - 1, yy, 2, 52, '#5b4a3c'); });
  g += R(x0 - 6, y0, 6, fl * rh + 66, '#5b4a3c') + R(x0 + 360, y0, 6, fl * rh + 66, '#5b4a3c');
  return `<svg class="inside" viewBox="0 0 ${W} ${H}" role="img" aria-label="Inside ${h.name}: ${Math.round(h.occ * 100)} percent full"><defs><linearGradient id="in1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient></defs>${g}</svg>`;
}
// festivals and roadworks on the street
const bunting = d => { const x = d * 520; return `<g>${[0, 1, 2].map(k => { const a = x + 10 + k * 168; return P(`M${a} 398q84 34 168 0`, 'none', 'stroke="#fff" stroke-width="2"') + Array.from({ length: 9 }, (_, i) => { const u = (i + .5) / 9, px = a + 168 * u, py = 398 + 68 * u * (1 - u); return P(`M${px - 7} ${py}h14l-7 14z`, ['#cf3f2b', '#ffd34d', '#2f7f86', '#fff'][i % 4]); }).join(''); }).join('')}</g>`; };
const cones = d => [60, 200, 340, 460].map(k => { const x = d * 520 + k; return P(`M${x} 556l6-20h5l6 20z`, '#e8742c') + R(x + 4, 544, 9, 4, '#fff') + R(x - 3, 555, 23, 4, '#c25a1c'); }).join('');
const thumb = h => { const x = slotX(h), b = h.work && h.work.k === 'build' ? null : tower(h, false), top = b ? b.top - 14 : 300, H = 512 - top, w = Math.max(104, H * .8); return `<svg class="thumb" viewBox="${x + 46 - w / 2} ${top} ${w} ${H}" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${b ? b.s : hotelArt(h, false, false)}</svg>`; };
