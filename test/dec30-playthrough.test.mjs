import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('first campaign progress survives stopping and saving, with defaults for old saves (#684)', () => {
  const s = ready({week: 11, hotels: 1, doneAll: false}), h = G.mine(s)[0];
  const g = G.GO.find(g => g.t === 'Run your first marketing campaign');
  assert.equal(g.p(s), 0);
  assert.ok(G.setPromo(s, h, 'board', 1)); assert.equal(g.p(s), 1);
  assert.ok(G.setPromo(s, h, 'board', 0)); assert.equal(g.p(s), 1);
  assert.equal(g.p(G.migrate(structuredClone(s))), 1);
  delete s.promo.ever; assert.equal(g.p(G.migrate(s)), 0);
});

test('a high-condition refresh has little forecast benefit even with another job underway (#685)', () => {
  const s = ready({week: 7, hotels: 1, cond: 93}), h = G.mine(s)[0];
  const gain = G.workGain(s, h, 'refresh'); assert.ok(Math.abs(gain) < 200, gain);
  h.work = {k: 'wing', a: 10, w: 4}; const before = JSON.stringify(s);
  assert.equal(G.workGain(s, h, 'refresh'), gain); assert.equal(JSON.stringify(s), before);
});

test('full-house advice agrees with the next five-dollar rate forecast (#683)', () => {
  const s = ready({week: 5, hotels: 1, cond: 80}), h = G.mine(s)[0];
  h.occ = 1; h.mgr = false; const rates = [];
  for (let rate = 25; rate <= 110; rate++) {
    h.rate = rate;
    const messages = G.alerts(s, h).map(x => x[1]);
    if (G.forecast(s, h, rate) > .93 && G.profitAt(s, h, rate + 5) <= G.profitAt(s, h, rate)) {
      assert.ok(messages.includes('Full most nights')); rates.push(rate);
    }
  }
  assert.ok(rates.length, 'fixture must include a full hotel whose higher rate loses profit');
});

test('the build comparison discloses the same settled-year baseline and result (#679)', () => {
  const s = ready({seed: 11, week: 1, hotels: 1, cond: 44, rep: 43, doneAll: false}), h = G.mine(s)[0];
  const before = JSON.stringify(s), p = G.lotForecast(s, h.d, 2, 1);
  assert.ok(Number.isFinite(p.before) && Number.isFinite(p.after));
  assert.equal(p.before - p.after, p.displaced); assert.equal(p.weekly + p.after - p.before, p.net);
  assert.equal(JSON.stringify(s), before);
});

test('wing forecast does not alternate loss, gain, loss on the reported starts (#682)', () => {
  for (const seed of [11,22,33,44]) {
    const s = ready({seed, week: 1, hotels: 1, cond: 44, rep: 43, doneAll: false}), h = G.mine(s)[0], before = JSON.stringify(s);
    const [a,b,c] = [10,20,40].map(n => G.workGain(s, h, 'wing', n));
    assert.ok(!(a < 0 && b > 0 && c < 0), `${seed}: ${a}, ${b}, ${c}`);
    assert.equal(JSON.stringify(s), before);
  }
});
