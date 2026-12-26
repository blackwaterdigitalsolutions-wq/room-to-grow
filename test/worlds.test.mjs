// Room kinds, extras, marketing and staff all at once: they were built apart, and have to work together.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { run } from './tools/bots.mjs';
const IN = ['rooms', 'con', 'bars', 'app', 'sold'], OUT = ['building', 'staff', 'supplies', 'extras', 'amen', 'ads', 'mgr', 'town'];
test('with every kind of choice switched on, each bill still adds up to the profit, and the game saves and loads', () => {
  let s = run('everything', 77, 'normal', 'starlite', 90).s, seed = 9, bills = 0; const r = n => (seed = seed * 16807 % 2147483647) % n, any = o => Object.keys(o)[r(Object.keys(o).length)];
  for (let w = 0; w < 80; w++) {
    s.co.you.cash = Math.max(s.co.you.cash, 1e7); s.ev = s.report = s.over = null;
    for (const h of s.hotels.filter(h => h.o === 'you')) { if (w % 6 === 0) { G.setExtra(s, h, any(G.EXTRA), r(4)); G.setPromo(s, h, any(G.PROMO), r(4)); } if (w % 9 === 0) { G.redoFloor(s, h, any(G.BEDS), 'king'); G.setDeal(h, r(3), 1); } }
    G.step(s); assert.ok(!bad(s), `week ${w}`);
    for (const h of s.hotels.filter(h => h.o === 'you' && h.bill)) { const sum = a => a.reduce((t, k) => t + (h.bill[k] || 0), 0); assert.ok(Math.abs(sum(IN) - sum(OUT) - h.last) < 1, `${h.name}, week ${w}: ${sum(IN)} - ${sum(OUT)} is not ${h.last}`); bills++; }
    if (w % 20 === 0) s = G.migrate(JSON.parse(JSON.stringify(s)));
  }
  assert.ok(bills > 100); assert.ok(s.hotels.some(h => h.kinds) && s.hotels.some(h => h.xt));
});
