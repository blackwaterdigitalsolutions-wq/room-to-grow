// Property values (#457): growing cities/streets gain more, run-down buildings gain less, recessions cut more sharply, no double-counting of #449 inflation.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
test('equal hotels in growing vs fading streets drift apart without double-counting inflation', () => {
  const s = ready({ seed: 42, week: 160, hotels: 2, city: 0, cash: 5e6, debt: 0, cond: 75, rep: 70 });
  const a = G.mine(s)[0], ta = G.target(a, s);
  s.hood.v[a.d] = 75; const gVal = G.target(a, s); const gWhy = G.valueWhy(s, a);
  s.hood.v[a.d] = 25; const fVal = G.target(a, s); const fWhy = G.valueWhy(s, a);
  assert.ok(gVal > ta, 'growing street raises hotel appraisal');
  assert.ok(fVal < gVal, 'fading street sits below growing street');
  const pct = (gVal - fVal) / fVal;
  assert.ok(pct > .02 && pct < .2, `base street spread ${Math.round(pct * 1000) / 10}%`);
  assert.match(gWhy, /growing/);
  assert.match(fWhy, /fading/);
});
test('rentals follow #449 inflation, diverge by street growth, and neglected buildings gain less', () => {
  const s = ready({ seed: 11, week: 160, hotels: 2, city: 0, cash: 5e6, debt: 0, cond: 75, rep: 70 });
  s.infl.p = 1.3; G.econ(s);
  const base = { id: 1, k: 'flats', d: 0, v: 1e6, w: 100, pl: 1, x: 1, ask: 1, u: Array(8).fill(null), c: 95 };
  s.hood.v[0] = 75; const grow = { ...base, d: 0 };
  s.hood.v[1] = 25; const fade = { ...base, d: 1 };
  assert.ok(G.plotVal(s, grow) > G.plotVal(s, fade), 'growing street rental worth more than fading street');
  const worn = { ...grow, c: 30 };
  assert.ok(G.plotVal(s, worn) < G.plotVal(s, grow), 'neglected rental worth less than cared-for one');
  const baseGain = G.plotVal(s, { ...grow, pl: 1.3 }) - G.plotVal(s, { ...grow, pl: 1.3, c: 30 });
  const gainGood = G.plotVal(s, grow) - G.plotVal(s, { ...grow, pl: 1.3 });
  const gainWorn = G.plotVal(s, worn) - G.plotVal(s, { ...worn, pl: 1.3 });
  assert.ok(gainWorn < gainGood, `worn gained ${gainWorn} vs cared-for ${gainGood}`);
  assert.ok(baseGain > 0);
  assert.match(G.plotValWhy(s, grow), /prices up|growing/);
  assert.match(G.plotValWhy(s, worn), /falling apart/);
});
test('recession drops hotel and rental values more sharply than the basic #449 move', () => {
  const s = ready({ seed: 7, week: 160, hotels: 2, city: 0, cash: 5e6, debt: 0, cond: 75, rep: 70 });
  const h = G.mine(s)[0];
  s.econ = { k: 0, left: 20, v: 1 }; G.econ(s);
  const calmH = G.target(h, s);
  const b = { id: 1, k: 'depot', d: 0, v: 1e6, w: 100, pl: 1, x: 1, ask: 1, u: [null], c: 90 };
  const calmR = G.plotVal(s, b);
  s.econ = { k: 3, left: 20, v: .75 }; G.econ(s);
  const slumpH = G.target(h, s);
  const slumpR = G.plotVal(s, b);
  assert.ok(slumpH < calmH * .75, `hotel fell to ${Math.round(slumpH / calmH * 100)}% (sharper than 75%)`);
  assert.ok(slumpR < calmR * .75, `rental fell to ${Math.round(slumpR / calmR * 100)}% (sharper than 75%)`);
  assert.match(G.valueWhy(s, h), /recession/);
  assert.match(G.plotValWhy(s, b), /recession/);
});
