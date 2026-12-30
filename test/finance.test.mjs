// Borrowing part of the price of a rental building or something you build (#654). The company's loan is an ordinary term loan, so it must never lend more than the bank does.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), fresh = (o = {}) => { const s = ready({ seed: 7922, week: 191, hotels: 5, cash: 12e6, debt: 1e6, ...o }); s.me.cash = 3e6; Object.assign(s, { ev: null, report: null, over: null }); return s; };
const fin = (part = .5, years = 10, bank = 'vale') => ({ part, years, bank }), gap = s => { const b = G.nowBook(s); return Math.abs(G.equity(b.start) + b.change - G.equity(b.end)); };
const rentLot = s => { const l = G.lotsMap(s, 0).find(l => !l.b && l.at < 50); return [l.d, l.at]; }, hotelLot = s => [0, 1, 2].flatMap(d => [...G.LANDS[d]].map((_, i) => [d, i])).find(([d, i]) => !G.lotTaken(s, d, i));
const forSale = s => { for (let i = 0; i < 9 && !s.fund.list.length; i++) G.newPlots(s); return s.fund.list[0]; };
// [what it is, its price, do it with this loan]
const WAYS = [['a rental for sale', s => { const b = forSale(s); return [G.plotPrice(s, b), f => G.buyPlot(s, b.id, f)]; }], ['a rental going up', s => { const [d, at] = rentLot(s); return [G.raiseCost(s, 'shops', d), f => G.raiseLet(s, 'co', 'shops', d, at, f)]; }], ['a new hotel', s => { const [d, i] = hotelLot(s); return [G.buildCost(s, 1, d, i), f => G.build(s, 'you', d, i, 1, 'Test', f)]; }]];
for (const [n, way] of WAYS) {
  test(`${n}: the loan pays its part, the company the rest, and the books add up`, () => {
    const s = fresh(), [price, go] = way(s), p = G.finPlan(s, price, fin()), cash = s.co.you.cash; assert.ok(p.amt > 0 && p.amt <= price / 2); assert.equal(p.cash + p.amt, price); assert.ok(go(fin())); assert.equal(s.co.you.cash, cash - p.cash);
    assert.equal(s.termLoans.length, 1); const l = s.termLoans[0]; assert.deepEqual([l.amt, l.w, l.bank], [p.amt, 520, 'vale']); assert.ok(gap(s) < 5); const w = G.migrate(copy(s)); G.step(w); assert.ok(w.termLoans[0].amt < l.amt, 'payments start the next week, and survive a reload');
  });
  test(`${n}: a loan makes it possible with less cash, and never on too little`, () => {
    const s = fresh(), [price, go] = way(s), p = G.finPlan(s, price, fin()); s.co.you.cash = p.cash - 1; const was = JSON.stringify(s); assert.ok(!go(fin())); assert.equal(JSON.stringify(s), was, 'nothing is borrowed for a purchase that fails'); s.co.you.cash = p.cash + 1; assert.ok(!go()); assert.ok(go(fin())); assert.ok(s.co.you.cash >= 0);
  });
}
test('no loan plays exactly as before', () => { for (const [, way] of WAYS) { const a = fresh(), b = fresh(), [p, x] = way(a), [, y] = way(b); x(); y({ part: 0, years: 10, bank: 'vale' }); assert.equal(JSON.stringify(a), JSON.stringify(b)); assert.equal(a.termLoans.length, 0); assert.equal(G.finPlan(a, p).cash, p); } });
test('it never lends more than a term loan from the same bank, or takes less cash than the bank wants', () => {
  const s = fresh(); for (const k of Object.keys(G.BANKS).filter(k => G.termBankOpen(s, k))) for (const years of G.TERM_YEARS) for (const price of [2e5, 3e6, 9e7]) { const p = G.finPlan(s, price, fin(1, years, k)); assert.ok(p.amt <= G.termMax(s, years, k), `${k} ${years} ${price}`); assert.ok(p.cash >= price * G.BANKS[k].down - 1); }
  const held = fresh(); held.hold = 5; assert.equal(G.finPlan(held, 1e6, fin()).amt, 0, 'not while the bank waits'); const poor = fresh({ debt: 9e7 }); assert.equal(G.finPlan(poor, 1e6, fin()).amt, 0);
  for (const f of [null, {}, fin(-1), fin(.5, 7), fin(.5, 10, 'nope'), fin(.5, 10, 'constructor')]) assert.equal(G.finPlan(s, 1e6, f).amt, 0);
});
test('you can borrow for a rental you put up yourself. You pay while it goes up, and the bank can take it', () => {
  const s = fresh(), [d, at] = rentLot(s), price = G.raiseCost(s, 'shops', d), p = G.myPlan(s, null, .6, price), me = s.me.cash, b = G.raiseLet(s, 'me', 'shops', d, at, .6); assert.ok(b); assert.equal(s.me.cash, me - p.cash); assert.equal(b.loan.amt, p.amt); assert.equal(b.work, G.LETWORK.shops); assert.equal(s.co.you.cash, 12e6);
  const x = G.myWeek(s, b); assert.ok(x.rent === 0 && x.left < 0, 'no rent yet, and the bank wants its money'); const l = G.migrate(copy(s)); assert.deepEqual(G.letBy(l, b.id).loan, b.loan); assert.ok(G.letsWorth(s) + s.me.cash <= me, 'borrowing to build makes nobody richer');
  s.me.cash = 0; s.me.port = {}; for (let i = 0; i < 8; i++) G.letsWeek(s); assert.equal(G.letBy(s, b.id), undefined, 'after eight weeks without a payment the bank has it'); assert.ok(s.me.cash >= 0);
  const t = fresh(); assert.equal(G.raiseWhy(t, 'me', 'shops', d, at, .5), 'no', 'only the parts a bank offers'); t.me.lets.bad = t.week; assert.equal(G.raiseWhy(t, 'me', 'shops', d, at, .6), 'barred'); assert.equal(G.raiseWhy(t, 'me', 'shops', d, at), '');
});
