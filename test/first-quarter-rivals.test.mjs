import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('the first two quarters omit unsettled rival appraisals; the third uses the real baseline', () => {
  const s = ready({ week: 13, hotels: 1 });
  for (const w of [13, 26]) {
    s.ev = null; s.report = null; s.week = w;
    s.qtr.riv = G.RIV.map(o => G.worth(s, o) + 6000000);
    G.step(s);
    assert.equal(s.report.w, w);
    assert.ok(s.report.riv.every(x => x === null), `week ${w}`);
  }
  const base = [...s.qtr.riv];
  s.ev = null; s.report = null; s.week = 39;
  G.step(s);
  assert.equal(s.report.w, 39);
  G.RIV.forEach((o, i) => assert.equal(s.report.riv[i], s.co[o].gone ? null : s.qtr.riv[i] - base[i]));
});
test('missing old-save rival baseline is not invented', () => {
  const s = ready({ week: 39, hotels: 1 });
  delete s.qtr.riv;
  const t = G.migrate(JSON.parse(JSON.stringify(s)));
  G.step(t); assert.ok(t.report.riv.every(x => x === null));
});
