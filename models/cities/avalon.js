// Port Avalon: a harbor town that grew outward from its quay (#448). The coast road bends around the harbor, a broad avenue climbs from the fish market
// to the Circus, and seven streets leave the Circus at seven angles. The old town behind the quay is a knot of lanes, the suburbs are winding roads and dead
// ends, and the river splits off the east side. No two blocks are alike.
// Two parts were laid out by a surveyor and are plain grids: the blocks behind the bank, and the new town across the river.
// Places are written as [u, v] from the Circus: u is x and v is z. See roads.js.
import { T, Kit, make, tree, fir, mix, ease, clamp, neon, pools, random, spread, network, drawRoads, strip, ground, fronts, curve, inside, U, V, lay, lay2, round, grow, wall, flat, matte, rail, bridge, winding, TOWN } from '../tools.js';

const Q = Math.PI / 2, E = 0; // E: the way things face when they look straight down the map
const RING = Array.from({ length: 27 }, (_, i) => [Math.sin(i * Math.PI / 12) * 27, -55 - Math.cos(i * Math.PI / 12) * 27]);
// ---------- streets: [name, which street it counts for (0 Airport Road, 1 Downtown, 2 Waterfront), width, places it passes] ----------
const cross = (name, d, w, u, v0, v1) => [name, d, w, [[u, v0], [u, (v0 + v1) / 2], [u, v1]]];
export const N = network([
  ['ring', 1, 13, RING, { loose: 1, plain: 1 }],
  ['coast', 2, 15, [[-1300, 40], [-760, 60], [-640, 78], [-520, 92], [-420, 122], [-330, 146], [-240, 146], [-150, 118], [-70, 90], [0, 78], [90, 84], [165, 112], [222, 160], [238, 204]], { end: 1 }],
  ['airport', 0, 16, [[-1300, -120], [-760, -170], [-640, -190], [-520, -222], [-400, -236], [-200, -236], [0, -236], [200, -236], [290, -236], [390, -206], [500, -200], [640, -236], [760, -230], [1300, -190]]],
  // the wide avenues
  ['west', 1, 22, [[-27, -55], [-200, -55], [-400, -55], [-500, -48], [-620, -64], [-760, -60], [-1300, -30]], { green: 1 }],
  ['east', 1, 22, [[27, -55], [150, -55], [300, -55], [380, -34], [480, -14], [620, -34], [760, -30], [1300, -60]], { green: 1 }],
  ['avenue', 1, 24, [[0, -29], [0, 20], [0, 78]], { green: 1 }],
  // the middle of town: two directions, but no block is the same size as the next, and few streets run right through
  ['long', 1, 11, [[-400, -236], [-400, -100], [-400, 14], [-392, 130]]],
  ['second', 1, 10, [[-400, -146], [-150, -146], [100, -146], [286, -146]]],
  ['rope', 1, 10, [[-400, 14], [-200, 14], [0, 14], [204, 14], [250, 44], [254, 104], [230, 166]]],
  ['river', 1, 10, [[286, -236], [286, -146], [286, -55]]],
  cross('gate', 0, 10, -290, -236, -146), cross('mill', 0, 9, -226, -236, -146), cross('north', 0, 10, -114, -236, -146), cross('clock', 0, 9, -34, -236, -146), cross('mint', 0, 10, 78, -236, -146), cross('bond', 0, 9, 146, -236, -146),
  cross('fern', 1, 9, -336, -146, -55), cross('glass', 1, 9, -222, -146, -55), cross('school', 1, 9, -110, -146, -55), cross('hall1', 1, 9, -56, -146, -55), cross('hall2', 1, 9, 56, -146, -55), cross('silver', 1, 9, 168, -146, -55),
  cross('net', 1, 9, -304, -55, 14), cross('chapel', 1, 9, -196, -55, 14), cross('bell', 1, 9, -118, -55, 14), cross('quarry', 1, 9, 84, -55, 14), cross('lamp', 1, 9, 160, -55, 14),
  cross('sand', 2, 9, -262, 14, 146), cross('salt', 2, 9, -138, 14, 114), cross('ferryman', 2, 9, 121, 14, 93),
  // the edges: winding roads and dead ends in the west, the new town across the river
  ['linden', 0, 9, [[-400, -146], [-452, -146], [-506, -118], [-540, -56]]],
  ['lark', 0, 8, [[-470, -140], [-486, -176], [-520, -186]], { end: 1 }],
  ['heron', 2, 9, [[-552, 88], [-532, 44], [-476, 18], [-400, 14]]],
  ['finch', 2, 8, [[-500, 26], [-520, 0], [-560, -4]], { end: 1 }],
  ['mall', 0, 12, [[490, -14], [490, -100], [490, -200]]],
  ['ferry', 2, 11, [[382, -30], [388, 46], [414, 112], [474, 146], [600, 152], [760, 160], [1300, 130]]],
  ['gull', 2, 8, [[590, 152], [610, 90], [580, 40]], { end: 1 }],
  ['first', 0, 9, [[490, -110], [600, -110], [702, -110]]],
  cross('elm', 0, 9, 560, -216, -26), cross('oak', 0, 9, 640, -236, -36), cross('fir', 0, 9, 702, -238, -34)
]);

// ---------- land and water ----------
export const RIVER = winding(0, [[490, -900], [430, -520], [392, -380], [356, -262], [318, -160], [322, -62], [350, 24], [322, 104], [324, 190], [350, 300]].map(p => U(...p)));
const edge = (o, a, b) => { const p = []; for (let u = a; u <= b; u += 7) p.push(RIVER.at(u, o + Math.sin(u * .031) * 3).slice(0, 2)); return p; }, mouth = RIVER.len - 118;
const ISLE = U(-292, 342);
const QUAY = curve([[300, 214], [292, 246], [262, 274], [218, 272], [190, 238], [178, 190], [152, 154], [112, 126], [70, 122], [44, 140], [-20, 142], [-44, 124], [-90, 124], [-150, 150], [-196, 176], [-212, 206]], 5), BEACH = curve([[-216, 208], [-240, 226], [-310, 222], [-400, 196], [-500, 164], [-620, 144], [-800, 140], [-1500, 150]], 9);
const CITY = [...edge(18, 0, mouth), ...QUAY, ...BEACH, U(-1500, -1500), U(300, -1500)], EASTBANK = [...edge(-18, 0, mouth).reverse(), U(620, -1500), U(1700, -1500), U(1700, 240), ...curve([[1700, 240], [900, 246], [700, 232], [560, 222], [470, 230], [400, 220], [354, 206]], 9).slice(1)];
export const LAND = [CITY, EASTBANK];

