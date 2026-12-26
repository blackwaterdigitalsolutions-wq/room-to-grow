// Twelve more cars, five of them only at auction (#275): who gets offered one, on whose dice, what winning does, and old saves.
import { test } from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs'; import { existsSync } from 'node:fs'; import { CARS } from '../models/car-shapes.js';
const copy = o => JSON.parse(JSON.stringify(o)), rich = (cash = 2e7, seed = 3) => { const s = ready({ seed }); s.me.cash = cash; s.auc = null; return s; };
const lot = (cash, seed) => { const s = rich(cash, seed); s.week = G.CARGAP * 5 + G.CARAT; G.auctionWeek(s); return s; }, win = s => { for (let i = 0; i < 90 && !s.auc.over; i++) G.bidUp(s); assert.ok(s.auc.over); return s; };
test('sixteen cars, five of them rare, each with its own shape, picture, name and money', () => {
  const ks = Object.keys(G.THING).filter(k => G.THING[k].cat === 'car'); assert.equal(ks.length, 16); assert.equal(new Set(ks.map(k => G.THING[k].n)).size, 16); assert.equal(G.rareCars.length, 5); assert.deepEqual(Object.keys(CARS).sort(), [...ks].sort()); for (const k of ks) assert.ok(existsSync(new URL(`../public/img/car-${k}.webp`, import.meta.url)), k); assert.ok(ks.every(k => G.THING[k].c > 0 && G.THING[k].up > 0 && G.THING[k].f >= 0));
});
test('a rare car is never for sale in the shop, at any price', () => { for (const k of G.rareCars) { const s = rich(1e9); assert.equal(G.buyThing(s, k), false); assert.equal(s.me.cash, 1e9); assert.ok(!s.me.things[k]); } });
test('winning a rare car takes your bid once and gives you the car, not a painting', () => {
  for (let i = 0; i < 30; i++) { const s = lot(2e7, i + 1), a = s.auc; assert.equal(a.k, 'car'); assert.ok(G.THING[a.car].rare); const f = G.fameOf(s); win(s); assert.equal(s.me.cash, 2e7 - a.price); assert.equal(s.me.art.length, 0); assert.ok(s.me.things[a.car]); assert.ok(G.fameOf(s) >= f + G.THING[a.car].f); assert.equal(s.wins, 1); assert.ok(G.sellThing(s, a.car)); assert.ok(!bad(s)); }
});
test('the auction house never offers a car you own, or one far out of reach', () => {
  assert.equal(lot(1e4).auc, null); const s = rich(5e7), seen = []; for (let i = 0; i < 600; i++) { s.week++; const had = s.auc; G.auctionWeek(s); if (s.auc && s.auc !== had && s.auc.car) { assert.ok(!s.me.things[s.auc.car]); seen.push(s.auc.car); s.me.cash = 5e7; win(s); } } assert.deepEqual(seen.sort(), [...G.rareCars].sort());
  assert.ok(G.sellThing(s, 'moth')); assert.deepEqual(G.carsLeft(s), ['moth'], 'one you sold can come round again');
});
test('car lots are no money machine, even for someone who asks the expert and jumps', () => {
  let gain = 0; const N = 250; for (let i = 0; i < N; i++) { const s = lot(2e7, i + 1), a = s.auc, w = G.meWorth(s); for (let q = 0; q < 40 && !a.over && a.price + G.aucStep(a) * 3 < a.val * .9; q++) G.bidUp(s, 3); gain += (G.meWorth(s) - w) / a.val; } assert.ok(gain / N < .01, 'gain per lot ' + gain / N);
});
test('the weeks to the next lot are counted right', () => { for (const cash of [0, 5e7]) for (let w = 40; w < 80; w++) { const s = rich(cash); s.week = w; const n = G.nextLot(s); for (let i = 1; i <= n; i++) { s.week++; G.auctionWeek(s); assert.equal(!!s.auc, i === n, `week ${w}, ${n} away, ${cash}`); } } });
test('a car lot leaves every other die alone: same seed, with and without cars, same game', () => {
  const go = off => { const s = rich(5e6, 9); let lots = 0; for (let i = 0; i < 160; i++) { if (off && s.auc && s.auc.car) s.auc = null; G.step(s); if (s.auc && s.auc.car) lots++; s.report = null; if (s.ev) G.resolve(s, 0); } delete s.auc; delete s.feed; delete s.fresh; return [JSON.stringify(s), lots]; }, a = go(false), b = go(true); assert.equal(a[0], b[0]); assert.ok(a[1] > 5);
});
test('older saves load with nothing new in the garage, and a broken car lot is dropped', () => {
  const o = copy(rich()); delete o.wheels; o.me.things = { truck: { w: 4 }, conv: { w: 9 } }; const s = G.migrate(o); assert.ok(Number.isInteger(s.wheels.seed)); assert.deepEqual(Object.keys(s.me.things), ['truck', 'conv']); G.step(s); assert.ok(!bad(s));
  for (const car of ['truck', 'constructor', '<b>', null]) { const x = copy(lot()); x.auc.car = car; assert.equal(G.migrate(x).auc, null, String(car)); } const x = copy(lot()); assert.deepEqual(G.migrate(x).auc, x.auc);
});
test('short of cash, your cheapest car goes first and is named properly', () => { const s = rich(0); s.me.things = { nine: { w: 90 }, bubble: { w: 90 } }; s.me.cash = -100; s.feed = []; G.meWeek(s); assert.deepEqual(Object.keys(s.me.things), ['nine']); assert.match(JSON.stringify(s.feed), /had to sell the bubble car/); assert.equal(G.thingName('nine'), 'Number Nine'); assert.equal(G.thingName('moth'), 'Moth'); });
