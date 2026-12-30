// The estimate on the Run tab: it has to use the street events of the week about to be played (#332).
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), quiet = Array(45).fill(1);
// one hotel you run yourself, and one event on its street from week at, for len weeks
const town = (up, at = 103, len = 1) => { const s = ready({ hotels: 1, week: 100, cond: 80, rep: 60 }), h = G.mine(s)[0]; s.cal = [{ w: at, d: h.d, len, n: 'Test Fair', up }]; h.mgr = false; h.surge = 0; return s; };
const next = s => { s.ev = null; s.report = null; G.step(s); s.ev = null; };
const at = s => { const h = G.mine(s)[0]; return { h, boost: s.boost[h.d], est: G.forecast(s, h, h.rate) }; };
const calm = s => { const c = copy(s); c.boost = quiet.slice(0, c.towns * 3); return at(c).est; };

test('the estimate follows an event through its first week, its last week and the week after', () => {
  for (const up of [.7, 1.6]) {
    const s = town(up, 103, 2), side = (a, b) => up < 1 ? a < b : a > b; while (s.week < 102) next(s);
    assert.equal(at(s).boost, 1, 'still quiet the week before');
    for (const w of [103, 104]) { next(s); assert.equal(s.week, w); assert.equal(at(s).boost, up); }
    G.mine(s)[0].rate = Math.round(G.fair(G.mine(s)[0]) * 1.1); assert.ok(side(at(s).est, calm(s)), `an event of ${up} moves the estimate`);
    next(s); assert.equal(s.week, 105); assert.equal(at(s).boost, 1); assert.equal(at(s).est, calm(s), 'over, so the estimate is back to normal');
  }
});
test('what a week brings does not depend on what the screen planned with', () => {
  const a = town(1.6), b = copy(a); for (let i = 0; i < 12; i++) { b.boost = b.boost.map(() => 3); for (const s of [a, b]) next(s); }
  assert.deepEqual(a, b);
});
test('a save from before this fix is put right when it loads', () => {
  const s = town(.7); while (s.week < 103) next(s); const old = copy(s), d = G.mine(s)[0].d; old.boost = quiet.slice(0, old.towns * 3); // it still held the week before
  const m = G.migrate(old); assert.equal(m.boost[d], .7); assert.equal(at(m).est, at(s).est); delete old.boost; assert.equal(G.migrate(old).boost[d], .7);
});
test('the rate hints agree with the estimate', () => {
  const says = s => G.alerts(s, G.mine(s)[0]).map(x => x[1]).join(), s = town(1); s.boost = quiet.slice(0, s.towns * 3); const h = G.mine(s)[0], f = G.fair(h);
  h.work = null; h.occ = 1; h.rate = Math.round(f * .5); assert.match(says(s), /Full\. Try a higher rate/); h.rate = Math.round(f * 1.6); assert.doesNotMatch(says(s), /Full/, 'last week was full, but the next one will not be');
  h.occ = .3; h.rate = Math.round(f * 1.8); assert.match(says(s), /Half empty/); h.rate = Math.round(f * .5); assert.doesNotMatch(says(s), /Half empty/);
});
test('rate hint never recommends going beyond the slider maximum', () => {
  const s = G.newGame(18), h = G.mine(s)[0]; h.rate = Math.round(G.fair(h)*1.6); h.occ = 1;
  // The current and next rate are identical at the slider ceiling.
  assert.doesNotMatch(G.alerts(s,h).map(x=>x[1]).join(), /Try a higher rate/);
});
