// Room to Grow: the company museum (#199), a hallway you walk along sideways. Drawing only: what hangs there and what the plates say come from museum.js.
TABS.museum = U => {
  // names are kept the way the hotel page keeps them, so an ampersand in one is already written as text
  const esc = x => String(x).replace(/[<>"]/g, '');
  const svg = (w, h, b, c = '') => `<svg class="${c}" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${b}</svg>`;
  const frame = (w, h, b, wood = '#c99a45', mat = 0) => svg(w, h, R(0, 0, w, h, wood) + R(3, 3, w - 6, h - 6, '#000', 'opacity=".22"') + R(6, 6, w - 12, h - 12, wood) + R(11, 11, w - 22, h - 22, '#f7f0df') + `<svg x="${11 + mat}" y="${11 + mat}" width="${w - 22 - mat * 2}" height="${h - 22 - mat * 2}" preserveAspectRatio="xMidYMax slice" ${b}</svg>`);
  const fit = (t, w, max) => aNum(Math.min(max, w / Math.max(1, t.length) / .54));
  const lines = (t, n) => t.split(' ').reduce((a, w) => { if ((a[a.length - 1] + ' ' + w).length > n) a.push(w); else a[a.length - 1] = (a[a.length - 1] + ' ' + w).trim(); return a; }, ['']);
  // painted on the day: your colors and its class at the time, whatever became of it since
  const hotel = p => { const h = U.S.hotels.find(h => h.id === p.h); return h && { ...h, o: 'you', t: p.t || h.t, cond: 80, work: null, hung: 0 }; }, portrait = (h, w, H) => thumb(h).replace(/<svg class="thumb"/, `<svg x="0" y="0" width="${w}" height="${H}"`);
  const MARKS0 = LOGO.star;
  const two = t => { const a = lines(t, Math.ceil(t.length / 2) + 3); return [a[0], a.slice(1).join(' ')].filter(Boolean); };
  const co = () => U.S.founder.co || (mine(U.S)[0] || { name: 'Starlite' }).name;
  const ART = {
    sign: p => { const n = p.n.replace(/^Your first motel$/, 'Welcome').replace(/ motel$/i, ''), W = 270; return svg(W, 236, R(70, 150, 9, 78, '#6d7a7e') + R(191, 150, 9, 78, '#6d7a7e') + R(40, 226, 190, 10, '#efe3c8', 'rx="2"') + R(6, 74, 258, 88, '#7c1f12', 'rx="10"') + R(10, 70, 250, 88, '#c93a26', 'rx="9"') + R(16, 76, 238, 76, 'none', 'rx="6" stroke="#ffd34d" stroke-width="2.500"') + `${(n.length > 15 ? two(n) : [n]).map((t, i, l) => `<text x="135" y="${(l.length > 1 ? 101 + i * 24 : 116) + fit(t, 215, l.length > 1 ? 25 : 50) * .2}" text-anchor="middle" font-family="Oleo Script" font-weight="700" font-size="${fit(t, 215, l.length > 1 ? 25 : 50)}" fill="#fff3cf">${esc(t)}</text>`).join('')}<text x="135" y="146" text-anchor="middle" font-size="15" font-weight="800" letter-spacing="7" fill="#ffd34d">MOTEL</text>` + P(MARKS0, '#ffd34d', 'transform="translate(135 38) scale(6.4)"') + aSpan(9, i => aCirc(28 + i * 26.8, 70, 4, '#fff1b8')).join('') + aSpan(9, i => aCirc(28 + i * 26.8, 158, 4, '#fff1b8')).join(''), 'lit'); },
    cover: p => { const q = lines(p.q ? 'The last romantic in the hotel business' : 'And about that parking lot', 17); return frame(168, 214, `viewBox="0 0 146 192">${R(0, 0, 146, 192, '#e9b84c')}${R(0, 128, 146, 64, '#1f4a50')}<text x="73" y="31" text-anchor="middle" font-family="Oleo Script" font-weight="700" font-size="23" fill="#7c1f12">Corner Office</text>${youFace(U.S.founder, 112).replace('<svg', '<svg x="17" y="36"').replace(/<rect[^>]*>/, '')}${q.map((t, i) => `<text x="10" y="${152 + i * 15}" font-size="13" font-weight="800" fill="#fff3cf">${esc(t)}</text>`).join('')}`, '#2c363d'); },
    buy: p => { const h = hotel(p), big = p.x >= 1e7, w = big ? 236 : 176, H = big ? 206 : 158; return frame(w, H, `viewBox="0 0 ${w - 22} ${H - 22}">${R(0, 0, w, H, '#f3c9a8')}${aCirc(w * .72, 34, 13, '#fff1cb')}${R(0, H - 34, w, 14, '#d9c3a0')}${h ? portrait(h, w - 22, H - 26) : ''}`); },
    award: p => svg(118, 178, P('M31 14h56q2 46-28 58-30-12-28-58z', '#e8b93f') + P('M31 14h18q-1 40 10 58-30-12-28-58z', '#ffdf7d') + aLine('M31 24q-20-4-18 14 3 18 25 20M87 24q20-4 18 14-3 18-25 20', '#e8b93f', 5) + R(54, 70, 10, 22, '#c9962c') + P('M40 92h38l5 14H35z', '#e8b93f') + P(MARKS0, '#8a5f14', 'transform="translate(59 38) scale(2.4)"') + R(24, 106, 70, 34, '#2c363d', 'rx="2"') + `<text x="59" y="128" text-anchor="middle" font-size="14" font-weight="800" fill="#ffdf7d">${p.by ? `${p.m} WON` : `YEAR ${musYear(p.w)}`}</text>` + R(8, 140, 102, 9, '#c99a45') + P('M20 149h78l-8 29H28z', '#efe3c8'), 'shelf'),
    ipo: () => frame(208, 156, `viewBox="0 0 186 134">${R(0, 0, 186, 134, '#f7f0df')}${R(7, 7, 172, 120, 'none', 'stroke="#2f6f6b" stroke-width="3"')}${R(12, 12, 162, 110, 'none', 'stroke="#2f6f6b" stroke-width="1"')}<text x="93" y="42" text-anchor="middle" font-family="Oleo Script" font-weight="700" font-size="${fit(co(), 140, 24)}" fill="#1f4a50">${esc(co())}</text><text x="93" y="64" text-anchor="middle" font-size="12" font-weight="600" fill="#4b4336">One share, number 0001</text>${aLine('M28 96q8-14 14-2t12-4 12 3 14-3', '#31526e', 1.8) + aCirc(144, 94, 16, '#c93a26') + P(MARKS.you, '#ffd34d', 'transform="translate(144 94) scale(2)"')}`, '#80573a'),
    rival: p => svg(222, 104, `<g transform="rotate(-3 111 52)">${R(8, 20, 206, 66, '#fff', 'rx="8"') + R(12, 24, 198, 58, OWN[p.o], 'rx="6"') + coMark(p.o, 40, 53, 3, '#fff')}<text x="66" y="60" font-size="${fit(CO[p.o], 132, 24)}" font-weight="800" fill="#fff">${CO[p.o]}</text>${[[18, 30], [204, 30], [18, 76], [204, 76]].map(([x, y]) => aCirc(x, y, 2.6, '#d9d3c4')).join('')}</g>`),
    brand: p => svg(150, 206, R(12, 6, 126, 7, '#c99a45', 'rx="3.500"') + aCirc(12, 9.5, 6, '#e8c46a') + aCirc(138, 9.5, 6, '#e8c46a') + P('M22 13h106v150l-53 34-53-34z', OWN.you) + P('M29 13h92v146l-46 30-46-30z', 'none', 'stroke="#ffd34d" stroke-width="2.500"') + P(MARKS.you, '#ffd34d', 'transform="translate(75 68) scale(6)"') + `<text x="75" y="130" text-anchor="middle" font-family="Oleo Script" font-weight="700" font-size="${fit(p.n, 84, 24)}" fill="#fff">${esc(p.n)}</text>`),
    mark: p => frame(226, 168, `viewBox="-56 -66 112 76">${markPic(p.c, 3, 0, '').replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}`),
    office: p => frame(236, 128, hqPic(p.lv, 3, false, true, U.S.founder.co).replace(/^<svg/, '').replace(/<\/svg>$/, '').replace(/role="img" aria-label="[^"]*"/, ''), '#4b3b31'),
  };
  ART.built = ART.buy;
  const one = p => { const x = musSay(U.S, p); return `<li class="${p.k}">${ART[p.k](p)}<p><b>${esc(x.t)}</b>${x.d ? `<span>${esc(x.d)}</span>` : ''}<small>${x.when}</small></p></li>`; };
  // where you stand in the hallway. The page is drawn again after every tap, so the place is put back, and a picked year is walked to
  let at = 0, to = 0; document.addEventListener('scroll', e => { if (e.target.classList && e.target.classList.contains('mhall')) at = e.target.scrollLeft; }, true);
  const walk = () => { const e = document.querySelector('.mhall'); if (!e) return; const y = to && e.querySelector(`[data-y="${to}"]`); to = 0; if (y) at = y.offsetLeft - 14; e.scrollLeft = at; };
  // The picture is an illustration from the archived hotel class, not today's building.
  const cover = r => {
    const floors = r.best ? Math.min(5, r.best.t + 1) : 2, base = 220, top = base - floors * 25;
    return svg(300, 258, R(0, 0, 300, 258, '#e7b76e') + aCirc(238, 60, 29, '#fff0bd') + P('M0 126L85 68l90 67 65-43 60 49v117H0z', '#be8f66') + R(0, 220, 300, 38, '#405e58') + R(35, top, 230, base - top, '#f5dfb1') + R(27, top - 8, 246, 11, '#963d32') + aSpan(floors, i => aSpan(7, j => R(47 + j * 31, top + 8 + i * 25, 19, 15, '#365b60') + R(55 + j * 31, top + 8 + i * 25, 2, 15, '#e7b76e')).join('')).join('') + R(131, base - 28, 38, 28, '#963d32') + R(26, base, 248, 6, '#f8e7c6') + P('M118 258l20-32h24l20 32z', '#d7be91'), 'annual-art');
  };
  let picked = 0, owner = null;
  const reports = () => {
    const issues = U.S.annual.issues;
    if (owner !== U.S) { owner = U.S; picked = 0; }
    const r = issues.find(x => x.y === picked) || issues[issues.length - 1];
    if (!r) return '<p class="soft">The first edition arrives when a full year of books closes.</p>';
    const money = x => usd(x), row = (n, v) => `<div><dt>${n}</dt><dd>${money(v)}</dd></div>`, hotel = h => `${esc(h.n)}, ${CITY[h.c].n}`;
    return `<label class="mgo" for="annualyear">Edition<select class="pick" id="annualyear" data-pick="annualyear" data-pre="">${[...issues].reverse().map(x => `<option value="${x.y}" ${x.y === r.y ? 'selected' : ''}>Year ${x.y}</option>`).join('')}</select></label>
      <article class="annual-mag" aria-label="Year ${r.y} annual report"><header class="annual-cover"><p>${r.n ? esc(r.n) : 'Company history'}</p><h3>Annual report</h3><b>Year ${r.y}</b>${cover(r)}<small>${r.best ? esc(r.best.n) + ' - cover illustration' : 'A hotel illustration'}</small></header>
      <section class="annual-copy"><h3>The year in numbers</h3><dl>${row('Hotel revenue', r.rev)}${row('Company profit', r.profit)}${row('Cash at year end', r.cash)}${row('Company worth', r.worth)}${row('Debt and notes', r.debt)}${row('Change in worth', r.change)}</dl>
      <h3>Best hotel</h3>${r.best ? `<p><strong>${hotel(r.best)}</strong><br>${money(r.best.p)} in operating profit over ${r.best.weeks} ${r.best.weeks === 1 ? 'week' : 'weeks'} owned. Highest total among your hotels.</p>` : '<p>No complete hotel history was recorded for this edition.</p>'}
      <h3>Biggest setback</h3>${r.loss ? `<p><strong>${hotel(r.loss)}</strong><br>Lost ${money(-r.loss.p)} in week ${(r.loss.w - 1) % 52 + 1}, the largest recorded weekly hotel operating loss.</p>` : r.full ? '<p>No hotel recorded a weekly operating loss this year.</p>' : '<p>Weekly hotel results were not recorded for the full year.</p>'}
      <p class="annual-foot">Figures from the closed company books. Hotel highlights use actual weekly operating results, not company profit.</p></section></article>${issues.length < Math.floor((U.S.week - 1) / 52) ? '<p class="soft">Some earlier years have no complete books left. No results have been guessed.</p>' : ''}`;
  };
  return {
    reports,
    html: () => {
      const { a, out } = U.S.mus, years = [...new Set(a.map(p => musYear(p.w)))]; let y = 0; queueMicrotask(walk);
      return `${U.S.annual.issues.length ? `<button class="full" data-a="annualopen" data-v="museum">Annual reports (${U.S.annual.issues.length})</button>` : ''}${a.length > 6 && years.length > 2 ? `<label class="mgo" for="musyear">Walk to<select class="pick" id="musyear" data-pick="musyear" data-pre=""><option value="">Pick a year</option>${years.map(y => `<option value="${y}">Year ${y}</option>`).join('')}</select></label>` : ''}
        <ol class="mhall" tabindex="0" aria-label="Your history, oldest first">${a.map(p => { const n = musYear(p.w), head = n !== y ? `<li class="yr" data-y="${n}"><b>Year ${n}</b></li>` : ''; y = n; return head + one(p); }).join('')}<li class="next"><i></i><p>Room for the next one</p></li></ol>
        ${out ? `<p class="soft">${out === 1 ? 'One smaller piece is' : `${out} smaller pieces are`} in storage. The hallway holds ${MUSMAX}.</p>` : ''}`;
    },
    act: { annualyear: v => { picked = +v || 0; }, musyear: v => { to = +v || 0; } },
  };
};
