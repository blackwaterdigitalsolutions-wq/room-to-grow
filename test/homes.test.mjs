// Private residences (#213): who can sell, what it costs, why it cannot be undone or farmed, and what the owners pay.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), R = G.RESID;
// a busy grand hotel of 100 rooms on a good street, with no other hotel to share its guests
const grand = (o = {}) => {
  const s = ready({ hotels: 3, cash: 1e6 }), h = G.mine(s).find(h => G.D[h.d].land >= R.land) || G.mine(s)[0]; h.d = 1; s.hotels = s.hotels.filter(x => x === h || x.d !== 1); h.slot = 1;
  Object.assign(h, { t: 3, rooms: 100, more: 0, work: null, con: null, cond: 88, rep: 85, staff: 1, mgr: true, am: ['conf', 'dine', 'ball', 'lounge', 'gym', 'roof'], ...o }); h.rate = Math.round(G.fair(h) * .9);
  h.hist = Array(26).fill(Math.round(G.yearly(s, () => G.bestRate(s, h)))); h.val = G.target(h); s.co.you.debt = Math.round(h.val * .4); return { s, h };
};
test('selling changes the rooms, the value and the loan together', () => {
  const { s, h } = grand(), p = G.homesPlan(s, h, 2), was = { ltv: G.ltv(s), line: G.line(s), worth: G.worth(s), cash: s.co.you.cash, debt: s.co.you.debt, val: h.val }; assert.equal(G.homesWhy(s, h, 2), ''); assert.ok(p.lost > 0 && p.bank > 0 && p.cash > 0);
  assert.ok(G.sellHomes(s, h, 2)); assert.equal(h.rooms, 80); assert.equal(G.soldRooms(h), 20); assert.equal(s.co.you.cash, was.cash + p.cash); assert.equal(s.co.you.debt, was.debt - p.bank); assert.equal(p.cash + p.bank, p.price);
  assert.equal(Math.round(h.val), Math.round(was.val - p.gone)); assert.ok(G.ltv(s) <= was.ltv + 1e-3, 'the loan is no riskier than before'); assert.ok(G.line(s) < was.line, 'the bank lends less'); const up = G.worth(s) - was.worth; assert.ok(up > 0 && up < p.price * .12, `worth moved ${up}`); assert.ok(!bad(s));
});
test('asking for the plan changes nothing', () => { const { s, h } = grand({ kinds: { queen: { n: 40, p: 1 }, suite: { n: 50, p: 1 } } }), was = copy(s); for (const n of [1, 2, 4]) { G.homesPlan(s, h, n); G.homesWhy(s, h, n); } assert.deepEqual(copy(s), was); });
test('only big, busy, well kept grand hotels on good streets', () => {
  const no = (o, re) => { const { s, h } = grand(o); assert.match(G.homesWhy(s, h, 1), re); assert.equal(G.sellHomes(s, h, 1), false); };
  no({ t: 2 }, /grand hotel/); no({ rooms: 70 }, /80 rooms/); no({ cond: 70 }, /condition 75/); no({ rep: 60 }, /reputation 70/); no({ work: { k: 'refresh', w: 2 } }, /work here/); no({ con: { n: 'Halden Rail', rooms: 95 } }, /too many rooms/);
  const a = grand(); a.h.d = 0; assert.match(G.homesWhy(a.s, a.h), /this street/); const b = grand(); b.h.hist = [1]; assert.match(G.homesWhy(b.s, b.h), /quarter/); const c = grand(); c.h.o = 'mer'; assert.match(G.homesWhy(c.s, c.h), /not your/); const e = grand({ rooms: 380 }); assert.match(G.homesWhy(e.s, e.h), /stand empty/);
  const { s, h } = grand(); for (const n of [0, -1, 1.5, 5, '1', NaN]) assert.equal(G.sellHomes(s, h, n), false, String(n));
});
test('sold floors are gone: they still fill the lot, and four is the most', () => {
  const { s, h } = grand({ rooms: 120 }); h.slot = [0, 1, 2, 3, 4].find(i => G.LANDS[1][i] === 'L'); const top = G.landAt(h).r; assert.ok(G.fits(h, 'wing', 40)); h.homes = { n: 40, fee: 1, due: 999 }; h.rooms = top - 40; assert.ok(!G.fits(h, 'wing', 10)); assert.equal(G.homeFloors(h), 0); assert.match(G.homesWhy(s, h), /Every floor/);
  h.homes = { n: 20, fee: 1, due: 999 }; h.rooms = 60; assert.match(G.homesWhy(s, h), /last 60/);
});
test('adding rooms only to sell them does not pay', () => {
  const { s, h } = grand({ rooms: 80 }), cost = G.workCost(s, h, 'wing', 20); h.rooms = 100; h.more = 20; h.hist = Array(26).fill(Math.round(G.yearly(s, () => G.bestRate(s, h)))); h.val = G.target(h); const p = G.homesPlan(s, h, 2);
  G.dropRooms(h, 20); assert.equal(h.more, 0, 'the added rooms go first'); assert.ok(p.price < cost + p.lost * 52 * 10, `${p.price} against ${cost}`);
});
test('room kinds still add up after a sale', () => { for (const kinds of [{ queen: { n: 10, p: 1.1 } }, { queen: { n: 40, p: 1 }, suite: { n: 50, p: 1 } }, { suite: { n: 100, p: 1 } }]) { const { h } = grand({ kinds: copy(kinds) }); G.dropRooms(h, 40); assert.equal(h.rooms, 60); assert.equal(G.BEDKEYS.reduce((a, k) => a + G.kindSp(h, k), 0), 60); for (const k of G.BEDKEYS) assert.ok(G.kindSp(h, k) >= 0); } });
test('owners pay once a year, and half when the hotel slips', () => {
  const { s, h } = grand(); G.sellHomes(s, h, 1); const { fee, due } = h.homes; assert.equal(due, s.week + 52); let c = s.co.you.cash; G.residWeek(s); assert.equal(s.co.you.cash, c); s.week = due; G.residWeek(s); assert.equal(s.co.you.cash, c + fee); G.residWeek(s); assert.equal(s.co.you.cash, c + fee, 'once');
  s.week += 52; h.cond = 60; c = s.co.you.cash; const rep = h.rep; G.residWeek(s); assert.equal(s.co.you.cash, c + Math.round(fee / 2)); assert.equal(h.rep, rep - R.miss);
  G.sell(s, h); assert.equal(G.soldRooms(h), 10, 'the homes stay when the hotel is sold'); s.week += 52; c = s.co.you.cash; G.residWeek(s); assert.equal(s.co.you.cash, c); assert.ok(h.homes.due > s.week);
});
test('old and broken saves', () => {
  const { s, h } = grand(); assert.equal(G.migrate(copy(s)).hotels.find(x => x.id === h.id).homes, undefined); G.sellHomes(s, h, 2); assert.deepEqual(G.migrate(copy(s)).hotels.find(x => x.id === h.id).homes, h.homes);
  for (const x of [null, 5, 'x', {}, { n: 990, fee: 1, due: 1 }, { n: 10, fee: 'x', due: 1 }, { n: -10, fee: 1, due: 1 }]) { const t = copy(s); t.hotels.find(q => q.id === h.id).homes = x; assert.equal(G.migrate(t).hotels.find(q => q.id === h.id).homes, undefined); }
});
test('a year after a sale nothing is broken', () => { const { s, h } = grand(); G.sellHomes(s, h, 4); for (let i = 0; i < 60; i++) { G.step(s); s.ev = null; s.report = null; s.over = null; assert.ok(!bad(s)); } assert.equal(h.rooms, 60); });
