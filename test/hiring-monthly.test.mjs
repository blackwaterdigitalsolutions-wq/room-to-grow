import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

const copy = s => JSON.parse(JSON.stringify(s));
const pools = s => [s.pool, s.gms, s.crew.pool];
const advance = s => { s.ev = null; s.over = null; G.step(s); };
const names = list => list.map(p => p.name);

test('the hiring calendar has exactly twelve four- or five-week months per year', () => {
  for (let year = 0; year < 3; year++) {
    const first = 1 + year * 52, due = [];
    for (let week = first; week < first + 52; week++) {
      const inWeeks = G.hiringRefreshIn({ week });
      assert.ok(inWeeks >= 1 && inWeeks <= 5);
      assert.ok(G.hiringRefreshDue({ week: week + inWeeks }));
      if (G.hiringRefreshDue({ week: week + 1 })) due.push(week + 1);
    }
    assert.equal(due.length, 12);
    assert.equal(due.at(-1), first + 52);
    for (const [i, w] of due.entries()) assert.ok([4,5].includes(w - (due[i-1] || first)));
  }
});

test('all three pools stay stable before the boundary, refill together, and do not replace hired people', () => {
  const s = ready({ seed: 650, week: 4, hotels: 3, cash: 2e7 });
  const h = G.mine(s)[0];
  assert.ok(G.hire(s, 0)); assert.ok(G.hireGm(s, h, 0)); assert.ok(G.hireLead(s, h, 0));
  // Empty or partially hired pools should not refill before the scheduled week.
  const employed = [s.team.ops.name, h.gm.name, G.leadOf(h, 'desk').name];
  const old = pools(s).map(copy);
  advance(s); assert.equal(s.week, 5);
  assert.deepEqual(pools(s), old);
  const twin = copy(s);
  advance(s); advance(twin); assert.equal(s.week, 6);
  assert.deepEqual(pools(s), pools(twin));
  assert.deepEqual(pools(s).map(p => p.length), [5,4,6]);
  for (const [i, p] of pools(s).entries()) assert.ok(names(p).every(n => !names(old[i]).includes(n)));
  assert.deepEqual([s.team.ops.name, h.gm.name, G.leadOf(h, 'desk').name], employed);
  const month = pools(s).map(copy); advance(s); assert.deepEqual(pools(s), month);
});

test('an existing save keeps its candidates and refreshes at the next calendar boundary', () => {
  const old = ready({ seed: 657, week: 9, hotels: 3, cash: 2e7 });
  old.gms = []; old.pool = []; old.crew.pool = [];
  const loaded = copy(old);
  G.hydrate(loaded);
  assert.deepEqual(pools(loaded), [[],[],[]]);
  assert.equal(G.hiringRefreshIn(loaded), 1);
  advance(loaded);
  assert.equal(loaded.week, 10);
  assert.deepEqual(pools(loaded).map(p => p.length), [5,4,6]);
});
