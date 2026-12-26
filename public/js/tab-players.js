// Room to Grow: the lineup card on the club page: the six players, who picks them, and who could replace each one. Drawing only; numbers come from playersView() in players.js.
TABS.players = U => {
  const { sec, usd, wks, btn, priceBtn, face, stars, moodWord, sfx, seg } = U; let on = -1; // the player you tapped
  // the usual portrait, in the club's shirt and cap
  const KIT = '<path d="M12 60q1-13 11-15l7 6 7-6q10 2 11 15z" fill="#fffaf0"/><path d="M23 45l7 6 7-6M30 51v9" fill="none" stroke="#c93a26" stroke-width="2"/><path d="M17.500 21q0-14 12.500-14t12.500 14z" fill="#1c6d7a"/><path d="M15 20.500q15-5 30 0v3q-15-4-30 0z" fill="#c93a26"/>';
  const pic = (p, sz) => { const f = face({ ...p, c: '#1c6d7a' }, sz), i = f.lastIndexOf('</svg>'); return f.slice(0, i) + KIT + f.slice(i); };
  const about = o => { const a = Math.abs(o.wins), b = Math.abs(o.pay); return `${a < .1 ? 'About as many wins' : `${a} ${o.wins > 0 ? 'more' : 'fewer'} wins a season`}. ${b < 500 ? 'The same pay.' : `You pay ${usd(b)} a year ${o.pay > 0 ? 'more' : 'less'}.`}`; };
  const offer = (p, o) => `<li>${pic(o.b, 48)}<p><b>${o.b.name}, ${o.b.age}</b>${stars(o.b.k)}<span class="soft">${about(o)}</span></p>${o.cost < 0 ? btn(`Swap, get ${usd(-o.cost)}`, 'plswap', `${p.i},${o.j}`) : priceBtn(o.cost, 'plswap', `${p.i},${o.j}`, U.S.me.cash, false, 'Swap,')}</li>`;
  const more = (v, p) => `<div class="plmore"><p>${p.last ? `${p.name} retires after this season.` : `Another club would pay for ${p.name}, so a swap costs only the difference.`} Your share of the pay is ${usd(p.year)} a year.</p>${p.raise ? `<div class="row">${btn('Raise pay 10%', 'plraise', p.i)}<span class="soft">Players who feel underpaid play worse, then leave.</span></div>` : ''}
    ${v.open ? p.offers.length ? `<h4>Swap for</h4><ul class="plswaps">${p.offers.map(o => offer(p, o)).join('')}</ul>` : '<p class="soft">Nobody is left on the market for this position.</p>' : ''}</div>`;
  const row = (v, p) => { const open = !v.gm && on === p.i, inner = `<i>${p.pos}</i>${pic(p, 44)}<span class="plwho"><b>${p.name}</b><span>${p.age} years old${p.last ? ', last season' : ''}</span></span><span class="plhow">${stars(p.k)}<span class="${p.sad ? 'bad' : ''}">${moodWord(p.mood)}</span></span>`;
    return `<li>${v.gm ? `<div class="plrow">${inner}</div>` : `<button class="plrow" data-a="plopen" data-v="${p.i}" aria-expanded="${open}">${inner}</button>${open ? more(v, p) : ''}`}</li>`; };
  return {
    html: brief => {
      const s = U.S, v = playersView(s), w = s.week % 52, wait = (v.open ? 13 - w + 52 : 40 - w) % 52, last = v.log[0];
      return `${sec('people', 'Players', v.open ? `Swaps close in ${wks(wait)}` : `Swaps open in ${wks(wait)}`)}${seg('plgm', ['General manager picks', 'You pick'], v.gm ? 1 : 0, [1, 0])}
        <p class="soft">${v.gm ? 'The general manager makes the swaps and keeps the pay fair. You say what kind of team you want.' : v.open ? 'Tap a player to see who could take their place.' : 'Tap a player to see their pay. Swaps wait until the season is over.'}</p>
        <div class="lineup"><h4>The lineup</h4><ol>${v.list.map(p => row(v, p)).join('')}</ol>${last ? `<p class="plnews">Last swap: ${last.in} for ${last.out}.</p>` : ''}</div>${v.gm ? brief : ''}`;
    },
    act: {
      plopen: i => { on = on === +i ? -1 : +i; sfx.tap(); }, plgm: x => { if (setClubGm(U.S, +x)) { on = -1; sfx.tap(); } },
      plraise: i => { if (raisePlayer(U.S, +i)) sfx.up(); },
      plswap: x => { const [i, j] = x.split(',').map(Number), n = plSwap(U.S, i, j); if (n && swapPlayer(U.S, i, j)) { sfx.deal(); U.toast(`${n.b.name} is a Gull now.`); } },
    },
  };
};
