import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, by = .02) => assert.ok(Math.abs(a / b - 1) < by, `${a} is not close to ${b}`);
// the same company with prices at another level
const at = (p, s = ready({ week: 300, mgrs: true })) => { const t = copy(s); t.infl.p = p; G.econ(t); return t; };
const weeks = (s, n) => { for (let i = 0; i < n; i++) { s.ev = null; s.report = null; s.over = null; s.co.you.cash = Math.max(s.co.you.cash, 1e6); G.step(s); } return s; };
// only the economy and prices, for many years at once
const years = (seed, n, f) => { const s = G.newGame(seed); s.hotels = []; for (let i = 0; i < n * 52; i++) { G.economy(s); G.pricesWeek(s); f(s); s.week++; } return s; };

test('prices stand still for two years, then move, and the news says so once', () => {
  const s = ready({ week: 1 }); let told = 0;
  weeks(s, 103); assert.equal(s.infl.p, 1); assert.equal(G.inflation(s), 0); assert.equal(G.pricesView(s).on, false);
  for (let i = 0; i < 20; i++) { weeks(s, 1); told += s.fresh.filter(t => /^Prices have started to move/.test(t)).length; } assert.equal(told, 1); assert.notEqual(s.infl.p, 1); assert.ok(G.pricesView(s).on);
});
test('about 3% a year in the long run, mostly 1 to 4%, never past the limits, and never the same twice', () => {
  const y = []; for (let g = 1; g <= 40; g++) years(g * 7919, 22, s => { assert.ok(s.infl.y >= -.02 && s.infl.y <= .08); if (s.week > 156 && (s.week - 1) % 52 === 0) y.push(s.infl.last); });
  const mean = y.reduce((a, b) => a + b) / y.length; assert.ok(mean > .024 && mean < .036, `mean ${mean}`); assert.ok(y.filter(x => x >= .01 && x <= .04).length / y.length > .5); assert.ok(Math.max(...y) > .055 && Math.max(...y) <= .08); assert.ok(Math.min(...y) < 0 && Math.min(...y) >= -.02);
});
test('the economy moves prices: a boom pushes, a recession pulls, and a shortage beats a recession', () => {
  const end = (k, short = 0) => { const s = ready({ week: 200 }); s.base = .06; for (let i = 0; i < 26; i++) { s.econ = { k, left: 40, v: G.ECON[k].v }; s.infl.k = k; if (short) s.infl.short = short; s.base = .06; G.pricesWeek(s); s.week++; } return s.infl.y; };
  assert.ok(end(1) > end(0)); assert.ok(end(3) < end(0) - .02); assert.ok(end(3, .11) > end(0));
});
test('the Reserve meets every 13 weeks, moves in small steps, cuts in a recession and raises when prices run', () => {
  let was = null; const moved = []; years(5, 12, s => { if (was !== null && s.base !== was) { moved.push(s.week); const d = s.base - was; assert.ok(d <= .005 + 1e-9 && d >= -.0075 - 1e-9); assert.ok(Math.abs(s.base * 400 - Math.round(s.base * 400)) < 1e-6); } was = s.base; assert.ok(s.base >= .025 && s.base <= .1); });
  assert.ok(moved.length > 10); assert.ok(moved.every(w => w % 13 === 7));
  const s = ready({ week: 202 }); s.base = .06; s.econ = { k: 3, left: 20, v: .8 }; s.infl.y = .02; s.fresh = []; assert.equal(G.reserveNext(s), 13); G.reserveMeets(s); assert.ok(s.base < .06); assert.match(s.fresh[0], /^The Kingsbridge Reserve cut its rate to 5\.25% to help a slow economy\.$/);
  s.econ.k = 0; s.infl.y = .07; s.fresh = []; G.reserveMeets(s); assert.ok(s.base > .0525); assert.match(s.fresh[0], /raised its rate to .+ to slow down prices/);
  s.base = +G.reserveAim(s).toFixed(4); s.base = Math.round(s.base * 400) / 400; s.fresh = []; G.reserveMeets(s); assert.equal(s.fresh.length, 0, 'no news without a move');
});
test('a locked rate does not follow the Reserve, and the quarter point you paid for outlasts its moves', () => {
  const s = ready({ week: 200, debt: 5e6 }); assert.ok(G.lockRate(s)); const r = G.rateOf(s); s.base = .1; near(G.rateOf(s), r, 1e-9);
  const t = ready({ week: 200, debt: 5e6 }), q = G.rateOf(t); t.fixed = 1; assert.ok(Math.abs(q - G.rateOf(t) - .0025) < 1e-12);
});
test('room rates, wages, supplies, building, offices and property all move together', () => {
  const s = ready({ week: 300, mgrs: true }); s.hotels.forEach(h => { h.gm = h.crew = null; }); const a = at(1, s), h = G.mine(a)[0], was = { fair: G.fair(h), c: G.costs(a, h, 200), work: G.workCost(a, h, 'refresh'), build: G.buildCost(a, 2, 1, 0), hq: G.hqPrice(a, 2), firm: G.firmAt(a, 'linen'), office: G.officeFee(a, 1), run: G.groupRun(3), head: G.headPay(3) };
  const b = at(2, s), g = G.mine(b)[0], c = G.costs(b, g, 200); near(G.fair(g), was.fair * 2); for (const k of ['building', 'staff', 'supplies']) near(c[k], was.c[k] * 2); near(c.mgr, 2 * G.AGENCY);
  near(G.workCost(b, g, 'refresh'), was.work * 2); near(G.buildCost(b, 2, 1, 0), was.build * 2); near(G.hqPrice(b, 2), was.hq * 2); near(G.firmAt(b, 'linen'), was.firm * 2); if (was.office) near(G.officeFee(b, 1), was.office * 2); near(G.groupRun(3), was.run * 2); near(G.headPay(3), was.head * 2);
  g.hist = g.hist.map(x => x * 2); near(G.target(g), 2 * (() => { G.econ(a); return G.target(h); })()); G.econ(a);
});
test('rental buildings follow prices and nothing else, whatever day they were bought', () => {
  const s = ready({ week: 300, cash: 9e7 }); s.infl.p = 1.4; G.econ(s); s.fund.list = []; s.fund.own = []; for (let i = 0; i < 13; i++) { G.fundWeek(s); s.week++; } const b = s.fund.list[0]; assert.ok(b.pl); const v = G.plotVal(s, b);
  s.week += 520; assert.equal(G.plotVal(s, b), v, 'time alone adds nothing'); s.infl.p *= 1.5; G.econ(s); near(G.plotVal(s, b), v * 1.5, .001); G.setPrice(1);
});
test('homes follow prices. A car goes by what it cost the day you got it', () => {
  const s = ready({ week: 300 }); s.me.cash = 1e9; assert.ok(G.buyThing(s, 'house')); assert.ok(G.buyThing(s, 'coupe')); const h = G.thingVal(s, 'house'), c = G.thingVal(s, 'coupe'); s.infl.p *= 2; G.econ(s); near(G.thingVal(s, 'house'), h * 2); near(G.thingVal(s, 'coupe'), c);
  assert.ok(G.sellThing(s, 'coupe')); const m = s.me.cash; assert.ok(G.buyThing(s, 'coupe')); G.sellThing(s, 'coupe'); assert.ok(s.me.cash < m, 'buying and selling back never pays'); G.setPrice(1);
});
test('pay follows prices each week, and a year of rent catches up once', () => {
  const s = ready({ week: 300, mgrs: true }), h = G.mine(s)[0]; h.gm = { name: 'Ada Lovelorn', face: 5, r: 'ops', k: 4, t: 'warm', pay: 700, mood: 70, since: 1, weeks: 9 }; s.infl.y = .08; const p = s.infl.p; G.pricesWeek(s); near(h.gm.pay / 700, s.infl.p / p, 1e-9);
  h.trustLease = { rent: 1000 }; s.infl.was = Array(52).fill(s.infl.p / 1.04); s.week = 313; s.fresh = []; G.pricesWeek(s); assert.equal(h.trustLease.rent, 1040); assert.ok(s.fresh.some(t => /^Prices rose 4\.0% last year\./.test(t))); G.setPrice(1);
});
test('the tax allowance fades over year 3 and is gone in year 4', () => {
  const free = (w, left = 250000) => { const s = ready({ week: w }); G.taxStart(s); s.tax.free = left; return G.taxFree(s); };
  assert.equal(free(1), 250000); assert.equal(free(104), 250000); assert.equal(free(130), 125000); assert.equal(free(156), 0); assert.equal(free(400), 0); assert.equal(free(130, 40000), 40000, 'what was used stays used');
});
test('an older save starts at the first price level and keeps its buildings, and a broken one is put right', () => {
  const s = ready({ week: 400 }), b = { id: 1, k: 'flats', d: 0, v: 1e6, w: 296, x: 1, ask: 1, u: Array(8).fill(null) }; s.fund.own = [b]; s.econ = { k: 0, left: 30, v: 1 }; delete s.infl; const o = G.migrate(copy(s)); assert.equal(o.infl.p, 1); near(G.plotVal(o, o.fund.own[0]), 1e6 * 1.03 ** 2, .001); assert.ok(!bad(weeks(o, 60)));
  for (const x of [5, null, [], { p: -1, y: 'a', was: [0], k: 9, short: 9, seed: 'q' }, { p: 1e99, y: 9 }]) { const t = copy(s); t.infl = x; const u = G.migrate(t); assert.equal(u.infl.p, 1); assert.ok(!bad(weeks(u, 3))); }
});
test('a saved game and an unsaved one keep the same prices, and one game never changes the prices of another', () => {
  const a = weeks(ready({ week: 150, mgrs: true }), 30), b = G.migrate(copy(a)); for (let i = 0; i < 20; i++) { weeks(a, 1); weeks(b, 1); } assert.deepEqual(a.infl, b.infl); assert.equal(G.stake(a), (G.econ(b), G.stake(b)));
  const p = G.priceLevel(); G.startOf(); assert.equal(G.priceLevel(), p); G.newGame(4); assert.equal(G.priceLevel(), 1);
});
