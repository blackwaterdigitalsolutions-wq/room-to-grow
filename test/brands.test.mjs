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

const family = () => { const s = G.newGame(55); s.co.you.cash = 1e7; s.brand = { n: 'Harbor Inn Company', str: 60, avg: 0, camp: 0 }; G.launchBrandTier(s, 'biz'); const h = G.mine(s)[0]; Object.assign(h, { t: 2, cond: 85, rep: 75, am: ['gym'], mgr: false }); h.rate = Math.round(G.fair(h) * 1.04); return { s, h }; };
test('a hotel that meets the standards draws more guests, and one that does not draws none', () => {
  const { s, h } = family(); assert.equal(G.brandPull(s, h), 0); const was = G.forecast(s, h, h.rate);
  assert.ok(G.brandGain(s, h, 'biz') > 0); assert.equal(h.brandK, undefined, 'asking changes nothing');
  G.setHotelBrand(s, h, 'biz'); assert.ok(G.forecast(s, h, h.rate) > was); h.rep = 40; assert.equal(G.brandPull(s, h), 0);
});
test('a franchise that picks another brand pays its royalty, and every brand is paid for once', () => {
  const { s } = family(), h = s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0); Object.assign(h, { t: 2, cond: 85, rep: 65, am: ['gym'], rev: 1e4, fcool: 0 });
  s.brand.str = 46; s.brands.list.biz.str = 90; assert.ok(G.askFlag(s, h).ok); assert.equal(h.flag.k, 'biz'); assert.equal(G.royalty(s, h), 1e4 * .095); assert.equal(G.fees(s), G.brandFees(s, 'biz'));
  const cash = s.co.you.cash; G.brandsWeek(s); assert.equal(s.co.you.cash, cash, 'the weekly fees and support already count it');
});
test('nobody strong enough means no flag, and a hotel you sell leaves its brand', () => {
  const { s, h } = family(); s.brand.str = 1; s.brands.list.biz.str = 1; assert.equal(G.bestFlagFor(s, s.hotels.find(h => h.o === 'ind')), null);
  G.setHotelBrand(s, h, 'biz'); G.sell(s, h); assert.equal(h.brandK, undefined);
});
test('a long brand name is the same after loading', () => { const { s } = family(), l = G.migrate(JSON.parse(JSON.stringify(s))); assert.equal(l.brands.list.biz.n, 'Harbor Inn Company Business'); });
test('franchise cap tracks owned hotels and fee value uses three years (#548)', () => {
  const s = G.newGame(12);
  assert.equal(G.flagMax(s), G.mine(s).length);
  s.brand = { n: 'Test', str: 60, avg: 0, camp: 0 };
  const w0 = G.worth(s);
  s.brand.avg = 10000;
  assert.equal(G.worth(s) - w0, 10000 * 52 * 3);
});
test('recession card warns that prices lag after a recession ends (#550)', () => {
  assert.match(G.ECON[3].d, /lag/i);
  assert.match(G.ECON[3].d, /after a recession ends/i);
});
