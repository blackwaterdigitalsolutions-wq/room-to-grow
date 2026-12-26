// Room to Grow: the residences sheet on Improve. Drawing only: the rules are in homes.js
// The architect's front view of the hotel. Pick how many of the top floors to sell, and see on the drawing which ones go
TABS.homes = U => {
  const { sec, seg, usd, pc, wks, about } = U; let pick = 1, at = null;
  const r = (x, y, w, h, c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" class="${c}"/>`;
  // floors from the street up. Homes have wide windows and planted balconies, guest floors a row of small windows
  const front = (h, n) => {
    const sold = soldRooms(h) / RESID.floor, all = Math.max(4, Math.round((h.rooms + soldRooms(h)) / RESID.floor)), fh = Math.min(18, 210 / all), H = all * fh + 34, base = H + 12, X = 92, W = 136; let s = '';
    for (let i = 0; i < all; i++) {
      const y = base - 24 - (i + 1) * fh, home = i >= all - sold, go = !home && i >= all - sold - n, g = fh * .22, wh = fh * .56;
      s += `<g class="${home ? 'hm' : go ? 'hm go' : 'rmf'}">${r(X, y, W, fh, 'fl')}`;
      if (home || go) for (let j = 0; j < RESID.homes; j++) { const x = X + 6 + j * 32; s += r(x, y + g, 28, wh, 'w') + `<path d="M${x + 14} ${y + g}v${wh}M${x - 1} ${y + fh - .8}h30" class="ln"/>` + [4, 10, 18, 24].map(q => `<circle cx="${x + q}" cy="${y + fh - 2.4}" r="${Math.min(2.2, fh * .16)}" class="pl"/>`).join(''); }
      else for (let j = 0; j < 10; j++) s += r(X + 6 + j * 12.8, y + g, 7, wh, 'w');
      s += '</g>';
    }
    const top = base - 24 - all * fh, cut = top + (sold + n) * fh, bot = base - 24, dim = (y0, y1, x, t, c) => y1 - y0 < 4 ? '' : `<path d="M${x - 4} ${y0 + 1}h8M${x - 4} ${y1 - 1}h8M${x} ${y0 + 1}V${y1 - 1}" class="dm ${c}"/><text x="${x + 9}" y="${(y0 + y1) / 2 - 3}" class="${c}">${t[0]}</text><text x="${x + 9}" y="${(y0 + y1) / 2 + 11}" class="${c}">${t[1]}</text>`;
    const homes = homesIn(soldRooms(h) + n * RESID.floor), rooms = h.rooms - n * RESID.floor, low = n + sold < 2 && fh < 26 ? 16 : 0;
    return `<svg class="hmfront" viewBox="0 0 320 ${base + 10}" role="img" aria-label="${rooms} hotel rooms with ${homes} homes above them"><path d="M${X - 5} ${top}h${W + 10}M${X + 8} ${top}v-7h${W - 16}v7" class="ln"/>${s}${r(X, bot, W, 24, 'fl')}${r(X + 8, bot + 5, 40, 19, 'w')}${r(X + 88, bot + 5, 40, 19, 'w')}<path d="M${X + 56} ${base}v-18h24v18M${X + 68} ${base}v-18M${X + 50} ${bot + 3}h36" class="ln"/><path d="M20 ${base}h280" class="ln gr"/>${homes ? dim(top - low, cut, X + W + 16, [homes, 'homes'], 'hot') : ''}${dim(cut, bot, X + W + 16, [rooms, 'rooms'], '')}</svg>`;
  };
  const owners = h => { const S = U.S, ok = homesHappy(h), w = Math.max(1, h.homes.due - S.week); return `<p>The owners of the ${homesIn(soldRooms(h))} homes pay ${usd(h.homes.fee)} a year, next in ${wks(w)}. ${ok ? 'They are happy with the hotel.' : `<span class="bad">They expect condition ${RESID.cond} and reputation ${RESID.rep}. Below that they pay half, and reputation drops ${RESID.miss}.</span>`}</p>`; };
  const html = h => {
    const S = U.S; if (h.o !== 'you' || h.t < 3 || h.work && h.work.k === 'build') return ''; const most = homeFloors(h); if (at !== h.id) { at = h.id; pick = 1; } pick = Math.max(1, Math.min(pick, most || 1));
    const why = homesWhy(S, h, pick), p = why ? null : homesPlan(S, h, pick), dead = !most || why && homesWhy(S, h, 1) && homesWhy(S, h, most), head = sec('build', 'Private residences', h.homes ? `${homesIn(soldRooms(h))} sold` : ''), own = h.homes ? owners(h) : '';
    if (dead) return `${head}${h.homes ? front(h, 0) + own : '<p class="soft">Sell the top floors as homes, for good.</p>'}<p>${why}</p>`;
    const row = (l, v, c = '') => `<div><dt>${l}</dt><dd class="${c}">${v}</dd></div>`;
    return `${head}${own}<p>${h.homes ? 'Sell more of the top floors' : 'Sell the top floors'} for quick cash. Those rooms are gone for good.</p>${front(h, pick)}${most > 1 ? seg('homespick', Array.from({ length: most }, (_, i) => `${i + 1} floor${i ? 's' : ''}`), pick).replace(/data-v="(\d)" aria-pressed="\w+"/g, (_, i) => `data-v="${+i + 1}" aria-pressed="${+i + 1 === pick}"`) : ''}
      ${p ? `<dl class="hmsum">${row(`${p.homes} homes sell for`, usd(p.price))}${p.bank ? row('The bank takes back', usd(p.bank)) : ''}${row('Cash for you today', usd(p.cash), 'top')}${row('Owners pay you each year', usd(p.fee), 'good')}${row('Room profit you give up each year', `about ${usd(about(p.lost * 52))}`, 'bad')}${row('Bank value of the hotel', `${usd(value(h))} to ${usd(value(h) - p.gone)}`)}</dl><button class="go full" data-a="homesask" data-v="${pick}">Sell ${p.homes} homes</button>` : `<p>${why}</p>`}`;
  };
  return { html, act: {
    homespick: v => { pick = +v; },
    homesask: v => { const h = U.H(), n = +v; if (homesWhy(U.S, h, n)) return; const p = homesPlan(U.S, h, n); U.ask(`Sell ${p.homes} homes?`, `You get ${usd(p.cash)} today. ${h.name} goes from ${h.rooms} rooms to ${p.left}.`, [['Keep the rooms', 'x', ''], ['Go on', 'homessure', n]]); },
    homessure: v => { const p = homesPlan(U.S, U.H(), +v); U.ask('This cannot be undone', `The buyers own these homes for good. You can never buy the ${p.rooms} rooms back or build them again, and a buyer of the hotel gets it without them.`, [['Keep the rooms', 'x', ''], ['Sell for good', 'homesgo', v]]); },
    homesgo: v => { U.free(); U.S.fresh = []; if (sellHomes(U.S, U.H(), +v)) { U.sfx.deal(); U.goals(); } } } };
};
