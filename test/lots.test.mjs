// Lot sizes: what each size holds, and that nothing already standing is touched.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), rich = (seed = 3) => { const s = G.newGame(seed); s.co.you.cash = 5e8; return s; }, spot = (s, k) => { for (let d = 0; d < 3; d++) for (let i = 0; i < 5; i++) if (G.LANDS[d][i] === k && !s.hotels.some(h => h.d === d && h.slot === i)) return [d, i]; };
test('every street has five lots or more, every redrawn city 15 to 30, and each street at least one small and one large', () => { assert.equal(G.LANDS.length, G.D.length); assert.equal(G.ALLLOTS, G.LANDS.join('').length); G.CITY.forEach((c, i) => { const n = [0, 1, 2].map(d => G.lotsOn(i * 3 + d)), all = n[0] + n[1] + n[2]; assert.ok(Math.min(...n) > 4 && all < 31, `${c.n} has ${n}`); }); for (const x of G.LANDS) { assert.match(x, /^[SML]+$/); assert.ok(x.includes('S') && x.includes('L'), x); } assert.ok(new Set(G.LANDS).size > 25, 'streets should differ'); });
test('every hotel that is there on day one fits its lot', () => {
  const starts = [['starlite', 'story', 0], ['mess', 'tycoon', 0], ['snow', 'tycoon', 1], ...G.CITY.map((_, i) => ['starlite', 'tycoon', i])];
  for (const [sc, md, t] of starts) for (const foes of [1, 2, 3, 4]) for (const h of G.newGame(5, 'normal', sc, foes, md, t).hotels) { const g = G.landOf(h.d, h.slot); assert.ok(h.t <= g.t && h.rooms <= g.r, `${h.name}, ${sc} ${foes}`); }
  const s = G.newGame(1, 'normal', 'starlite', 2, 'story'); assert.equal(G.landOf(G.mine(s)[0].d, G.mine(s)[0].slot), G.LAND.L, 'the Starlite can become anything');
});
test('a grand hotel needs a large lot, and small lots are cheaper to build on', () => {
  const s = rich(); for (const [k, top] of [['S', 2], ['M', 2], ['L', 3]]) for (const t of [1, 2, 3]) { const x = copy(s), at = spot(x, k); if (!at) continue; const c = x.co.you.cash, h = G.build(x, 'you', ...at, t, 'Test House'); assert.equal(!!h, t <= top, k + t); assert.equal(x.co.you.cash, h ? c - G.buildCost(x, t, ...at) : c); }
  const d = 1, at = k => G.LANDS[d].indexOf(k); assert.ok(G.buildCost(s, 2, d, at('S')) < G.buildCost(s, 2, d, at('M')) && G.buildCost(s, 2, d, at('M')) < G.buildCost(s, 2, d, at('L')));
});
test('rooms and upgrades stop at what the lot holds, and a refused job costs nothing', () => {
  for (const [k, g] of Object.entries(G.LAND).slice(0, 3)) {
    const s = rich(), h = G.mine(s)[0]; h.d = G.LANDS.findIndex(x => x.includes(k)); h.slot = G.LANDS[h.d].indexOf(k); h.rooms = g.r - 10; const c = s.co.you.cash;
    assert.equal(G.doWork(s, h, 'wing', '20'), false); assert.equal(G.workGain(s, h, 'wing', 20), 0); assert.equal(s.co.you.cash, c); assert.equal(h.work, null); assert.ok(G.doWork(s, h, 'wing', '10'));
    h.work = null; h.rooms = 40; h.t = 2; assert.equal(G.doWork(s, h, 'upgrade'), g.t > 2); h.work = null; h.t = 1; assert.ok(G.doWork(s, h, 'upgrade')); h.work = null; h.t = 3; assert.equal(G.doWork(s, h, 'upgrade'), false);
  }
});
test('a hotel already too big for its lot keeps its rooms, type and work', () => {
  const s = rich(), h = G.mine(s)[0]; h.d = 1; h.slot = G.LANDS[1].indexOf('S'); s.hotels = s.hotels.filter(x => x === h || x.d !== 1); h.t = 3; h.rooms = 180; h.cond = 60; h.am = ['pool', 'spa']; h.work = { k: 'wing', a: '40', w: 2, paid: 1, counted: 1 };
  const o = G.migrate(copy(s)), x = G.mine(o)[0]; assert.deepEqual([x.t, x.rooms, x.am.length, x.slot], [3, 180, 2, h.slot]); for (let i = 0; i < 4; i++) { o.ev = null; o.over = null; G.step(o); } assert.equal(x.rooms, 220, 'work that had started is finished'); x.work = null; o.co.you.cash = 5e8;
  assert.equal(G.doWork(o, x, 'wing', '10'), false); assert.ok(G.doWork(o, x, 'refresh')); x.work = null; assert.ok(G.doWork(o, x, 'amen', 'dine'));
});
test('rivals keep to the same rules', () => {
  let grand = 0; for (let i = 0; i < 6; i++) { const s = G.newGame(i + 20, 'hard', 'starlite', 4, 'tycoon', i); for (let w = 0; w < 160; w++) { s.ev = null; s.over = null; s.co.you.cash = 1e6; G.step(s); } for (const h of s.hotels) { const g = G.landOf(h.d, h.slot); assert.ok(h.t <= g.t && h.rooms <= g.r, h.name); if (h.t === 3) grand++; } } assert.ok(grand > 0);
});
test('the sixth lots in Port Avalon can be built on, by the player and by rivals, and old saves keep every hotel where it was', () => {
  const s = rich(), was = copy(s.hotels.map(h => [h.id, h.d, h.slot])), h = G.build(s, 'you', 1, 5, 1, 'The Sixth'); assert.ok(h && h.slot === 5); assert.equal(G.build(s, 'you', 1, 5, 1, 'Again'), null, 'one hotel a lot'); assert.ok(G.nextDoors(s, 1, 5).length >= 1);
  const o = G.migrate(copy(s)); assert.deepEqual(o.hotels.map(h => [h.id, h.d, h.slot]), [...was, [h.id, 1, 5]]);
  let built = 0; for (let i = 0; i < 12 && !built; i++) { const g = G.newGame(i + 50, 'hard', 'starlite', 4, 'tycoon', 0), first = g.hotels.filter(h => h.slot === 5).map(h => h.id); for (let w = 0; w < 260; w++) { g.ev = null; g.over = null; g.co.you.cash = 1e6; G.step(g); } built += g.hotels.filter(h => h.slot === 5 && !first.includes(h.id)).length; assert.ok(g.hotels.every(h => h.slot < G.lotsOn(h.d))); } assert.ok(built > 0, 'rivals find the new lots');
});
test('the new lots of a redrawn city can be built on, and an old save with all fifteen old lots taken loads as it was', () => {
  G.CITY.forEach((city, c) => { const more = [0, 1, 2].map(i => c * 3 + i).filter(d => G.lotsOn(d) > 5); if (!c || !more.length) return;
    const s = rich(); G.openCity(s, c); for (const d of more) for (let i = 5; i < G.lotsOn(d); i++) { if (G.lotTaken(s, d, i)) continue; // a hotel has stood there since the first day (#699)
      const h = G.build(s, 'you', d, i, 1, `New ${d} ${i}`); assert.ok(h && h.slot === i, `${city.n} ${d},${i}`); assert.equal(G.build(s, 'you', d, i, 1, 'Again'), null, 'one hotel a lot'); }
    // a save from before, when each street had five lots
    const old = rich(); G.openCity(old, c); const here = [0, 1, 2].map(i => c * 3 + i); for (const d of here) for (let i = 0; i < 5; i++) if (!old.hotels.some(x => x.d === d && x.slot === i)) G.build(old, 'you', d, i, 1, `Old ${d} ${i}`); const had = copy(old.hotels.map(x => [x.id, x.name, x.d, x.slot, x.rooms])); assert.equal(had.filter(x => here.includes(x[2]) && x[3] < 5).length, 15, city.n);
    const o = G.migrate(copy(old)); assert.deepEqual(o.hotels.map(x => [x.id, x.name, x.d, x.slot, x.rooms]), had); for (let w = 0; w < 30; w++) { o.ev = null; o.over = null; G.step(o); } assert.ok(o.hotels.every(x => x.slot < G.lotsOn(x.d))); });
});