// ---------- the lots, measured against the streets so none can overlap ----------
export const G = ground(N, LAND);
const oval = (u, v, r) => G.take(...U(u, v), r, r, E);
oval(0, -55, 38);
const HALL = G.take(...U(0, -116), 42, 32, E), SQUARE = [...U(-157, -18), E]; G.take(...SQUARE.slice(0, 2), 62, 48, E); // the city hall, and Chapel Square
const lots = [
  [['airport', [-460, -230]], ['airport', [-345, -236]], ['airport', [-172, -236]], ['airport', [112, -236]], ['airport', [222, -236]], ['airport', [440, -198]]],
  [['west', [-452, -50]], ['west', [-279, -55]], ['west', [-166, -55]], ['east', [112, -55]], ['east', [227, -55]], ['east', [430, -24]]],
  [['coast', [-466, 106]], ['coast', [-328, 146]], ['coast', [-206, 138]], ['coast', [-74, 90]], ['coast', [58, 80]], ['coast', [172, 116]]]
].map(s => s.map(a => G.lot(...a)));
const CLUB = G.take(...U(480, 62), 98, 80, E), BIG = G.take(...U(424, -132.5), 100, 84, E); // the one big site, for a mall or a stadium
// lots for rentals. The first three are built on day one
const RENT = [['second', [30, -146]], ['rope', [-250, 14]], ['first', [600, -110]], ['second', [-258, -146]], ['second', [-75, -146]], ['rope', [122, 14]], ['rope', [40, 14]], ['ferry', [520, 152]]].map(([n, p]) => G.on(n, p, 46, 34, { gap: .5, reach: 120 }));
const at = { club: CLUB, hall: HALL, church: [...U(-157, -24), 0] };
at.aquarium = G.take(...U(262, 236), 46, 32, E);
at.bank = G.on('second', [112, -146], 42, 32, { reach: 120 }); at.auction = G.on('second', [215, -146], 42, 32, { reach: 120 }); at.hq = G.on('second', [-345, -146], 42, 33, { reach: 120 });
at.library = G.on('second', [-170, -146], 34, 32, { reach: 150 }); at.school = G.on('first', [530, -110], 34, 32, { reach: 120 }); at.wing = G.on('linden', [-450, -146], 34, 32, { reach: 90 });
at.exchange = G.on('rope', [60, 14], 21, 19, { reach: 200 }); at.deals = G.on('rope', [-60, 14], 26, 15, { reach: 90 }); at.home = G.on('rope', [-350, 14], 27, 16, { reach: 90 }); at.gas = G.on('airport', [-70, -236], 24, 17, { reach: 60 });
// one group of towers, east of the Circus
const TALL = [['second', [70, -146], 'office', 21, 19], ['second', [160, -146], 'office', 21, 19], ['silver', [168, -120], 'office', 21, 19], ['quarry', [84, -20], 'officeFloor', 22, 18], ['rope', [130, 14], 'office', 21, 19], ['hall2', [56, -90], 'officeFloor', 22, 18], ['mint', [78, -190], 'officeFloor', 22, 18], ['elm', [560, -160], 'flats', 22, 17], ['fir', [702, -80], 'flats', 22, 17]].map(([n, p, id, w, d]) => { const q = G.maybe(n, p, w, d, { reach: 60 }); return q && [...q, id]; }).filter(Boolean);
const lane = (r, side) => ({ d: r.d, len: r.len, at: (u, o) => r.at(u, o + side * (r.w / 2 + 2.4)) }), big = N.all.filter(r => r.name !== 'ring' && r.len > 150 && r.w > 9);
const plan = { lots, hq: at.hq, view: [[...U(-60, -210)], [...U(0, -40)], [...U(20, 90)]], roads: big.map(r => r.lane), walks: big.flatMap(r => [lane(r, 1), lane(r, -1)]), rentals: RENT, big: BIG };
const tag = (p, h) => [p[0], p[1], h];
export const city = {
  order: [0, 1, 2], styles: [['starter', 'modern', 'city'], ['city', 'modern', 'old', 'starter'], ['resort', 'old', 'resort', 'modern']], plan,
  open: [...U(0, 20), 250], lim: { x: [-540, 640], z: [-330, 342] },
  spots: () => ({ bank: tag(at.bank, 27), club: tag(at.club, 22), hall: tag(at.hall, 44), exchange: tag(at.exchange, 53), auction: tag(at.auction, 24), deals: tag(at.deals, 17), home: tag(at.home, 19), aquarium: tag(at.aquarium, 21), big: tag(BIG, 8), ...Object.fromEntries(RENT.map((p, i) => ['rent' + i, tag(p, i < 3 ? [27, 16, 27][i] : 6)])) }),
  gifts: () => ({ school: at.school, library: at.library, wing: at.wing }),
  build
};

// ---------- what kind of buildings stand where ----------
const PASTEL = { walls: ['#f2d9a8', '#e8a87c', '#f3e7cf', '#d9775f', '#9fc4c0', '#f0c9b8', '#c9d8b6', '#e6b85c'], trims: ['#ffffff', '#fff6e2'], roofs: ['#b5533a', '#a5533a', '#8c4a3a'], pitch: .85, shop: .55 }, SUBURB = { walls: ['#f3ead6', '#e8dcc4', '#c98f6b', '#b9c9c9', '#efe0c0', '#d8b7a0'], roofs: ['#8c4a3a', '#5a4a44', '#6b737b', '#a5533a', '#4f6b66'], pitch: 1, shop: 0 }, CITYLOOK = { ...TOWN, pitch: .12, shop: .8, garden: .5 };
const zone = (u, v, s, e) => { // e: which side of the street. The sea side of the coast road stays open, so every hotel there keeps its view
  if (u < -650 || u > 650 || s.name === 'ring' || s.name === 'coast' && (e > 0 || u > 205) || s.name === 'quarry' && v > 128) return null;
  if (u > 498 && ['first', 'elm', 'oak', 'fir', 'mall'].includes(s.name)) return { tall: 3, wide: 13, deep: 12, rows: 2, yard: 3 };
  if (u > 310) return ['east', 'airport'].includes(s.name) ? { tall: 3, wide: 13, deep: 12, rows: 2, yard: 5 } : { tall: 2, look: SUBURB, wide: 11, deep: 10, space: 4, set: 2.5 };
  if (u < -415) return { tall: 2, look: SUBURB, wide: 11, deep: 10, space: 5, set: 3 };
  if (v < -230 && e < 0) return { tall: 3, wide: 15, deep: 12 };
  // tall by the towers, lower the further out. Behind the beach it is the old town
  const far = Math.hypot(u - 95, (v + 90) * 1.2), old = u < -110 && v > -48, tall = far < 95 ? 8 : far < 160 ? 6 : far < 260 ? 5 : 4;
  return old ? { tall: 3.4, look: PASTEL, wide: 11, deep: 11, rows: 3, yard: .8, space: .25, gap: .1 } : { tall, look: tall > 4 ? CITYLOOK : TOWN, wide: 15, deep: 13, rows: 3, yard: .8, space: .3, gap: .1 };
};

