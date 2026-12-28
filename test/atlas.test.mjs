import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync, readFileSync } from 'node:fs'; import { game as G } from './load.mjs';
const { TOWNXY, DESTXY } = new Function(readFileSync(new URL('../public/js/atlas.js', import.meta.url), 'utf8') + ';return { TOWNXY, DESTXY };')(), sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
const apart = (list, name) => list.forEach(([x, y], i) => { assert.ok(x > 100 && x < 900 && y > 100 && y < 1330, name(i)); for (let j = 0; j < i; j++) { const dx = Math.abs(x - list[j][0]), dy = Math.abs(y - list[j][1]); assert.ok(dx > 200 || dy > 100, `${name(i)} and ${name(j)}: ${dx}, ${dy}`); } });
test('every city has its own place on the map, far enough apart to tap on a small phone', () => { assert.equal(TOWNXY.length, G.CITY.length); apart(TOWNXY, i => G.CITY[i].n); });
test('every destination has its own place too, close to its city, and a picture by day and by night that works offline', () => {
  const ks = Object.keys(DESTXY); for (const k of G.DESTKEYS) assert.ok(ks.includes(k), k); apart(Object.values(DESTXY), i => ks[i]);
  for (const k of G.DESTKEYS) if (G.DEST[k].city !== undefined) { const [x, y] = DESTXY[k], [u, v] = TOWNXY[G.DEST[k].city]; assert.ok(Math.hypot(x - u, y - v) < 150, `${k} is ${Math.round(Math.hypot(x - u, y - v))} from its city`); }
  for (const f of ['land', ...ks.map(k => 'spot-' + k)]) for (const n of ['', '-night']) { assert.ok(existsSync(new URL(`../public/img/${f}${n}.webp`, import.meta.url)), f + n); assert.ok(sw.includes(`'img/${f}${n}.webp'`), f + n); }
});
