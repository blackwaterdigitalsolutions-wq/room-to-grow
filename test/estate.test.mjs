// Your estate (#215): buy land, build rooms, show owned cars/art/craft, sell removes them, upkeep/fame/worth, old saves.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x));
const rich = (cash = 5e7) => { const s = ready({ seed: 7, week: 80, hotels: 3, city: 0, cash: 1e7, debt: 0, cond: 80, rep: 65 }); s.me.cash = cash; return s; };

test('ignoring the estate leaves cash, fame, net worth and rng untouched', () => {
  const a = rich(5e6), b = copy(a);
  assert.equal(G.estateOn(a), false);
  assert.equal(G.estateUpkeep(a), 0);
  assert.equal(G.estateFame(a), 0);
  assert.equal(G.estateWorth(a), 0);
  const w0 = G.meWorth(a), f0 = G.fameOf(a);
  assert.equal(w0, G.meWorth(b));
  assert.equal(f0, G.fameOf(b));
  for (let i = 0; i < 10; i++) { a.ev = b.ev = null; G.step(a); G.step(b); }
  assert.equal(a.seed, b.seed);
  assert.equal(a.me.cash, b.me.cash);
});

test('buying land requires personal cash and starts with the main hall', () => {
  const poor = rich(G.ESTATE_LAND - 1);
  assert.equal(G.estateBuyWhy(poor), 'cash');
  assert.equal(G.buyEstate(poor), false);
  const s = rich(1e7);
  const f0 = G.fameOf(s);
  assert.ok(G.buyEstate(s, '<b>Hillcrest Manor</b>'));
  assert.equal(G.estateOn(s), true);
  assert.equal(s.me.cash, 1e7 - G.ESTATE_LAND);
  assert.equal(s.estate.name, 'bHillcrest Manor/b');
  assert.equal(G.estateLv(s, 'hall'), 1);
  assert.ok(G.estateFame(s) > 0);
  assert.ok(G.fameOf(s) > f0);
  assert.ok(G.estateWorth(s) > 0);
  assert.ok(G.estateUpkeep(s) > 0);
  assert.equal(G.buyEstate(s), false);
});

test('rooms build over weeks, upgrade to level 3, and add fame and worth', () => {
  const s = rich(8e7);
  assert.ok(G.buyEstate(s));
  const f1 = G.estateFame(s), w1 = G.estateWorth(s), u1 = G.estateUpkeep(s);
  assert.equal(G.estateBuildWhy(s, 'garage'), '');
  assert.ok(G.buildEstateRoom(s, 'garage'));
  assert.equal(G.estateLv(s, 'garage'), 1);
  assert.equal(G.estateDoneLv(s, 'garage'), 0);
  assert.equal(G.estateBuildWhy(s, 'garage'), 'busy');
  assert.equal(G.buildEstateRoom(s, 'garage'), false);
  const wLeft = s.estate.rooms.garage.w;
  for (let i = 0; i < wLeft; i++) G.estateWeek(s);
  assert.equal(G.estateDoneLv(s, 'garage'), 1);
  assert.ok(G.estateFame(s) > f1);
  assert.ok(G.estateWorth(s) > w1);
  assert.ok(G.estateUpkeep(s) > u1);
  for (const lv of [2, 3]) {
    assert.ok(G.buildEstateRoom(s, 'garage'));
    const wk = s.estate.rooms.garage.w;
    for (let i = 0; i < wk; i++) G.estateWeek(s);
    assert.equal(G.estateDoneLv(s, 'garage'), lv);
  }
  assert.equal(G.estateBuildWhy(s, 'garage'), 'max');
  assert.equal(G.buildEstateRoom(s, 'garage'), false);
  assert.equal(G.estateBuildWhy(s, 'constructor'), 'badroom');
});

test('owned cars, art, boats and jet show in the right room and vanish when sold', () => {
  const s = rich(8e7);
  assert.ok(G.buyEstate(s));
  for (const k of ['garage', 'gallery', 'deck']) {
    assert.ok(G.buildEstateRoom(s, k));
    while (s.estate.rooms[k].w > 0) G.estateWeek(s);
  }
  assert.ok(G.buyThing(s, 'truck'));
  assert.ok(G.buyThing(s, 'coupe'));
  assert.ok(G.buyThing(s, 'yacht'));
  s.me.art.push({ n: 'Harbor Light', k: 'paint', val: 1e5, paid: 8e4, seed: 5 });
  assert.deepEqual(G.estateShown(s, 'garage'), ['coupe', 'truck']);
  assert.deepEqual(G.estateShown(s, 'deck'), ['yacht']);
  assert.equal(G.estateShown(s, 'gallery').length, 1);

  // Selling removes each item from its room immediately
  assert.ok(G.sellThing(s, 'coupe'));
  assert.deepEqual(G.estateShown(s, 'garage'), ['truck']);
  assert.ok(G.sellThing(s, 'yacht'));
  assert.deepEqual(G.estateShown(s, 'deck'), []);
  assert.ok(G.sellArt(s, 0));
  assert.deepEqual(G.estateShown(s, 'gallery'), []);
});

test('old and damaged saves load cleanly and survive a step', () => {
  const s = rich(2e7);
  delete s.estate;
  const m = G.migrate(copy(s));
  assert.equal(m.estate, null);
  assert.ok(!bad(m));

  const junk = copy(s);
  junk.estate = { land: -5, name: '<script>x</script>', rooms: { garage: { lv: 99, w: 999 }, bogus: { lv: 1, w: 0 } } };
  const fixed = G.migrate(junk);
  assert.equal(fixed.estate.rooms.hall.lv, 1);
  assert.equal(fixed.estate.rooms.garage.lv, 1);
  assert.equal(fixed.estate.rooms.bogus, undefined);
  assert.ok(!/[<>]/.test(fixed.estate.name));
  fixed.ev = null;
  G.step(fixed);
  assert.ok(!bad(fixed));
});