function build({ town, scene, slab, bag, calm }) {
  const B = bag(120), rnd = random(41), kept = {}, put = (id, x, z, ry = 0, y = .02, s = 1) => B.add(kept[id] = kept[id] || make(id), x, z, ry, y, s), uv = (id, u, v, ry = E, y, s) => put(id, ...U(u, v), ry, y, s), page = f => B.kit(f, 0, 0, E, 0); // page(): x is u and z is v
  const taken = G.taken.length;
  const sea = slab(3600, 3600, 0, 0, '#2f93b5', -2.6, .3), shoal = [];
  for (const l of LAND) { wall(town, l, -2.6, -.05, '#b9ad98'); lay2(town, l, -.05, '#86b566'); }
  // pale shallows: a wide strip along the shore, seen through the water
  const pale = (pts, w) => { const P = winding(0, pts); const g = track(P, w); shoal.push(lay3(town, g)); };
  pale([...curve([[1700, 240], [900, 246], [700, 232], [560, 222], [470, 230], [400, 222], [352, 212], [322, 216]], 20), ...QUAY.filter((_, i) => i % 3 === 0), ...BEACH.filter((_, i) => i % 2 === 0)], 26);
  // fields out of town, and the little island for the landmark
  for (const [u, v, w, d, a, c] of [[-590, -300, 120, 60, .16, '#c9c26a'], [-470, -330, 96, 56, .1, '#a8bf5c'], [-640, -110, 90, 46, -.1, '#d8c87a'], [560, -300, 110, 64, -.14, '#c9c26a'], [450, -330, 86, 60, -.1, '#a8bf5c'], [660, 60, 80, 70, .1, '#d8c87a']]) { const s = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([i, j]) => U(u + i * w / 2 * Math.cos(a) + j * d / 2 * Math.sin(a), v - i * w / 2 * Math.sin(a) + j * d / 2 * Math.cos(a))); lay2(town, s, -.045, c); B.kit(k => { for (let i = 1; i < d / 5; i++) k.box(w - 4, .3, .9, 0, 0, -d / 2 + i * 5, c === '#c9c26a' ? '#b3ab52' : c === '#d8c87a' ? '#c4b262' : '#8fae4a'); }, ...U(u, v), E + a, 0); if (Math.abs(u) < 670) G.take(...U(u, v), w, d, E + a); }
  { const s = [[-44, -31], [44, -31], [44, 31], [-44, 31]].map(([a, b]) => [ISLE[0] + a, ISLE[1] + b]), e = round(s, 14); wall(town, e, -2.6, .1, '#b9ad98'); lay2(town, e, .02, '#d3c8b2'); lay2(town, round(grow(s, -1.6), 13), .09, '#9dbb6c'); pale(round(grow(s, 1), 14).filter((_, i) => i % 2 === 0).concat([[ISLE[0] - 44, ISLE[1] - 20]]), 14); }
  // paved ground: the middle of town, the quay and the mall
  const cut = (name, a, b, o = 0) => { const r = N.roads[name], u0 = N.near(r, ...U(...a))[1], u1 = N.near(r, ...U(...b))[1], n = Math.max(1, Math.round(Math.abs(u1 - u0) / 8)); return Array.from({ length: n + 1 }, (_, i) => r.at(u0 + (u1 - u0) * i / n, o).slice(0, 2)); };
  const PAVE = '#cfc6b4'; lay2(town, [U(-400, -236), U(286, -236), U(286, 30), U(262, 120), ...cut('coast', [222, 160], [-392, 130])], -.03, PAVE); lay2(town, [[498, -200], [702, -230], [702, -34], [498, -20]].map(p => U(...p)), -.03, PAVE);
  lay2(town, [...cut('coast', [-206, 134], [228, 170]), ...QUAY.filter(([x, z]) => V(x, z)[0] < 300)], -.012, '#e2d6bd');
  const sand = curve([[-196, 146], [-240, 164], [-330, 166], [-430, 142], [-520, 112], [-640, 98], [-900, 96]], 9); lay2(town, [...sand, ...BEACH.filter(([x, z]) => V(x, z)[0] > -900).reverse()], -.02, '#efdfb4');
  const drawn = drawRoads(town, N);
  for (const n of ['ring']) { const r = 20.4; lay2(town, Array.from({ length: 40 }, (_, i) => U(Math.sin(i * Math.PI / 20) * r, -55 + Math.cos(i * Math.PI / 20) * r)), .06, '#d8d0c1'); lay2(town, Array.from({ length: 40 }, (_, i) => U(Math.sin(i * Math.PI / 20) * (r - 1), -55 + Math.cos(i * Math.PI / 20) * (r - 1))), .08, '#7fbf5c'); lay2(town, Array.from({ length: 30 }, (_, i) => U(Math.sin(i * Math.PI / 15) * 8, -55 + Math.cos(i * Math.PI / 15) * 8)), .1, '#e4d6b5'); }
  const trees0 = [];
  uv('fountain', 0, -55, E, .1, 1.6); for (let i = 0; i < 9; i++) uv('tree', Math.sin(i * .698) * 14.5, -55 + Math.cos(i * .698) * 14.5, i, .08, .85);
  // the trees down the middle of the avenue
  for (const r of N.all) if (r.o.green) for (let u = 14; u < r.len - 12; u += 5) { const [x, z, t] = r.at(u, 0); if (Math.abs(V(x, z)[0]) > 600 || N.joints.some(j => Math.hypot(j.at[0] - x, j.at[1] - z) < 17) || !LAND.some(l => inside(l, x, z))) continue; B.kit(k => k.box(5.1, .3, 3.4, 0, 0, 0, '#d8d0c1').box(5.1, .1, 2.6, 0, .3, 0, '#5fae52'), x, z, t, 0); if (Math.round(u / 5) % 2) trees0.push([x, .3, z, .8, u]); }
  // bridges, one wherever a street crosses the river
  for (const r of N.all) { let a = null; for (let u = 0; u <= r.len; u += 1.5) { const p = r.at(u, 0), wet = !LAND.some(l => inside(l, p[0], p[1])); if (wet && a === null) a = u; if (!wet && a !== null) { const [x, z, t] = r.at((a + u) / 2, 0); B.kit(bridge(u - a + 9, r.w + 7.4), x, z, t, -.34); a = null; } } }

  // ---------- public buildings ----------
  put('cityHall', ...at.hall); put('bank', ...at.bank); put('office', ...at.exchange); put('auction', ...at.auction); put('shops', ...at.deals); put('ballpark', ...at.club); put('gas', ...at.gas); put('townhouses', ...at.home);
  for (const p of TALL) put(p[3], ...p.slice(0, 3)); B.kit(church, ...at.church, .1); B.kit(k => { k.box(66, .1, 52, 0, 0, 0, '#e2d6bd'); for (const [x, z] of [[-26, -18], [-26, -6], [-26, 6], [-26, 18], [26, -18], [26, -6], [26, 6], [26, 18]]) k.tree(x, z, .95, .1); }, ...SQUARE, 0); uv('fountain', -174, 0, E, .1, 1.1); for (const u of [-140, -132]) for (const v of [-6, 2]) uv('bench', u, v, E, .1); for (const u of [-26, -13, 13, 26]) uv('tree', u, -90, E, .02, 1); B.kit(aquarium, ...at.aquarium, .02);
  const pad = (p, w, d, c) => B.kit(k => k.box(w, .1, d, 0, -.06, 0, c), ...p, 0); pad(at.bank, 43, 33, '#d8d0c1'); pad(at.club, 100, 82, '#cfc6b4'); pad(at.aquarium, 50, 36, '#e2d6bd');
  // lots for rentals: three are built, the others wait behind a low fence. And the big site
  const plot = (p, w, d, c, post, name) => B.kit(k => { k.box(w, .12, d, 0, 0, 0, c); for (const z of [-d / 2 + .4, d / 2 - .4]) { k.box(w, .14, .14, 0, .9, z, post); for (let i = 0; i <= Math.round(w / 5); i++) k.box(.3, 1.2, .3, -w / 2 + .3 + i * (w - .6) / Math.round(w / 5), 0, z, post); } for (const x of [-w / 2 + .4, w / 2 - .4]) { k.box(.14, .14, d, x, .9, 0, post); for (let i = 0; i <= Math.round(d / 5); i++) k.box(.3, 1.2, .3, x, 0, -d / 2 + .3 + i * (d - .6) / Math.round(d / 5), post); } for (let i = 0; i < w * d / 130; i++) k.bush((rnd() - .5) * (w - 6), (rnd() - .5) * (d - 6), .4 + rnd() * .5, .1); k.box(.4, 4, .4, -4, 0, d / 2 - 3, '#5b3a24').box(.4, 4, .4, 4, 0, d / 2 - 3, '#5b3a24').box(11, 3.4, .3, 0, 2.4, d / 2 - 3, '#ffffff').sign(name, 10.4, 2.8, '#24568a', '#ffffff', 0, 4.1, d / 2 - 2.8); }, ...p, .03);
  RENT.slice(3).forEach(p => plot(p, 46, 34, '#d3b98a', '#5b7f96', 'TO BUILD')); plot(BIG, 100, 84, '#d3b98a', '#5b7f96', 'BIG SITE');
  { const near = (p, id, a, b, s = 1) => { const [x, z, ry] = p; put(id, x + a * Math.cos(ry) + b * Math.sin(ry), z - a * Math.sin(ry) + b * Math.cos(ry), ry, .1, s); }; for (const p of RENT.slice(0, 3)) pad(p, 46, 34, '#8fc26b'); near(RENT[0], 'flats', -10.5, -5); near(RENT[0], 'flats', 12, -5); near(RENT[1], 'townhouses', -9, -5, 1); near(RENT[1], 'officeShop', 13, -5); near(RENT[2], 'officeFloor', -9, -4); near(RENT[2], 'shops', 10, 4, .9); for (const p of RENT.slice(0, 3)) for (const x of [-19, -8, 3, 14, 20]) near(p, 'tree', x, 13.5, .8); }

  // ---------- the airfield: runway along the top of the picture ----------
  page(k => { k.box(1010, .1, 30, -165, -.03, -420, '#4d545c').box(420, .1, 46, -20, -.04, -368, '#6b737b').box(20, .1, 40, -190, -.035, -396, '#6b737b').box(20, .1, 40, 170, -.035, -396, '#6b737b'); for (let i = 0; i < 55; i++) k.box(9, .03, .7, -660 + i * 18, .08, -420, '#ffffff'); for (let i = 0; i < 56; i++) for (const e of [-15.6, 15.6]) k.lamp(.3, -668 + i * 18, .5, -420 + e);
    k.box(96, 7, 15, -20, .02, -318, '#f3ead6').box(99, .6, 18, -20, 7, -318, '#1d8f94').box(34, 3.6, 12, -20, 7.6, -318, '#f3ead6').box(36, .5, 14, -20, 11.2, -318, '#1d8f94'); for (let i = 0; i < 28; i++) k.win(-65.5 + i * 3.37, 1.6, -310.45, 2.4, 3.8); k.sign('PORT AVALON', 26, 2.8, '#1d8f94', '#fff6e2', -20, 9.6, -311.9).cyl(2.4, 3, 23, 46, 0, -322, '#f3ead6', 14).cyl(5, 3.6, 4, 46, 23, -322, '#33424b', 14).cyl(5.4, 5.4, .7, 46, 27, -322, '#d63d2a', 14); for (const u of [-52, -20, 12]) k.box(3.4, 3, 12, u, 3, -331, '#c9cfd1');
    k.box(96, .08, 34, -20, -.035, -283, '#6b737b'); for (let i = 0; i < 28; i++) for (const v of [-292, -276]) k.box(.2, .03, 5, -64 + i * 3.3, .05, v, '#ffffff'); });
  G.take(...U(-20, -283), 98, 36, E); for (let i = 0; i < 24; i++) if (i % 5 && i % 7) uv('sedan', -62.3 + i * 3.3, i % 2 ? -292 : -276, -E, .05, .8);
  const jet = c => { const k = new Kit(), g = new T.CylinderGeometry(1.7, 1.7, 17, 14).rotateZ(Math.PI / 2); k.add(g, 0, 3, 0, '#ffffff').add(new T.SphereGeometry(1.7, 14, 10).scale(1.7, 1, 1), 8.5, 3, 0, '#ffffff').add(new T.ConeGeometry(1.7, 6, 14).rotateZ(Math.PI / 2), -11.4, 3, 0, c); for (const e of [-1, 1]) k.at(0, 0, 0, 0, q => { const w = new T.BufferGeometry(), v = [[2.5, 0, 0], [-2.5, 0, 0], [-4.6, .6, 11], [-2.6, .6, 11]].map(([x, y, z]) => [x, y, z * e]), up = e > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2], all = [...up, ...up.slice().reverse()]; w.setAttribute('position', new T.Float32BufferAttribute(all.flatMap(i => v[i]), 3)); w.computeVertexNormals(); q.add(w, 0, 2.4, 0, '#dfe6ea').box(3, 1.2, 1.2, -.6, 1.2, e * 4.4, '#8b969e').box(2.2, .2, 4, -12, 3.6, e * 2.2, '#dfe6ea'); }); return k.slab([[-13.6, 0], [-9.4, 0], [-12.4, 5.4], [-14.4, 5.4]], .4, 0, 4, 0, c).box(3, .5, 2.5, 7.9, 3.5, 0, '#33424b').done('jet'); };
  for (const [u, c] of [[-52, '#d63d2a'], [-14, '#1d8f94'], [30, '#e9a820'], [-120, '#24568a']]) B.add(jet(c), ...U(u, -356), E + Q, .05);

  // ---------- ordinary buildings, each facing its own street ----------
  fronts(B, rnd, N, G, zone, 3);

  // ---------- trees and lamps ----------
  const seaside = (x, z, v) => { const c = N.roads.coast, [, at_] = N.near(c, x, z), p = c.at(at_, 0); return v > V(p[0], p[1])[1]; }, lamps = [], trees = trees0, ok = (x, z, w = 1.6) => G.free(x, z, w, w, 0, { road: .8, dry: 1 });
  for (const r of N.all) if (r.name !== 'ring') for (const e of [-1, 1]) for (let u = 9, i = e > 0 ? 1 : 0; u < r.len - 6; u += 11, i++) { const [x, z, t] = r.at(u, e * (r.w / 2 + 1.5)), [U0, V0] = V(x, z); if (Math.abs(U0) > 660 || N.clear(x, z) < 1.2 || !LAND.some(l => inside(l, x, z))) continue; if (r.w > 9 && i % 2 === 0) { put('lamp', x, z, t, .02); lamps.push([x, z, 9, '#ffc873']); } else if (N.clear(x, z) > 1.3 && (r.d !== 2 || r.name !== 'coast')) trees.push([x, .02, z, .72 + rnd() * .15, u]); }
  for (let u = 4, r = N.roads.coast; u < r.len - 14; u += 9) { const [x, z] = r.at(u, r.w / 2 + 6.4); if (Math.abs(V(x, z)[0]) < 660 && ok(x, z)) put('palm', x, z, u, 0, .95); }
  for (let i = 0; i < 1500; i++) { const u = -660 + rnd() * 1320, v = -320 + rnd() * 520, [x, z] = U(u, v), town_ = u > -400 && u < 286; if (N.clear(x, z) < WALKS || u < 232 && seaside(x, z, v) || town_ && rnd() < .55 || !G.free(x, z, 3.4, 3.4, 0, { dry: 3 }) || v > 90 && inside(CITY, x, z) && u < -210 || v > 118 && u > -215 && u < 300 || Math.abs(u + 20) < 130 && v < -262 || v < -330) continue; trees.push([x, 0, z, .75 + rnd() * .5, rnd() * 6]); G.take(x, z, 2.6, 2.6); }
  for (const [u, v] of [[196, 190], [204, 206], [200, 226], [212, 244], [226, 256], [284, 214], [292, 230], [272, 208], [256, 206], [214, 222]]) { const [x, z] = U(u, v); if (ok(x, z)) put('palm', x, z, u, 0, 1.1); }
  const WOODS = [[-560, -300, 60, 60], [-420, -490, 60, 110], [-150, -500, 60, 120], [150, -500, 60, 120], [520, -330, 60, 70], [640, -480, 50, 110], [-700, -20, 40, 50], [-700, -440, 50, 100], [700, 60, 40, 60], [240, -330, 24, 34], [-300, -320, 24, 40]]; for (const [cu, cv, n, s] of WOODS) for (let i = 0; i < n * 2.2; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * s, u = cu + Math.cos(a) * d * 1.5, v = cv + Math.sin(a) * d * .8, [x, z] = U(u, v); if (Math.abs(v + 420) < 24 || Math.abs(v + 368) < 30 && u > -250 && u < 210 || !G.free(x, z, 4, 4, 0, { dry: 3 })) continue; trees.push([x, 0, z, 1 + rnd() * .6, rnd() * 6]); }
  const LEAF = [tree(['#4f9a4a', '#5fae52', '#3f8a4d']), tree(['#6aa84a', '#7dbb58', '#5a9a44']), fir()]; LEAF.forEach((g, n) => spread(town, g, trees.filter((_, i) => (i % 9 === 8 ? 2 : i % 9 % 3 === 1 ? 1 : 0) === n).map(([x, y, z, s, a]) => [x, y, z, s * 1.05, Math.round(a * 2) % 4 * Q]), { cell: 220 }));
  // ---------- the harbor: moles, a lighthouse, moorings ----------
  const mole = (pts, w) => { const l = curve(pts, 6), P = winding(0, l), a = [], b = []; for (let i = 0; i <= 40; i++) { const u = P.len * i / 40; a.push(P.at(u, -w / 2).slice(0, 2)); b.unshift(P.at(u, w / 2).slice(0, 2)); } const s = [...a, ...b]; wall(town, s, -2.6, .4, '#a89d88'); lay2(town, s, .4, '#d3c8b2'); const rocks = new Kit(); for (let u = 0; u < P.len; u += 2.6) for (const e of [-1, 1]) { const [x, z] = P.at(u, e * (w / 2 + .6 + rnd())); rocks.ball(1.2 + rnd() * .9, x, -2.2, z, ['#8f897c', '#a39c8d', '#7d776b'][u % 3 | 0], 0); } B.add(rocks.done('rocks'), 0, 0, 0, 0); return P; };
  const MW = mole([[-206, 196], [-206, 250], [-172, 296], [-112, 318]], 9), ME = mole([[250, 262], [226, 306], [172, 330], [108, 334]], 9);
  B.kit(lighthouse, ...U(-112, 318), E, .4); B.kit(k => k.cyl(1.4, 1.8, 6, 0, 0, 0, '#2f8a5c', 10).cyl(1.9, 1.9, .4, 0, 6, 0, '#ffffff', 10).lamp(.8, 0, 7.2, 0), ...U(108, 334), E, .4); lamps.push([...U(108, 334), 9, '#8dffb0']);
  const C = ['#d63d2a', '#1d8f94', '#e9a820', '#2c5d8f'];
  const hull = (k, x, z, ry, c, sail) => k.at(x, -1.2, z, ry, q => { q.slab([[-3.6, 1.1], [4, 1.3], [2.9, 0], [-3.2, 0]], 2.2, 0, 0, 0, c, .08).box(2.4, .8, 1.4, -1.2, 1.1, 0, '#fff6e2'); if (sail) q.cyl(.07, .08, 8, .4, 1.1, 0, '#efe6d3', 6).box(3, .3, .3, -1.2, 2.4, 0, sail); });
  page(k => { for (const [u, v0, l] of [[-168, 166, 66], [-136, 148, 92], [-104, 130, 104], [-72, 126, 86]]) { k.box(2.6, .5, l, u, -1.2, v0 + l / 2, '#c9a676'); for (let i = 0; i < Math.floor((l - 8) / 6.4); i++) for (const e of [-1, 1]) { const v = v0 + 10 + i * 6.4; k.box(6, .4, .4, u + e * 4, -1.2, v, '#c9a676'); if ((i * 7 + Math.abs(u) + e) % 6) hull(k, u + e * 6, v + 2.6, e > 0 ? 0 : Math.PI, ['#ffffff', '#24415c', '#c4452f', '#1d8f94', '#f3ead6'][(i * 3 + Math.abs(u) + e) % 5], C[(i + (e > 0 ? 1 : 0)) % 4]); } }
    hull(k, 60, 134, 0, '#1d8f94'); hull(k, 78, 134, 0, '#c4452f', '#f2d48c'); hull(k, 98, 134, .3, '#ffffff'); hull(k, 338, 66, -1.2, '#c4452f'); hull(k, 334, 150, 1.4, '#ffffff', '#e9a3a8'); hull(k, 330, -120, 1.2, '#1d8f94'); });
  // the ferry at the landing beside the aquarium
  page(k => k.at(150, -2, 208, -1.05, q => q.slab([[-17, 2.4], [18, 2.8], [14, 0], [-16, 0]], 9, 0, 0, 0, '#24415c', .1).box(26, 3, 7.6, -2, 2.4, 0, '#ffffff').box(18, 2.6, 6.4, -3, 5.4, 0, '#ffffff').box(5, 2.2, 5, 5, 8, 0, '#ffffff').cyl(1.2, 1.4, 4, -5, 8, 0, '#d63d2a', 12).box(24, .7, 7.8, -2, 3.7, 0, '#33424b').box(16, .7, 6.6, -3, 6.6, 0, '#33424b')));
  // rails along the quay, broken where the moorings and the moles begin
  { const k = new Kit(); for (let i = 1; i < QUAY.length; i++) { const [a, b] = [QUAY[i - 1], QUAY[i]], [u, v] = V((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); if ([-168, -136, -104, -72].some(m => Math.abs(m - u) < 4 && v < 170) || v > 262 && u > 238 && u < 262) continue; const [x, z] = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], l = Math.hypot(b[0] - a[0], b[1] - a[1]); k.at(x, 0, z, Math.atan2(a[1] - b[1], b[0] - a[0]), q => q.box(l + .1, .14, .16, 0, 1.1, -.5, '#fff6e2').box(l + .1, .1, .1, 0, .6, -.5, '#fff6e2').box(.24, 1.3, .24, 0, 0, -.5, '#fff6e2')); } B.add(k.done('rails'), 0, 0, 0, 0); }
  // the fish market, where the avenue meets the water
  page(k => { const S = ['#d63d2a', '#ffffff', '#1d8f94', '#e9a820', '#2f5d46']; for (let i = 0; i < 9; i++) { const u = -22 + (i % 5) * 14 + (i > 4 ? 7 : 0), v = i > 4 ? 128 : 113; k.box(6.4, 1.1, 3.2, u, 0, v, '#b48a5e').box(6, .5, 2.8, u, 1.1, v, ['#c9d8e0', '#e89a5c', '#8fc26b', '#d9775f'][i % 4]); for (const a of [-3, 3]) for (const b of [-2, 2]) k.box(.2, 3.4, .2, u + a, 0, v + b, '#7a5a3a'); k.gable(7.6, 5.4, 1.5, u, 3.3, v, S[i % 5]); } });
  { const r = N.roads.coast; for (let u = 40, i = 0; u < r.len - 40; u += 17, i++) { const [x, z, t] = r.at(u, r.w / 2 + 9.5), [U0] = V(x, z); if (Math.abs(U0) > 640 || U0 > 215) continue; if (i % 3 === 1 && Math.abs(U0 - 5) > 60) B.kit(k => k.box(4, 2.9, 3, 0, 0, 0, ['#fff6e2', '#8fc7cf', '#f2d48c'][i % 9 / 3 | 0]).box(5, .3, 4.4, 0, 2.9, .4, C[i % 4]).box(3, 1.2, .1, 0, 1.1, 1.52, '#33424b').parasol(4.4, 1, C[(i + 1) % 4], 0), x, z, t, 0); else put('bench', x, z, t); } }
  // ---------- the beach, the huts, the pier and the big wheel ----------
  const HUT = ['#e9a3a8', '#8fc7cf', '#f2d48c', '#a9cf9a', '#c9b2dd'], shore = new Kit(), PU = -404; let n = 0;
  for (let u = -236; u > -640; u -= 7.4) { const top = sandTop(u); for (const [o, s] of [[16, 1], [27, 0]]) { const U1 = u + rnd() * 3, V1 = top + o + rnd() * 4; if (Math.abs(U1 - PU) < 10 || !inside(CITY, ...U(U1, V1 + 6)) || s === 0 && rnd() < .35) continue; const [x, z] = U(U1, V1); shore.at(x, 0, z, E, q => q.parasol(0, 0, C[n++ % 4], .02).lounger(1.7, .6, .02).lounger(-1.7, .6, .02)); } }
  for (let i = 0; i < 16; i++) { const u = -262 - i * 6.2, [x, z] = U(u, sandTop(u) + 5.2); shore.at(x, 0, z, E - Math.atan(sandTop(u + 3) - sandTop(u - 3)) / 6, q => q.box(4.6, 3, 3.6, 0, 0, 0, HUT[i % 5]).box(1.3, 2.1, .1, 0, 0, 1.82, '#ffffff').gable(5.2, 4.4, 1.9, 0, 3, 0, '#ffffff')); }
  B.add(shore.done('shore'), 0, 0, 0, 0);
  page(k => { k.box(12, .8, 96, PU, -.1, 216, '#b48a5e').box(56, .8, 36, PU, -.1, 280, '#b48a5e'); for (const e of [-5.8, 5.8]) { k.box(.16, 1, 90, PU + e, .7, 214, '#ffffff'); for (let i = 0; i < 9; i++) k.box(.7, 4, .7, PU + e, -4, 174 + i * 10, '#7a5a3a').cyl(.08, .1, 3, PU + e, .7, 174 + i * 10, '#2c363d', 6).lamp(.34, PU + e, 3.9, 174 + i * 10); } for (let i = 0; i < 6; i++) for (const v of [264, 296]) k.box(.7, 4, .7, PU - 24 + i * 9.6, -4, v, '#7a5a3a'); for (const [u, v, c] of [[-22, 270, 0], [-12, 270, 1], [12, 270, 2], [22, 270, 3]]) k.at(PU + u, .7, v, 0, q => q.box(7, 3, 5, 0, 0, 0, '#fff6e2').hip(8.4, 6.4, 2.4, 2, 0, 3, 0, C[c]).box(5, 1.2, .1, 0, 1, 2.55, '#33424b')); k.sign('AVALON PIER', 11, 1.8, '#d63d2a', '#fff6e2', PU, 6.2, 170).box(.6, 6, .6, PU - 5.6, .1, 170, '#1d8f94').box(.6, 6, .6, PU + 5.6, .1, 170, '#1d8f94'); });
  B.done(); G.taken.length = taken;

  // ---------- things that move: the big wheel, boats and planes ----------
  const group = new T.Group(); scene.add(group); const wheel = new T.Group(), spokes = new Kit(), base = new Kit(), H = 23, fair = new T.Group(); fair.position.set(...[U(PU, 284)[0], 0, U(PU, 284)[1]]); fair.rotation.y = E; group.add(fair);
  for (let i = 0; i < 24; i++) { const t = i * Math.PI / 12; for (const e of [-1.5, 1.5]) spokes.b.push(...(() => { const k = new Kit(); k.box(.45, 5.4, .45, 0, 17.6, e, '#ffffff'); const g = k.b[0]; g.translate(0, -20.3, 0); g.rotateZ(Math.PI / 2); g.translate(0, 20.3, 0); g.rotateZ(t); return [g]; })()); if (i % 2 === 0) for (const e of [-1.5, 1.5]) { const k = new Kit(); k.box(.28, 20.3, .28, 0, 0, e, '#dfe6ea'); k.b[0].rotateZ(t); spokes.b.push(k.b[0]); } const l = new Kit(); l.lamp(.42, Math.sin(t) * 20.3, Math.cos(t) * 20.3, 1.9); spokes.l.push(...l.l); }
  spokes.add(new T.CylinderGeometry(1.6, 1.6, 4.4, 16).rotateX(Math.PI / 2), 0, 0, 0, '#d63d2a'); wheel.add(spokes.done('wheel')); for (const e of [-3, 3]) for (const x of [-9, 9]) { base.box(1, H + 1, 1, 0, 0, 0, '#1d8f94'); const g = base.b[base.b.length - 1]; g.translate(0, -(H + 1), 0); g.rotateZ(Math.atan2(x, H)); g.translate(0, H + 1.6, e); } base.box(24, .8, 9, 0, .6, 0, '#efe6d3');
  const stand = base.done('stand'); stand.position.y = .2; fair.add(stand); wheel.position.y = H + 1.6; fair.add(wheel);
  const L = (u, v, r, c, y) => [...U(u, v), r, c, y]; lamps.push(L(0, -55, 16, '#ffd9a0'), L(0, -104, 16, '#ffd9a0'), L(262, 258, 16, '#7fd6e8'), L(PU, 284, 27, '#ff9d6b', 1), L(-112, 318, 16, '#ffe6a6', .6), L(5, 122, 24, '#ffb56b')); for (let i = 0; i < 9; i++) lamps.push(L(PU, 174 + i * 10, 9, '#ffd08a', 1)); const lights = pools(town, lamps, .62);
  const rim = neon(wheel, k => { for (let i = 0; i < 48; i++) { const t = i * Math.PI / 24; for (const e of [-1.8, 1.8]) k.ball(.5, Math.sin(t) * 20.4, Math.cos(t) * 20.4, e, ['#ffd45c', '#ff6b57', '#59d6d6', '#ff8fc0'][i >> 2 & 3], 0); } for (let i = 0; i < 12; i++) for (let j = 1; j < 6; j++) { const t = i * Math.PI / 6; k.ball(.3, Math.sin(t) * j * 3.3, Math.cos(t) * j * 3.3, 1.9, '#fff0c0', 0); } }, 0);
  const cabs = Array.from({ length: 12 }, (_, i) => { const k = new Kit(); k.cyl(1.5, 1.3, 2, 0, -3, 0, C[i % 4], 10).cyl(1.7, 1.7, .3, 0, -.6, 0, '#ffffff', 10).box(.14, 1.8, .14, 1.2, -1.4, 0, '#ffffff').box(.14, 1.8, .14, -1.2, -1.4, 0, '#ffffff'); const g = k.done('cab'); fair.add(g); return g; });
  const boats = [[-300, 380, 2], [40, 400, -1.6], [20, 250, 1.4], [440, 300, 1.8], [-520, 260, 1.5]].map(([x, z, v], i) => { const k = new Kit(); k.slab([[-6, 1.6], [6.4, 1.9], [4.6, 0], [-5.4, 0]], 3.4, 0, 0, 0, i === 2 ? '#24415c' : '#ffffff', .1).box(4, 1.2, 2.2, -2, 1.7, 0, i === 2 ? '#ffffff' : '#c4452f').cyl(.12, .12, 11, .6, 1.6, 0, '#7a5a3a', 6).slab([[1, 0], [5.4, 0], [1, 9]], .1, 0, 3, 0, '#fff8e8').slab([[.2, 0], [-4.4, 0], [.2, 8]].reverse(), .1, 0, 3, 0, ['#f3ead6', '#e9a820', '#f3ead6', '#d63d2a', '#1d8f94'][i]); const g = k.done('boat'); g.userData = { v, x, z }; group.add(g); return g; });
  const plane = jet('#d63d2a'); plane.rotation.order = 'YXZ'; group.add(plane); let flight = calm ? .06 : .3;
  return { group, curb: drawn.curb, move(clock, dt) {
    const t = clock * .09; wheel.rotation.z = -t; cabs.forEach((c, i) => { const a = t + i * Math.PI / 6; c.position.set(Math.sin(a) * 20.3, H + 1.6 + Math.cos(a) * 20.3, 0); });
    for (const b of boats) { const u = b.userData, s = Math.sin(clock * u.v * .02), [x, z] = U(u.x + s * 46, u.z); b.position.set(x, -3.2 + Math.sin(clock + u.x) * .2, z); b.rotation.y = E + (Math.cos(clock * u.v * .02) * u.v > 0 ? 0 : Math.PI); }
    flight = (flight + dt * .02) % 1; const u = mix(-420, 620, ease(0, 1, flight)), up = Math.max(0, u + 20), [x, z] = U(u, -420); plane.position.set(x, .1 + up * .2, z); plane.rotation.set(0, E, clamp(up / 60, 0, 1) * .2); plane.visible = flight < .86;
  }, mood({ night }) { lights.visible = !!night; rim.power(night ? 1.35 : 0); sea.material.color.set(night ? '#1d4a72' : '#2f93b5'); for (const s of shoal) s.material.color.set(night ? '#27607f' : '#49b3c6'); } };
}
const WALKS = 5, sandTop = u => u > -330 ? 165 : u > -430 ? 142 + (u + 430) * .23 : u > -520 ? 112 + (u + 520) * .333 : 98 + (u + 640) * .117;
// shallow water: a strip along a line, just under the surface
const track = (P, w) => { const a = [], b = []; const n = Math.ceil(P.len / 9); for (let i = 0; i <= n; i++) { a.push(P.at(P.len * i / n, -w / 2)); b.push(P.at(P.len * i / n, w / 2)); } const p = []; for (let i = 0; i < n; i++) for (const q of [a[i], b[i], b[i + 1], a[i], b[i + 1], a[i + 1]]) p.push(q[0], -2.45, q[1]); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3)); return g; };
const lay3 = (town, g) => { const m = new T.Mesh(g, new T.MeshStandardMaterial({ color: '#49b3c6', roughness: .95, side: T.DoubleSide })); town.add(m); return m; };

