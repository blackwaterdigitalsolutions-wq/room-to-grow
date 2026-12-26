import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs';
const { TOWNXY, ATLAS } = new Function(readFileSync(new URL('../public/js/atlas.js', import.meta.url), 'utf8') + ';return { TOWNXY, ATLAS };')();
test('every city has its own place and landmark on the map, far enough apart to tap on a small phone', () => {
  assert.equal(TOWNXY.length, G.CITY.length); const marks = G.CITY.map((_, i) => ATLAS.mark(i)); assert.equal(new Set(marks).size, marks.length); assert.ok(marks.every(m => !/undefined|NaN/.test(m))); assert.ok(!/undefined|NaN/.test(ATLAS.svg));
  for (let i = 0; i < TOWNXY.length; i++) { const [x, y] = TOWNXY[i]; assert.ok(x > 100 && x < 900 && y > 100 && y < 1330, G.CITY[i].n); for (let j = 0; j < i; j++) { const dx = Math.abs(x - TOWNXY[j][0]), dy = Math.abs(y - TOWNXY[j][1]); assert.ok(dx > 200 || dy > 120, `${G.CITY[i].n} and ${G.CITY[j].n}: ${dx}, ${dy}`); } }
});
