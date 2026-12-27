// Room to Grow: handing over the keys, and the family wall in the museum (#216). Drawing only: the rules are in family.js.
TABS.family = U => {
  const { btn, $, usd } = U, esc = x => String(x).replace(/[<>"]/g, ''), put = (svg, x, y) => svg.replace('<svg', `<svg x="${x}" y="${y}"`), fit = (t, w, max) => aNum(Math.min(max, w / Math.max(1, t.length) / .56));
  // one gold frame, 112 wide and hung from its wire. Portraits keep the color of their own company
  const frame = (x, y, f) => { const m = x + 56; return P(`M${m - 26} ${y}L${m} ${y - 17}L${m + 26} ${y}`, 'none', 'stroke="#2b1a10" stroke-width="2"') + aCirc(m, y - 17, 3.5, '#e8c878') + R(x + 3, y + 4, 112, 112, '#0004') + R(x, y, 112, 112, '#c79a45') + R(x + 4, y + 4, 104, 104, '#8d6526') + R(x + 9, y + 9, 94, 94, '#f3e6c8') + put(youFace(f, 94), x + 9, y + 9); };
  const plate = (x, y, a, b) => R(x - 8, y, 128, 37, '#e2bd6b', 'rx="3"') + `<text x="${x + 56}" y="${y + 16}" text-anchor="middle" font-size="${fit(a, 118, 14)}" font-weight="800" fill="#3a2410">${esc(a)}</text><text x="${x + 56}" y="${y + 31}" text-anchor="middle" font-size="12" font-weight="600" fill="#5a3b18">${b}</text>`;
  const keys = `<g transform="translate(195 84)">${aCirc(0, -22, 17, 'none', 'stroke="#e8c878" stroke-width="4"')}<g transform="rotate(16)">${P('M-3 -6h6v34h9v5h-9v5h7v5h-13z', '#e8c878')}</g><g transform="rotate(-14)">${P('M0 -6L20 20L0 50L-20 20Z', '#c93a26') + P('M0 0L15 20L0 43L-15 20Z', 'none', 'stroke="#fff6e0" stroke-width="1.500"')}<text y="26" text-anchor="middle" font-size="17" font-weight="800" fill="#fff6e0">1</text></g></g>`;
  let w = null; // who is being named: { n, p, k, h }
  const heirName = () => tidy(w.n, NAMELEN), ownName = (f, or = 'The founder') => f.n || f.co || or; // or: what to call somebody who never gave a name. Only the first owner is the founder
  const look = () => ({ ...w.k === 'name' ? U.S.founder : founderOf({}), p: w.p }); // without the family name, the heir starts with a sign of their own
  const scene = () => { const me = U.S.founder, mine_ = ownName(me, U.S.fam ? 'You' : undefined), n = heirName() || 'Your heir', y = musYear(U.S.week); return `<svg viewBox="0 0 390 196" role="img" aria-label="${esc(mine_)} and ${esc(n)} in two frames on a wall, with the motel keys between them">${R(0, 0, 390, 196, '#5d2f27') + aSpan(20, i => R(i * 20, 0, 10, 196, '#673830')).join('') + frame(30, 25, me) + plate(30, 147, mine_, y > 1 ? `Years 1 to ${y}` : 'Year 1') + frame(248, 25, look()) + plate(248, 147, n, 'Starts tomorrow') + keys}</svg>`; };
  const faces = () => YOU.map((q, i) => `<button data-a="heirface" data-v="${i}" aria-pressed="${w.p === i}" aria-label="${q.n}">${youFace({ ...look(), p: i }, 56)}</button>`).join('');
  const tile = (bg, b) => `<svg viewBox="0 0 64 64">${R(0, 0, 64, 64, bg)}${b}</svg>`;
  const PIC = { money: () => tile('#2c5f52', P('M12 15h18q2 0 2 2v34q0-2-2-2H12zM52 15H34q-2 0-2 2v34q0-2 2-2h18z', '#fff6e0') + P('M16 23h11M16 29h11M16 35h8M37 23h11M37 29h11', 'none', 'stroke="#a98c5c" stroke-width="2"') + P('M37 41l4 3 8-9', 'none', 'stroke="#c93a26" stroke-width="3"')),
    people: () => tile('#8a4b2f', P('M14 44h36v5H14z', '#f3d9a4') + P('M17 42q0-17 15-17t15 17z', '#ffd34d') + aCirc(32, 22, 3.5, '#f3d9a4')), build: () => tile('#2a55a5', P('M14 48V26l18-12 18 12v22z', 'none', 'stroke="#fff" stroke-width="3"') + P('M26 48V34h12v14M10 54h44', 'none', 'stroke="#fff" stroke-width="3"')) };
  const row = k => {
    const s = U.S, f = s.founder, hs = famHotels(s), h = hs.find(h => h.id === w.h) || hs[0], g = famBoss(s), t = habitOf(s), on = w.k === k;
    const [pic, n, d] = { name: () => [`<svg viewBox="-12 -12 24 24">${R(-12, -12, 24, 24, TINT[f.c][0]) + P(LOGO[f.logo], '#fff', 'transform="scale(1.250)"')}</svg>`, f.co ? `The ${f.co.replace(/^The /, '')} name` : 'Your sign', 'Your sign goes up again, and guests already trust it. Better reputation on day one.'],
      hotel: () => [thumb({ ...h, work: null, hung: 0 }), h.name, 'Their first motel takes this name, and starts in better repair.'], trait: () => [PIC[t](), HABIT[t].n, HABIT[t].d],
      boss: () => [face(g, 64), g.name, 'Your best manager runs their first motel. The first year of pay is covered.'] }[k]();
    return `<button data-a="heirkeep" data-v="${k}" aria-pressed="${on}"><span class="pc" aria-hidden="true">${pic}</span><span><b>${n}</b><span class="t">${d}</span></span><i></i></button>${k === 'hotel' && on && hs.length > 1 ? `<label class="which" for="heirhotel">Which hotel<select class="pick" id="heirhotel" data-pick="heirhotel" data-pre="">${hs.map(x => `<option value="${x.id}" ${x === h ? 'selected' : ''}>${x.name}, ${CITY[cityOf(x)].n}</option>`).join('')}</select></label>` : ''}`;
  };
  const paint = () => { const e = document.activeElement, id = e && e.id, at = e && e.dataset && e.dataset.a ? `[data-a=${e.dataset.a}][data-v="${e.dataset.v}"]` : ''; $('hscene').innerHTML = scene(); $('hface').innerHTML = faces(); $('hkeep').innerHTML = famKeeps(U.S).map(row).join(''); const b = id === 'heirhotel' ? $(id) : at && $('dlg').querySelector(at); if (b) b.focus({ preventScroll: true }); };
  document.addEventListener('input', e => { if (e.target.id === 'hname' && w) { w.n = e.target.value; $('hscene').innerHTML = scene(); } });
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.id === 'hname') { e.preventDefault(); e.target.blur(); } }); // the keepsake is further down, so Enter only puts the keyboard away
  // a first name that suits the portrait, and your own last name
  const suggest = () => { const s = U.S, last = s.founder.n.split(' ').slice(1).pop() || '', p = (s.founder.p + 1) % 6, l = FIRST.filter(n => HERS.test(n + ' ') === !!YOU[p].her && n !== s.founder.n.split(' ')[0]), n = l[Math.abs(s.seed + s.week) % l.length]; return { n: tidy(`${n} ${last}`, NAMELEN), p, k: 'name', h: 0 }; };
  return {
    // the family, in the museum: everyone who ran the company before you, then you
    html: () => { const s = U.S, f = s.fam; if (!f) return ''; const cut = f.gen - 1 - f.a.length, one = (o, line, or) => `<li><svg viewBox="-10 -24 134 140" aria-hidden="true">${frame(0, 0, o)}</svg><p><b>${esc(ownName(o, or))}</b>${o.n && o.co ? `<span>${esc(o.co)}</span>` : ''}<small>${line}</small></p></li>`;
      return `<h3>The family</h3><ol class="famwall">${f.a.map((o, i) => one(o, `${o.y} ${o.y === 1 ? 'year' : 'years'}, ${usd(o.w)}`, i ? 'An heir' : undefined)).join('')}${one(s.founder, 'Since week 1', 'You')}</ol>${cut > 0 ? `<p class="soft">${cut === 1 ? 'One portrait is' : `${cut} portraits are`} in storage. The wall keeps the first owner and the latest ${FAMMAX - 1}.</p>` : ''}<h3>Your own years</h3>`; },
    dialog: saved => { // saved: opened from Saved games, so Not yet goes back there and not to the retirement card
      if (!w || w.s !== U.S) w = { ...suggest(), s: U.S }; if (!famKeeps(U.S).includes(w.k)) w.k = 'name'; const co = U.S.founder.co;
      $('dlg').innerHTML = `<div id="hscene"></div><div class="in"><h2 id="dlgt" tabindex="-1" autofocus>Who gets the keys?</h2><label for="hname">Their name</label><input type="text" id="hname" maxlength="${NAMELEN}" autocomplete="off" value="${esc(w.n)}"><h3>Portrait</h3><div class="fpick p" id="hface" role="group" aria-label="Portrait"></div>
        <h3 id="hdown">Hand down one thing</h3><div class="keeps" id="hkeep" role="group" aria-labelledby="hdown"></div><p class="soft" id="dlgb">They start again with one small motel. ${co ? esc(co) : 'Your company'} is kept as it is, and you can still play it.</p><div class="col">${btn('Hand over the keys', 'heirgo', '', false, 'go')}${saved ? btn('Not yet', 'x') : btn('Not yet', 'retire', 'back')}</div></div>`;
      paint(); if (!$('dlg').open) $('dlg').showModal(); $('dlg').scrollTop = 0; $('dlgt').focus({ preventScroll: true });
    },
    chosen: () => passOn(U.S, { ...w, n: heirName() }),
    act: { heirface: v => { w.p = +v; paint(); }, heirkeep: v => { w.k = v; paint(); }, heirhotel: v => { w.h = +v; paint(); } },
  };
};
