// Room to Grow: the lineup card on the club page: the six players, who picks them, and who could replace each one. Drawing only; numbers come from playersView() in players.js.
TABS.players = U => {
  const { sec, usd, wks, btn, priceBtn, face, stars, moodWord, sfx, seg } = U; let on = '', at = 'team'; // the player you tapped, as club and place. The club on screen
  const about = o => { const a = Math.abs(o.wins), b = Math.abs(o.pay); return `${a < .1 ? 'About as many wins' : `${a} ${o.wins > 0 ? 'more' : 'fewer'} wins a season`}. ${b < 500 ? 'The same pay.' : `You pay ${usd(b)} a year ${o.pay > 0 ? 'more' : 'less'}.`}`; };
  const offer = (p, o) => `<li>${clubFace(o.b, at, 48)}<p><b>${o.b.name}, ${o.b.age}</b>${stars(o.b.k)}<span class="soft from">${o.from ? `Plays for the ${CLUBS[o.from].s}` : 'Free to sign'}</span><span class="soft">${about(o)}</span></p>${o.cost < 0 ? btn(`Swap, get ${usd(-o.cost)}`, 'plswap', `${p.i},${o.j}`) : priceBtn(o.cost, 'plswap', `${p.i},${o.j}`, U.S.me.cash, false, 'Swap,', false, 'me')}</li>`;
  const more = (v, p) => `<div class="plmore"><p>${p.last ? `${p.name} retires after this season.` : `Another club would pay for ${p.name}, so a swap costs only the difference.`} Your share of the pay is ${usd(p.year)} a year.</p>${p.raise ? `<div class="row">${btn('Raise pay 10%', 'plraise', p.i)}<span class="soft">Players who feel underpaid play worse, then leave.</span></div>` : ''}
    ${v.open ? p.offers.length ? `<h4>Swap for</h4><ul class="plswaps">${p.offers.map(o => offer(p, o)).join('')}</ul>` : '<p class="soft">Nobody is left on the market for this position.</p>' : ''}</div>`;
  const row = (v, p) => { const open = !v.gm && on === at + p.i, inner = `<i>${p.pos}</i>${clubFace(p, at, 44)}<span class="plwho"><b>${p.name}</b><span>${p.age} years old${p.last ? ', last season' : ''}</span></span><span class="plhow">${stars(p.k)}<span class="${p.sad ? 'bad' : ''}">${moodWord(p.mood)}</span></span>`;
    return `<li>${v.gm ? `<div class="plrow">${inner}</div>` : `<button class="plrow" data-a="plopen" data-v="${p.i}" aria-expanded="${open}">${inner}</button>${open ? more(v, p) : ''}`}</li>`; };
  return {
    html: (brief, k) => {
      at = k; const s = U.S, v = playersView(s, k), wait = v.wait, last = v.log[0];
      return `${sec('people', 'Players', v.open ? `Swaps close in ${wks(wait)}` : `Swaps open in ${wks(wait)}`)}${seg('plgm', ['General manager picks', 'You pick'], v.gm ? 1 : 0, [1, 0])}
        <p class="soft">${v.gm ? 'The general manager makes the swaps and keeps the pay fair. You say what kind of team you want.' : v.open ? 'Tap a player to see who could take their place.' : 'Tap a player to see their pay. Swaps wait until the season is over.'}</p>
        <div class="lineup"><h4>The lineup</h4><ol>${v.list.map(p => row(v, p)).join('')}</ol>${last ? `<p class="plnews">Last swap: ${last.in} for ${last.out}.</p>` : ''}</div>${v.gm ? brief : ''}`;
    },
    act: {
      plopen: i => { on = on === at + i ? '' : at + i; sfx.tap(); }, plgm: x => { if (setClubGm(U.S, +x, at)) { on = ''; sfx.tap(); } },
      plraise: i => { if (raisePlayer(U.S, +i, at)) sfx.up(); },
      plswap: x => { const [i, v] = x.split(','), j = isClub(v) ? v : +v, n = plSwap(U.S, +i, j, at); if (n && swapPlayer(U.S, +i, j, 'you', at)) { sfx.deal(); U.toast(`${n.b.name} has joined the ${CLUBS[at].s}.`); } },
    },
  };
};
