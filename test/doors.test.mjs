// Buying out the neighbor to grow past the lot.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
const on = (k, seed = 3) => { const s = G.newGame(seed), h = G.mine(s)[0]; s.co.you.cash = 5e7; h.d = G.LANDS.findIndex(x => x.includes(k)); h.slot = G.LANDS[h.d].indexOf(k); s.hotels = s.hotels.filter(x => x === h || x.d !== h.d || x.slot !== h.slot); return [s, h]; };
test('each neighbor bought makes the lot one size bigger, until the block is yours', () => {
  const [s, h] = on('S'), size = ['small', 'medium', 'large', 'extra large'], ask = []; h.t = 2; h.rooms = 60; assert.equal(G.doWork(s, h, 'upgrade'), false);
  for (let i = 0; i < 3; i++) { assert.equal(G.landAt(h).n, size[i]); const p = G.doorOf(s, h), c = s.co.you.cash, v = h.val; ask.push(p.ask); assert.equal(p.to.n, size[i + 1]); assert.equal(G.buyDoor(s, h, 1).ok, 1); near(s.co.you.cash, c - p.ask, 1); near(h.val - v, p.ask * .8, 1); }
  assert.ok(ask[2] > ask[0]); assert.equal(G.landAt(h).n, 'extra large'); assert.equal(G.doorOf(s, h), null); assert.equal(G.buyDoor(s, h, 1).ok, 0); assert.ok(G.doWork(s, h, 'upgrade')); h.work = null; h.rooms = 400; assert.ok(G.doWork(s, h, 'wing', '40'));
});
test('a low bid can work, and a refusal costs time but no money', () => {
  let yes = 0, no = 0; for (let i = 0; i < 60; i++) { const [s, h] = on('SM'[i % 2], i + 1), p = G.doorOf(s, h), c = s.co.you.cash, r = G.buyDoor(s, h, i % 3 ? .9 : .75); assert.equal(!!r.ok, (i % 3 ? .9 : .75) >= p.low); if (r.ok) yes++; else { no++; assert.equal(s.co.you.cash, c); assert.equal(h.wide || 0, 0); assert.equal(G.doorWait(s, h), 13); assert.equal(G.buyDoor(s, h, 1).ok, 0, 'not even the full price for a while'); s.week += 13; assert.equal(G.buyDoor(s, h, 1).ok, 1); } } assert.ok(yes > 12 && no > 12, `${yes} yes, ${no} no`);
});
test('a shop that moves into the lobby costs less today and a little every week', () => {
  let seen = 0; for (let i = 0; i < 30; i++) { const [s, h] = on('S', i + 1), p = G.doorOf(s, h); if (!G.canShop(h, p)) { assert.equal(G.buyDoor(s, h, 'shop').ok, 0); continue; } seen++; const c = s.co.you.cash, b = G.costs(s, h, 0).building; assert.equal(G.buyDoor(s, h, 'shop').ok, 1); near(s.co.you.cash, c - p.ask * .65, 1); near(G.costs(s, h, 0).building - b, G.shopRun(p), .01); assert.equal(G.canShop(h, G.doorOf(s, h)), false, 'one shop to a lobby'); G.sell(s, h); assert.equal(h.shop, null); assert.equal(h.wide, 1, 'the land goes with the hotel'); } assert.ok(seen > 5);
});
test('nobody can buy what they cannot pay for, or land next to a hotel they do not own', () => { const [s, h] = on('S'); s.co.you.cash = 1000; assert.equal(G.buyDoor(s, h, 1).ok, 0); assert.equal(s.co.you.cash, 1000); s.co.you.cash = 5e7; for (const bad of [0, -1, 2, NaN, 'x', undefined]) assert.equal(G.buyDoor(s, h, bad).ok, 0); assert.equal(G.buyDoor(s, s.hotels.find(x => x.o !== 'you'), 1).ok, 0); });
test('looking next door never changes the game, and the same people are there after a save', () => { const [s, h] = on('M'), was = JSON.stringify(s), a = G.doorOf(s, h); for (let i = 0; i < 5; i++) assert.deepEqual(G.doorOf(s, h), a); assert.equal(JSON.stringify(s), was); const o = G.migrate(copy(s)); assert.deepEqual(G.doorOf(o, G.mine(o)[0]), a); });
test('older and broken saves load', () => {
  const [s, h] = on('M'), o = copy(s); delete o.doors; const x = G.migrate(o); assert.ok(Number.isInteger(x.doors.seed)); assert.ok(G.doorOf(x, G.mine(x)[0]).name);
  for (const bad of [9, -1, 'x', null]) { const b = copy(s), y = b.hotels.find(q => q.o === 'you'); y.wide = bad; y.land = bad; y.dcool = bad; y.shop = { n: '<b>', c: 1 }; const m = G.migrate(b), z = G.mine(m)[0]; assert.ok(z.wide >= 0 && z.wide <= 2); assert.equal(z.shop, null); assert.ok(G.landAt(z).r > 0); G.step(m); assert.ok(Number.isFinite(G.stake(m))); }
});
test('buying land and selling the hotel at once never makes money', () => { for (let i = 0; i < 20; i++) for (const k of ['shop', .75, 1]) { const [s, h] = on('S', i + 1), w = G.stake(s); if (G.buyDoor(s, h, k).ok) assert.ok(G.stake(s) < w); } });

test('the street shows who is next door without rolling any dice', () => {
  const [s, h] = on('S'), was = JSON.stringify(s), a = G.nextDoors(s, h.d, h.slot); assert.equal(a.length, 3); assert.equal(a[0], G.doorOf(s, h).kind); assert.equal(JSON.stringify(s), was); assert.ok(G.buyDoor(s, h, 1).ok); assert.deepEqual(G.nextDoors(s, h.d, h.slot), a.slice(1));
  for (let d = 0; d < 45; d++) for (let i = 0; i < G.lotsOn(d); i++) assert.equal(G.nextDoors(s, d, i).length >= 1 || s.hotels.some(x => x.d === d && x.slot === i && x.wide), true);
});
