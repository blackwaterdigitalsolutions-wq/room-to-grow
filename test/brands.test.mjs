import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

test('old saves keep their first brand strength, flags, and fees untouched', () => {
  const s = G.newGame(12);
  s.brand = { n: 'Harbor Inn', str: 62, avg: 1200, camp: 0 };
  delete s.brands;
  const loaded = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(loaded.brand.n, 'Harbor Inn');
  assert.equal(loaded.brand.str, 62);
  assert.equal(loaded.brand.avg, 1200);
  assert.ok(loaded.brands && loaded.brands.list);
  assert.equal(loaded.brands.list.budget, null);
});

test('extra brands unlock only when the first brand is strong', () => {
  const s = G.newGame(22);
  s.co.you.cash = 1e6;
  s.brand = { n: 'Harbor Inn', str: 30, avg: 0, camp: 0 };
  G.brandsStart(s);
  assert.equal(G.brandsUnlocked(s), false);
  assert.equal(G.launchBrandTier(s, 'budget'), false);

  s.brand.str = 50;
  assert.equal(G.brandsUnlocked(s), true);
  assert.equal(G.launchBrandTier(s, 'budget'), true);
  assert.equal(G.launchBrandTier(s, 'budget'), false); // already launched
  assert.equal(s.brands.list.budget.n, 'Harbor Inn Value');
});

test('mismatched hotels weaken a brand while fitting hotels strengthen it', () => {
  const s = G.newGame(33);
  s.co.you.cash = 1e6;
  s.brand = { n: 'Harbor Inn', str: 65, avg: 0, camp: 0 };
  G.brandsStart(s);
  assert.equal(G.launchBrandTier(s, 'lux', '<b>Harbor Grand</b>'), true);
  assert.equal(s.brands.list.lux.n, 'Harbor Grand'); // markup stripped

  const h = G.mine(s)[0]; // Starlite motel (tier 1) does NOT fit luxury
  G.setHotelBrand(s, h, 'lux');
  const startStr = s.brands.list.lux.str;
  for (let i = 0; i < 20; i++) G.brandsWeek(s);
  assert.ok(s.brands.list.lux.str < startStr, 'off-brand hotel should weaken luxury brand');

  // Upgrade to a fitting grand hotel
  h.t = 3; h.cond = 90; h.rep = 88; h.am = ['spa', 'dine'];
  const lowStr = s.brands.list.lux.str;
  for (let i = 0; i < 30; i++) G.brandsWeek(s);
  assert.ok(s.brands.list.lux.str > lowStr, 'fitting hotel should strengthen luxury brand');
});

test('bestFlagFor picks the strongest fitting brand for a hotel', () => {
  const s = G.newGame(44);
  s.co.you.cash = 1e6;
  s.brand = { n: 'Base', str: 60, avg: 0, camp: 0 };
  G.brandsStart(s);
  G.launchBrandTier(s, 'budget');
  s.brands.list.budget.str = 80;
  const motel = s.hotels.find(h => h.t === 1);
  motel.cond = 60;
  motel.rate = G.fair(motel);
  assert.equal(G.bestFlagFor(s, motel).k, 'budget');
});
