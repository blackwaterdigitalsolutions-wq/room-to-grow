import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('new hotels keep distinctive unique names through a full map, without advancing the seed', () => {
  const s = ready(), seed = s.seed;
  const original = s.hotels.map(h => h.name), used = new Set(original);
  assert.equal(G.freeName(s), 'Palm Court');
  // Five lots per street, three streets per city. Include already occupied lots.
  for (let i = s.hotels.length; i < G.CITY.length * 3 * 5; i++) {
    const name = G.freeName(s);
    assert.equal(G.freeName(s), name);
    assert.ok(!used.has(name), 'duplicate name: ' + name);
    assert.doesNotMatch(name, /[0-9]/);
    used.add(name);
    // Exercise the same collision check as a build, including rival and renamed hotels.
    s.hotels.push({ name, o: i % 3 === 0 ? 'cro' : 'you' });
  }
  assert.deepEqual(s.hotels.slice(0, original.length).map(h => h.name), original);
  assert.equal(s.seed, seed);
});
