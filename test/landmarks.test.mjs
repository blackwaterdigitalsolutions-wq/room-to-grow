// Landmark restorations and hotel legends (#210): when one can start, what it costs, what it gives, its secret, and old saves.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
// a game that owns every hotel on one street of a city, with cash to spend
const owner = (d = 1, cash = 5e7, seed = 5) => { const s = G.newGame(seed); s.ev = null; s.co.you.cash = cash; for (const h of s.hotels) if (h.d === d) { h.o = 'you'; h.work = null; } return s; };
const weeks = (s, n) => { for (let i = 0; i < n; i++) { G.step(s); s.ev = null; s.over = null; s.report = null; } }, crew = (s, n) => { for (let i = 0; i < n; i++) { s.led = s.led || { net: 0 }; G.marksWeek(s); } };

test('every city has a landmark and a legend of its own, in plain words', () => {
  assert.equal(G.LEGENDS.length, G.CITY.length); for (const k of ['n', 'was', 't', 'sec', 'ad']) assert.equal(new Set(G.LEGENDS.map(l => l[k])).size, G.CITY.length, `two share the same ${k}`);
  for (const l of G.LEGENDS) for (const [k, t] of Object.entries(l)) { assert.ok(t.length > 2, `${l.n} ${k}`); assert.match(t, /^[\x20-\x7e]+$/, `${l.n} ${k} is not plain ASCII`); assert.doesNotMatch(t, /[<>&"]/, `${l.n} ${k}`); }
});
test('it takes two open hotels in that city, the cash, and a free crew', () => {
  const s = owner(); assert.equal(G.markWhy(s, 0), ''); assert.equal(G.markWhy(s, 1), 'own'); assert.ok(!G.markStart(s, 1)); for (const c of [-1, 1.5, s.towns, NaN]) assert.ok(!G.markStart(s, c)); assert.deepEqual(s.marks, {});
  const own = G.mine(s).filter(h => G.cityOf(h) === 0); own.slice(1).forEach(h => { h.o = 'ind'; }); assert.equal(G.markWhy(s, 0), 'own'); own[1].o = 'you'; assert.equal(G.markWhy(s, 0), ''); own[1].work = { k: 'build', w: 3 }; assert.equal(G.markWhy(s, 0), 'own', 'a hotel still being built does not count'); own[1].work = null;
  s.co.you.cash = 0; s.co.you.cash = G.markCost(s, 0, 0) - 1; assert.equal(G.markWhy(s, 0), 'cash'); assert.ok(!G.markStart(s, 0)); s.co.you.cash++; assert.ok(G.markStart(s, 0)); assert.equal(s.co.you.cash, 0); assert.equal(G.markWhy(s, 0), 'busy'); assert.ok(!G.markStart(s, 0), 'nobody pays twice');
  s.co.you.cash = 5e7; for (const h of s.hotels) if (h.d === 3) { h.o = 'you'; h.work = null; } assert.equal(G.markWhy(s, 1), 'crew'); assert.match(G.markView(s, 1).at, /Halcyon/);
});
test('three steps, each paid for once, then it opens and stays open', () => {
  const s = owner(), before = s.co.you.cash; let paid = 0;
  for (let i = 0; i < 3; i++) { assert.ok(G.markStart(s, 0)); paid += G.markCost(s, 0, i); assert.equal(before - s.co.you.cash, paid); crew(s, G.MARKSTEP[i].w - 1); assert.equal(s.marks[0].st, i); crew(s, 1); assert.equal(s.marks[0].st, i + 1); assert.equal(s.marks[0].w, 0); }
  assert.ok(G.markOpen(s, 0)); assert.equal(G.markWhy(s, 0), 'open'); assert.ok(!G.markStart(s, 0)); assert.equal(paid, G.markView(s, 0).total);
});
test('selling up between steps never leaves you stuck with half a landmark', () => { const s = owner(); G.markStart(s, 0); crew(s, 26); for (const h of G.mine(s).slice(1)) h.o = 'ind'; assert.equal(G.markWhy(s, 0), ''); assert.ok(G.markStart(s, 0)); });
test('the crew finds the secret halfway through the second step, and says so once', () => {
  const s = owner(); s.feed = []; G.markStart(s, 0); crew(s, 26); assert.ok(!G.markAd(s, 0, 1)); G.markStart(s, 0); assert.ok(!G.markFound(s, 0)); assert.equal(G.markView(s, 0).secret, null); crew(s, 12); assert.ok(!G.markFound(s, 0)); crew(s, 1); assert.ok(G.markFound(s, 0)); assert.equal(G.markView(s, 0).secret.t, G.LEGENDS[0].t);
  crew(s, 13); assert.equal(s.feed.filter(f => /found something/.test(f.t)).length, 1); assert.ok(G.markFound(s, 0), 'it stays found between steps'); assert.ok(G.markAd(s, 0, 1)); assert.equal(s.marks[0].ad, 1); assert.ok(G.markAd(s, 0, 0)); assert.equal(s.marks[0].ad, 0);
});
test('an open landmark draws guests to your hotels in that city and nobody else\'s', () => {
  const s = owner(), h = G.mine(s).find(h => h.d === 1), foe = s.hotels.find(x => x.o !== 'you' && G.cityOf(x) === 0), away = s.hotels.find(x => G.cityOf(x) === 1), mix = [.5, .3, .2]; away.o = 'you';
  assert.equal(G.markSegs(s, h, mix), mix, 'nothing changes without one'); s.marks[0] = { st: 2, w: 5, ad: 1, in: 0 }; assert.equal(G.markSegs(s, h, mix), mix, 'nothing changes before it opens');
  s.marks[0] = { st: 3, w: 0, ad: 0, in: 0 }; assert.deepEqual(G.markSegs(s, h, mix), mix.map(x => x * (1 + G.MARKPULL))); assert.equal(G.markSegs(s, foe, mix), mix); assert.equal(G.markSegs(s, away, mix), mix);
  h.rate = Math.round(G.fair(h) * 1.3); const on = G.forecast(s, h, h.rate); s.marks = {}; assert.ok(on > G.forecast(s, h, h.rate), 'fuller with it');
  s.marks[0] = { st: 3, w: 0, ad: 1, in: 0 }; const [b, l, g] = G.markSegs(s, h, [1, 1, 1]); assert.ok(l > g && g > b, 'advertising the secret brings vacationers and puts off business guests');
});
test('tickets reach the cash, the ledger and the books, and advertising sells more', () => {
  const s = owner(); s.marks[0] = { st: 3, w: 0, ad: 0, in: 0 }; const quiet = G.markTix(s, 0); assert.ok(quiet > 0); assert.ok(G.markTix(s, 0, 1) > quiet); s.led = { net: 100 }; const cash = s.co.you.cash, firm = s.bk.cur.firm; G.marksWeek(s);
  assert.equal(s.co.you.cash - cash, quiet); assert.equal(s.led.net, 100 + quiet); assert.equal(s.led.marks, quiet); assert.equal(s.bk.cur.firm - firm, quiet); assert.equal(s.marks[0].in, quiet);
});
test('a game that leaves landmarks alone never hears of them', () => { const s = G.newGame(11); weeks(s, 60); assert.deepEqual(s.marks, {}); assert.equal(s.led.marks, 0); assert.ok(!s.feed.some(f => G.LEGENDS.some(l => f.t.includes(l.n)))); });
test('the same seed plays out the same way, landmark and all', () => { const go = () => { const s = owner(1, 5e7, 9); for (let i = 0; i < 3; i++) { G.markStart(s, 0); weeks(s, 26); } G.markAd(s, 0, 1); weeks(s, 20); assert.ok(!bad(s)); assert.ok(G.markOpen(s, 0)); return JSON.stringify(s); }; assert.equal(go(), go()); });
test('old saves load, and a broken one is put right', () => {
  const s = owner(); delete s.marks; assert.deepEqual(G.migrate(copy(s)).marks, {}); s.marks = { 0: { st: 1, w: 9, ad: 1, in: 0 } }; assert.deepEqual(G.migrate(copy(s)).marks, s.marks);
  for (const marks of [7, null, [], 'x', { 0: 5, 1: null, 99: { st: 3 }, x: { st: 3 } }, { 0: { st: 9, w: -4, ad: 'yes', in: 'lots' } }, { 0: { st: 0, w: 9, ad: 1 }, 1: { st: 1, w: 20 } }, { 0: { st: 3, w: 5, ad: '<b>', in: 1e400 } }]) {
    const x = copy(s); x.marks = marks; const g = G.migrate(x); for (const [k, m] of Object.entries(g.marks)) { assert.ok(+k >= 0 && +k < g.towns); assert.ok([0, 1, 2, 3].includes(m.st) && [0, 1].includes(m.ad) && Number.isFinite(m.in) && m.w >= 0 && m.w <= 26); if (m.ad) assert.ok(G.markFound(g, +k)); if (m.st > 2) assert.equal(m.w, 0); }
    assert.ok(Object.values(g.marks).filter(m => m.w).length < 2, 'one crew'); weeks(g, 2); assert.ok(!bad(g));
  }
});
test('a landmark step can use an ordinary term loan, booked once', () => {
  const s = owner(); s.co.you.debt = 0; const cost = G.markCost(s,0,0), fin = {part:.5,years:10,bank:'vale'}, q = G.finPlan(s,cost,fin);
  assert.ok(q.amt > 0); const before = s.co.you.cash; assert.ok(G.markStart(s,0,fin)); assert.equal(s.co.you.cash,before-q.cash); assert.equal(s.termLoans.at(-1).amt,q.amt); assert.equal(G.markStart(s,0,fin),false);
});
