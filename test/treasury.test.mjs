// Treasury stock: shares the company buys back and keeps. The line in the books, selling, canceling, awards and options, and no free money anywhere.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const grown = ready({ seed: 7922, week: 160, hotels: 4, city: 0, cash: 9e7, debt: 0, cond: 80, rep: 65 }); Object.assign(grown, { ev: null, report: null, over: null, talk: null, hold: 0, told: 1 });
const firm = (own = .7, sent = 1.1) => { const s = copy(grown); s.pub = { on: true, own, sent, faith: 50, q: 0, want: 5e4, since: s.week, cool: 0 }; G.boardSeat(s); s.house.on = 1; delete s.bk; G.moneyStart(s); return s; };
const boss = s => { s.hq.lv = 1; s.hq.floors = Array(G.HQ[1].spare).fill(null); G.newExecs(s); assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === 'coo'))); return s.hq.exec.coo; };
const agrees = s => { const b = G.nowBook(s); near(b.ops + b.invest + b.fund, b.cash, 3); near(b.profit + b.revalue + b.own, b.change, 3); near(G.equity(b.end), G.worth(s), 3); return b; };
test('keeping and canceling cost the same and lift your share the same', () => {
  const a = firm(), b = firm(), p = G.buyOfShares(a, .1); assert.ok(G.buyShares(a, .1, true)); assert.ok(G.buyShares(b, .1));
  assert.equal(a.pub.own, b.pub.own); assert.equal(a.co.you.cash, b.co.you.cash); assert.equal(a.pub.sh, b.pub.sh); assert.equal(a.pub.sent, b.pub.sent); near(a.tre.n, 1e6, 1); assert.equal(a.tre.cost, p.cost); assert.deepEqual(b.tre, G.noKept()); assert.equal(a.pub.faith, 50); assert.equal(b.pub.faith, 60);
});
test('the books show it at cost, and never count it', () => {
  const s = firm(), w = G.worth(s); G.buyShares(s, .1, true); const b = agrees(s), paid = s.tre.cost; assert.equal(b.end.tre, paid); near(b.once, 0); near(G.worth(s), w - paid); near(G.equity(b.end) + b.end.tre, w);
  s.pub.cool = 0; s.pub.sent = 1.7; assert.ok(G.sellShares(s, .05, 'kept')); const c = agrees(s); near(c.once, 0, 2); assert.ok(c.end.tre < paid && c.end.tre > 0);
});
test('selling it back: the sheet is right, it is cheaper than new shares, and it cannot run past what is there', () => {
  const s = firm(); assert.equal(G.keptWhy(s, .01), 'none'); assert.equal(G.sellShares(s, .01, 'kept'), false); G.buyShares(s, .1, true); assert.equal(G.keptWhy(s, .01), 'soon'); s.pub.cool = 0; near(G.keptMost(s), .1, 1e-9); assert.equal(G.keptWhy(s, .11), 'size');
  assert.ok(G.saleOfShares(s, .1, 'kept').get > G.saleOfShares(s, .1).get); const p = G.saleOfShares(s, .1, 'kept'), c = s.co.you.cash; assert.ok(G.sellShares(s, G.keptMost(s), 'kept')); near(s.co.you.cash - c, p.get); near(s.pub.own, .7, 1e-9); near(s.pub.sh, 1e7, 1); assert.deepEqual(s.tre, G.noKept()); assert.equal(s.pub.cool, p.wait);
});
test('under half, the board votes on it as on new shares', () => { const s = firm(.3); s.board.ok.buy = 1e9; G.buyShares(s, .1, true); s.pub.cool = 0; assert.equal(G.keptWhy(s, .05), 'board'); s.board.ok.sell = s.week + 9; assert.ok(G.sellShares(s, .05, 'kept')); assert.equal(G.boardOk(s, 'sell'), false); });
test('canceling later earns the same trust, at most ten points', () => { const s = firm(); G.buyShares(s, .03, true); assert.ok(G.cancelKept(s)); assert.equal(s.pub.faith, 56); assert.deepEqual(s.tre, G.noKept()); assert.equal(G.cancelKept(s), false); const t = firm(); G.buyShares(t, .2); assert.equal(t.pub.faith, 60); });
test('no way to use it makes you richer on the spot, and circles lose', () => {
  for (const sent of [.5, .6, .8, 1.1, 1.5, 1.8]) for (const own of [.2, .7, .95]) for (const f of [.01, .05, .1, .2, .3]) { const s = firm(own, sent); s.board.ok = { sell: 1e9, buy: 1e9 }; s.tre = { n: 1e7, cost: 1e6 }; const w = G.stake(s); if (G.sellShares(s, f, 'kept')) assert.ok(G.stake(s) <= w + 2, `sell ${f} at ${sent}, owning ${own}`); const c = G.stake(s); G.cancelKept(s); near(G.stake(s), c); }
  const s = firm(), w = G.stake(s); for (let i = 0; i < 5; i++) { s.pub.cool = 0; assert.ok(G.buyShares(s, .05, true)); s.pub.cool = 0; assert.ok(G.sellShares(s, G.keptMost(s), 'kept')); } near(s.pub.own, .7, 1e-9); assert.ok(G.stake(s) < w * .99);
});
test('an award waits a year, then comes out of treasury stock', () => {
  const s = firm(), x = boss(s); assert.equal(G.award(s, 'coo', 1), false, 'nothing to give'); G.buyShares(s, .02, true); const n = s.tre.n, p = G.awardPlan(s, 'coo', 1), m = x.mood = 50, own = s.pub.own; assert.ok(G.award(s, 'coo', 1)); assert.equal(x.mood, m + p.mood); assert.equal(s.pub.own, own); assert.ok(G.tied(s, x)); assert.equal(G.award(s, 'coo', 0), false, 'one at a time'); near(G.keptFree(s), n - p.n, 1);
  s.week += 51; G.awardWeek(s); assert.ok(x.gift); s.week++; G.awardWeek(s); assert.equal(x.gift, null); near(s.pub.own, p.after, 1e-9); near(s.tre.n, n - p.n, 1); assert.ok(G.awardPlan(s, 'coo', 1).why === ''); agrees(s);
});
test('promised shares cannot be sold or canceled, and stay if the executive leaves', () => { const s = firm(); boss(s); G.buyShares(s, .01, true); assert.ok(G.award(s, 'coo', 2)); const n = s.hq.exec.coo.gift.n; s.pub.cool = 0; assert.ok(G.cancelKept(s)); near(s.tre.n, n, 1); assert.equal(G.keptWhy(s, .01), 'none'); G.fireExec(s, 'coo'); near(G.keptFree(s), n, 1); });
test('options use treasury stock first, and your share ends the same', () => {
  const go = keep => { const s = firm(), x = boss(s); G.buyShares(s, .1, keep); assert.ok(G.grant(s, 'coo', 2)); x.opt.strike *= .5; s.week += 300; G.optWeek(s); return s; }, a = go(true), b = go(false); near(a.pub.own, b.pub.own, 1e-12); assert.equal(a.co.you.cash, b.co.you.cash); near(a.tre.n, 1e6 - 9e4, 1); assert.ok(a.tre.cost > 0); agrees(a);
});
test('older saves start with none, broken ones are cleaned, and a saved game plays on the same', () => {
  const o = firm(); delete o.tre; for (const b of [o.bk.cur.start]) delete b.tre; const m = G.migrate(o); assert.deepEqual(m.tre, G.noKept()); assert.equal(m.bk.cur.start.tre, 0);
  for (const t of ['x', { n: -1, cost: 1 }, { n: 5, cost: 'a' }, { n: null, cost: 0 }]) { const s = firm(); s.tre = t; assert.deepEqual(G.migrate(s).tre, G.noKept()); }
  const s = firm(), x = boss(s); x.gift = { n: 'lots', w: 1, g: 9 }; assert.equal(G.migrate(s).hq.exec.coo.gift, null);
  const a = firm(); boss(a); G.buyShares(a, .1, true); G.award(a, 'coo', 1); const b = G.migrate(copy(a)); for (let i = 0; i < 60; i++) { a.ev = b.ev = a.report = b.report = null; G.step(a); G.step(b); } assert.equal(JSON.stringify(a), JSON.stringify(b)); assert.ok(a.tre.n > 0); agrees(a);
});
test('losing or selling the company leaves no treasury stock behind', () => { const s = firm(); G.buyShares(s, .1, true); s.raid.foe = { o: 'fund', pct: .3, friend: 0, w: s.week }; G.loseCompany(s); assert.deepEqual(s.tre, G.noKept()); });
// ---------- going private (#331) ----------
test('the last bit of the company can always be bought, from any start', () => {
  for (const own of [.503, .6, .7, .953, .9973, .99999]) { const s = firm(own); let n = 0; while (s.pub.own < 1 && n++ < 9) { s.co.you.cash = 9e7; s.pub.cool = 0; s.pub.sent = 1.1; assert.ok(G.buyShares(s, G.backMost(s)), `${own}, ${s.pub.own}: ${G.backShareWhy(s, G.backMost(s))}`); } assert.equal(s.pub.own, 1); assert.ok(n < 5); }
});
test('going private needs every share, a fair price and cash for the executives', () => {
  const s = firm(.99); assert.equal(G.privateWhy(s), 'part'); assert.equal(G.goPrivate(s), false); s.pub.own = 1; s.pub.sent = .99; assert.equal(G.privateWhy(s), 'low'); s.pub.sent = 1.2; assert.equal(G.privateWhy(s), ''); s.ev = { i: 0 }; assert.equal(G.privateWhy(s), 'busy'); s.ev = null;
  const x = boss(s); s.tre = { n: 1e6, cost: 5 }; assert.ok(G.award(s, 'coo', 2)); assert.ok(G.grant(s, 'coo', 2)); x.opt.strike *= .5; assert.ok(G.cashOut(s) > 0); s.co.you.cash = 1; assert.equal(G.privateWhy(s), 'cash');
});
test('it pays the executives, clears the board and treasury stock, and never makes you richer', () => {
  for (const sent of [1, 1.1, 1.8]) { const s = firm(1, sent), x = boss(s); s.tre = { n: 1e6, cost: 5e6 }; G.award(s, 'coo', 2); G.grant(s, 'coo', 2); x.opt.strike *= .5; const w = G.stake(s), c = s.co.you.cash, p = G.privatePlan(s); assert.ok(G.goPrivate(s)); near(c - s.co.you.cash, p.owed); near(G.firm(s), p.after); assert.ok(G.stake(s) <= w + 2); assert.deepEqual([s.pub.on, s.pub.own, x.opt, x.gift, s.board.seats.length], [false, 1, null, null, 0]); assert.deepEqual(s.tre, G.noKept()); agrees(s); }
});
test('it can list again after a year, and plays on and loads in between', () => {
  const s = firm(1); assert.ok(G.canList(firm(1)) === false); G.goPrivate(s); assert.equal(G.canList(s), false); assert.equal(G.relistIn(s), 52); const b = G.migrate(copy(s)); for (let i = 0; i < 52; i++) { for (const g of [s, b]) { g.ev = g.report = null; g.over = null; G.step(g); g.co.you.cash = 9e7; } } assert.equal(JSON.stringify(s), JSON.stringify(b)); assert.equal(s.pub.on, false); assert.equal(s.raid.foe, null); s.ev = null; assert.equal(G.relistIn(s), 0); assert.ok(G.goPublic(s, .2)); assert.equal(s.board.seats.length, 4); assert.ok(s.pub.own < 1);
  const n = firm(1); n.pub = { on: false, own: 1, sent: 1 }; assert.equal(G.relistIn(n), 0); assert.ok(G.canList(n), 'a company that never listed does not wait');
});
test('leaving and listing again in circles loses money', () => { const s = firm(1, 1), w = G.stake(s); G.goPrivate(s); s.week += 52; s.nw = [[G.stake(s)]]; assert.ok(G.goPublic(s, .1)); assert.ok(G.stake(s) <= w * 1.0001); });
