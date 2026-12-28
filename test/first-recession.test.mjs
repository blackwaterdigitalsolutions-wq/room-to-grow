// The first recession and the starting cities (#346, #347, #348). Rules only, no bots.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
test('the calm weeks before the first boom differ by game, and a seed always gives the same', () => {
  const a = Array.from({ length: 200 }, (_, i) => G.calmStart(i * 7919 + 3)); assert.ok(Math.min(...a) >= 44 && Math.max(...a) <= 72); assert.ok(Math.max(...a) - Math.min(...a) >= 20, 'varies by 20 weeks or more');
  assert.equal(G.newGame(11).econ.left, G.newGame(11).econ.left); assert.equal(G.newGame(11).econ.left, G.calmStart(11)); assert.equal(G.newGame(11).econ.n, 0);
});
test('the first recession is softer than every later one, on all three levels', () => {
  for (const level of ['easy', 'normal', 'hard']) {
    const depth = n => { const s = ready({ level, week: 100 }); s.econ = { k: 2, left: 1, v: .95, n }; G.economy(s); assert.equal(s.econ.k, 3); assert.equal(s.econ.n, n + 1); s.econ.left = 99; for (let i = 0; i < 60; i++) G.economy(s); return s.econ.v; };
    const one = depth(0), two = depth(1); assert.ok(Math.abs(one - G.LEVEL[level].slump - G.LEVEL[level].first) < .002); assert.ok(Math.abs(two - G.LEVEL[level].slump) < .002); assert.ok(one > two && one < .95, 'still a recession');
  }
});
test('older saves know whether their first recession is behind them', () => {
  const at = (week, k) => { const s = ready({ week }); s.econ = { k, left: 20, v: 1 }; return G.migrate(copy(s)).econ.n; };
  assert.equal(at(40, 0), 0); assert.equal(at(105, 3), 1); assert.equal(at(300, 0), 2); assert.equal(at(300, 3), 2);
});
test('no loan in a starting city is far above what the hotel is worth, and Fort Calder and Lake Merrin owe the least for theirs', () => {
  for (const level of ['easy', 'normal', 'hard']) for (let c = 1; c < G.CITY.length; c++) { const s = G.newGame(1, level, c === 1 ? 'snow' : 'starlite', 2, 'tycoon', c); assert.ok(s.co.you.debt > 1e5, `${c} still owes`); if (c > 2) assert.ok(G.ltv(s) < .95, `${G.CITY[c].n} ${level} ${G.ltv(s)}`); }
});
test('every starting city says how hard it is', () => { assert.equal(G.STARTIS.length, G.CITY.length); for (let c = 0; c < G.CITY.length; c++) assert.match(G.startWord(c), /^(Hard|Fair|Kind) start$/); assert.equal(G.startWord(5), 'Hard start'); assert.equal(G.startWord(13), 'Kind start'); });
test('heavy debt costs extra past 55%, but not for one hotel, a first year or a big company', () => {
  const at = (x, o = {}) => { const s = ready({ week: 100, hotels: 2, ...o }); s.co.you.debt = G.port(s) * x; return s; };
  assert.equal(G.heavyRate(at(.5)), 0); const mid = G.heavyRate(at(.65)), top = G.heavyRate(at(.85)); assert.ok(mid > .02 && top > mid, `${mid} ${top}`); assert.ok(Math.abs(G.heavyRate(at(2)) - top) < 1e-9, 'it stops climbing');
  assert.equal(G.heavyRate(at(.8, { hotels: 1 })), 0); assert.equal(G.heavyRate(at(.8, { week: 40 })), 0);
  const s = at(.8), had = G.heavyRate(s); G.mine(s).forEach(h => { h.val = 2e7; }); s.co.you.debt = G.port(s) * .8; assert.ok(had > 0); assert.equal(G.heavyRate(s), 0, 'gone at $30M of hotels');
  const t = at(.7); assert.ok(G.rateOf(t) - G.heavyRate(t) > 0); const r = k => { t.bank = { ...t.bank, k }; return G.heavyRate(t); }; assert.ok(r('quik') < r('vale') && r('vale') < r('thim'), 'as steep as the bank');
});
