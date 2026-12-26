// The inside of a hotel shows what the numbers say: every size, every style, every amenity, and nothing it was not told.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
const ink = new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true }); globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ink }) };
const { Box3, Vector3 } = await import('three'), { DECOR, plan, build, doors, lineOf, clerksOf, WIDE } = await import('../models/inside.js'), { spanOf, stack } = await import('../models/indoors.js'), { SPACE, OPEN } = await import('../models/inside-extras.js'), { COATS } = await import('../models/pets.js'), { lookOf } = await import('../models/street.js'), { game: G } = await import('./load.mjs');
const src = f => readFileSync(new URL('../models/' + f, import.meta.url), 'utf8'), base = { look: 'old', t: 2, occ: .8, cond: 85, staff: 1, am: [], plus: [], rooms: null, deco: '', work: '', name: 'The Long Example Hotel', color: '#2f7a80', mark: null, seed: 5, night: false, snow: false };
const all = v => plan(v).map((F, i) => build(v, F, i)), tris = g => { let n = 0; g.traverse(o => { if (o.geometry) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; }); return n; }, people = v => all(v).reduce((a, g) => a + g.userData.people, 0);
const sound = (g, say) => g.traverse(o => { if (o.geometry) { const p = o.geometry.attributes.position; for (let i = 0; i < p.array.length; i += 7) assert.ok(Number.isFinite(p.array[i]), say); } });
const AM = Object.keys(G.AM), am = { 1: ['park', 'pool'], 2: ['garden', 'dine', 'gym', 'roof'], 3: ['bfast', 'conf', 'spa', 'kids', 'lounge', 'ball'] };

