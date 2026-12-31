// New rival groups (#723, #780). When a rival is bought, closes or is merged away, another one comes to town
// a while later, and a player who spreads to more cities meets more of them. Rules only, no drawing.
// Every group keeps its own place in RIV for good, so what you bought out stays on record. Draws come from
// this file's own seed, so a game that never needs a new rival plays out exactly as it did before.
// least: every game has at least this many (#780). cities: offices the player needs before one more joins them.
// wait: weeks before one arrives, plus up to vary more. late: the same for a save from when a game could have fewer
// settle: weeks before a newcomer will talk about selling the whole group, so it is a rival first and not a quick purchase
// hotels: how many it starts with, from the first number up to the second. part: of the player's own count
const ENTRY = { least: 4, cities: [8], from: 52, wait: 26, vary: 26, late: [4, 5], retry: 8, hotels: [3, 6], part: .3, few: 2, spare: 2, cash: 9e5, debt: .45, settle: 52 };
// The giant (#780): one very large company that comes once the player is big, on top of the others.
// near: at least this many in the player's cities, bought or else built.
// worth: what the player has to be worth, in the money of year one. notice: weeks of warning. back: weeks before it returns after being bought out
const GIANT = { o: 'col', worth: 2e7, from: 104, wait: 4, vary: 12, notice: 8, hotels: [10, 20], part: .7, few: 5, near: 3, cash: .15, floor: 3e6, debt: .35, settle: 104, back: 104 };
const rivalsNow = s => RIV.filter(o => o !== GIANT.o && rivalIndependent(s, o)).length, ENTRYMAX = ENTRY.least + ENTRY.cities.length;
// a town never settles for fewer rivals than it has already had, so every one that leaves is replaced
const rivalsWanted = s => Math.max(s.entry.most, ENTRY.least + ENTRY.cities.filter(n => s.cities.length >= n).length);
function entrantsStart(s, saved) {
  const e = s.entry && typeof s.entry === 'object' && !Array.isArray(s.entry) ? s.entry : {}, whole = (v, lo, hi) => Number.isInteger(v) && v >= lo && v <= hi, b = e.big && typeof e.big === 'object' ? e.big : {};
  const old = saved && e.v !== 2;
  s.entry = {
    v: 2, late: old || e.late === 1 ? 1 : 0, // 1: this save is owed rivals, and they come sooner
    seed: Number.isInteger(e.seed) ? e.seed : s.seed ^ 0x2c9277b5,
    at: !old && whole(e.at, 0, s.week + ENTRY.wait + ENTRY.vary) ? e.at : 0,
    most: whole(e.most, 1, ENTRYMAX) ? e.most : clamp(foes(s).length, 1, ENTRY.least),
    big: { at: whole(b.at, 0, s.week + GIANT.notice + GIANT.wait + GIANT.vary) ? b.at : 0, pick: Array.isArray(b.pick) ? [...new Set(b.pick.filter(Number.isInteger))].slice(0, GIANT.hotels[1]) : [] }
  };
}
const canEnter = (s, o) => !!s.co[o].gone && !s.me.port[symOf(o)] && !s.fund.port[symOf(o)] && !(s.bond && s.bond.held[o]);
// a name nobody here has met comes first. After that the group that has been gone longest starts again under new owners
function nextRival(s) {
  const gone = RIV.filter(o => o !== GIANT.o && canEnter(s, o));
  return gone.find(o => s.co[o].gone === 'none') || gone.sort((a, b) => (s.co[a].left || 0) - (s.co[b].left || 0))[0] || null;
}
// They buy hotels nobody has listed, starting where the player is, and always leave some in every city for the player.
// n: how many. here: how many of them come from the player's cities while there are any
const entrySize = (s, x) => clamp(Math.round(mine(s).length * x.part), ...x.hotels);
function entryHotels(s, d, n, here = 1) {
  const got = [], left = {}, open = s.hotels.filter(h => h.o === 'ind' && !h.work && !h.flag && !(s.talk && s.talk.id === h.id)); for (const h of open) left[cityOf(h)] = (left[cityOf(h)] || 0) + 1;
  while (got.length < n) {
    const can = open.filter(h => !h.ask && !got.includes(h) && left[cityOf(h)] > ENTRY.spare), near = can.filter(h => s.cities.includes(cityOf(h))), a = got.length < here && near.length ? near : can;
    if (!a.length) break; const h = a[rnd(d) * a.length | 0]; got.push(h); left[cityOf(h)]--;
  }
  return got;
}
function entryLots(s, d, n) {
  const a = [], got = []; for (const c of s.cities) for (let k = c * 3; k < c * 3 + 3; k++) for (let i = 0; i < lotsOn(k); i++) if (!lotTaken(s, k, i) && landOf(k, i).t >= 2) a.push([k, i]);
  while (got.length < n && a.length > 1) got.push(a.splice(rnd(d) * a.length | 0, 1)[0]); // the last free lot stays free
  return got;
}
// where the player already holds nearly everything there is little left to buy, so a group builds there instead
const nearBy = (s, hs) => hs.filter(h => s.cities.includes(cityOf(h))).length;
function rivalEnters(s) {
  const d = s.entry, o = nextRival(s); if (!o) return false;
  const hs = entryHotels(s, d, entrySize(s, ENTRY)), lots = entryLots(s, d, Math.max(nearBy(s, hs) ? 0 : 1, ENTRY.few - hs.length)); if (hs.length + lots.length < ENTRY.few) return false;
  const back = settleIn(s, o, hs, lots, ENTRY, ENTRY.cash * priceNow), n = mine(s, o);
  say(s, `${CO[o]} is ${back ? 'back under new owners' : 'a new rival'} with ${n.length} hotels in ${townsOf(n)}.`, 'rival', 3); return true;
}
const andList = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0], townsOf = hs => { const a = [...new Set(hs.map(h => CITY[cityOf(h)].n))]; return a.length > 4 ? `${a.length} cities` : andList(a); };
// puts a group in business with these hotels and lots. True when the name has been here before
function settleIn(s, o, hs, lots, x, cash) {
  const d = s.entry, back = s.co[o].gone !== 'none', y = symOf(o), c = s.co[o] = { cash, debt: 0, want: 1.12 + .15 * rnd(d), cool: x.settle, overdrawn: 0, ...boughtOut(s, o) ? { sold: 1 } : {} };
  for (const h of hs) { h.o = o; h.ask = 0; h.war = 0; h.mgr = true; h.had = s.week; }
  c.debt = Math.round(port(s, o) * x.debt);
  for (const [k, i] of lots) { const n = buildCost(s, 2, k, i, false); c.cash += n; c.debt += Math.round(n * .7); build(s, o, k, i, 2, newHotelName(s, o)); }
  // a clean start: no old grudge, share price or default carries over
  if (s.rmood) { delete s.rmood[o]; moodStart(s); } delete s.raid.t[y]; if (s.bond) delete s.bond.riv[o];
  const p = rivalPrice(s, y, 1); s.mkt.q[y] = { p, f: 1, h: [p] }; if (s.qtr && s.qtr.riv) s.qtr.riv[RIV.indexOf(o)] = worth(s, o);
  return back;
}
// ---------- the giant ----------
const giantDue = s => s.co[GIANT.o].gone && s.week >= GIANT.from && stake(s) >= GIANT.worth * priceNow && canEnter(s, GIANT.o) && (s.co[GIANT.o].gone === 'none' || s.week >= (s.co[GIANT.o].left || 0) + GIANT.back);
// what it still means to buy. A hotel you got to first is off the list, and it looks for another
const giantPicks = s => s.entry.big.pick.map(id => s.hotels.find(h => h.id === id)).filter(h => h && h.o === 'ind' && !h.work && !h.flag && !(s.talk && s.talk.id === h.id));
const giantComing = s => s.entry && s.entry.big.pick.length && s.co[GIANT.o].gone ? { weeks: Math.max(1, s.entry.big.at - s.week), hs: giantPicks(s).filter(h => s.cities.includes(cityOf(h))) } : null;
function giantWeek(s) {
  const d = s.entry, b = d.big, o = GIANT.o;
  if (!s.co[o].gone) { b.at = 0; b.pick = []; return; }
  if (!b.at) { if (giantDue(s)) b.at = s.week + GIANT.notice + GIANT.wait + (rnd(d) * (GIANT.vary + 1) | 0); return; }
  if (!b.pick.length) {
    if (s.week < b.at - GIANT.notice) return; const n = entrySize(s, GIANT), hs = entryHotels(s, d, n, Math.ceil(n / 2));
    if (hs.length < GIANT.few) { b.at = s.week + GIANT.notice + ENTRY.retry; return; }
    b.at = s.week + GIANT.notice; b.pick = hs.map(h => h.id); const near = giantComing(s).hs;
    say(s, `${CO[o]}, the biggest hotel company in the country, plans to buy ${hs.length} hotels in ${GIANT.notice} weeks${near.length ? `, ${near.length} of them in your cities` : ''}.`, 'rival', 3); return;
  }
  if (s.week < b.at) return;
  const had = b.pick.length, hs = giantPicks(s), more = entryHotels(s, d, had).filter(h => !hs.includes(h)).slice(0, had - hs.length); b.at = 0; b.pick = []; hs.push(...more);
  if (hs.length < GIANT.few || !canEnter(s, o)) return;
  const lots = entryLots(s, d, Math.max(0, GIANT.near - nearBy(s, hs)));
  settleIn(s, o, hs, lots, GIANT, 0); s.co[o].cash = Math.round(Math.max(GIANT.floor * priceNow, port(s, o) * GIANT.cash));
  say(s, `${CO[o]} bought ${hs.length} hotels in one day, in ${townsOf(hs)}.`, 'rival', 4);
  const n = mine(s, o).filter(h => h.work && h.work.k === 'build').length; if (n) say(s, `${CO[o]} has also broken ground on ${n} new hotel${n === 1 ? '' : 's'} in your cities.`, 'rival');
}
// ---------- pressing on ----------
// After the four-year race the groups used to sit on their cash. Now they spend it on independents nobody has listed, until they
// have kept pace with the player. The giant does this from the day it arrives, and also cuts rates and goes after regulars.
// size: at least this many hotels, or this part of the player's count. spare: independents they leave in every city. cash: the part of the price they hold before they move
const PRESS = { luck: .012, size: 8, part: .6, spare: 2, cash: .4, giant: { luck: .02, size: 12, part: 1, war: .006, woo: .005 } };
const pressTo = (s, o) => { const x = o === GIANT.o ? PRESS.giant : PRESS; return Math.max(x.size, Math.round(mine(s).length * x.part)); };
function pressOn(s, o, hs, dare, idle) {
  const big = o === GIANT.o, c = s.co[o]; if (!big && s.week <= END) return null;
  if (hs.length < pressTo(s, o) && ltv(s, o) < WAYS[o].max - .08 && rnd(s) < (big ? PRESS.giant.luck : PRESS.luck) * dare) {
    const left = {}; for (const h of s.hotels) if (h.o === 'ind') left[cityOf(h)] = (left[cityOf(h)] || 0) + 1;
    const can = s.hotels.filter(h => h.o === 'ind' && !h.ask && !h.work && !h.flag && left[cityOf(h)] > PRESS.spare && !(s.talk && s.talk.id === h.id) && !RIV.some(q => s.co[q].plan && s.co[q].plan.h === h.id) && c.cash > planPrice(h) * PRESS.cash).flatMap(h => Array(s.cities.includes(cityOf(h)) ? NEAR : 1).fill(h));
    if (can.length) return { k: 'buy', h: can[rnd(s) * can.length | 0].id };
  }
  if (!big || heldPct(s, o) >= .25 || moodFriendly(s, o)) return null;
  const near = idle.filter(h => mine(s).some(y => y.d === h.d && y.occ > .7)); if (near.length && rnd(s) < PRESS.giant.war * dare) return { k: 'war', h: near[rnd(s) * near.length | 0].id };
  const top = mine(s).filter(h => !shut(h) && h.rep > 55); if (top.length && rnd(s) < PRESS.giant.woo * dare) return { k: 'woo', h: top[rnd(s) * top.length | 0].id };
  return null;
}
// a group with cash to spare puts more of it down, and borrows less. Before the race ends it is always a fifth
const pressDown = (s, c, x) => s.week <= END ? .2 : clamp((c.cash - 1e6 * priceNow) * .7 / x, .2, 1);
function entrantsWeek(s) {
  if (!s.entry) entrantsStart(s);
  const e = s.entry, now = rivalsNow(s), more = n => rnd(e) * (n + 1) | 0; e.most = Math.max(e.most, Math.min(now, ENTRYMAX));
  for (const o of RIV) if (s.co[o].gone && s.co[o].gone !== 'none' && !s.co[o].left) s.co[o].left = Math.max(1, s.week);
  giantWeek(s);
  if (now >= rivalsWanted(s)) { e.at = e.late = 0; return; }
  if (!e.at) { e.at = e.late ? s.week + ENTRY.late[0] + more(ENTRY.late[1]) : Math.max(ENTRY.from, s.week + ENTRY.wait + more(ENTRY.vary)); return; }
  if (s.week >= e.at) e.at = rivalEnters(s) ? 0 : s.week + ENTRY.retry;
}
