// The 3D model pack builds, fits its lots, and only uses names from the game.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
const ink = new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true });
globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ink }) };
const { Box3, Vector3, Matrix4, Group, Mesh, MeshStandardMaterial, BoxGeometry } = await import('three'), tools = await import('../models/tools.js'), { addHotels, repaint, list, make, size, setOccupancy, plot, PLOT, PLACES, onRoof, dress, drop, COMPANY, signMats, EYE, eyeAt } = await import('../models/models.js');
const wayOf = c => { const e = eyeAt(c.turn); return e.setY(0).normalize(); }; // along the ground to the camera of a city
const built = Object.fromEntries(list.map(m => [m.id, make(m.id)]));
const tris = g => { let n = 0; g.traverse(o => { if (o.geometry) n += o.geometry.index.count / 3; }); return n; };

test('all 83 models build and stand on the ground', () => {
  assert.equal(list.length, 83); // the building site is not a model any more: see building.js
  for (const id in built) { const b = new Box3().setFromObject(built[id]); assert.ok(built[id].getObjectByName('body'), id); assert.ok(b.min.y > -.15 && b.max.y > .5, `${id} sits at ${b.min.y}`); assert.ok(tris(built[id]) < 65e3, `${id} has ${tris(built[id])} triangles`); }
});
test('every hotel fits the shared lot, and every style has all three sizes', () => {
  for (const id in size) { const s = new Box3().setFromObject(built[id]).getSize(new Vector3()); assert.ok(s.x < 46 && s.z < 36, `${id} is ${s.x} x ${s.z}`); }
  for (const g of ['Starter', 'Old money', 'Modern', 'City style', 'Resort', 'Alpine']) assert.deepEqual([...new Set(list.filter(m => m.group === g).map(m => m.size))].sort(), [1, 2, 3], g);
});
test('every amenity in the game has a basic and an improved model on the shared pad', () => {
  const game = readFileSync(new URL('../public/js/engine.js', import.meta.url), 'utf8'), keys = [...game.slice(game.indexOf('const AM = {'), game.indexOf('const BETTER')).matchAll(/^  (\w+): \{ n:/gm)].map(m => m[1]);
  assert.equal(keys.length, 13);
  for (const k of keys) for (const id of [k, k + '2']) { assert.ok(built[id], id); const s = new Box3().setFromObject(built[id]).getSize(new Vector3()); assert.ok(s.x < 21 && s.z < 16, `${id} is ${s.x} x ${s.z}`); }
});
test('a hotel at its limit keeps every add-on on its own plot, palm leaves aside, and none overlap', () => {
  const box = o => new Box3().setFromObject(o), order = ['bfast', 'pool', 'gym', 'park', 'dine', 'roof'];
  assert.deepEqual(PLACES, { 1: 2, 2: 4, 3: 6 });
  for (const id in size) {
    const am = size[id] === 1 ? order.slice(0, 2) : size[id] === 2 ? ['pool', 'gym', 'dine', 'roof'] : order, g = plot(id, am, am), pads = am.map(a => g.getObjectByName('addon-' + a));
    pads.forEach((p, i) => { assert.ok(p, `${id} ${am[i]}`); const b = box(p); assert.ok(b.max.x < PLOT.x + PLOT.w / 2 + 2 && b.max.z < PLOT.d / 2 + 2 && b.min.z > -PLOT.d / 2 - 2, `${id} ${am[i]} leaves the plot`); });
    const low = pads.filter((p, i) => am[i] !== 'roof' || !onRoof(id)); for (const a of low) for (const b of low) if (a !== b) assert.ok(Math.abs(a.position.x - b.position.x) > 14 || Math.abs(a.position.z - b.position.z) > 11.9, `${id} ${a.name} is on ${b.name}`);
  }
});
const signs = g => { const a = []; g.traverse(o => { if (o.name === 'sign') a.push(o); }); return a; };
test('every hotel has a sign that takes the name and color of its owner, and the shared model is left alone', () => {
  for (const id in size) {
    const plain = signs(plot(id)).map(o => o.material), g = plot(id, ['gym'], [], { name: 'Meridian One', ...COMPANY.mer }), hotel = signs(g).filter(o => o.userData.sign?.kind === 'hotel');
    assert.ok(hotel.length > 0, `${id} has no name sign`); for (const o of hotel) assert.ok(!plain.includes(o.material), id);
    assert.ok(g.getObjectByName('plate'), id); assert.deepEqual(signs(plot(id)).map(o => o.material), plain, id); drop(g);
  }
});
test('dropping a dressed hotel leaves no sign pictures behind', () => {
  plot('deco'); const n = signMats.size; for (let i = 0; i < 5; i++) drop(plot('deco', [], [], { name: 'The Quill', color: '#11747c', flag: COMPANY.pik })); assert.equal(signMats.size, n);
});
test('rival colors, marks and plate shapes match the game', () => {
  const art = readFileSync(new URL('../public/js/art.js', import.meta.url), 'utf8');
  for (const [k, c] of Object.entries(COMPANY)) { assert.ok(art.includes(`${k}: '${c.color}'`), `${k} color`); assert.ok(c.mark.d.split('zM').every(x => art.includes(x)), `${k} mark`); }
  assert.equal(new Set(Object.values(COMPANY).map(c => c.plate)).size, 5);
});
test('your color reaches the office building', () => {
  const g = make('towerOwn'), red = o => { const c = o.geometry.attributes.color; let n = 0; for (let i = 0; i < c.count; i++) if (c.getX(i) > .5 && c.getY(i) < .06) n++; return n; }, body = g.getObjectByName('body'); const was = red(body);
  dress(g, { company: 'Blackwater', color: '#11747c' }); assert.ok(was > 0 && red(g.getObjectByName('body')) === 0);
});
test('open rooms are lit at night, and hotels are not lit all over', () => {
  const lit = id => { const c = built[id].getObjectByName('body').geometry.attributes.color; let n = 0; for (let i = 0; i < c.count; i++) if (c.getW(i) < .9) n++; return n / c.count; };
  for (const id of ['bfast', 'conf', 'gym', 'lounge', 'bfast2', 'conf2', 'gym2', 'lounge2', 'roof', 'roof2', 'park', 'park2']) assert.ok(lit(id) > .15, `${id} ${lit(id)}`); assert.equal(lit('corner'), 0);
});
test('building one more add-on never moves the others', () => {
  const at = (am, k) => plot('corner', am).getObjectByName('addon-' + k).position.toArray();
  assert.deepEqual(at(['pool', 'roof'], 'pool'), at(['pool', 'roof', 'gym', 'dine'], 'pool'));
});
test('lit windows follow how full the hotel is', () => {
  const g = built.corner, lit = g.getObjectByName('lit').geometry, all = lit.index.count;
  setOccupancy(g, 0); assert.equal(lit.drawRange.count, 0); setOccupancy(g, .5); assert.ok(Math.abs(lit.drawRange.count / all - .5) < .01); setOccupancy(g, 1); assert.equal(lit.drawRange.count, all);
});
test('hotel signs only use hotel names from the game', () => {
  const src = ['models.js', ...readdirSync(new URL('../models/cities/', import.meta.url)).map(f => 'cities/' + f)].map(f => readFileSync(new URL('../models/' + f, import.meta.url), 'utf8')).join('\n'), game = (readFileSync(new URL('../public/js/engine.js', import.meta.url), 'utf8') + readFileSync(new URL('../public/js/cities.js', import.meta.url), 'utf8')).toLowerCase();
  const plain = ['WELCOME', 'VACANCY', 'BISTRO', 'BREAKFAST', 'MEETINGS', 'FITNESS', 'KIDS CLUB', 'LOUNGE', 'BALLROOM', 'GIFTS', 'P', 'COFFEE', 'SNACKS', 'GAS', 'BUS', 'ROOMS', 'TAILOR', 'HARBOR BANK', 'AVALON PIER', 'AQUARIUM', 'BIG SITE', 'TO BUILD', 'CITY HALL', 'AUCTION HOUSE', 'HOSPITAL', 'THE GULLS', 'HOME 4  AWAY 2', 'GRAND OPENING', 'MOVING DAY', 'SKI LIFT', 'TRAM', 'CAFE', 'BANK', 'PROPERTY', 'DINER', 'TONIGHT', 'MUSIC', 'COMEDY', 'OPERA', 'PARKING'];
  for (const [, n] of src.matchAll(/(?:sign|brand)\((?:nice \? )?'([^']+)'/g)) assert.ok(plain.includes(n) || game.includes(n.toLowerCase()), n);
  assert.ok(!/[^\x00-\x7F]/.test(src), 'plain ASCII');
});
const { names, pack } = await import('../models/build.mjs'), cities = Object.fromEntries(await Promise.all(names.map(async n => [n, await import(`../models/cities/${n}.js`)]))), { modelOf, own } = await import('../models/street.js'), at = f => new URL('../' + f, import.meta.url); for (const n in cities) own(n, cities[n].city);
test('the packed 3D files are up to date, and saved for playing offline', async () => {
  const files = await pack(), sw = readFileSync(at('public/sw.js'), 'utf8'); for (const f in files) { assert.ok(files[f] === readFileSync(at('public/js/' + f), 'utf8'), `run "npm run street" and commit public/js/${f}`); assert.ok(sw.includes(`'js/${f}'`), `${f} is missing from sw.js`); }
});
test('every hotel in every 3D city gets a model of its own size, and keeps its style when it changes hands', () => {
  const used = {}; for (const n in cities) { const c = cities[n].city; used[n] = new Set(); for (const k in c.hotels) { assert.equal(c.hotels[k].length, 3, k); addHotels(c.hotels[k]); } for (let d = 0; d < 3; d++) for (let id = 1; id < 40; id++) for (const t of [1, 2, 3]) { const h = { d, id, t, cond: 80 }, m = modelOf(h, c); assert.equal(size[m], t, `${m} in ${n}`); assert.equal(modelOf({ ...h, o: 'mer' }, c), m); used[n].add(m); } }
  for (const m of ['skiInn', 'lodge', 'summitLodge']) assert.ok(used.pine.has(m) && !used.avalon?.has(m), m); for (const m of ['bungalows', 'palazzo', 'resort']) assert.ok(!used.pine.has(m), m);
});
test('the style a player picks is the one that gets built, at every size, in every city', async () => {
  const { game: G } = await import('./load.mjs'); names.concat().forEach(n => { const c = cities[n].city; for (const k in c.hotels) addHotels(c.hotels[k]); });
  const { FILES } = await import('../models/street.js'); G.CITY.forEach((_, i) => { const c = cities[FILES[i] || 'avalon'] ? cities[FILES[i] || 'avalon'].city : null; if (!c) return; const own = Object.keys(c.hotels || {}).filter(k => k !== 'plain'), all = G.stylesIn(i); assert.deepEqual(all.filter(k => !['starter', 'old', 'modern', 'city', 'resort', 'alpine'].includes(k)), own, `styles only ${G.CITY[i].n} builds`);
    for (const t of [1, 2, 3]) for (const id of [1, 2]) { const m = all.map(look => modelOf({ d: i * 3, id, t, cond: 80, look }, c)); assert.equal(new Set(m).size, all.length, m.join()); for (const x of m) assert.equal(size[x], t, x); } for (const look of ['nope', 'constructor', '__proto__', '', null, 3]) assert.equal(modelOf({ d: i * 3, id: 1, t: 1, cond: 80, look }, c), modelOf({ d: i * 3, id: 1, t: 1, cond: 80 }, c)); });
});
test('a city style of its own fits the lot, carries the hotel name, takes the paint color and has windows to light', () => {
  for (const n in cities) for (const [k, list] of Object.entries(cities[n].city.hotels || {})) list.forEach((h, i) => { if (typeof h === 'string') return; const g = make(h.id), s = new Box3().setFromObject(g).getSize(new Vector3()), body = o => o.getObjectByName('body').geometry.attributes.color.array; assert.ok(s.x < 46 && s.z < 36, `${h.id} is ${s.x} x ${s.z}`); assert.ok(signs(g).some(o => o.userData.sign.kind === 'hotel'), `${h.id} sign`); assert.ok(g.getObjectByName('lit'), `${h.id} windows`); assert.ok(tris(g) < 65e3, `${h.id} has ${tris(g)}`); if (i === 2) assert.ok(s.y > 25, `${h.id} is only ${s.y} high`); const was = Buffer.from(body(g)); repaint(g, h.id, '#3355ff'); assert.ok(!was.equals(Buffer.from(body(g))), `${h.id} ignores paint`); });
});
// builds the scenery without a screen: the town is flat, nothing in front hides a hotel, and every season and night works
const stage = def => { const town = new Group(), scene = new Group(), mesh = (g, c) => { const m = new Mesh(g, new MeshStandardMaterial({ color: c })); town.add(m); return m; }, slab = (w, d, x, z, c, y = 0, h = .4) => { const m = mesh(new BoxGeometry(w, h, d), c); m.position.set(x, y - h / 2, z); return m; }, put = (id, x, z, ry = 0, to = town, y = .2) => { const g = make(id); g.position.set(x, y, z); g.rotation.y = ry; to.add(g); return g; }; return { town, scene, slab, put, again: put, streets: () => mesh(new BoxGeometry(1, 1, 1), '#fff'), bag: c => tools.bag(town, c), seeded: tools.random(20), calm: false, block: d => [tools.COL[tools.CITY_COL[d]], tools.ROW(def.order[d] * 2 + 1)] }; };
const FREE = names.filter(n => cities[n].N); // cities whose streets are no grid (models/roads.js)
for (const n of names.filter(n => n !== 'pine' && !FREE.includes(n))) test(`${n}: flat streets, clear views, all seasons`, () => {
  const { city: c, ground } = cities[n], at = stage(c), x = c.build(at); assert.deepEqual([...c.order].sort(), [0, 1, 2]); assert.equal(c.styles.length, 3); assert.ok(x.curb && x.group); for (const k of ['bank', 'hall', 'deals']) assert.equal(c.spots(at.block)[k].length, 3, k); for (const k of ['school', 'library', 'wing']) assert.ok(c.gifts(at.block)[k].length >= 2, k);
  if (c.plan) { clear(n, c, at.town); seasons(c, x); return; }
  for (let X = -220; X < 125; X += 15) for (let z = -145; z < 170; z += 15) assert.ok(Math.abs(ground(X, z)) < .01, `ground at ${X},${z}`);
  const v = new Vector3(), M = new Matrix4(); at.town.updateMatrixWorld(true); at.town.traverse(o => { if (!o.geometry || o.material.blending === 2) return; const p = o.geometry.attributes.position, step = Math.max(1, Math.floor(p.count * (o.count || 1) / 60000)); for (let k = 0; k < (o.count ?? 1); k++) { if (o.isInstancedMesh) { o.getMatrixAt(k, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); for (let i = k % step; i < p.count; i += step) { v.fromBufferAttribute(p, i).applyMatrix4(M); const far = Math.max(v.x - 122, v.z - 146); /* going back and left from here, a hotel plot starts this far away */ if (v.y < 7 || far <= 0 || v.x - far < -122 || v.z - far < -146) continue; assert.ok(v.y < far * .8 + 7, `${o.name || 'mesh'} is ${v.y.toFixed(1)} high at ${v.x.toFixed()},${v.z.toFixed()} and hides a hotel`); } } });
  seasons(c, x);
});
function seasons(c, x) { for (const season of [0, 1, 2, 3]) for (const night of [false, true]) { x.mood({ season, night, snow: !!c.snow?.(season), calm: false }); for (const t of [0, 7, 400]) x.move(t, .03, 0, 0, [1, 1.6, .6]); } x.mood({ season: 0, night: true, snow: false, calm: true }); x.move(0, 0, 0, 0, [1, 1, 1]); }
// a city with a street plan of its own: every lot stands on a block, nothing overlaps, and nothing in front hides more than the first few floors of a hotel
function clear(n, c, town) {
  const { lots, blocks, streets, roads, walks, view, hq } = c.plan, hit = (a, b, m = .4) => a[0] < b[2] - m && b[0] < a[2] - m && a[1] < b[3] - m && b[1] < a[3] - m, near = ([x, z, ry = 0]) => ry ? [x - 18.4, z - 52, x + 18.4, z + 36] : [x - 36, z - 18.4, x + 52, z + 18.4], land = lots.flat().map(near);
  assert.deepEqual(lots.map(l => l.length), [5, 5, 5], n); assert.equal(view.length, 3); assert.ok(roads.length > 5 && walks.length > 5, n); for (const r of [...roads, ...walks]) { const a = r.at(0, 0), b = r.at(r.len, 0); assert.ok([...a, ...b].every(Number.isFinite) && r.len > 50 && r.d >= 0 && r.d < 3, n); }
  blocks.forEach((a, i) => { assert.ok(a[2] - a[0] > 8 && a[3] - a[1] > 8, `${n} block ${i}`); blocks.forEach((b, j) => assert.ok(j <= i || !hit(a, b), `${n}: blocks ${a} and ${b}`)); });
  for (const s of streets) { const w = s[4] / 2, a = s[1] === s[3] ? [s[0], s[1] - w, s[2], s[1] + w] : [s[0] - w, s[1], s[0] + w, s[3]]; for (const b of blocks) assert.ok(!hit(a, b, 1.2), `${n}: street ${s} runs into block ${b}`); }
  land.forEach((a, i) => { assert.ok(blocks.some(b => a[0] > b[0] - 1 && a[1] > b[1] - 1 && a[2] < b[2] + 1 && a[3] < b[3] + 1), `${n}: lot ${i} is not on a block, ${a.map(Math.round)}`); land.forEach((b, j) => assert.ok(j <= i || !hit(a, b), `${n}: lots ${i} and ${j}`)); }); if (hq) assert.ok(hq.every(Number.isFinite));
  const sizes = new Set(blocks.map(b => Math.round((b[2] - b[0]) / 6) + 'x' + Math.round((b[3] - b[1]) / 6))); assert.ok(sizes.size >= 6, `${n} has only ${sizes.size} sizes of block`);
  const T3 = EYE.y / Math.hypot(EYE.x, EYE.z), way = wayOf(c), homes = lots.flat().map(([x, z, ry = 0]) => { const X = x - 14.8 * Math.cos(ry), Z = z + 14.8 * Math.sin(ry), [a, b] = ry ? [16, 21] : [21, 16]; return [X - a, Z - b, X + a, Z + b]; }), v = new Vector3(), M = new Matrix4(); town.updateMatrixWorld(true);
  town.traverse(o => { if (!o.geometry || o.material.blending === 2 || !o.visible) return; const p = o.geometry.attributes.position, step = Math.max(1, Math.floor(p.count * (o.count || 1) / 60000)); for (let k = 0; k < (o.count ?? 1); k++) { if (o.isInstancedMesh) { o.getMatrixAt(k, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); for (let i = k % step; i < p.count; i += step) { v.fromBufferAttribute(p, i).applyMatrix4(M); if (v.y < 18) continue; const far = (v.y - 17) / T3; for (let s = 0; s <= far; s += 5) { const x = v.x - s * Math.SQRT1_2, z = v.z - s * Math.SQRT1_2, i = homes.findIndex(h => x > h[0] && x < h[2] && z > h[1] && z < h[3]); assert.ok(i < 0, `${n}: ${o.name || 'mesh'} ${v.y.toFixed()} high at ${v.x.toFixed()},${v.z.toFixed()} hides lot ${i}`); } } } });
}
// a city whose streets follow no grid (models/roads.js) has no list of blocks, so its lots are measured against the streets themselves
const box4 = ([x, z, ry = 0], w, d, a = 0, b = 0) => ({ x: x + a * Math.cos(ry) + b * Math.sin(ry), z: z - a * Math.sin(ry) + b * Math.cos(ry), w, d, ry }), within = (b, x, z, r = 0) => { const X = x - b.x, Z = z - b.z, c = Math.cos(b.ry), s = Math.sin(b.ry); return Math.abs(X * c - Z * s) < b.w / 2 + r && Math.abs(X * s + Z * c) < b.d / 2 + r; }, dots = (b, n = 8) => Array.from({ length: (n + 1) ** 2 }, (_, i) => { const u = (i % (n + 1) / n - .5) * b.w, v = (Math.floor(i / (n + 1)) / n - .5) * b.d; return [b.x + u * Math.cos(b.ry) + v * Math.sin(b.ry), b.z - u * Math.sin(b.ry) + v * Math.cos(b.ry)]; });
const plotOf = l => box4(l, 88, 36.8, 8), roomOf = l => box4(l, 42, 32, -14.8);
for (const [n, tags] of [['avalon', ['bank', 'club', 'hall', 'exchange', 'auction', 'deals', 'home', 'big']], ...FREE.map(n => [n, ['bank', 'hall', 'deals', 'big']])]) test(`${n}: streets that are no grid, with room for hotels, rentals and one big site`, async () => {
  const { game: G } = await import('./load.mjs'), { city: c, N, LAND } = await import(`../models/cities/${n}.js`), { inside } = await import('../models/roads.js'), at = stage(c), x = c.build(at), { lots, rentals, big, view, roads, walks, hq } = c.plan, first = 3 * Math.max(0, (await import('../models/street.js')).FILES.indexOf(n));
  assert.deepEqual(lots.map(l => l.length), [0, 1, 2].map(d => G.lotsOn(first + d)), 'as many places as the rules have lots'); assert.ok(lots.flat().length > 14 && lots.flat().length < 31, 'room for 15 to 30 hotels'); assert.ok(rentals.length > 5 && rentals.length < 13, 'room for 6 to 12 rentals'); assert.ok(rentals.length <= (lots.flat().length + rentals.length + 1) / 3, 'rentals take at most a third'); assert.equal(view.length, 3); assert.ok(hq.every(Number.isFinite));
  for (const r of [...roads, ...walks]) assert.ok([...r.at(0, 0), ...r.at(r.len, 0)].every(Number.isFinite) && r.len > 50 && r.d >= 0 && r.d < 3);
  const spots = [...lots.flat().map(plotOf), ...rentals.map(p => box4(p, 45, 33)), box4(big, 98, 82)]; spots.forEach((b, i) => { for (const [X, Z] of dots(b)) { assert.ok(N.clear(X, Z) > 4, `place ${i} is in a street or on its pavement at ${X.toFixed()},${Z.toFixed()}`); assert.ok(LAND.some(l => inside(l, X, Z)), `place ${i} hangs over the water`); spots.forEach((o, j) => assert.ok(j === i || !within(o, X, Z), `places ${i} and ${j} overlap`)); } });
  // scenery keeps out of every road, and off every hotel lot
  const v = new Vector3(), M = new Matrix4(), T3 = EYE.y / Math.hypot(EYE.x, EYE.z), way = wayOf(c), land = lots.flat().map(plotOf), homes = lots.flat().map(roomOf); at.town.updateMatrixWorld(true);
  at.town.traverse(o => { if (!o.geometry || o.material.blending === 2 || !o.visible) return; const p = o.geometry.attributes.position, step = Math.max(1, Math.floor(p.count * (o.count || 1) / 60000)); for (let k = 0; k < (o.count ?? 1); k++) { if (o.isInstancedMesh) { o.getMatrixAt(k, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); for (let i = k % step; i < p.count; i += step) { v.fromBufferAttribute(p, i).applyMatrix4(M); if (Math.abs(v.x) > 640) continue;
    if (v.y > .6 && v.y < 2.1 && !/avalon/.test(n)) assert.ok(N.clear(v.x, v.z) > -.05, `${o.name || 'mesh'} stands in a street at ${v.x.toFixed(1)},${v.z.toFixed(1)}`);
    if (v.y > .9 && v.y < 4) { const on = land.findIndex(b => within(b, v.x, v.z, -1.5)); assert.ok(on < 0, `${o.name || 'mesh'} stands on lot ${on} at ${v.x.toFixed()},${v.z.toFixed()}`); }
    if (v.y < 18) continue; for (let s = 0; s <= (v.y - 17) / T3; s += 5) { const i = homes.findIndex(b => within(b, v.x - s * way.x, v.z - s * way.z)); assert.ok(i < 0, `${o.name || 'mesh'} ${v.y.toFixed()} high at ${v.x.toFixed()},${v.z.toFixed()} hides lot ${i}`); } } } });
  seasons(c, x); for (const k of [...tags, ...rentals.map((_, i) => 'rent' + i)]) assert.equal(c.spots(at.block)[k].length, 3, k); for (const k of ['school', 'library', 'wing']) assert.ok(c.gifts(at.block)[k].length >= 2, k);
});
for (const [n, no] of [['avalon', 0], ['pine', 1], ['kings', 2], ['millbrook', 3], ['calder', 4], ['merrin', 5], ['mesa', 6], ['halden', 7], ['frost', 8], ['vine', 9], ['brisa', 10], ['carrow', 11], ['silver', 12], ['coral', 13], ['aurelia', 14]]) test(`${n}: its destination stands on land, clear of streets, hotels and rentals, at every stage`, async () => {
  const { city: c, N, LAND } = await import(`../models/cities/${n}.js`), { inside } = await import('../models/roads.js'), { k, at, down, size, land, draw } = c.dest, v = new Vector3(), { DEST } = (await import('./load.mjs')).game, { lots, rentals, big } = c.plan, full = [...lots.flat().map(plotOf), ...rentals.map(p => box4(p, 45, 33)), box4(big, 98, 82)]; assert.equal(DEST[k].city, no); assert.ok(DEST[k].was);
  for (const st of [0, 1, 2, 3]) for (const busy of [0, 1]) for (const pick of [[0, 0, 0], [1, 1, 1]]) { if (st > 2 && busy) continue; const g = draw({ night: 1 }, { st, busy, pick, name: 'Somewhere', season: st, bare: [land || 1].flat()[0] }); let tall = 0; g.scale.setScalar(size); g.position.set(at[0], -down * size, at[1]); g.rotation.y = at[2]; g.updateMatrixWorld(true);
    g.traverse(o => { if (!o.geometry) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); if (v.y < 0 || v.y > 9) continue; const where = `stage ${st} at ${v.x.toFixed()},${v.z.toFixed()}`; assert.ok(k === 'trees' /* its pier and boats are out on the lake */ || k === 'river' || k === 'ship' /* boats */ || LAND.some(l => inside(l, v.x, v.z)), `${where} hangs over the water`); if (v.y < .6 || v.y > 5) continue; tall++; assert.ok(N.clear(v.x, v.z) > 0, `${where} stands in a street`); assert.ok(!full.some(b => within(b, v.x, v.z, 0)), `${where} stands on a lot`); } }); assert.ok(tall > 100); }
});
test('pine: three valleys on flat ground, ski runs that only go down, and a chalet for sale', async () => { const { city: c, ground, RUNS, N } = await import('../models/cities/pine.js'); for (const r of N.all) for (let u = 0; u <= r.len; u += 6) { const [x, z] = r.at(u, 0); if (Math.abs(x) < 640 && Math.abs(z) < 640) assert.ok(ground(x, z) < .01, `${r.name} at ${x.toFixed()},${z.toFixed()}`); } RUNS.forEach((l, i) => { for (let u = 40; u < l.len; u += 40) { const [a, b] = l.at(u - 40, 0), [x, z] = l.at(u, 0); assert.ok(ground(x, z) <= ground(a, b), `run ${i} goes up at ${u}`); } assert.ok(ground(...l.at(0, 0)) > 50); }); assert.equal(c.spots().chalet.length, 3); });
test('no two cities share a street plan', async () => { const all = { avalon: await import('../models/cities/avalon.js'), ...cities }, seen = new Map(); for (const n in all) { const p = all[n].city.plan; if (!p) continue; const k = JSON.stringify(p.lots); assert.ok(!seen.has(k), `${n} and ${seen.get(k)}`); seen.set(k, n); } });
test('a lot shows the shops you do not own yet, and loses one with each you buy', () => { const n = g => { let k = 0; g.traverse(o => { if (o.name === 'next') k++; }); return k; }, all = ['bakery', 'diner', 'parking lot']; for (const id of ['walkUp', 'corner']) for (let i = 0; i <= 3; i++) assert.equal(n(plot(id, [], [], null, all.slice(i))), 3 - i, id); assert.equal(n(plot('deco', ['pool', 'gym', 'dine', 'roof', 'spa', 'conf'], [], null, ['tea room'])), 1); assert.equal(n(plot('corner')), 0); });
test('only faces the camera can never see are skipped, and the shadow still gets the whole shape', async () => {
  const { front, faceCamera, EYE } = await import('../models/models.js'); const { Vector3, Mesh, MeshBasicMaterial } = await import('three'); const a = new Vector3(), b = new Vector3(), c = new Vector3();
  const faces = (g, from, to) => { const p = g.attributes.position, out = []; for (let i = from; i < to; i += 3) { a.fromBufferAttribute(p, g.index.getX(i)); b.fromBufferAttribute(p, g.index.getX(i + 1)).sub(a); c.fromBufferAttribute(p, g.index.getX(i + 2)).sub(a); out.push(b.cross(c).normalize().clone()); } return out; };
  for (const id of ['corner', 'chateau', 'skybridge']) for (const turn of [0, Math.PI / 2, 2]) { const m = new Mesh(make(id).getObjectByName('body').geometry, new MeshBasicMaterial()), old = m.geometry, n = old.index.count; m.castShadow = true; m.rotation.y = turn; m.updateMatrixWorld(true); faceCamera(m); const g = m.geometry, seen = g.drawRange.count, eye = EYE.clone().applyAxisAngle(new Vector3(0, 1, 0), -turn);
    assert.ok(g !== old && old.drawRange.count === Infinity && old.index.count === n, 'the first shape is left alone'); assert.equal(g.index.count, n); assert.ok(seen < n * .7, `${id} ${seen / n}`); assert.ok(faces(g, seen, n).every(f => f.dot(eye) < 1e-3), id); assert.ok(faces(g, 0, seen).filter(f => f.length() > .5).every(f => f.dot(eye) > -.01), id);
    m.onBeforeShadow(0, 0, 0, 0, g); assert.equal(g.drawRange.count, Infinity); m.onAfterShadow(0, 0, 0, 0, g); assert.equal(g.drawRange.count, seen); assert.equal(front(old, null).index.count, n); }
});
// the look of a street you own: nothing it adds may stand in a road, on a crossing, on a lot or in a tree
const { GATES, feet, lampsOf, gate } = await import('../models/gates.js');
for (const n of ['avalon', ...names]) test(`${n}: the arch and lamps of a street you own stand on the pavement, clear of every road`, async () => {
  const { city: c, N } = await import(`../models/cities/${n}.js`), at = stage(c), { lots, blocks, streets, roads } = c.plan, who = { color: '#d63d2a', mark: { d: 'M0-5L5 0 0 5-5 0z' } }; c.build(at); at.town.updateMatrixWorld(true); assert.equal(GATES[n].arch.length, 3);
  const on = (x, z, r, far = 5) => N ? N.clear(x, z) > r - .2 && N.clear(x, z) < far : /* a lot can stand back from its street, and its lamps with it */ blocks.some(b => x - r > b[0] && x + r < b[2] && z - r > b[1] && z + r < b[3]), land = N ? [] : lots.flat().map(([x, z, ry = 0]) => ry ? [x - 18.4, z - 52, x + 18.4, z + 36] : [x - 36, z - 18.4, x + 52, z + 18.4]), roadsHit = (x, z, r) => N ? N.clear(x, z) < r - .2 || lots.flat().some(l => within(plotOf(l), x, z, r)) : streets.some(s => s[1] === s[3] ? x > s[0] - r && x < s[2] + r && Math.abs(z - s[1]) < s[4] / 2 + r : z > s[1] - r && z < s[3] + r && Math.abs(x - s[0]) < s[4] / 2 + r) || roads.some(l => l.P && l.P.some(([a, b]) => Math.hypot(a - x, b - z) < 4 + r)), stands = []; // [x, z, half its width, what]
  for (let d = 0; d < 3; d++) { const g = GATES[n].arch[d], [x, z, up, span] = g; assert.ok(span > 9 && span < 30, `${n} ${d}: ${span} wide`); for (const [X, Z] of feet(g)) { stands.push([X, Z, .9, `arch ${d}`]); for (const o of [-6, 0, 6]) assert.ok(up && up !== 1 ? on(X + o * Math.sin(up), Z + o * Math.cos(up), .1) : on(X + (up ? 0 : o), Z + (up ? o : 0), .1), `${n}: the arch of street ${d} is on a corner or a crossing`); }
    lots[d].forEach((_, slot) => { const l = lampsOf(n, lots, d, slot); assert.ok(l.length >= 2, `${n}: lot ${d},${slot} has ${l.length} lamps`); for (const [X, Z] of l) { stands.push([X, Z, .7, `lamp ${d},${slot}`]); for (const [a, b] of feet(g)) assert.ok(Math.hypot(a - X, b - Z) > 3, `${n}: lamp ${d},${slot} runs into the arch`); } });
    const { group } = gate(n, lots, { d, name: 'A name as long as it can be', who, slots: lots[d].map((_, i) => i) }), box = new Box3().setFromObject(group); assert.ok(box.min.y > 0 && box.max.y < 18 && tris(group) < 30e3, `${n} ${d}: ${tris(group)} triangles`); const only = new Box3().setFromObject(gate(n, lots, { d, name: 'X', who, slots: [] }).group), mid = only.getCenter(new Vector3()), long = only.getSize(new Vector3()); assert.ok(Math.abs(mid.x - x) < .3 && Math.abs(mid.z - z) < .3 && (up && up !== 1 || Math.abs((up ? long.x : long.z) - span - 2) < .1), 'the arch is where the table says'); }
  for (const [x, z, r, what] of stands) { assert.ok(on(x, z, r, 17), `${n}: ${what} is off the pavement`); assert.ok(!roadsHit(x, z, r), `${n}: ${what} is in a road`); assert.ok(!land.some(b => x + r > b[0] && x - r < b[2] && z + r > b[1] && z - r < b[3]), `${n}: ${what} is on a lot`); }
  const v = new Vector3(), M = new Matrix4(); at.town.traverse(o => { if (!o.isMesh || o.material.blending === 2) return; const p = o.geometry.attributes.position; for (let k = 0; k < (o.isInstancedMesh ? o.count : 1); k++) { if (o.isInstancedMesh) { o.getMatrixAt(k, M); M.premultiply(o.matrixWorld); } else M.copy(o.matrixWorld); for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(M); if (v.y < .6 || v.y > 9) continue; for (const [x, z, r, what] of stands) assert.ok(Math.abs(v.x - x) > r || Math.abs(v.z - z) > r, `${n}: ${what} stands in something at ${v.x.toFixed(1)},${v.z.toFixed(1)}`); } } });
});
// the ruin every city can bring back (#210)
const { SITES, landmark, clearSite } = await import('../models/landmarks.js');
for (const n of ['avalon', ...names]) test(`${n}: the landmark stands clear of every street, block and road, in view, at each stage`, async () => {
  const { city: c } = await import(`../models/cities/${n}.js`), at = stage(c), s = SITES[n], [cx, cz] = s.at, { lots, blocks = [], streets = [], roads } = c.plan, x = c.build(at); clearSite(n, at.town); at.town.updateMatrixWorld(true);
  const [w, d] = s.pad || [80, 56], a = [cx - w / 2, cz - d / 2 + 2, cx + w / 2, cz + d / 2 + 2], meets = (b, m = 0) => a[0] < b[2] + m && b[0] < a[2] + m && a[1] < b[3] + m && b[1] < a[3] + m;
  for (const b of blocks) assert.ok(!meets(b), `${n}: on the block at ${b.map(Math.round)}`); for (const [x0, z0, x1, z1, wide] of streets) assert.ok(!meets(x0 === x1 ? [x0 - wide / 2, z0, x0 + wide / 2, z1] : [x0, z0 - wide / 2, x1, z0 + wide / 2]), `${n}: in the street at ${x0},${z0}`);
  for (const r of roads) for (let u = 0; u <= r.len; u += 3) { const [X, Z] = r.at(u, 0); assert.ok(!meets([X - 3, Z - 3, X + 3, Z + 3]), `${n}: in the way of traffic at ${Math.round(X)},${Math.round(Z)}`); }
  for (const [x0, z0, ry = 0] of lots.flat()) assert.ok(!meets(ry ? [x0 - 18.4, z0 - 52, x0 + 18.4, z0 + 36] : [x0 - 36, z0 - 18.4, x0 + 52, z0 + 18.4]), `${n}: on a lot`);
  const [lx, hx, lz, hz] = Array.isArray(c.lim?.x) ? [...c.lim.x, ...c.lim.z] : c.lim ? c.lim.flat() : [-Infinity, Infinity, -Infinity, Infinity]; assert.ok(cx >= lx - 1 && cx <= hx + 1 && cz >= lz - 1 && cz <= hz + 1, `${n}: the camera cannot get there, ${[lx, hx, lz, hz]}`);
  // nothing that sails or drives passes through it
  const was = new Map(), p = new Vector3(), M = new Matrix4(); x.mood({ season: 2, night: false, snow: false, calm: false }); for (let t = 0; t < 900; t += 7.3) { x.move(t, .05, 0, 0, [1, 1.6, .6]); for (const root of new Set([at.scene, x.group])) { root.updateMatrixWorld(true); root.traverse(o => { if (!o.isMesh || !o.visible) return; for (let k = 0; k < (o.isInstancedMesh ? Math.min(o.count, 60) : 1); k++) { M.copy(o.matrixWorld); if (o.isInstancedMesh) { const L = new Matrix4(); o.getMatrixAt(k, L); M.multiply(L); } p.setFromMatrixPosition(M); const id = o.id + '.' + k, q = was.get(id) || [p.x, p.x, p.z, p.z, '']; was.set(id, [Math.min(q[0], p.x), Math.max(q[1], p.x), Math.min(q[2], p.z), Math.max(q[3], p.z), q[4] || (p.y < 25 + (s.y || 0) && p.y > -40 && p.x > a[0] && p.x < a[2] && p.z > a[1] && p.z < a[3] ? `${o.name || 'something'} at ${p.x.toFixed()},${p.z.toFixed()}` : '')]); } }); } }
  for (const [x0, x1, z0, z1, at] of was.values()) assert.ok(!at || Math.hypot(x1 - x0, z1 - z0) < 25, `${n}: ${at} goes through it`); // ripples only sway
  const looks = new Set(); for (const st of [0, 1, 2, 3]) { const { model, lit } = landmark(n, st), box = new Box3().setFromObject(model), t = tris(model); looks.add(t); assert.ok(t > 1500 && t < 30e3, `${n} ${st}: ${t} triangles`); assert.ok(box.min.x > -w / 2 - 14 && box.max.x < w / 2 + 14 && box.max.z < d / 2 + 16 && box.min.z > -d / 2 - 8 && box.max.y < 75, `${n} ${st}: ${JSON.stringify(box)}`); assert.equal(lit.length > 0, st === 3);
    const T3 = EYE.y / Math.hypot(EYE.x, EYE.z), way = wayOf(c), homes = lots.flat().map(([X, Z, ry = 0]) => { const x0 = X - 14.8 * Math.cos(ry), z0 = Z + 14.8 * Math.sin(ry), [q, r] = ry ? [16, 21] : [21, 16]; return [x0 - q, z0 - r, x0 + q, z0 + r]; }), v = new Vector3(), up = s.y || 0; model.updateMatrixWorld(true);
    model.traverse(o => { if (!o.geometry) return; const p = o.geometry.attributes.position; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(o.matrixWorld); const y = v.y + up; for (let u = 0; u <= (y - 17) / T3; u += 5) { const X = cx + v.x - u * way.x, Z = cz + v.z - u * way.z; assert.ok(!homes.some(h => X > h[0] && X < h[2] && Z > h[1] && Z < h[3]), `${n} ${st}: hides a hotel`); } } }); } assert.equal(looks.size, 4, 'every stage looks different');
});
test('no city is drawn square to the screen: every hotel shows a corner, the way it does in Port Avalon', () => { // #722: Aurelia and six more were, and their towers stood in a wall
  for (const n in cities) { const e = wayOf(cities[n].city); let flat = 0, all = 0; for (const [, , ry = 0] of cities[n].city.plan.lots.flat()) { all++; const a = Math.abs(((Math.atan2(e.x, e.z) - ry) % (Math.PI / 2) + Math.PI / 2) % (Math.PI / 2)); if (Math.min(a, Math.PI / 2 - a) < .2) flat++; } assert.ok(flat / all < .5, `${n}: ${flat} of ${all} hotels stand square to the screen`); }
});
