import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

const copy = s => JSON.parse(JSON.stringify(s));
function family() {
  const s = G.newGame(55);
  s.co.you.cash = 1e7;
  s.brand = { n: 'Harbor Inn', str: 60, avg: 0, camp: 0 };
  for (const k of ['budget', 'biz', 'lux']) assert.ok(G.launchBrandTier(s, k));
  const h = G.mine(s)[0], others = s.hotels.filter(x => x.o === 'ind');
  Object.assign(h, { cond: 85, rep: 75, rate: G.fair(h) });
  assert.ok(G.setHotelBrand(s, h, 'budget'));
  s.brands.list.budget.str = 90;
  // Two franchise contracts, one for the first brand and one for a tier.
  others[0].flag = { since: s.week }; others[0].rev = 1e4;
  others[1].flag = { since: s.week, k: 'biz' }; others[1].rev = 1e4;
  // A second hotel will be taken by the acquirer; the cheap motel is retained.
  const other = others[2]; other.o = 'you'; other.val = 1e9; G.setHotelBrand(s, other, 'lux');
  assert.ok(G.value(other) > G.value(h));
  return { s, h };
}
function noOldBrand(s) {
  assert.equal(s.brand, null);
  assert.deepEqual(s.brands.list, { budget: null, biz: null, lux: null });
  assert.equal(G.activeBrands(s).length, 0);
  assert.equal(G.brandSupport(s), 0);
  assert.equal(G.fees(s), 0);
  assert.equal(G.flags(s).length, 0);
  assert.ok(s.hotels.every(h => h.brandK === undefined && G.brandPull(s, h) === 0));
}
test('both kinds of hostile takeover remove the old company brand, without blocking rebuilding', () => {
  for (const o of ['fund', 'mer']) {
    const { s, h } = family();
    assert.equal(G.brandSupport(s), 1050);
    assert.ok(G.brandPull(s, h) > 0);
    s.pub = { on: true, own: .2, sent: 1, faith: 15 };
    s.raid.foe = { o, pct: .35, at: s.week, end: s.week + 20, friend: 0 };
    assert.ok(G.forYou(s) < .5);
    G.foeVote(s);
    assert.deepEqual(G.mine(s).map(x => x.id), [h.id]);
    noOldBrand(s);
    assert.equal(G.setHotelBrand(s, h, 'budget'), false);
    const loaded = G.migrate(copy(s));
    noOldBrand(loaded);
    assert.ok(G.launch(loaded, 'New Harbor'));
    loaded.brand.str = 60;
    assert.ok(G.launchBrandTier(loaded, 'budget'));
    assert.ok(G.setHotelBrand(loaded, G.mine(loaded)[0], 'budget'));
    assert.equal(G.brandSupport(loaded), 200);
    assert.equal(G.flags(loaded).length, 0);
  }
});
test('a saved orphan family is removed, while a valid family keeps its tiers and flags', () => {
  const { s, h } = family(), valid = G.migrate(copy(s));
  assert.deepEqual(valid.brands, s.brands);
  assert.equal(G.mine(valid).find(x => x.id === h.id).brandK, 'budget');
  assert.equal(G.flags(valid).length, 2);
  assert.equal(G.fees(valid), G.fees(s));
  s.brand = null;
  const repaired = G.migrate(copy(s));
  noOldBrand(repaired);
});
test('a voluntary sale also removes the whole brand family', () => {
  const { s } = family();
  G.sellOut(s);
  noOldBrand(s);
  noOldBrand(G.migrate(copy(s)));
});
