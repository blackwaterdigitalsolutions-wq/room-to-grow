import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), listed = (o = {}) => { const s = ready({ seed: 818, week: 160, hotels: 6, cash: 2e7, ...o }); assert.ok(G.goPublic(s, .3)); return s; };
// the same company, a week older every time, with the same dice in the middle
const age = (s, n) => { for (let i = 0; i < n; i++) { G.priceWeek(s, .5); G.priceTape(s); s.week++; } return s; };
test('debt, reputation, growth, profit, dividends and the market each move the price the right way', () => {
  const at = (k, f) => { const s = listed(); f(s); return G.PRICED[k].x(s); };
  assert.ok(at('debt', s => { s.co.you.debt = 0; }) > at('debt', s => { s.co.you.debt = 2e7; })); assert.ok(at('name', s => G.mine(s).forEach(h => { h.rep = 95; })) > at('name', s => G.mine(s).forEach(h => { h.rep = 50; })));
  assert.ok(at('econ', s => { s.econ.k = 1; }) > at('econ', s => { s.econ.k = 3; }) || at('econ', s => { s.mkt.mult = 1; }) > at('econ', s => { s.mkt.mult = .7; }));
  assert.ok(at('div', s => { s.divPolicy.regular = 2e5; s.divPolicy.last = s.week - 1; }) > at('div', () => {}));
});
test('a factor has limits, and the price stays between half and 1.8 times net worth', () => {
  const s = listed(); s.co.you.debt = G.worth(s) * 20; for (const k in G.PRICED) { const x = G.priceAim(s, k); assert.ok(x >= G.PRICED[k].lo && x <= G.PRICED[k].hi, k); } for (const die of [0, 1]) { const t = listed(); for (let i = 0; i < 400; i++) G.priceWeek(t, die); assert.ok(t.pub.sent >= .5 && t.pub.sent <= 1.8); }
});
test('nothing jumps on the day it changes, and it is there a year later', () => {
  const s = age(listed(), 60), t = copy(s); t.co.you.debt += 3e7; t.co.you.cash += 3e7; const a = s.pub.sent; age(s, 1); age(t, 1); assert.ok(Math.abs(t.pub.sent - a) < .02); age(s, 52); age(t, 52); assert.ok(t.pub.sent < s.pub.sent - .02);
});
test('the reasons add up to the whole move, and to the price', () => {
  const s = listed(); for (let i = 0; i < 20; i++) { s.co.you.cash += i % 3 ? 3e5 : -4e5; age(s, 1); } const m = G.priceMoves(s), parts = ['book', 'mood', ...Object.keys(G.PRICED)].reduce((a, k) => a + m[k], 0);
  assert.ok(Math.abs(parts - (m.to - m.from)) < 1e-6 * m.to); assert.ok(Math.abs(m.to - G.sharePrice(s)) < 1e-6 * m.to); assert.ok(Math.abs(G.VALUED.base + G.priceSum(s.pub.f) + G.priceMood(s) - s.pub.sent) < 1e-9); assert.equal(m.weeks, 14);
});
test('a split changes the unit and not the reasons', () => { const s = age(listed(), 20), a = G.priceMoves(s); if (G.splitPlan(s, 2).why) s.board.ok.split = s.week + 9; const n = G.shares(s); assert.ok(G.splitCompany(s, 2) !== false); assert.equal(G.shares(s), n * 2); const b = G.priceMoves(s); assert.ok(Math.abs(b.to - b.from - (a.to - a.from) / 2) < 1e-6 * a.to); });
test('a private company deals the same dice, and an old or damaged save loads', () => {
  const s = ready({ seed: 818, hotels: 4 }); assert.equal(s.pub.on, false); G.priceTape(s); assert.equal(s.pub.tape, undefined);
  const o = copy(listed()); delete o.pub.f; delete o.pub.tape; const p = o.pub.sent, l = G.migrate(o); assert.deepEqual([l.pub.f, l.pub.tape, l.pub.sent], [{}, [], p]);
  const bad = copy(listed()); bad.pub.f = { earn: 'x', name: 99, nope: 1, debt: .01 }; bad.pub.tape = [null, { w: 1, b: 'x', s: 1 }, { w: 9, b: 10, s: 1.1, f: { debt: .02, hack: 5 } }]; const k = G.migrate(bad); assert.deepEqual(k.pub.f, { debt: .01 }); assert.deepEqual(k.pub.tape, [{ w: 9, b: 10, s: 1.1, f: { debt: .02 } }]);
});
