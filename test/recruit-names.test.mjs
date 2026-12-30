import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

const pools = s => [...s.pool, ...s.gms, ...s.crew.pool, ...s.hq.pool];
const first = p => p.name.split(' ')[0];
test('recruiters avoid repeated first names and the seller and guest name pool', () => {
  for (const seed of [3, 670, 7922, 15841]) {
    const s = ready({ seed, hotels: 3, cash: 2e7, rep: 75 });
    for (let w = 0; w < 28; w++) {
      const names = pools(s).map(first);
      assert.equal(new Set(names).size, names.length, 'candidate first names in week ' + s.week);
      const sellers = new Set(s.hotels.filter(h => h.seller).map(h => first(h.seller)));
      assert.ok(names.every(n => !sellers.has(n) && !['Mei','Gideon','Ines'].includes(n)));
      s.ev = null; s.over = null; G.step(s);
    }
  }
});
test('existing recruits keep their names when a save is loaded', () => {
  const s = ready({ seed: 670, hotels: 3, cash: 2e7 });
  s.gms[0].name = 'Mei Tan';
  const before = pools(s).map(p => p.name);
  const saved = JSON.parse(JSON.stringify(s)); G.hydrate(saved);
  assert.deepEqual(pools(saved).map(p => p.name), before);
});
