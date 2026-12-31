// Room to Grow: a page of its own for the few things that happen once in a company's life (#432). Drawing only: bigco.js decides when, and keeps the facts in s.page.
TABS.moments = U => {
  const { btn, $, usd, figs, esc } = U, fit = (t, w, max) => aNum(Math.min(max, w / Math.max(1, t.length) / .56)), put = (svg, x, y) => svg.replace('<svg', `<svg x="${x}" y="${y}"`);
  const co = () => U.S.founder.co || (mine(U.S)[0] || { name: 'Starlite' }).name, years = w => { const y = Math.floor(w / 52); return y < 1 ? 'less than a year' : `${y} year${y === 1 ? '' : 's'}`; };
  // a row of windows, some of them lit
  const wall = (x, y, w, rows, f, lit) => { const n = Math.floor((w - 8) / 16); return R(x, y, w, rows * 20 + 60, f) + aSpan(rows * n, i => R(x + 8 + i % n * 16, y + 10 + Math.floor(i / n) * 20, 8, 11, (i * 7 + rows) % 5 < 3 ? lit : '#0d2430')).join(''); };
  // a cinema front at night. The number is up in lights and the three commas glow
  const billion = () => {
    const bulbs = [...aSpan(24, i => [31 + i * 14.3, 77]), ...aSpan(24, i => [31 + i * 14.3, 169]), ...aSpan(6, i => [24, 85 + i * 15.6]), ...aSpan(6, i => [366, 85 + i * 15.6])], name = co().toUpperCase(), size = fit(name, 250, 24);
    return `<svg viewBox="0 0 390 262" role="img" aria-label="A theater sign at night reads one billion, with three glowing commas">${R(0, 0, 390, 262, '#0b2a3a')}${wall(0, 34, 72, 9, '#15394a', '#ffd98a')}${wall(318, 18, 72, 10, '#15394a', '#ffd98a')}${R(56, 26, 278, 236, '#7d2b22')}${aSpan(17, i => R(56 + i * 17, 26, 8, 40, '#8f362b')).join('')}${R(48, 18, 294, 10, '#e8c06a', 'rx="2"')}
      <text x="195" y="56" text-anchor="middle" font-size="${size}" font-weight="800" fill="#ffe9b8" letter-spacing="1">${esc(name)}</text>
      ${R(16, 69, 358, 108, '#c79a45', 'rx="6"')}${R(31, 84, 328, 78, '#fff8e6', 'rx="2"')}<text class="bil-n" x="195" y="137" text-anchor="middle" font-size="42" font-weight="800" fill="#241a12">1<tspan>,</tspan>000<tspan>,</tspan>000<tspan>,</tspan>000</text>
      <g class="bil-b">${bulbs.map(([x, y], i) => `<circle class="b${i % 3}" cx="${aNum(x)}" cy="${aNum(y)}" r="3.600" fill="#ffe9a8"/>`).join('')}</g>
      ${R(92, 177, 206, 60, '#3a1512')}${[104, 152, 200, 248].map(x => R(x, 185, 38, 52, '#ffce73') + R(x + 17, 185, 3, 52, '#7d4a1c') + aCirc(x + 13, 213, 2, '#7d4a1c') + aCirc(x + 24, 213, 2, '#7d4a1c')).join('')}${R(0, 237, 390, 25, '#23404b')}${P('M132 237h126l34 25H98z', '#b52f22')}</svg>`;
  };
  // their sign comes down off the roof on a rope while yours goes up
  const sign = (o, x, y, w, name, tilt) => { const h = 58, big = o === 'you' ? { d: MARKS.you } : null, n = fit(name, w - 62, 20); return `<g transform="translate(${x} ${y}) rotate(${tilt})">${R(0, 0, w, h, OWN[o], 'rx="4"')}${R(4, 4, w - 8, h - 8, 'none', 'rx="2" stroke="#fff6e0" stroke-width="2"')}${big ? P(big.d, '#fff6e0', 'transform="translate(29 29) scale(3.300)"') : coMark(o, 29, 29, 3.3, '#fff6e0')}<text x="54" y="${aNum(h / 2 + n * .35)}" font-size="${n}" font-weight="800" fill="#fff6e0">${esc(name)}</text></g>`; };
  const rival = p => `<svg viewBox="0 0 390 250" role="img" aria-label="Workers lower the ${esc(CO[p.o])} sign off a roof while the ${esc(co())} sign goes up">${R(0, 0, 390, 250, '#f2c58f')}${R(0, 128, 390, 60, '#f7dcae')}${wall(0, 150, 56, 5, '#c98f63', '#fff0c4')}${wall(338, 138, 52, 6, '#c98f63', '#fff0c4')}
      ${R(74, 122, 242, 128, '#8a4b2f')}${R(66, 114, 258, 11, '#efe0bd')}${aSpan(24, i => R(92 + i % 8 * 27, 140 + Math.floor(i / 8) * 34, 16, 22, i % 3 ? '#ffe9b0' : '#4d2a1c')).join('')}
      ${P('M120 114V88M270 114V88', 'none', 'stroke="#4d3a2a" stroke-width="5"')}${P('M195 0V20M195 20L112 32M195 20L278 32', 'none', 'stroke="#3a2c20" stroke-width="2.500"')}<g class="sw-up">${sign('you', 95, 32, 200, co(), 0)}</g>
      ${P('M318 116L352 96', 'none', 'stroke="#4d3a2a" stroke-width="5"')}${P('M352 96V150', 'none', 'stroke="#3a2c20" stroke-width="2.500"')}<g class="sw-down">${sign(p.o, 214, 176, 160, CO[p.o], -15)}</g></svg>`;
  // the check from the bet, in a frame on Walt's wall
  const check = to => { const who = esc(U.S.founder.n || co()); return `<svg class="mom-pic" viewBox="0 0 390 196" role="img" aria-label="A framed check for ${usd(to)} on the wall, next to a picture of Uncle Walt">${R(0, 0, 390, 196, '#2f6f6b')}${aSpan(20, i => R(i * 20, 0, 10, 196, '#34787a')).join('')}${R(0, 178, 390, 18, '#5a3b22')}
      ${R(17, 27, 242, 134, '#0003')}${R(12, 22, 242, 134, '#c79a45', 'rx="2"')}${R(19, 29, 228, 120, '#7d5a22')}${R(24, 34, 218, 110, '#fffaf0')}${R(32, 46, 202, 86, '#dcebd9')}${R(35, 49, 196, 80, 'none', 'stroke="#5f8f6a" stroke-width="1.500"')}
      <text x="43" y="66" font-size="11" font-weight="600" fill="#33503a">Pay to</text><text x="80" y="66" font-size="${fit(who, 142, 15)}" font-weight="800" fill="#1d2f22">${who}</text>${R(80, 71, 142, 1.5, '#5f8f6a')}<text x="43" y="98" font-size="${fit(usd(to), 120, 27)}" font-weight="800" fill="#b52f22">${usd(to)}</text><text x="43" y="119" font-size="12" font-weight="600" fill="#33503a">For: you were right, kid</text><text x="224" y="119" text-anchor="end" font-size="20" fill="#1d2f22" font-family="Oleo Script,cursive">Walt</text>
      ${R(281, 41, 92, 104, '#0003')}${R(276, 36, 92, 104, '#8a5a2c', 'rx="2"')}${R(284, 44, 76, 88, '#f3e2bf')}${put(face({ ...CEO.walt, c: '#7d6234' }, 76), 284, 52)}</svg>`; };
  const SAYS = { mer: '"I built it carefully. Do try not to paint anything red."', cro: '"Fine. Take it. Purple never looked good on you anyway."', pik: '"I would have fixed them all and sold them twice. Well played."', mar: '"The guests will ask for me. Tell them I am at the beach."', van: '"Already? I had not finished unpacking."', ost: '"My grandmother would have held out for more. Look after the staff."', dun: '"I counted it twice. It is a fair price."', tal: '"Keep the cranes. You will want them."', col: '"Nobody has ever bought us before. I will need a moment."' };
  const page = (pic, h, body, facts, go) => { $('dlg').innerHTML = `<div id="moment" class="mom">${pic}</div><div class="in"><h2 id="dlgt" tabindex="-1">${h}</h2>${body}${figs(facts)}<div class="col">${btn(go, 'pageok', '', false, 'go')}</div></div>${U.dlgX('pageok')}`; if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0; $('dlgt').focus({ preventScroll: true }); U.sfx.win(); };
  const PAGE = {
    bil: p => { const s = U.S; page(billion(), 'You are a billionaire', `<p id="dlgb">Three commas. You started with ${START[s.scen] || START.starlite}, and it took you ${years(p.w)}. Somewhere, Walt is telling a stranger about it.</p>`, [['Your net worth', usd(stake(s))], ['Hotels', mine(s).length], ['Cities', new Set(mine(s).map(cityOf)).size]], 'Keep going'); },
    rival: p => { const s = U.S, owed = p.loan + p.debt; page(rival(p), `${esc(CO[p.o])} is yours`, `<div class="mom-boss" id="dlgb">${face({ ...CEO[p.o], c: OWN[p.o] }, 64)}<p><b>${CEO[p.o].name}</b><br>${SAYS[p.o]}</p></div>`, [['Hotels you gained', p.n], ['Price', usd(p.price)], ['New debt', usd(owed)]], 'Open the doors'); const n = $('dlg').querySelector('.figs'), more = document.createElement('p'); more.className = 'soft'; more.textContent = `That makes ${mine(s).length} hotels.${p.debt ? ` ${usd(p.debt)} of the debt was theirs, and you pay it back now.` : ''}`; n.after(more); } };
  return {
    // nothing to redraw while the page is already up
    dialog: () => { const p = U.S.page; if (!$('dlg').open || !$('moment')) PAGE[p.k](p); },
    check,
    act: { pageok: () => { pageDone(U.S); U.free(); } },
  };
};
