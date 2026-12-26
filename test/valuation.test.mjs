import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

test('operating profit cannot reprice an existing hotel by more than 2% a week', () => {
  for (const owner of ['you', 'ind', 'mer']) {
    const s = G.newGame(3), h = s.hotels.find(h => h.o === owner);
    h.val = 1e5; h.hist = Array(26).fill(1e6);
    const before = h.val;
    G.step(s);
    assert.ok(h.val > before, 'profitable hotels can appreciate');
    assert.ok(h.val <= before * 1.02 + 1e-6, owner + ': bank value jumped');
  }
});

test('a falling appraisal is not limited to the weekly growth allowance', () => {
  const s = G.newGame(3), h = G.mine(s)[0];
  h.val = 1e8; h.hist = Array(26).fill(-1e6);
  G.step(s);
  assert.ok(h.val < 1e8 * .99, 'losses still reduce collateral promptly');
});

test('paid improvements keep their immediate value credit and then appreciate gradually', () => {
  const s = G.newGame(3), h = G.mine(s)[0], before = h.val;
  const cost = G.workCost(s, h, 'refresh');
  assert.ok(G.doWork(s, h, 'refresh'));
  assert.equal(h.val, before + cost * .8);
  while (h.work) {
    const value = h.val;
    G.step(s); s.report = null;
    assert.ok(h.val <= value * 1.02 + 1e-6);
    if (s.ev) G.resolve(s, 0);
  }
});

test('existing saves retain their appraisal and follow the same rules after loading', () => {
  const s = G.newGame(17), h = G.mine(s)[0];
  h.val = 2345678;
  const loaded = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(G.mine(loaded)[0].val, h.val);
  G.step(s); G.step(loaded);
  assert.equal(G.mine(loaded)[0].val, h.val);
  assert.equal(G.worth(loaded), G.worth(s));
});