// ---------- buildings only this town has ----------
function lighthouse(k) { k.cyl(5, 5.6, 1.4, 0, 0, 0, '#c9bda6', 16); const c = ['#ffffff', '#d63d2a']; for (let i = 0; i < 5; i++) k.cyl(2.5 - i * .24, 2.74 - i * .24, 4, 0, 1.4 + i * 4, 0, c[i % 2], 16); k.cyl(2.6, 2.2, .7, 0, 21.4, 0, '#2c363d', 16).cyl(1.3, 1.3, 2.4, 0, 22.1, 0, '#6fa3b8', 12).cone(1.9, 1.8, 0, 24.5, 0, '#d63d2a', 14).lamp(1, 0, 23.3, 0).box(5, 3, 4, 5.4, 0, 0, '#ffffff').gable(5.6, 4.6, 1.8, 5.4, 3, 0, '#b5533a').pane(5.4, 1.8, 2.04, 1.4, 1.4); }
function church(k) { const S = '#d9c9a8', R = '#5a6570'; k.box(11, 8, 22, 1, 0, -5, S).gable(12.4, 23, 6.4, 1, 8, -5, R); k.box(7, 19, 7, 1, 0, 9, S).box(7.8, .8, 7.8, 1, 19, 9, '#f3ead6').taper(7, 7, 15, .2, .2, 1, 19.8, 9, R).finial(1, 34.6, 9); for (const e of [0, Q, -Q]) k.at(1, 0, 9, e, q => q.arch(0, 13, 3.52, 1.8, 2.6)); k.door(1, .2, 12.52, '#6d3f25'); for (const e of [-1, 1]) k.at(1, 0, -5, e * Q, q => { for (let i = 0; i < 5; i++) { q.arch((i - 2) * 4, 2, 5.52, 1.5, 2.8); q.box(.8, 6.6, 1, (i - 2) * 4 + 2, 0, 5.7, '#c7b691'); } }); }
// the city's own project (#447): a small aquarium, its roof a row of waves
function aquarium(k) {
  const W = '#f7f3ea', wave = (w, h, d, x, y, z, c) => k.slab(Array.from({ length: 17 }, (_, i) => [-w / 2 + w * i / 16, h * Math.sin(Math.PI * i / 16) ** .8]).concat([[w / 2 - .7, 0], ...Array.from({ length: 15 }, (_, i) => [w / 2 - .7 - (w - 1.4) * (i + 1) / 16, (h - .9) * Math.sin(Math.PI * (i + 1) / 16) ** .8]), [-w / 2 + .7, 0]]), d, x, y, z, c);
  k.box(46, .3, 32, 0, 0, 0, '#d8d0c1').box(40, 5, 17, 0, .3, -5, '#2f7f96'); for (let i = 0; i < 13; i++) k.box(.35, 5, .3, -19.4 + i * 3.23, .3, 3.6, W).pane(-17.8 + i * 3.23, 2.8, 3.62, 2.5, 4);
  for (const [w, h, d, x, z, c] of [[18, 10, 18, -12, -5, '#ffffff'], [20, 14, 19, 3, -5, '#e8f4f6'], [14, 8.4, 18, 16, -5, '#ffffff']]) { wave(w, h, d, x, 5, z, c); k.slab(Array.from({ length: 13 }, (_, i) => [(-w / 2 + .8 + (w - 1.6) * i / 12), (h - 1) * Math.sin(Math.PI * i / 12) ** .8]), d - 1.4, x, 5, z, '#58b4cb'); for (let i = 1; i < 5; i++) k.pane(x - w / 2 + w * i / 5, 5 + h * .3, z + d / 2 - .6, w / 7, h * .36); }
  k.sign('AQUARIUM', 17, 2.4, '#175d78', '#ffffff', 3, 6.3, 4.8).cyl(6, 6, 1, -14, .3, 10, W, 24).cyl(5.3, 5.3, .1, -14, 1.3, 10, '#3fb3d0', 24); // the seal pool out front
  k.at(-14, 1.2, 10, .4, q => q.slab([[-.7, 0], [.7, 0], [.5, 3.2], [3.2, 5.6], [.7, 5], [0, 4.4], [-.7, 5], [-3.2, 5.6], [-.5, 3.2]], .7, 0, 0, 0, '#24568a')); // a whale's tail
  for (const x of [-4, 1, 6]) k.box(.2, 6, .2, x + 4, .3, 13, '#ffffff').box(1.8, 3, .08, x + 5, 3, 13, ['#e9a820', '#d63d2a', '#1d8f94'][(x + 4) / 5]); k.lamp(.4, -5, 4, 13).lamp(.4, 19, 4, 13).tree(20, 12, .9, .3).tree(-21, 13, .8, .3);
}
