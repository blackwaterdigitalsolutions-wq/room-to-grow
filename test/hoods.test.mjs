import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

const ready = ({ seed = 21, hotels = 3, city = 0, cond = 80, rep = 60 } = {}) => {
  const s = G.newGame(seed); s.over = null; s.ev = null; s.told = 1;
  const pool = s.hotels.filter(h => h.o === 'ind' && G.cityOf(h) === city).slice(0, Math.max(0, hotels - G.mine(s).length));
  for (const h of pool) { h.o = 'you'; h.work = null; h.cond = cond; h.rep = rep; }
  return s;
};

test('neighborhoods start steady at 50 with 1.0x demand and 1.0x price', () => {
  const s = G.newGame(12);
  G.hoodStart(s);
  assert.equal(s.hood.v.length, s.towns * 3);
  for (let d = 0; d < s.towns * 3; d++) {
    assert.equal(G.hoodScore(s, d), 50);
    assert.equal(G.hoodDem(s, d), 1);
    assert.equal(G.hoodPrice(s, d), 1);
    assert.equal(G.hoodTier(s, d).k, 'steady');
  }
});

test('great hotels lift a street and neglected ones drag it down, slowly and within bounds', () => {
  const s = ready({ seed: 21, hotels: 3, city: 0, cond: 95, rep: 95 });
  G.hoodStart(s);
  // Make all hotels on street 0 excellent
  for (const h of s.hotels) if (h.d === 0) { h.cond = 95; h.rep = 95; }
  // Make all hotels on street 1 neglected
  for (const h of s.hotels) if (h.d === 1) { h.cond = 20; h.rep = 15; }
  const start0 = G.hoodScore(s, 0), start1 = G.hoodScore(s, 1);
  for (let w = 0; w < 260; w++) G.hoodWeek(s);
  assert.ok(G.hoodScore(s, 0) > start0 + 15, `expected street 0 to rise, got ${G.hoodScore(s, 0)}`);
  assert.ok(G.hoodScore(s, 1) < start1 - 15, `expected street 1 to fall, got ${G.hoodScore(s, 1)}`);
  assert.ok(G.hoodScore(s, 0) <= G.HOOD_MAX);
  assert.ok(G.hoodScore(s, 1) >= G.HOOD_MIN);
  assert.ok(G.hoodDem(s, 0) > 1);
  assert.ok(G.hoodDem(s, 1) < 1);
  assert.ok(G.hoodPrice(s, 1) < 1);
});

test('demand and visual tier always agree across the full score range', () => {
  const s = G.newGame(33);
  G.hoodStart(s);
  for (const score of [20, 34, 35, 44, 45, 50, 55, 56, 69, 70, 85]) {
    s.hood.v[0] = score;
    const v = G.hoodView(s, 0);
    assert.equal(v.tier.k, G.hoodTier(s, 0).k);
    if (score < 50) assert.ok(v.demPct < 0);
    else if (score > 50) assert.ok(v.demPct > 0);
    else assert.equal(v.demPct, 0);
  }
});

test('tier changes announce themselves in the news feed', () => {
  const s = ready({ seed: 44, hotels: 2, city: 0 });
  G.hoodStart(s);
  s.hood.v[0] = 55.8;
  s.hood.t[0] = 2; // steady
  for (const h of s.hotels) if (h.d === 0) { h.cond = 98; h.rep = 98; }
  G.feed = [];
  s.feed = [];
  for (let i = 0; i < 10; i++) G.hoodWeek(s);
  assert.ok(s.feed.some(f => f.t.includes('looking brighter')), 'expected rising street news');
});

test('old saves without hood hydrate safely and clamp corrupted values', () => {
  const s = G.newGame(55);
  delete s.hood;
  const loaded = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.ok(loaded.hood && loaded.hood.v.length === loaded.towns * 3);
  loaded.hood.v[0] = -999;
  loaded.hood.v[1] = 999;
  G.hoodStart(loaded);
  assert.equal(loaded.hood.v[0], G.HOOD_MIN);
  assert.equal(loaded.hood.v[1], G.HOOD_MAX);
});
test('land on a rough street costs less to build on', () => { const s = G.newGame(4), was = G.buildCost(s, 2, 1, 0); s.hood.v[1] = 20; assert.ok(G.buildCost(s, 2, 1, 0) < was); s.hood.v[1] = 85; assert.ok(G.buildCost(s, 2, 1, 0) > was); });
