// New rival groups (#723). When a rival is bought, closes or is merged away, another one comes to town
// a while later, and a player who spreads to more cities meets more of them. Rules only, no drawing.
// Every group keeps its own place in RIV for good, so what you bought out stays on record. Draws come from
// this file's own seed, so a game that never needs a new rival plays out exactly as it did before.
// cities: offices the player needs before the 2nd, 3rd and 4th rival. wait: weeks before one arrives, plus up to vary more.
// settle: weeks before a newcomer will talk about selling the whole group, so it is a rival first and not a quick purchase
const ENTRY = { cities: [2, 4, 6], from: 52, wait: 26, vary: 26, retry: 8, hotels: 3, least: 2, spare: 2, cash: 9e5, debt: .45, settle: 52 };
const rivalsNow = s => RIV.filter(o => rivalIndependent(s, o)).length;
// a town never settles for fewer rivals than it has already had, so every one that leaves is replaced
const rivalsWanted = s => Math.max(s.entry.most, 1 + ENTRY.cities.filter(n => s.cities.length >= n).length);
function entrantsStart(s) {
  const e = s.entry && typeof s.entry === 'object' && !Array.isArray(s.entry) ? s.entry : {}, whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi;
  s.entry = {
    seed: Number.isInteger(e.seed) ? e.seed : s.seed ^ 0x2c9277b5,
    at: whole(e.at, 0, s.week + ENTRY.wait + ENTRY.vary) ? e.at : 0,
    most: whole(e.most, 1, CAST.length - 1) ? e.most : clamp(foes(s).length, 1, CAST.length - 1)
  };
}
// a name nobody here has met comes first. After that the group that has been gone longest starts again under new owners
function nextRival(s) {
  const gone = RIV.filter(o => s.co[o].gone && !s.me.port[symOf(o)] && !s.fund.port[symOf(o)] && !(s.bond && s.bond.held[o]));
  return gone.find(o => s.co[o].gone === 'none') || gone.sort((a, b) => (s.co[a].left || 0) - (s.co[b].left || 0))[0] || null;
}
// They buy hotels nobody has listed, starting where the player is, and always leave some in every city for the player.
function entryHotels(s, d) {
  const got = [], left = {}, open = s.hotels.filter(h => h.o === 'ind' && !h.work && !h.flag && !(s.talk && s.talk.id === h.id)); for (const h of open) left[cityOf(h)] = (left[cityOf(h)] || 0) + 1;
  while (got.length < ENTRY.hotels) {
    const can = open.filter(h => !h.ask && !got.includes(h) && left[cityOf(h)] > ENTRY.spare), near = can.filter(h => s.cities.includes(cityOf(h))), a = !got.length && near.length ? near : can;
    if (!a.length) break; const h = a[rnd(d) * a.length | 0]; got.push(h); left[cityOf(h)]--;
  }
  return got;
}
function entryLots(s, d, n) {
  const a = [], got = []; for (const c of s.cities) for (let k = c * 3; k < c * 3 + 3; k++) for (let i = 0; i < lotsOn(k); i++) if (!lotTaken(s, k, i) && landOf(k, i).t >= 2) a.push([k, i]);
  while (got.length < n && a.length > 1) got.push(a.splice(rnd(d) * a.length | 0, 1)[0]); // the last free lot stays free
  return got;
}
function rivalEnters(s) {
  const d = s.entry, o = nextRival(s); if (!o) return false;
  const hs = entryHotels(s, d), lots = entryLots(s, d, Math.max(0, ENTRY.least - hs.length)); if (hs.length + lots.length < ENTRY.least) return false;
  const was = s.co[o], back = was.gone !== 'none', y = symOf(o), c = s.co[o] = { cash: ENTRY.cash * priceNow, debt: 0, want: 1.12 + .15 * rnd(d), cool: ENTRY.settle, overdrawn: 0, ...boughtOut(s, o) ? { sold: 1 } : {} };
  for (const h of hs) { h.o = o; h.ask = 0; h.war = 0; h.mgr = true; h.had = s.week; }
  c.debt = Math.round(port(s, o) * ENTRY.debt);
  for (const [k, i] of lots) { const n = buildCost(s, 2, k, i, false); c.cash += n; c.debt += Math.round(n * .7); build(s, o, k, i, 2, newHotelName(s, o)); }
  // a clean start: no old grudge, share price or default carries over
  if (s.rmood) { delete s.rmood[o]; moodStart(s); } delete s.raid.t[y]; if (s.bond) delete s.bond.riv[o];
  const p = rivalPrice(s, y, 1); s.mkt.q[y] = { p, f: 1, h: [p] }; if (s.qtr && s.qtr.riv) s.qtr.riv[RIV.indexOf(o)] = worth(s, o);
  const n = mine(s, o), towns = [...new Set(n.map(h => CITY[cityOf(h)].n))], where = towns.length > 1 ? `${towns.slice(0, -1).join(', ')} and ${towns[towns.length - 1]}` : towns[0];
  say(s, `${CO[o]} is ${back ? 'back under new owners' : 'a new rival'} with ${n.length} hotels in ${where}.`, 'rival', 3); return true;
}
function entrantsWeek(s) {
  if (!s.entry) entrantsStart(s);
  const e = s.entry, now = rivalsNow(s); e.most = Math.max(e.most, Math.min(now, CAST.length - 1));
  for (const o of RIV) if (s.co[o].gone && s.co[o].gone !== 'none' && !s.co[o].left) s.co[o].left = Math.max(1, s.week);
  if (now >= rivalsWanted(s)) { e.at = 0; return; }
  if (!e.at) { e.at = Math.max(ENTRY.from, s.week + ENTRY.wait + (rnd(e) * (ENTRY.vary + 1) | 0)); return; }
  if (s.week >= e.at) e.at = rivalEnters(s) ? 0 : s.week + ENTRY.retry;
}
