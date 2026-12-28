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

test('any car in the game parks in the garage, the dearest first, and leaves when it is sold', () => {
  const all = Object.keys(G.THING).filter(k => G.THING[k].cat === 'car'), s = rich(8e7);
  assert.ok(G.buyEstate(s)); s.estate.rooms.garage = { lv: 1, w: 0 };
  for (const k of all) { s.me.things = { [k]: { w: s.week } }; assert.deepEqual(G.estateShown(s, 'garage'), [k], k); }
  s.me.things = Object.fromEntries(['truck', 'moth', 'wagon'].map(k => [k, { w: s.week }]));
  assert.deepEqual(G.estateShown(s, 'garage'), ['moth', 'wagon']); assert.equal(G.estateView(s).rooms.find(r => r.k === 'garage').owned, 3);
  assert.ok(G.sellThing(s, 'moth')); assert.deepEqual(G.estateShown(s, 'garage'), ['wagon', 'truck']);
});

test('the change a level promises is the change you get, also at the fame limit', () => {
  const s = rich(3e8); assert.ok(G.buyEstate(s)); let topped = false;
  for (let lv = 0; lv < 3; lv++) for (const k of G.ESTATE_ORDER) {
    const g = G.estateGain(s, k); if (!g) continue;
    const was = [G.estateFame(s), G.estateUpkeep(s), G.estateCap(s, k)]; assert.ok(G.buildEstateRoom(s, k)); while (s.estate.rooms[k].w) G.estateWeek(s);
    assert.deepEqual([G.estateFame(s) - was[0], G.estateUpkeep(s) - was[1], G.estateCap(s, k) - was[2]], [g.fame, g.up, g.cap], k); topped = topped || g.fame === 0;
  }
  assert.equal(G.estateFame(s), G.ESTATE_FAME_MAX); assert.ok(topped); assert.equal(G.estateGain(s, 'hall'), null);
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

test('a house nobody pays for brings no fame until it is paid for again', () => {
  const s = rich(8e7); assert.ok(G.buyEstate(s)); for (const k of ['wing', 'garden']) { assert.ok(G.buildEstateRoom(s, k)); while (s.estate.rooms[k].w) G.estateWeek(s); }
  const full = G.estateFame(s); assert.ok(full > 0); s.me.things = {}; s.me.art = []; s.me.port = {}; s.me.pay = 0; s.me.cash = 0;
  G.meWeek(s); assert.equal(s.me.cash, 0); assert.equal(s.estate.dark, 1); assert.equal(G.estateFame(s), 0); assert.ok(G.estateView(s).dark); const said = s.feed.filter(x => /lights are off/.test(x.t)).length; assert.equal(said, 1);
  G.meWeek(s); assert.equal(s.feed.filter(x => /lights are off/.test(x.t)).length, said, 'said once, not every week'); assert.equal(G.migrate(copy(s)).estate.dark, 1, 'and it survives a save');
  s.me.cash = 1e6; G.meWeek(s); assert.equal(s.estate.dark, undefined); assert.equal(G.estateFame(s), full);
});

test('awards alone cannot hit the fame cap, so the estate still lifts fame (#551)', () => {
  const s = rich(8e7); s.me.things = {}; s.me.art = []; s.me.glow = 0; s.awards = 172;
  assert.equal(G.fameOf(s), 20);
  assert.ok(G.buyEstate(s)); assert.ok(G.buildEstateRoom(s, 'wing')); while (s.estate.rooms.wing.w) G.estateWeek(s);
  assert.ok(G.fameOf(s) > 20, 'estate must raise fame after many awards');
});