test('every style the game can build has an inside of its own, at every size', () => {
  const looks = new Set(); for (const c of [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14]) for (const k of G.stylesIn(c)) looks.add(k); looks.add('plain'); assert.deepEqual([...looks].sort(), Object.keys(DECOR).sort());
  assert.equal(new Set(Object.values(DECOR).map(d => d.side)).size, 12, 'each has its own hearth'); assert.equal(new Set(Object.values(DECOR).map(d => d.wall)).size, 12);
  for (const look in DECOR) for (const t of [1, 2, 3]) { const v = { ...base, look, t }; for (const [i, F] of plan(v).entries()) { const g = build(v, F, i), b = new Box3().setFromObject(g), [w, d] = spanOf(F, t); sound(g, `${look} ${t} ${F.name}`); assert.ok(b.min.x > -w / 2 - 1.2 && b.max.x < w / 2 + 1.2 && b.min.z > -d / 2 - 1.2 && b.max.z < d / 2 + 1.2, `${look} ${t} ${F.name} stays on its floor: ${b.min.toArray().map(Math.round)} ${b.max.toArray().map(Math.round)}`); assert.ok(b.min.y > -1, F.name); } }
});
test('styles in every city, set by the player or by the city, have an inside', async () => {
  const { FILES } = await import('../models/street.js'); for (const n of ['avalon', ...FILES.filter(Boolean)]) { const { city } = await import(`../models/cities/${n}.js`); for (let d = 0; d < 3; d++) for (let id = 1; id < 20; id++) assert.ok(DECOR[lookOf({ d, id, t: 2, cond: 80 }, city)], n); }
});
test('every amenity is there when it is built, once, and not when it is not', () => {
  assert.deepEqual([...Object.keys(SPACE), ...Object.keys(OPEN)].sort(), [...AM].sort());
  const seen = v => plan(v).flatMap(F => F.on || []); for (const t of [1, 2, 3]) { assert.deepEqual(seen({ ...base, t }), []); assert.deepEqual(seen({ ...base, t, am: am[t] }).sort(), [...am[t]].sort()); } assert.deepEqual(seen({ ...base, t: 3, am: AM }).sort(), [...AM].sort());
  const L = plan({ ...base, t: 3, am: AM }).map(F => F.name); assert.equal(L[0], 'Garage'); assert.equal(L[1], 'Lobby'); assert.equal(L.at(-1), 'Rooftop bar'); assert.equal(new Set(plan({ ...base, t: 3, am: AM }).map(F => F.tag)).size, L.length);
});
test('an improved amenity does not look like the basic one', () => { for (const k of AM) { const [a, b] = [[], [k]].map(plus => { const v = { ...base, am: [k], plus, occ: .8 }, L = plan(v), i = L.findIndex(F => (F.on || []).includes(k)), g = build(v, L[i], i); sound(g, k); return tris(g); }); assert.notEqual(a, b, k); } });
test('people follow how full the hotel is', () => {
  for (const t of [1, 2, 3]) { const n = [0, .25, .5, .75, 1].map(occ => people({ ...base, t, am: am[t], occ })); for (let i = 1; i < 5; i++) assert.ok(n[i] > n[i - 1], `size ${t}: ${n}`); }
  const beds = occ => plan({ ...base, t: 3, occ }).filter(F => F.k === 'guests').reduce((a, F) => a + F.full.size, 0); assert.deepEqual([0, .5, 1].map(beds), [0, 3, 6]);
});
test('a short-staffed desk has a line, and a good team has none', () => {
  assert.deepEqual([0, 1, 2].map(staff => clerksOf({ ...base, staff })), [1, 2, 3]); assert.ok(lineOf({ ...base, staff: 0 }) >= 3); assert.ok(lineOf({ ...base, staff: 0, occ: 1 }) > lineOf({ ...base, staff: 0, occ: .2 })); assert.equal(lineOf({ ...base, staff: 2 }), 0); assert.equal(lineOf({ ...base, staff: 0, occ: 0 }), 0);
});
test('a worn hotel looks worn, and one in fair shape does not', () => {
  const mean = cond => { const v = { ...base, cond }, c = build(v, plan(v)[0], 0).getObjectByName('body').geometry.attributes.color; let s = 0; for (let i = 0; i < c.count; i++) { const a = [c.getX(i), c.getY(i), c.getZ(i)]; s += Math.max(...a) - Math.min(...a); } return s / c.count; }; assert.equal(mean(100), mean(60)); assert.ok(mean(30) < mean(60) * .95); assert.ok(mean(5) < mean(30) * .95);
});
test('the rooms on show are the rooms it has', () => {
  for (const k in WIDE) if (k !== 'king') { const d = doors({ king: 90, [k]: 4 }, 3); assert.ok(d.includes(k) && d.includes('king'), k); } assert.deepEqual([...new Set(doors({ suite: 20 }, 3))], ['suite']); assert.ok(!doors({ king: 60, queen: 0, suite: 0, access: 0, stay: 0 }, 6).some(k => k !== 'king')); assert.deepEqual(doors(null, 3), ['king', 'queen', 'king']);
  for (const rooms of [{ king: 3 }, { suite: 9, stay: 1 }, { king: 5, queen: 5, suite: 5, access: 5, stay: 5 }]) for (const t of [1, 2, 3]) { const v = { ...base, t, rooms }; for (const F of plan(v).filter(F => F.k === 'guests')) assert.ok(F.kinds.length && F.kinds.reduce((a, k) => a + WIDE[k], 0) < 4, JSON.stringify(F.kinds)); all(v).forEach(g => sound(g, JSON.stringify(rooms))); }
});
test('building work closes what it closes', () => {
  const some = plan({ ...base, t: 3, work: 'some' }).filter(F => F.k === 'guests'); assert.equal(some.reduce((a, F) => a + F.dusty.size, 0), 3); for (const F of some) for (const i of F.full) assert.ok(!F.dusty.has(i)); for (const t of [1, 2, 3]) assert.equal(people({ ...base, t, work: 'shut', am: am[t] }), 0, `size ${t} is empty while it is closed`);
});
test('every interior you can buy, night, and winter all build', () => { for (const deco of [...Object.keys(G.DECO), 'nope']) for (const night of [false, true]) all({ ...base, deco, night, snow: night, am: ['garden', 'roof'] }).forEach(g => sound(g, deco)); });
test('odd numbers from an old save never break it', () => { for (const bad of [{ occ: undefined }, { occ: 7 }, { occ: -1 }, { cond: 0 }, { cond: 140 }, { staff: 9 }, { staff: undefined }, { am: undefined }, { plus: undefined }, { seed: undefined }, { look: 'nope' }, { rooms: { king: 0 } }]) all({ ...base, ...bad }).forEach(g => sound(g, JSON.stringify(bad))); });
test('floors never cover each other, and the whole building stays light enough for a phone', () => {
  for (const t of [1, 2, 3]) { const v = { ...base, t, am: am[t], plus: am[t], occ: 1 }, L = plan(v), at = stack(L, t), gs = all(v), UP = .581, TALL = .813, edge = g => { const b = [1e9, -1e9], p = new Vector3(), q = g.getObjectByName('body').geometry.attributes.position; for (let i = 0; i < q.count; i += 5) { p.fromBufferAttribute(q, i); const y = -(p.x + p.z) * Math.SQRT1_2 * UP + p.y * TALL; b[0] = Math.min(b[0], y); b[1] = Math.max(b[1], y); } return b; }, e = gs.map(edge); for (let i = 1; i < L.length; i++) assert.ok(at[i].u + e[i][0] > at[i - 1].u + e[i - 1][1] - 1.6, `${L[i].name} over ${L[i - 1].name}`); const n = gs.reduce((a, g) => a + tris(g), 0); assert.ok(n < 190e3, `${n} triangles`); }
});
test('the same hotel in the same week draws the same picture, and never uses the game\'s luck or the page\'s', () => {
  const at = () => all({ ...base, t: 1 }).map(g => [...g.getObjectByName('body').geometry.attributes.position.array].reduce((a, x, i) => a + x * (i % 97), 0)); assert.deepEqual(at(), at()); for (const f of ['inside.js', 'inside-extras.js', 'indoor.js', 'indoors.js', 'office.js']) { assert.ok(!/Math\.random|rnd\(|localStorage/.test(src(f)), f); assert.ok(!/[^\x00-\x7F]/.test(src(f)), f + ' is plain ASCII'); }
});
test('every pet the game offers has a drawing, sits in the lobby at every size and style, and is away while the hotel is closed', () => {
  assert.deepEqual(Object.fromEntries(Object.entries(COATS).map(([k, c]) => [k, Object.keys(c)])), Object.fromEntries(Object.entries(G.PETS).map(([k, p]) => [k, Object.keys(p.coats)])));
  const ground = v => { const L = plan(v), i = L.findIndex(F => F.k === 'lobby' || F.k === 'office'), g = build(v, L[i], i); sound(g, JSON.stringify(v.pet)); return tris(g); };
  for (const t of [1, 2, 3]) { const none = ground({ ...base, t }), seen = new Set(); for (const k in COATS) for (const c in COATS[k]) { const n = ground({ ...base, t, pet: { k, c, n: 'Mo' } }); assert.ok(n > none + 1000, `${k} ${c} ${t}`); seen.add(n); } assert.ok(seen.size > 2); assert.equal(ground({ ...base, t, work: 'shut', pet: { k: 'cat', c: 'gray' } }), ground({ ...base, t, work: 'shut' })); }
  const now = v => people(v); assert.equal(now({ ...base, pet: { k: 'dog', c: 'gold' } }), now(base), 'a pet is not a guest'); for (const pet of [{}, { k: 'nope' }, { k: 'cat', c: 'nope' }, { k: 'constructor' }]) ground({ ...base, pet });
});
