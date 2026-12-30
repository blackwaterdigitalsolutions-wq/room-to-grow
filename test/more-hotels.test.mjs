// More hotels from the first day (#699), and the same game for everybody who already has one.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), at = (s, c) => s.hotels.filter(h => G.cityOf(h) === c), was = [12, 9, 8, 5, 5, 5, 5, 5, 4, 5, 5, 5, 5, 4, 6];
test('every city starts with more hotels, about half its lots or better, and room to build', () => {
  const s = G.newGame(3); G.CITY.forEach((y, c) => { const n = at(s, c).length, all = [0, 1, 2].reduce((a, i) => a + G.lotsOn(c * 3 + i), 0); assert.ok(n >= was[c] + 2, y.n); assert.ok(n / all > .45, `${y.n} ${n} of ${all}`); assert.ok(all - n >= 4, `${y.n} has lots left`); });
});
test('one hotel a lot, no bigger than the lot, and no name twice, with any number of rivals', () => {
  for (const n of [1, 2, 3, 4]) { const s = G.newGame(5, 'normal', 'starlite', n), key = s.hotels.map(h => h.d + ',' + h.slot); assert.equal(new Set(key).size, key.length); assert.equal(new Set(s.hotels.map(h => h.name)).size, s.hotels.length); for (const h of s.hotels) assert.ok(h.t <= G.landOf(h.d, h.slot).t && h.rooms <= G.landOf(h.d, h.slot).r * 1.05, `${h.name} ${h.rooms}`); if (n === 1) assert.ok(!s.hotels.some(h => /Meridian/.test(h.name) || h.o === 'mer')); assert.ok(!bad(s)); }
});
test('the newer cities stay independent, and every owner can be met', () => { const s = G.newGame(9); for (const h of s.hotels) if (G.cityOf(h) > 2) assert.equal(h.o, 'ind'); for (const h of s.hotels) if (h.o === 'ind') assert.ok(h.seller && h.val > 0); });
test('a saved game keeps exactly the hotels it had', () => {
  const s = G.newGame(3); s.hotels = s.hotels.filter(h => !G.cameLater(h)); delete s.pull; const o = copy(s), m = G.migrate(copy(o)); assert.equal(m.hotels.length, 88); assert.deepEqual(m.hotels.map(h => h.id), o.hotels.map(h => h.id)); for (let i = 0; i < 20; i++) { m.ev = m.over = null; G.step(m); } assert.ok(!bad(m)); assert.ok(!m.hotels.some(G.cameLater));
});
test('a save from before the later cities gets them as they are now, and its own three stay as they were', () => {
  const s = G.newGame(3); s.hotels = s.hotels.filter(h => G.cityOf(h) < 3 && !G.cameLater(h)); s.towns = 3; delete s.pull; s.boost = s.boost.slice(0, 9); const m = G.migrate(copy(s)); assert.equal(m.towns, 15); assert.equal([0, 1, 2].reduce((a, c) => a + at(m, c).length, 0), 29); assert.equal(at(m, 14).length, 14); assert.equal(m.pull.length, 45); assert.ok(m.pull.slice(0, 9).every(x => x === 1)); m.ev = null; G.step(m); assert.ok(!bad(m));
});
test('you never start in one of the new ones', () => { for (let c = 1; c < 15; c++) assert.ok(!G.cameLater(G.mine(G.newGame(1, 'normal', c === 1 ? 'snow' : 'starlite', 2, 'tycoon', c))[0]), G.CITY[c].n); });
test('a seed deals the same city after other games, whatever was added to the hotels in them', () => {
  const a = JSON.stringify(G.newGame(3)), s = G.newGame(3); for (const h of s.hotels) h.am.push('spa', 'roof'); assert.equal(JSON.stringify(G.newGame(3)), a);
});
