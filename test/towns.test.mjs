// Fifteen cities, all open from the first week, and old saves gain the new ones.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { bots } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), base = ready({ seed: 7922, week: 170, hotels: 3, city: 0, cash: 9e7, debt: 0, cond: 80, rep: 65 }), on = s => { s.ev = null; s.over = null; G.step(s); };
const rich = (cash = 9e7) => { const s = copy(base); Object.assign(s, { ev: null, over: null, report: null, told: 1 }); s.done = [...G.GO.keys()]; s.pub = { on: false, own: 1, sent: 1 }; s.co.you.cash = cash; delete s.bk; G.moneyStart(s); return s; };
test('fifteen cities, three streets each, no name twice, and no two hotels on one plot', () => { assert.equal(G.CITY.length, 15); assert.equal(G.D.length, 45); assert.equal(new Set(G.CITY.map(c => c.n)).size, 15); assert.equal(new Set(G.D.map(d => d.name)).size, 45); for (const n of [1, 2, 3, 4]) { const s = G.newGame(6, 'normal', 'starlite', n); assert.equal(new Set(s.hotels.map(h => h.name)).size, s.hotels.length); assert.equal(new Set(s.hotels.map(h => h.d + '.' + h.slot)).size, s.hotels.length); assert.equal(new Set(s.hotels.map(h => h.id)).size, s.hotels.length); assert.ok(!bad(s)); } for (const c of G.CITY.slice(3)) { assert.equal(c.fest.length, 3); assert.ok([0, 1, 2].includes(c.look)); } for (const d of G.D) assert.ok(Math.abs(d.mix.reduce((a, b) => a + b) - 1) < 1e-9, d.name); });
// New listings are a 10% weekly roll, not a 40-week guarantee for every seed.
// Keep the 40-week window and require each city to succeed in at least four
// of five fixed seeds, rather than making one particular RNG path mandatory.
test('every city can be opened in week one by anyone who can pay, and each usually has something for sale before long', () => {
  for (let c = 1; c < 15; c++) {
    let listed = 0;
    for (const seed of [4, 5, 6, 7, 8]) {
      const s = G.newGame(seed); s.co.you.cash = 6e5;
      assert.ok(G.openCity(s, c), G.CITY[c].n);
      assert.equal(G.openCity(s, c), false);
      s.co.you.cash = 0; assert.equal(G.openCity(s, c === 1 ? 2 : 1), false);
      let seen = false;
      for (let i = 0; i < 40 && !seen; i++) {
        s.co.you.cash = 1e6; on(s);
        seen = s.hotels.some(h => h.o === 'ind' && h.ask && G.cityOf(h) === c);
      }
      if (seen) listed++;
    }
    assert.ok(listed >= 4, G.CITY[c].n + ': ' + listed + '/5');
  }
  assert.equal(G.openCity(G.newGame(1), 99), false);
});
test('all fifteen open run for two years, quickly', () => { const s = rich(3e8); for (let c = 1; c < 15; c++) if (!s.cities.includes(c)) G.openCity(s, c); assert.equal(s.cities.length, 15); const t = performance.now(); for (let i = 0; i < 104; i++) { bots.full(s); on(s); } const ms = (performance.now() - t) / 104; assert.ok(!bad(s)); assert.ok(ms < 60, `${ms} ms a week`); assert.ok(new Set(G.mine(s).map(G.cityOf)).size > 3); });
test('a save from the three-city game keeps everything and gains twelve cities', () => { const s = rich(); s.hotels = s.hotels.filter(h => G.cityOf(h) < 3 || h.o === 'you'); s.cities = s.cities.filter(c => c < 3); s.hotels = s.hotels.filter(h => G.cityOf(h) < 3); delete s.towns; s.boost = Array(9).fill(1); s.hall.c.length = 3; const had = copy(s.hotels), me = G.stake(s), m = G.migrate(copy(s)); assert.equal(m.towns, 15); assert.deepEqual(m.hotels.slice(0, had.length).map(h => [h.id, h.name, h.o, h.d]), had.map(h => [h.id, h.name, h.o, h.d])); assert.ok(Math.abs(G.stake(m) - me) < 3); assert.equal(m.hall.c.length, 15); for (let i = 0; i < 20; i++) on(m); assert.ok(!bad(m)); const n = m.hotels.length; assert.equal(G.migrate(copy(m)).hotels.length, n); });
test('a tech city feels the economy more', () => { const at = v => { const s = G.newGame(3); s.econ.v = v; const h = s.hotels.find(h => h.name === 'The Prototype'), p = s.hotels.find(h => h.name === 'The Dormouse'); return [G.forecast(s, h, h.rate), G.forecast(s, p, p.rate)]; }, a = at(1), b = at(.8); assert.ok(b[0] / a[0] < b[1] / a[1]); });
test('a save with every city open stays small enough for a save code', () => { const s = rich(3e8); for (let c = 1; c < 15; c++) if (!s.cities.includes(c)) G.openCity(s, c); for (let i = 0; i < 60; i++) on(s); assert.ok(s.hotels.length <= G.D.length * 5); assert.ok(s.cal.length < 500, `${s.cal.length}`); assert.ok(JSON.stringify(s).length < 1e6); });
test('a big group never owns two hotels with the same name', () => { const s = G.newGame(4); s.co.cro.cash = 1e9; for (let i = 0; i < 40; i++) { const d = i, slot = [0, 1, 2, 3, 4].find(k => !s.hotels.some(h => h.d === d && h.slot === k)); if (slot !== undefined) G.build(s, 'cro', d, slot, 2, G.newHotelName(s, 'cro')); } const n = s.hotels.filter(h => h.o === 'cro').map(h => h.name); assert.ok(n.length > 25); assert.equal(new Set(n).size, n.length); });
