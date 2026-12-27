// Room to Grow: private residences. Sell the top floors of a tall grand hotel as homes, for good. Rules only, no drawing.
// h.homes = { n, fee, due }: n room spaces sold, fee the owners pay the hotel each year, due the week they next pay.
// The rooms leave h.rooms, so guests, costs and value follow by themselves. They still count against what the lot holds, so they cannot be built again.
// A hotel that never sold a floor has no h.homes, and every function here then changes nothing.
const RESID = { floor: 10, homes: 4, big: 80, keep: 60, most: 4, land: 1.4, over: 1.1, fee: .012, weeks: 13, cond: 75, rep: 70, miss: 5 };
const soldRooms = h => h.homes ? h.homes.n : 0, homesIn = n => n / RESID.floor * RESID.homes;
// how many floors could still go: at most four in one hotel, and never so many that it stops being a big one
const homeFloors = h => Math.max(0, Math.min(RESID.most - soldRooms(h) / RESID.floor, Math.floor((h.rooms - RESID.keep) / RESID.floor)));
const homesWhy = (s, h, n = 1) => h.o !== 'you' ? 'This is not your hotel.' : h.trustLease ? 'The property trust owns the building. You cannot sell its floors.' : h.t < 3 ? 'Only a grand hotel can sell homes.'
  : D[h.d].land < RESID.land ? 'People with this kind of money do not buy on this street.' : h.rooms + soldRooms(h) < RESID.big ? `It takes a hotel of ${RESID.big} rooms. This one has ${h.rooms}.`
  : homeFloors(h) < 1 ? soldRooms(h) >= RESID.most * RESID.floor ? 'Every floor that can be sold is sold.' : `The hotel needs its last ${RESID.keep} rooms.` : n > homeFloors(h) ? 'That is more floors than you can sell.'
  : h.work || h.redo ? 'Wait until the work here is finished.'
  : h.cond < RESID.cond || h.rep < RESID.rep ? `Buyers want condition ${RESID.cond} and reputation ${RESID.rep}. You have ${Math.floor(h.cond)} and ${Math.floor(h.rep)}.`
  : h.con && h.con.rooms > (h.rooms - n * RESID.floor) * .9 ? `${h.con.n} has too many rooms booked.` : h.hist.length < RESID.weeks ? 'Run it for a quarter first, so buyers can see how it does.'
  : homesPlan(s, h, n).lost <= 0 ? 'Too many of these rooms stand empty. Homes only sell on top of a busy hotel.' : '';
// takes n room spaces out of the hotel: standard kings first, then whichever kind has the most
function dropRooms(h, n) {
  if (h.kinds) { let left = n - kindSp(h, 'king'); while (left > 0) { const k = Object.keys(h.kinds).sort((a, b) => h.kinds[b].n - h.kinds[a].n)[0], x = Math.min(left, h.kinds[k].n), y = { ...h.kinds, [k]: { ...h.kinds[k], n: h.kinds[k].n - x } }; if (y[k].n < 1) delete y[k]; h.kinds = y; left -= x; } if (!Object.keys(h.kinds).length) delete h.kinds; }
  h.rooms -= n; if (h.more) h.more = Math.max(0, h.more - n); // rooms added later go first, and they are worth less
}
// what selling n floors does. gone: how far the hotel's value settles lower without the rooms and what they earn. The price follows it,
// so floors nobody sleeps on cannot be turned into easy money. The bank lent against the whole building, so it takes the sold part of the loan back first
function homesPlan(s, h, n) {
  const r = n * RESID.floor, keep = { rooms: h.rooms, more: h.more, kinds: h.kinds, hist: h.hist }, now = () => yearly(s, () => bestRate(s, h)), was = now(), v0 = target(h);
  dropRooms(h, r); const lost = Math.round(was - now()); h.hist = h.hist.map(x => x - Math.max(0, lost)); const v1 = target(h); for (const k in keep) if (keep[k] === undefined) delete h[k]; else h[k] = keep[k];
  const gone = Math.round(value(h) * clamp(1 - v1 / v0, 0, 1)), price = Math.round(gone * RESID.over * (s.co.you.cash < 0 ? .85 : 1) / 1e3) * 1e3, bank = Math.round(Math.min(s.co.you.debt, price, gone * Math.min(1, s.co.you.debt / (port(s) || 1))));
  return { n, rooms: r, homes: homesIn(r), price, bank, cash: price - bank, gone, lost, fee: Math.round(price * RESID.fee / 1e3) * 1e3, left: h.rooms - r };
}
function sellHomes(s, h, n) {
  if (!Number.isInteger(n) || n < 1 || homesWhy(s, h, n)) return false; const p = homesPlan(s, h, n), c = s.co.you;
  dropRooms(h, p.rooms); h.val -= p.gone; h.hist = h.hist.map(x => x - p.lost); c.cash += p.cash; c.debt -= p.bank; book(s, 'hotels', p.price);
  h.homes = { n: soldRooms(h) + p.rooms, fee: (h.homes ? h.homes.fee : 0) + p.fee, due: h.homes ? h.homes.due : s.week + 52 };
  say(s, `You sold ${p.homes} homes on top of ${h.name} for ${usd(p.price)}.${p.bank ? ` The bank kept ${usd(p.bank)} of it for the loan.` : ''}`, 'good'); return true;
}
const homesHappy = h => h.cond >= RESID.cond && h.rep >= RESID.rep;
// once a year the owners pay. In a hotel that has slipped they pay half, and tell their friends
function residWeek(s) {
  let got = 0;
  for (const h of s.hotels) if (h.homes && s.week >= h.homes.due) {
    h.homes = { ...h.homes, due: h.homes.due + 52 }; if (h.o !== 'you') continue;
    const ok = homesHappy(h), x = Math.round(h.homes.fee * (ok ? 1 : .5)); s.co.you.cash += x; got += x; book(s, 'rent', x); if (!ok) h.rep = Math.max(0, h.rep - RESID.miss);
    say(s, ok ? `The home owners at ${h.name} paid their yearly ${usd(x)}.` : `The home owners at ${h.name} are unhappy with the place. They paid half, ${usd(x)}, and people heard.`, ok ? 'good' : 'bad');
  }
  return got;
}
function residStart(s) {
  for (const h of s.hotels || []) if (h.homes !== undefined) { const x = h.homes, n = x && Math.round(x.n / RESID.floor) * RESID.floor; if (!x || !(n >= RESID.floor && n <= RESID.most * RESID.floor) || !(Number.isFinite(x.fee) && x.fee >= 0)) delete h.homes; else h.homes = { n, fee: Math.round(x.fee), due: Number.isFinite(x.due) ? Math.min(Math.round(x.due), s.week + 52) : s.week + 52 }; }
}
