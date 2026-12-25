// The 3D model pack builds, fits its lots, and only uses names from the game.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
const ink = new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ink }) };
const { Box3, Vector3 } = await import('three'), { list, make, size, setOccupancy, plot, PLOT, PLACES, onRoof } = await import('../models/models.js');
const built = Object.fromEntries(list.map(m => [m.id, make(m.id)]));
const tris = g => { let n = 0; g.traverse(o => { if (o.geometry) n += o.geometry.index.count / 3; }); return n; };

test('all 80 models build and stand on the ground', () => {
  assert.equal(list.length, 80);
  for (const id in built) { const b = new Box3().setFromObject(built[id]); assert.ok(built[id].getObjectByName('body'), id); assert.ok(b.min.y > -.15 && b.max.y > .5, `${id} sits at ${b.min.y}`); assert.ok(tris(built[id]) < 65e3, `${id} has ${tris(built[id])} triangles`); }
});
test('every hotel fits the shared lot, and every style has all three sizes', () => {
  for (const id in size) { const s = new Box3().setFromObject(built[id]).getSize(new Vector3()); assert.ok(s.x < 46 && s.z < 36, `${id} is ${s.x} x ${s.z}`); }
  for (const g of ['Starter', 'Old money', 'Modern', 'City style', 'Resort']) assert.deepEqual([...new Set(list.filter(m => m.group === g).map(m => m.size))].sort(), [1, 2, 3], g);
});
test('every amenity in the game has a basic and an improved model on the shared pad', () => {
  const game = readFileSync(new URL('../public/js/engine.js', import.meta.url), 'utf8'), keys = [...game.slice(game.indexOf('const AM = {'), game.indexOf('const BETTER')).matchAll(/^  (\w+): \{ n:/gm)].map(m => m[1]);
  assert.equal(keys.length, 13);
  for (const k of keys) for (const id of [k, k + '2']) { assert.ok(built[id], id); const s = new Box3().setFromObject(built[id]).getSize(new Vector3()); assert.ok(s.x < 21 && s.z < 16, `${id} is ${s.x} x ${s.z}`); }
});
test('a hotel at its limit keeps every add-on on its own plot, palm leaves aside, and none overlap', () => {
  const box = o => new Box3().setFromObject(o), order = ['bfast', 'pool', 'gym', 'park', 'dine', 'roof'];
  assert.deepEqual(PLACES, { 1: 2, 2: 4, 3: 6 });
  for (const id in size) {
    const am = size[id] === 1 ? order.slice(0, 2) : size[id] === 2 ? ['pool', 'gym', 'dine', 'roof'] : order, g = plot(id, am, am), pads = am.map(a => g.getObjectByName('addon-' + a));
    pads.forEach((p, i) => { assert.ok(p, `${id} ${am[i]}`); const b = box(p); assert.ok(b.max.x < PLOT.x + PLOT.w / 2 + 2 && b.max.z < PLOT.d / 2 + 2 && b.min.z > -PLOT.d / 2 - 2, `${id} ${am[i]} leaves the plot`); });
    const low = pads.filter((p, i) => am[i] !== 'roof' || !onRoof(id)); for (const a of low) for (const b of low) if (a !== b) assert.ok(Math.abs(a.position.x - b.position.x) > 14 || Math.abs(a.position.z - b.position.z) > 11.9, `${id} ${a.name} is on ${b.name}`);
  }
});
test('building one more add-on never moves the others', () => {
  const at = (am, k) => plot('corner', am).getObjectByName('addon-' + k).position.toArray();
  assert.deepEqual(at(['pool', 'roof'], 'pool'), at(['pool', 'roof', 'gym', 'dine'], 'pool'));
});
test('lit windows follow how full the hotel is', () => {
  const g = built.corner, lit = g.getObjectByName('lit').geometry, all = lit.index.count;
  setOccupancy(g, 0); assert.equal(lit.drawRange.count, 0); setOccupancy(g, .5); assert.ok(Math.abs(lit.drawRange.count / all - .5) < .01); setOccupancy(g, 1); assert.equal(lit.drawRange.count, all);
});
test('hotel signs only use hotel names from the game', () => {
  const src = readFileSync(new URL('../models/models.js', import.meta.url), 'utf8'), game = readFileSync(new URL('../public/js/engine.js', import.meta.url), 'utf8').toLowerCase();
  const plain = ['POOL OPEN', 'VACANCY', 'BISTRO', 'BREAKFAST', 'MEETINGS', 'FITNESS', 'KIDS CLUB', 'LOUNGE', 'BALLROOM', 'GIFTS', 'P', 'COFFEE', 'SNACKS', 'GAS', 'BUS', 'ROOMS', 'TAILOR', 'HARBOR BANK', 'CITY HALL', 'AUCTION HOUSE', 'HOSPITAL', 'THE GULLS', 'HOME 4  AWAY 2', 'GRAND OPENING', 'MOVING DAY'];
  for (const [, n] of src.matchAll(/sign\((?:nice \? )?'([^']+)'/g)) assert.ok(plain.includes(n) || game.includes(n.toLowerCase()), n);
  assert.ok(!/[^\x00-\x7F]/.test(src), 'plain ASCII');
});
