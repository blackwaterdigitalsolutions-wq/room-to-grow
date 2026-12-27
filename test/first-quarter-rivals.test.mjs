import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('the opening quarter omits unsettled rival appraisals; the second uses the real baseline', () => {
  const s = ready({ week: 13, hotels: 1 });
  s.qtr.riv = G.RIV.map(o => G.worth(s, o) + 6000000);
  G.step(s);
  assert.equal(s.report.w, 13);
  assert.ok(s.report.riv.every(x => x === null));
  const base = [...s.qtr.riv];
  s.ev = null; s.report = null; s.week = 26;
  G.step(s);
  assert.equal(s.report.w, 26);
  G.RIV.forEach((o, i) => assert.equal(s.report.riv[i], s.co[o].gone ? null : s.qtr.riv[i] - base[i]));
});
test('missing old-save rival baseline is not invented', () => {
  const s = ready({ week: 26, hotels: 1 });
  delete s.qtr.riv;
  const t = G.migrate(JSON.parse(JSON.stringify(s)));
  G.step(t); assert.ok(t.report.riv.every(x => x === null));
});
