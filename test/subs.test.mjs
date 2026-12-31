// Listed companies that are not hotel groups, once more than half of the shares are yours (#817): control, cash out, cash in, folding in, and letting go.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2, m) => assert.ok(Math.abs(a - b) <= d, `${m || ''} ${a} is not ${b}`);
const PORT = Object.keys(G.STOCK).filter(y => G.canSub(y) && !G.canOwn(y)), SOME = ['GULL', 'LNTN', 'CNDR', 'WING', 'CHIP'];
const grown = ready({ seed: 817, week: 160, hotels: 3, cash: 2e7 }); grown.fresh = [];
const rich = (cash = 5e9) => { const s = copy(grown); s.me.cash = s.co.you.cash = cash; s.board.ok.buy = s.week + 999; delete s.bk; G.moneyStart(s); return s; };
const buy = (s, y, x, who = 'co') => { const a = G.stakeOf(s, y), pay = (G.canOwn(y) ? G.blockCost(s, y, a, a + x) : G.capOf(s, y) * x) / .996; assert.ok(who === 'co' ? G.fundTrade(s, y, pay) : G.trade(s, y, pay)); };
const run = (y, co = .6, me = 0) => { const s = rich(); if (co) buy(s, y, co); if (me) buy(s, y, me, 'me'); assert.ok(G.takeControl(s, y), y); return s; };
const play = (s, n, pick = () => 0) => { const seen = []; for (let i = 0; i < n; i++) { s.over = null; s.report = null; G.step(s); if (s.ev) { const v = G.evView(s); seen.push(v.t); assert.ok(!/undefined|NaN/.test(v.b + v.c.map(c => c[0]))); G.resolve(s, Math.min(v.c.length - 1, pick(v.t))); } } return seen; };
const books = (s, m) => { const b = G.nowBook(s); near(b.ops + b.invest + b.fund, b.cash, 5, m); near(G.equity(b.end), G.worth(s), 5, m); near(b.profit + b.revalue + b.own, b.change, 5, m); };
// what everybody has between them: you, the company, and the other shareholders of this one company
const total = (s, y) => s.me.cash + s.co.you.cash + (s.raid.own[y] ? G.capOf(s, y) : G.capOf(s, y) * G.stakeOf(s, y));

