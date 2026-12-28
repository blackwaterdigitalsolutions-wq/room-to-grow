// Destinations (#214, #463): what each stage costs, how many at once, what they earn, bad luck, stopping early, the operating officer, and old saves.
import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), rich = (o = {}) => { const s = ready({ cash: 3e9, ...o }); s.led = { net: 0 }; s.dest.on = 1; return s; };
const weeks = (s, n) => { for (let i = 0; i < n; i++) { G.step(s); s.ev = null; s.over = null; s.report = null; } }, crew = (s, n) => { for (let i = 0; i < n; i++) { s.led = { net: 0 }; G.destsWeek(s); } };
const built = (s, k, pick = [0, 0, 0]) => { s.dest.p[k] = { st: 3, w: 0, pick, paid: pick.reduce((a, o, i) => a + G.destCost(k, i, o), 0), in: 0, dry: 0, fix: 0, mend: 0 }; return s.dest.p[k]; };
const plans = [0, 1, 2, 3, 4, 5, 6, 7].map(n => [n & 1, n >> 1 & 1, n >> 2 & 1]);

test('every place has all its facts, three stages and two choices a stage, in plain words', () => {
  for (const k of G.DESTKEYS) { const D = G.DEST[k]; assert.ok(D.cost > 0 && D.year > 0 && D.h >= 500 && D.h <= 1000 && D.p > 0 && D.p < 1 && D.at >= 0 && D.at < 52 && D.sw >= 0 && D.need > 0 && typeof D.fit === 'string' && D.news && D.bad && D.badD, k); assert.equal(typeof D.have, 'function'); assert.ok(D.city === undefined ? D.xy.length === 2 : G.CITY[D.city], k); assert.ok(D.dry ? D.loss > 0 && D.loss < 1 && !D.bill : D.weeks > 0 && D.bill > 0, `${k}: one kind of bad luck`);
    for (const g of D.stages) assert.equal(g.o.filter(o => o.c === 1 && o.e === 1).length, 1, `${k}, ${g.n}: one plain choice`); assert.ok(D.stages.every(g => g.o.every(o => o.c >= 1)), `${k}: nothing is cheaper than the plain plan`); }
  assert.equal(new Set(G.DESTKEYS.map(k => G.DEST[k].n)).size, G.DESTKEYS.length); const cities = G.DESTKEYS.map(k => G.DEST[k].city).filter(c => c !== undefined); assert.equal(new Set(cities).size, cities.length, 'one for a city');
  for (const k of G.DESTKEYS) { assert.equal(G.DEST[k].stages.length, 3); for (const g of G.DEST[k].stages) assert.equal(g.o.length, 2); }
  const words = o => typeof o === 'string' ? [o] : o && typeof o === 'object' ? Object.values(o).flatMap(words) : []; for (const t of words(G.DEST)) { assert.match(t, /^[\x20-\x7e]+$/, t); assert.doesNotMatch(t, /[<>&"]/, t); }
});
test('the plain plan costs and earns what the owner approved, with half the hotels it can use', () => { for (const k of G.DESTKEYS) { const D = G.DEST[k], s = rich(), p = G.destPlain(k), have = D.have; assert.ok(Math.abs(G.destPlan(k, p) - D.cost) < 2e5, k); D.have = () => D.need / 2; assert.ok(Math.abs(G.destYear(s, k, p) / D.year - 1) < 1e-6, `${k}: ${G.destYear(s, k, p)}`); D.have = have; assert.ok(D.cost / D.year >= 8 && D.cost / D.year <= 11.2, k); } });
test('a dear one takes longer', () => { const years = v => v <= 30e6 ? 1 : v <= 120e6 ? 2 : 3; for (const k of G.DESTKEYS) { assert.equal(G.destYears(k), years(G.DEST[k].cost), k); assert.equal(G.DEST[k].time.reduce((a, b) => a + b), 52 * G.destYears(k)); } });
test('a small company cannot build one, and hears about it once when it is big enough', () => {
  const s = ready({ cash: 1e5 }); s.led = { net: 0 }; assert.equal(s.dest.on, 0); assert.equal(G.OPEN.dest(s), false); assert.equal(G.destWhy(s, 'ski'), 'small'); assert.ok(!G.destStart_(s, 'ski', 0)); assert.ok(G.worth(s) < G.DESTAT); crew(s, 1); assert.equal(s.dest.on, 0);
  s.feed = []; s.co.you.cash = 5e7; crew(s, 3); assert.equal(s.dest.on, 1); assert.ok(G.OPEN.dest(s)); assert.equal(s.feed.filter(f => /big enough to build a destination/.test(f.t)).length, 1);
  s.co.you.cash = 0; crew(s, 1); assert.equal(s.dest.on, 1, 'it never shuts again');
});
test('each stage is paid once, takes a year, and waits for you after', () => {
  for (const k of G.DESTKEYS) { const s = rich(), cash = s.co.you.cash; let paid = 0; for (let i = 0; i < 3; i++) { const o = i % 2; assert.ok(G.destStart_(s, k, o)); paid += G.destCost(k, i, o); assert.equal(cash - s.co.you.cash, paid); assert.equal(G.destWhy(s, k), 'busy'); assert.ok(!G.destStart_(s, k, 0)); crew(s, G.DEST[k].time[i] - 1); assert.equal(s.dest.p[k].st, i); assert.equal(G.destWeekly(s, k), 0); crew(s, 1); assert.equal(s.dest.p[k].st, i + 1); if (i < 2) { crew(s, 60); assert.equal(s.dest.p[k].st, i + 1, 'it waits'); } }
    assert.ok(G.destOpen(s, k)); assert.equal(G.destWhy(s, k), 'open'); assert.equal(s.dest.p[k].paid, paid); assert.ok(G.destWeekly(s, k) > 0); }
});
test('a bigger company can have more of them under way', () => {
  const s = ready({ hotels: 1 }); s.dest.on = 1; const owe = G.worth(s) - s.co.you.cash; for (const [v, n] of [[2e7, 1], [49e6, 1], [51e6, 2], [249e6, 2], [251e6, 3], [9e9, 3]]) { s.co.you.cash = v - owe; assert.equal(G.destCrews(s), n, String(v)); }
  s.co.you.cash = 3e9; const [a, b, c] = ['ski', 'isle', 'ship']; for (const k of [a, b, c]) { assert.equal(G.destWhy(s, k), ''); assert.ok(G.destStart_(s, k, 0)); } assert.deepEqual(G.destSites(s).sort(), [a, b, c].sort());
  s.co.you.cash = 1e6; assert.ok(G.destCrews(s) >= 1); crew(s, 52); s.co.you.cash = 1e6; for (const k of [a, b, c]) assert.equal(G.destWhy(s, k), 'cash', 'what you started you may finish, whatever you are worth');
});
test('in Story its city must be open to you first', () => { const s = rich(); s.mode = 'story'; s.done = []; for (const k of G.DESTKEYS) { const c = G.DEST[k].city; assert.equal(G.destWhy(s, k) === 'city', c !== undefined && !!G.locked(s, c), k); } assert.equal(G.destWhy(s, 'ship'), 'city'); assert.ok(!G.destStart_(s, 'ship', 0)); assert.equal(G.destWhy(s, 'isle'), ''); });
test('only so many at once, only with the cash, and only a real choice', () => {
  const s = rich(), crews = v => { s.co.you.cash += v - G.worth(s); }; for (const [k, o] of [['ski', 2], ['ski', '0'], ['ski', NaN], ['toString', 0], ['', 0]]) assert.ok(!G.destStart_(s, k, o)); assert.deepEqual(s.dest.p, {}); assert.ok(G.destStart_(s, 'ski', 0)); crews(4e7); assert.equal(G.destWhy(s, 'isle'), 'other'); assert.ok(!G.destStart_(s, 'isle', 0)); assert.deepEqual(G.destView(s, 'isle').at, ['Snowline']);
  crew(s, 52); crews(4e7); assert.equal(G.destWhy(s, 'isle'), 'other', 'a site that waits still counts'); built(s, 'ski'); s.co.you.cash = G.destCost('isle', 0, 0) - 1; assert.equal(G.destWhy(s, 'isle'), 'cash'); assert.ok(!G.destStart_(s, 'isle', 0)); s.co.you.cash++; assert.ok(G.destStart_(s, 'isle', 0)); assert.equal(s.co.you.cash, 0);
});
test('stopping halfway gives most of the money back, and starting to sell is never free money', () => {
  for (const k of G.DESTKEYS) for (let stage = 0; stage < 3; stage++) for (const half of [0, 1]) { const s = rich(), cash = s.co.you.cash; for (let i = 0; i <= stage; i++) { G.destStart_(s, k, 1); crew(s, i === stage && half ? 20 : 52); }
    if (s.dest.p[k].st > 2) continue; const paid = s.dest.p[k].paid, v = G.destHeld(s, k); assert.ok(v >= paid * .49 && v <= paid * .71, `${k} ${stage}: ${v / paid}`); assert.ok(G.destSell(s, k)); assert.equal(s.co.you.cash, cash - paid + v); assert.equal(G.destAt(s, k), null); assert.ok(!G.destSell(s, k)); assert.equal(G.destWhy(s, k), ''); }
});
test('building one to sell it on the day it opens is no way to get rich', () => { for (const k of G.DESTKEYS) for (const pick of plans) { const s = rich({ hotels: 3 }), x = built(s, k, pick), gain = G.destHeld(s, k) / x.paid - 1; assert.ok(gain < .101 && gain > -.5, `${k} ${pick}: ${gain}`); } });
test('no choice is a trap: each plan earns a fair share of what it cost', () => { for (const k of G.DESTKEYS) { const s = rich(), y = plans.map(pick => G.destYear(s, k, pick) / built(s, k, pick).paid); assert.ok(Math.min(...y) > .05 && Math.max(...y) / Math.min(...y) < 1.25, `${k}: ${y}`); } });
test('each one earns in its own way', () => {
  const s = rich(), sum = k => Array.from({ length: 52 }, (_, w) => G.destSeason(k, [0, 0, 0], w)); for (const k of G.DESTKEYS) assert.ok(Math.abs(sum(k).reduce((a, b) => a + b) - 52) < 1e-6, k);
  assert.ok(Math.max(...sum('ski')) > 5 * Math.min(...sum('ski')), 'winter carries the ski lodge'); assert.equal(new Set(sum('isle')).size, 1);
  assert.ok(G.destSeason('ski', [0, 1, 1], 29) > G.destSeason('ski', [0, 0, 0], 29), 'cabins and hot pools help the summer');
  for (const k of G.DESTKEYS) built(s, k); const few = G.destFit({ ...s, hotels: [] }, 'ski'); assert.ok(G.destFit(s, 'ski') > few, 'more hotels send more guests');
});
test('a yard bill, a storm or thin snow: shut, repaired, and open again', () => {
  for (const k of G.DESTKEYS.filter(k => G.DEST[k].bill)) { const s = rich(), x = built(s, k); s.week = G.DEST[k].at; for (let i = 0; i < 400 && !x.fix; i++) { s.led = { net: 0 }; G.destsWeek(s); } assert.equal(x.fix, G.destBill(k)); assert.equal(G.destWeekly(s, k), 0); const got = x.in; crew(s, 5); assert.equal(x.in, got); assert.ok(x.fix, 'it waits for you');
    s.co.you.cash = x.fix - 1; assert.ok(!G.destMend(s, k)); s.co.you.cash = x.fix; assert.ok(G.destMend(s, k)); assert.equal(s.co.you.cash, 0); assert.ok(!G.destMend(s, k)); s.week = 1; crew(s, G.DEST[k].weeks - 1); assert.equal(G.destWeekly(s, k), 0); crew(s, 1); assert.ok(G.destWeekly(s, k) > 0); }
  const s = rich(), x = built(s, 'ski'), full = G.destWeekly(s, 'ski'); x.dry = G.DEST.ski.dry; assert.ok(Math.abs(G.destWeekly(s, 'ski') - full / 2) <= 1); s.week = 3; crew(s, G.DEST.ski.dry); assert.equal(x.dry, 0);
  assert.ok(G.destRisk('ski', [0, 0, 0]) < G.destRisk('ski', [0, 0, 1])); assert.ok(G.destRisk('isle', [0, 0, 0]) < G.destRisk('isle', [0, 0, 1]));
});
test('the money reaches the cash, the ledger and the books, and the company is worth more', () => {
  const s = rich(); s.week = 5; const w0 = G.worth(s); built(s, 'isle'); assert.ok(Math.abs(G.worth(s) - w0 - G.destHeld(s, 'isle')) < 1); s.led = { net: 100 }; const v = G.destWeekly(s, 'isle'), cash = s.co.you.cash, firm = s.bk.cur.firm; G.destsWeek(s); assert.equal(s.co.you.cash - cash, v); assert.equal(s.led.net, 100 + v); assert.equal(s.led.dest, v); assert.equal(s.bk.cur.firm - firm, v); assert.equal(s.dest.p.isle.in, v);
});
test('the operating officer pays for repairs inside their limit, and only when that is their job', () => {
  const s = rich({ hotels: 5, mgrs: true }), x = built(s, 'isle'), bill = G.destBill('isle'); x.fix = bill; assert.equal(G.destRuns(s), false); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === 'coo'))); const c = s.hq.exec.coo; assert.ok(G.EXEC.coo.jobs.dest);
  c.on.dest = 0; crew(s, 1); assert.equal(G.destRuns(s), false); c.on.dest = 1; assert.equal(G.destView(s, 'isle').runs, true); c.lim = 0; G.DO.coo.dest(s, c); assert.equal(x.fix, bill, 'over the limit, so it waits for you');
  c.lim = 3; assert.ok(bill > s.hq.big); G.DO.coo.dest(s, c); assert.equal(x.fix, bill, 'over your line, so it waits too'); s.hq.big = 5e8; const cash = s.co.you.cash; G.DO.coo.dest(s, c); assert.equal(x.fix, 0); assert.equal(x.mend, G.DEST.isle.weeks); assert.equal(cash - s.co.you.cash, bill); assert.equal(c.used.x, bill); G.DO.coo.dest(s, c); assert.equal(c.used.x, bill, 'paid once');
});
test('the job is switched on by itself the week a place opens, and never switched back on after you turn it off', () => { const s = rich(); s.hq.exec.coo = { on: {} }; s.dest.p.ship = { st: 2, w: 1, pick: [0, 0, 0], paid: 1, in: 0, dry: 0, fix: 0, mend: 0 }; crew(s, 1); assert.equal(s.hq.exec.coo.on.dest, 1); s.hq.exec.coo.on.dest = 0; crew(s, 5); assert.equal(s.hq.exec.coo.on.dest, 0); });
test('a game that leaves them alone never hears of one, and rolls the same dice', () => {
  const a = G.newGame(11), b = G.newGame(11); b.dest.on = 1; weeks(a, 80); weeks(b, 80); assert.deepEqual(a.dest, { v: 2, on: 0, p: {} }); assert.equal(a.led.dest, 0); a.dest = b.dest; assert.deepEqual(a, b);
});
test('the same seed plays out the same way with all of them', () => { const go = () => { const s = rich({ seed: 9 }); for (const k of G.DESTKEYS) built(s, k); weeks(s, 120); assert.ok(!bad(s)); assert.ok(G.DESTKEYS.every(k => s.dest.p[k].in > 0)); return JSON.stringify(s); }; assert.equal(go(), go()); });
test('old saves load, and a broken one is put right', () => {
  const s = rich(); delete s.dest; assert.deepEqual(G.migrate(copy(s)).dest, { v: 2, on: 0, p: {} }); G.destsStart(s); s.dest.on = 1; G.destStart_(s, 'ship', 1); crew(s, 9); assert.deepEqual(G.migrate(copy(s)).dest, s.dest); built(s, 'ship').fix = G.destBill('ship'); assert.deepEqual(G.migrate(copy(s)).dest, s.dest);
  for (const dest of [7, null, [], 'x', { on: 1 }, { p: 5 }, { v: 2, p: { toString: 1 } }, { v: 2, p: { ski: 4, isle: null, x: { st: 3, pick: [] } } }, { v: 2, p: { ski: { st: 9, w: -4, pick: ['<b>'], in: 'lots' } } }, { v: 2, p: { ski: { st: 1, w: 9, pick: [0, 1] }, isle: { st: 2, w: 0, pick: [1, 1] } } }, { v: 2, p: { ship: { st: 3, pick: [5, {}, null], paid: 1e400, in: 1e400, fix: 'x', mend: 999, dry: 4 } } }]) {
    const x = copy(s); x.dest = dest; const g = G.migrate(x); for (const [k, m] of Object.entries(g.dest.p)) { assert.ok(G.DESTKEYS.includes(k)); assert.ok(m.st >= 0 && m.st < 4 && m.w >= 0 && m.w <= 52 && m.pick.every(o => o === 0 || o === 1)); for (const n of ['paid', 'in', 'dry', 'fix', 'mend']) assert.ok(Number.isFinite(m[n]) && m[n] >= 0, n); }
    assert.ok(Object.values(g.dest.p).filter(m => m.st < 3).length < 4, 'three sites at most'); for (const k of G.DESTKEYS) G.destView(g, k); weeks(g, 2); assert.ok(!bad(g));
  }
});
test('a place from before the new prices is handed back for what was paid, once', () => { const s = rich(); s.dest = { on: 1, p: { ski: { st: 3, w: 0, pick: [0, 0, 0], paid: 12e6, in: 5, dry: 0, fix: 0, mend: 0 }, isle: { st: 1, w: 0, pick: [0], paid: 6e6, in: 0, dry: 0, fix: 0, mend: 0 } } }; const cash = s.co.you.cash, g = G.migrate(copy(s)); assert.deepEqual(g.dest, { v: 2, on: 1, p: {} }); assert.equal(g.co.you.cash - cash, 18e6); assert.equal(G.migrate(copy(g)).co.you.cash, g.co.you.cash); });
test('it all follows prices: the cost, the income, the bill and what a buyer pays', () => { const s = rich(), x = built(s, 'isle'), look = () => [G.destCost('isle', 0, 0), G.destYear(s, 'isle', [0, 0, 0]), G.destBill('isle'), G.destHeld(s, 'isle'), G.destCrewAt(1)], one = look(); try { G.setPrice(1.5); look().forEach((v, i) => assert.ok(Math.abs(v / one[i] - 1.5) < .01, String(i))); x.fix = G.destBill('isle'); const g = G.migrate(copy(s)); G.setPrice(1); assert.deepEqual(g.dest, s.dest, 'loading it does not change what was paid'); } finally { G.setPrice(1); } });
test('it still knows what it is after the company is sold', () => { const s = rich(); built(s, 'ski'); G.sellOut(s); assert.deepEqual(s.dest, { v: 2, on: 1, p: {} }); });
