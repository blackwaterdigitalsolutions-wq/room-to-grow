import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

function family() {
  const s = G.newGame(55);
  s.co.you.cash = 1e7;
  s.brand = { n: 'Harbor Inn', str: 60, avg: 0, camp: 0 };
  const hs = s.hotels.filter(h => h.o === 'ind');
  for (const k of ['budget', 'biz', 'lux']) assert.ok(G.launchBrandTier(s, k));
  const flag = (i, k, rev) => {
    hs[i].flag = k === 'main' ? { since: s.week } : { since: s.week, k };
    hs[i].rev = rev;
  };
  const check = (expected) => {
    const v = G.brandsView(s);
    assert.deepEqual([v.first, ...v.tiers].map(b => [b.flags, b.fees]), expected);
    assert.equal(v.family.flags, G.flags(s).length);
    assert.equal(v.family.max, G.flagMax(s));
    assert.equal(v.family.fees, G.fees(s));
    assert.equal([v.first, ...v.tiers].reduce((a, b) => a + b.flags, 0), v.family.flags);
    assert.ok(Math.abs([v.first, ...v.tiers].reduce((a, b) => a + b.fees, 0) - v.family.fees) < 1e-8);
  };
  return { s, flag, check };
}
test('first-only, tier-only and mixed franchise reports reconcile with the actual royalties', () => {
  const { s, flag, check } = family();
  flag(0, 'main', 1e4); check([[1, 900], [0, 0], [0, 0], [0, 0]]);
  G.flags(s)[0].flag = null;
  flag(0, 'budget', 1e4); check([[0, 0], [1, 1e4 * .07], [0, 0], [0, 0]]);
  flag(1, 'main', 2e4); flag(2, 'biz', 3e4); flag(3, 'lux', 4e4);
  check([[1, 1800], [1, 1e4 * .07], [1, 2850], [1, 4800]]);
});
test('fractional fees are kept until formatting and revoked tiers fall back to the actual first-brand rate', () => {
  const { s, flag, check } = family();
  flag(0, 'budget', 12345); flag(1, 'main', 6543);
  check([[1, 6543 * .09], [1, 12345 * .07], [0, 0], [0, 0]]);
  s.brands.list.budget = null;
  check([[2, 12345 * .09 + 6543 * .09], [0, 0], [0, 0], [0, 0]]);
});