test('past half of any of them you are asked, once, and either answer holds', () => {
  assert.ok(PORT.length > 30);
  for (const y of ['GULL', 'TNSY']) {
    const s = rich(); buy(s, y, .4); play(s, 3); assert.equal(G.raidOf(s, y), null, 'nothing happens under half'); buy(s, y, .15);
    const seen = play(s, 8); assert.equal(seen.filter(t => t === G.EVRAID.half).length, 1); assert.ok(G.runs_(s, y)); assert.ok(s.raid.subs[y].cash > 0);
    const q = rich(); buy(q, y, .55); const said = play(q, 8, t => t === G.EVRAID.half ? 1 : 0); assert.equal(said.filter(t => t === G.EVRAID.half).length, 1); assert.ok(!G.runs_(q, y)); assert.ok(G.takeControl(q, y), 'you may change your mind');
    assert.ok(G.fundTrade(s, y, -G.capOf(s, y) * .3)); play(s, 2); assert.ok(!G.runs_(s, y)); assert.equal(G.subPayPlan(s, y, 1e6), null); assert.equal(G.subPut(s, y, 'co', 1e5), false);
  }
  for (const y of ['TOWN', 'GOLD', 'PROP']) assert.equal(G.canSub(y), false); assert.equal(G.canSub('MRDN'), false);
});
test('a payout splits by who holds what, and nobody ends up with more than before', () => {
  for (const y of SOME) {
    const s = run(y, .4, .2), b = G.subOf(s, y), was = total(s, y), co = s.co.you.cash, me = s.me.cash, cap = G.capOf(s, y), p = G.subPayPlan(s, y, b.cash / 2);
    near(p.co, p.all * G.heldBy(s, y, 'co'), 1); near(p.me + p.tax, p.all * G.heldBy(s, y, 'me'), 1); near(p.co + p.me + p.tax + p.rest, p.all, 1);
    assert.ok(G.subPay(s, y, b.cash / 2)); near(s.co.you.cash - co, p.co); near(s.me.cash - me, p.me); near(cap - G.capOf(s, y), p.all, 5, y); near(total(s, y), was - p.tax, 10, y); near(s.raid.subs[y].cash, b.cash / 2); books(s, y);
    assert.equal(G.subPayPlan(s, y, 1e15).all, s.raid.subs[y].cash, 'never more than it has'); for (const x of [0, -5, NaN, Infinity]) assert.ok(!G.subPay(s, y, x) || x === Infinity);
  }
});
test('money put in buys new shares at the price of the day, for whoever put it in', () => {
  for (const y of SOME) for (const who of ['co', 'me']) {
    const s = run(y, .4, .2), x = Math.floor(G.subRoom(s, y) / 2), was = total(s, y), a = G.heldBy(s, y, who), o = who === 'co' ? 'me' : 'co', ob = G.heldBy(s, y, o) * G.capOf(s, y), p = G.subPutPlan(s, y, who, x);
    assert.equal(p.why, ''); assert.ok(G.subPut(s, y, who, x)); near(G.stakeOf(s, y), p.to, 1e-6); assert.ok(G.heldBy(s, y, who) > a); near(G.heldBy(s, y, o) * G.capOf(s, y), ob, 10, 'the other purse is not touched'); near(total(s, y), was, 10); near(G.holders(s, y).reduce((n, h) => n + h[2], 0), 1, 1e-9); books(s, y);
  }
  const s = run('GULL'); assert.equal(G.subPutPlan(s, 'GULL', 'co', G.capOf(s, 'GULL')).why, 'room'); assert.equal(G.subPutPlan(s, 'GULL', 'co', 50).why, 'small'); s.co.you.cash = 1e5; assert.equal(G.subPut(s, 'GULL', 'co', 2e5), false);
});
test('money put in raises profit in good times and loses in a recession', () => {
  for (const [k, up] of [[0, 1], [3, -1]]) { const a = run('GULL'), x = G.subRoom(a, 'GULL') * .9; a.econ.k = k; a.econ.left = 500; const b = copy(a); assert.ok(G.subPut(b, 'GULL', 'co', x)); near(G.subProfit(b, 'GULL') - G.subProfit(a, 'GULL'), x / 16, x * .01);
    const gap = () => G.capOf(b, 'GULL') / G.capOf(a, 'GULL'), g0 = gap(); for (let i = 0; i < 52; i++) { G.subsWeek(a); G.subsWeek(b); } assert.equal(Math.sign(+(gap() - g0).toFixed(6)), up); assert.equal(b.raid.subs.GULL.left, 0); }
});
test('its managers hold the balance you ask for, and pay out the rest when told to', () => {
  const s = run('GUDG'), y = 'GUDG'; assert.ok(G.subKeep(s, y, 3)); for (let i = 0; i < 150; i++) { s.week++; G.subsWeek(s); } near(s.raid.subs[y].cash / G.subTarget(s, y), 1, .02);
  assert.ok(G.subKeep(s, y, 1)); for (let i = 0; i < 60; i++) { s.week++; G.subsWeek(s); } near(s.raid.subs[y].cash / G.subTarget(s, y), 1, .05);
  assert.ok(G.subOut(s, y, 1)); const c = s.co.you.cash; for (let i = 0; i < 27; i++) { s.week++; G.subsWeek(s); } assert.ok(s.co.you.cash > c); for (const v of [-1, 4, 'x', undefined]) assert.equal(G.subKeep(s, y, v), false);
});
test('folding it in pays every holder, you too, and takes it off the exchange', () => {
  for (const y of SOME) {
    const s = run(y, .4, .2), p = G.subFoldPlan(s, y), co = s.co.you.cash, me = s.me.cash, cap = G.capOf(s, y); near(p.others, cap * (1 - G.stakeOf(s, y)) * 1.08, 3); near(p.yours, cap * G.heldBy(s, y, 'me'), 3); assert.ok(p.yours > 0);
    assert.ok(G.buyRest(s, y)); near(co - s.co.you.cash, p.need); near(s.me.cash - me, p.yours - p.tax, 3); assert.ok(s.raid.own[y]); assert.equal(s.me.port[y], undefined); assert.equal(s.fund.port[y], undefined); assert.equal(G.live(s, y), false); assert.equal(G.trade(s, y, 1e6), false); books(s, y);
    near(G.ownEarn(s, y), p.week, 5, y); play(s, 1); assert.ok(s.led.firm > 0, y); play(s, 4); books(s, y);
  }
  const poor = run('LNTN'); poor.co.you.cash = 1e5; assert.equal(G.mergeWhy(poor, 'LNTN'), 'cash'); assert.equal(G.buyRest(poor, 'LNTN'), false);
});
test('a division pays no more than it stops growing by', () => {
  const y = 'GULL', a = run(y, 1), b = copy(a); assert.ok(G.buyRest(b, y)); a.raid.subs[y].cash = 0; a.raid.subs[y].keep = 0; let got = 0; const start = G.capOf(b, y); for (let i = 0; i < 52; i++) { got += G.ownEarn(b, y); G.subsWeek(b); }
  near((got + G.capOf(b, y) - start) / start, G.STOCK[y].d, .003); // the market side, which adds growth, is the same for both
});
test('part of a division can go back on the exchange, and all of it can be sold', () => {
  for (const y of SOME) for (const part of G.SUBS.list) {
    const s = run(y, .7); assert.ok(G.buyRest(s, y)); const p = G.subListPlan(s, y, part), c = s.co.you.cash; assert.ok(G.subList(s, y, part)); near(s.co.you.cash - c, p.get); near(G.stakeOf(s, y), 1 - part, 1e-6); assert.ok(G.runs_(s, y) && G.live(s, y)); books(s, y); play(s, 3); assert.ok(G.runs_(s, y)); books(s, y);
  }
  const s = run('LNTN', .7); G.buyRest(s, 'LNTN'); assert.equal(G.subList(s, 'LNTN', .6), false); const w = G.ownWorth(s, 'LNTN'), c = s.co.you.cash; assert.ok(G.sellOwn(s, 'LNTN')); near(s.co.you.cash - c, w);
});
test('no round trip through any of it makes money', () => {
  for (const y of SOME) { const s = rich(), w = G.stake(s); buy(s, y, .6); G.takeControl(s, y); for (let i = 0; i < 5; i++) { G.subPut(s, y, i % 2 ? 'co' : 'me', G.subRoom(s, y) / 6); G.subPay(s, y, G.subOf(s, y).cash / 2); } assert.ok(G.stake(s) < w, y); for (let i = 0; i < 3; i++) { assert.ok(G.buyRest(s, y)); assert.ok(G.stake(s) < w); assert.ok(G.subList(s, y, .49)); assert.ok(G.stake(s) < w, y); } }
});
test('older saves load without it, odd ones are repaired, and a loaded game plays on the same', () => {
  const o = copy(grown); delete o.raid.subs; assert.deepEqual(G.migrate(o).raid.subs, {});
  const old = rich(); buy(old, 'GULL', .6); buy(old, 'WING', .6); G.takeControl(old, 'WING'); delete old.raid.subs; const m = G.migrate(copy(old)); assert.ok(G.runs_(m, 'WING')); assert.ok(play(m, 6).includes(G.EVRAID.half), 'a big stake from before is asked about'); assert.ok(m.raid.subs.WING.cash > 0);
  const b = run('GULL'); b.raid.subs = { GULL: { x: 'a', cash: -4, keep: 99, out: 'yes', left: NaN, per: 1 }, TOWN: { x: 2 }, NOPE: {}, LNTN: { x: 2, cash: 5e9 } }; const r = G.migrate(copy(b)); assert.deepEqual(r.raid.subs, { GULL: { x: 1, keep: 2, out: 1, left: 0, per: 0 }, LNTN: { x: 2 } }); play(r, 3); assert.ok(Number.isFinite(G.stake(r)));
  const s = run('GULL', .5, .3); G.subPut(s, 'GULL', 'co', 2e6); G.subKeep(s, 'GULL', 1); const l = G.migrate(copy(s)); play(s, 30); play(l, 30); assert.equal(G.stake(l), G.stake(s)); assert.deepEqual(l.raid, s.raid);
});
test('a player who never owns most of one gets the same game', () => { const s = rich(); buy(s, 'GULL', .3); play(s, 30); assert.deepEqual(s.raid.subs, {}); assert.deepEqual(s.raid.own, {}); });
