// Pine Summit's scenery: the mountain, the ski slope and its lift, the village square, the rink and the lake.
import { T, Kit, mergeGeometries, mix, ease, rough, COL, ROW, WEST, make, mats } from '../tools.js';

// The other way round: Slopeside sits under the mountain and Highway Exit by the road
export const city = {
  order: [2, 1, 0], styles: [['starter', 'alpine', 'starter'], ['alpine', 'old', 'city', 'alpine'], ['alpine', 'old', 'alpine', 'modern']], chateau: true,
  snow: q => q === 0 || q === 3, main: { 5: [-520, 420] }, cold: true, lim: { z: [-230, 190] }, open: 2, dist: { 2: 0 },
  spots: b => ({ bank: [b(1)[0] - 14, b(1)[1], 27], hall: [WEST - 21, ROW(2), 30], deals: [WEST + 14, ROW(1) - 8, 17], chalet: [WEST, ROW(0), 21] }),
  gifts: b => ({ school: [b(0)[0] + 18, b(0)[1]], library: [b(1)[0] + 15, b(1)[1]], wing: [b(2)[0] + 15, b(2)[1]] }),
  build
};
const PEAK = [[-330, -470, 215, 250], [-120, -560, 265, 270], [110, -520, 235, 240], [330, -450, 190, 230], [-520, -260, 220, 250], [-560, 20, 185, 230], [-470, 260, 120, 200], [560, -330, 170, 220], [-250, -330, 110, 150], [215, -330, 105, 130]];
const RUN = { x: 34, z: -166, half: 52, long: 230, up: .46 }; // the ski run climbs away from the town
export function ground(x, z) { // height of the land at any point
  const dx = Math.max(0, -238 - x), dz = Math.max(0, -164 - z), far = Math.hypot(dx, dz), d = Math.max(far, Math.max(0, x - 250) * .5); let h = 0;
  for (const [px, pz, up, r] of PEAK) h = Math.max(h, up * (1 - Math.hypot(x - px, z - pz) / r)); h = Math.max(0, h + rough(x, z) * 11) * ease(0, 130, d) + ease(6, 90, far) * 10;
  const run = Math.max(0, RUN.z - z), k = ease(RUN.half + 34, RUN.half, Math.abs(x - RUN.x)) * ease(0, 8, run) * ease(RUN.long + 70, RUN.long, run); h = mix(h, Math.min(run, RUN.long) * RUN.up, k);
  return z > 180 ? -Math.max(0, z - 184 + 7 * Math.sin(x * .021)) * .16 : h;
}

function build({ town, scene, slab, streets, bag, seeded, block }) {
  const still = bag(110), kept = {}, put = (id, x, z, ry = 0, y = .2) => still.add(kept[id] = kept[id] || make(id), x, z, ry, y), again = put;
  const curb = streets();
  // ---------- land ----------
  const nx = 104, nz = 82, X = i => -720 + i * 14, Z = j => -700 + j * 14, P = [], warm = [], cold = [], c = new T.Color(), tone = (list, hex, k) => { c.set(hex); for (let i = 0; i < 3; i++) list.push(c.r * k, c.g * k, c.b * k); };
  const tri = (a, b, d) => { const h = (a[1] + b[1] + d[1]) / 3, x = (a[0] + b[0] + d[0]) / 3, z = (a[2] + b[2] + d[2]) / 3, steep = Math.max(a[1], b[1], d[1]) - Math.min(a[1], b[1], d[1]), k = .95 + .05 * rough(x * 3, z * 3), run = Math.abs(x - RUN.x) < RUN.half && z < RUN.z && z > RUN.z - RUN.long; P.push(...a, ...b, ...d);
    const rock = h > 52 && steep > 13 && !run; tone(warm, h > 128 ? '#eef4f7' : rock ? '#8f938e' : h < -.2 ? '#cdbf98' : run ? '#93c06c' : h > 60 ? '#6f9a5c' : '#86b566', k); tone(cold, rock && steep > 17 ? '#8d98a3' : '#dbe6ee', k); };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const q = (a, b) => { const x = X(a), z = Z(b); return [x, ground(x, z) - .12, z]; }, a = q(i, j), b = q(i, j + 1), d = q(i + 1, j + 1), e = q(i + 1, j); tri(a, b, d); tri(a, d, e); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.computeVertexNormals(); const dress = [new T.Float32BufferAttribute(warm, 3), new T.Float32BufferAttribute(cold, 3)]; g.setAttribute('color', dress[0]);
  const land = new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .96 })); land.receiveShadow = true; town.add(land);
  const lake = slab(1500, 500, 0, 440, '#3b9dbb', -1.3, .2), road = slab(1440, 17, 0, ROW(5) + 25.5, '#5a6068', .02), ice = slab(58, 31, WEST - 6, ROW(4) + 24, '#7fae62', .5, .3);

  // ---------- town ----------
  put('chalet', WEST, ROW(0));
  again('flats', WEST - 21, ROW(1) - 6); again('shops', WEST + 14, ROW(1) - 8); again('townhouses', WEST + 10, ROW(1) + 10); put('clockHall', WEST - 21, ROW(2)); again('townhouses', WEST - 20, ROW(3) - 8); again('cafe', WEST + 14, ROW(3) - 7); again('shops', WEST - 18, ROW(3) + 10); again('bench', WEST + 20, ROW(3) + 10);
  put('gas', block(0)[0] - 21, block(0)[1] + 6); again('flats', block(0)[0] - 20, block(0)[1] - 9); put('bank', block(1)[0] - 14, block(1)[1]); again('shops', block(2)[0] - 20, block(2)[1] - 8); again('cafe', block(2)[0] - 21, block(2)[1] + 8);
  for (let r = 0; r < 6; r++) for (const x of COL) again('lamp', x + 36, ROW(r) + 18.4); again('busstop', 4, ROW(1) + 33, Math.PI); again('busstop', 60, ROW(3) + 33, Math.PI);
  // the big tree on the square, with lights at night
  { const k = new Kit(), at = [WEST + 17, ROW(2)]; k.cyl(6, 6.4, .7, 0, 0, 0, '#9a968c', 20).pine(0, 0, 3.1, .5); for (let i = 0; i < 46; i++) { const u = i / 46, a = i * 2.4, r = 5.6 * (1 - u) + .3; k.lamp(.42, Math.cos(a) * (r + .5), 3.6 + u * 14.6, Math.sin(a) * (r + .5)); } k.lamp(.8, 0, 20.4, 0); const m = k.done('bigtree'); still.add(m, at[0], at[1]); for (const s of [-1, 1]) again('bench', at[0] - 1, at[1] + s * 11, s < 0 ? 0 : Math.PI); }
  { const k = new Kit(); for (const [w, d, x, z] of [[62, 1, 0, 17], [62, 1, 0, -17], [1, 34, 31, 0], [1, 34, -31, 0]]) k.box(w, 1.3, d, x, 0, z, '#ffffff').box(w, .25, d, x, 1.3, z, '#c4452f'); for (const x of [-31, 31]) for (const z of [-17, 17]) k.cyl(.2, .3, 9, x, 0, z, '#2c363d', 8).lamp(.7, x, 9.3, z); k.box(15, 4, 7, 0, 0, -23, '#8a5630').gable(8.6, 17, 3.4, 0, 0, 0, '#3d5a4c'); const g = k.b[k.b.length - 1]; g.rotateY(Math.PI / 2); g.translate(0, 4, -23); for (const x of [-5, 0, 5]) k.win(x, 1.2, -19.45, 2, 1.7); const m = k.done('rink'); m.position.set(WEST - 6, .4, ROW(4) + 24); town.add(m); }
  // cabins and trees on the lower slopes, clear of the run
  for (const [x, z, a] of [[-150, -196, .3], [-108, -216, -.2], [-196, -222, .5], [-66, -204, .1], [138, -200, -.4], [168, -228, .2]]) { const y = ground(x, z); still.add(kept.chalet, x, z, a, y - .4, .62); }
  { const list = []; const free = (x, z) => !(Math.abs(x - RUN.x) < RUN.half + 5 && z > RUN.z - RUN.long - 8 && z < RUN.z + 4) && ![[-150, -196], [-108, -216], [-196, -222], [-66, -204], [138, -200], [168, -228]].some(a => Math.hypot(a[0] - x, a[1] - z) < 15);
    for (let i = 0; i < 900 && list.length < 400; i++) { const x = -420 + seeded() * 700, z = -420 + seeded() * 590, y = ground(x, z); if (y > 95 || z > -172 && x > -246 && x < 148 || z > ROW(5) + 12 && z < ROW(5) + 39 || !free(x, z)) continue; list.push([x, y - .4, z, 1 + seeded() * .9]); }
    for (let i = 0; i < 26; i++) { const x = -236 + i * 15 + seeded() * 6; list.push([x, .1, ROW(5) + 39 + seeded() * 3, .8 + seeded() * .5]); }
    const fir = new Kit().cyl(.2, .26, 1.4, 0, 0, 0, '#6b4a30', 5); for (let i = 0; i < 3; i++) fir.cone(2.1 - i * .55, 2.7, 0, 1 + i * 1.6, 0, i % 2 ? '#2f7350' : '#286546', 7); const b = fir.done('p').getObjectByName('body').geometry, one = new T.Object3D(); // merged by area, so the ones off screen are skipped
    const parts = new Map(); for (const [x, y, z, s] of list) { one.position.set(x, y, z); one.rotation.y = seeded() * 6; one.scale.setScalar(s); one.updateMatrix(); const k = Math.floor(x / 180) + ',' + Math.floor(z / 180); if (!parts.has(k)) parts.set(k, []); parts.get(k).push(b.clone().applyMatrix4(one.matrix)); }
    for (const p of parts.values()) { const m = new T.Mesh(mergeGeometries(p), mats.body); m.castShadow = m.receiveShadow = true; town.add(m); } }
  for (const x of [12, 23]) again('pine', block(2)[0] - 21 + x, block(2)[1] + 14);
  still.done();

  // ---------- the lift ----------
  const A = [-4, -172], B = [-4, RUN.z - RUN.long + 14], along = k => { const z = mix(A[1], B[1], k); return [A[0], ground(A[0], z) + 9 + 5 * Math.sin(k * Math.PI), z]; };
  { const k = new Kit(); for (const [[x, z], turn] of [[A, 0], [B, 1]]) { const y = ground(x, z) - .6; k.at(x, y, z + (turn ? -7 : 5), 0, q => { q.box(13, 5, 12, 0, 0, 0, '#8a5630').box(13.3, 1.4, 12.3, 0, 0, 0, '#9a968c').box(12, 5.6, .4, 0, 5, turn ? 5.6 : -5.6, '#5e3a22').slab([[-9, 0], [0, 4.6], [9, 0], [9, .8], [0, 5.5], [-9, .8]], 16, 0, 10, 0, '#3d5a4c').box(11, 5, 11, 0, 5, 0, '#a86f43'); for (const x of [-3.4, 0, 3.4]) q.win(x, 1.6, 6.05, 1.8, 2); if (!turn) q.sign('SKI LIFT', 8, 1.3, '#c4452f', '#ffffff', 0, 6.6, 5.6); }); }
    for (const u of [.2, .4, .6, .8]) { const [x, y, z] = along(u), f = ground(x, z); k.cyl(.3, .5, y - f + 1, x, f - .5, z, '#55606a', 8).box(8, .4, .5, x, y + .3, z, '#55606a'); }
    for (const s of [-3.4, 3.4]) for (let i = 0; i < 24; i++) { const a = along(i / 24), b = along((i + 1) / 24), l = Math.hypot(b[1] - a[1], b[2] - a[2]), g = new T.BoxGeometry(.14, .14, l); g.rotateX(Math.atan2(b[1] - a[1], a[2] - b[2])); k.add(g, a[0] + s, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, '#2c363d'); } town.add(k.done('lift')); }
  const group = new T.Group(); scene.add(group);
  const kit = f => { const k = new Kit(); f(k); return k.done('x').getObjectByName('body'); }, many = (body, n) => { const m = new T.InstancedMesh(body.geometry, body.material, n); m.frustumCulled = false; group.add(m); return m; };
  const cabin = many(kit(k => k.box(.14, 2.4, .14, 0, -2.4, 0, '#2c363d').box(2.5, 2.4, 3, 0, -5, 0, '#c4452f').box(2.6, .9, 3.1, 0, -4, 0, '#cfe9ee').box(2.7, .25, 3.2, 0, -2.7, 0, '#ffffff')), 12);
  const coat = (c, gear) => kit(k => { k.box(.44, .8, .3, 0, .12, 0, '#24303a').cyl(.26, .34, .75, 0, .8, 0, c, 8).ball(.24, 0, 1.76, 0, '#f0c9a4', 1).ball(.26, 0, 1.88, -.03, '#24415c', 1); if (gear) k.box(.13, .06, 2.2, -.2, 0, .1, '#e9a820').box(.13, .06, 2.2, .2, 0, .1, '#e9a820'); });
  const RED = '#d63d2a', BLUE = '#2c5d8f', riders = [RED, BLUE].map(c => many(coat(c, 1), 9)), skaters = [RED, '#1d8f94'].map(c => many(coat(c), 6)), sheep = many(kit(k => k.ball(.95, 0, 1.1, 0, '#f7f3ea', 1).ball(.7, .7, 1.15, 0, '#f7f3ea', 1).ball(.36, 1.45, 1.4, 0, '#2c2a28', 1).box(.9, .6, .5, .2, 0, 0, '#2c2a28')), 9);
  const run = Array.from({ length: 18 }, () => [seeded(), seeded() * 6, .035 + seeded() * .03, (seeded() - .5) * 60]), flock = Array.from({ length: 9 }, () => [RUN.x - 30 + seeded() * 64, RUN.z - 24 - seeded() * 90, seeded() * 6]);
  const fall = (() => { const n = 260, g = new T.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(seeded() - .5) * 300, seeded() * 130, (seeded() - .5) * 300], i * 3); g.setAttribute('position', new T.BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({ color: '#ffffff', size: 4, sizeAttenuation: false, transparent: true, opacity: .9, depthWrite: false })); p.frustumCulled = false; group.add(p); return p; })();

  const O = new T.Object3D(); let snowy = false;
  const set = (m, i, x, y, z, ry, k = 1.5) => { O.position.set(x, y, z); O.rotation.set(0, ry, 0); O.scale.setScalar(k); O.updateMatrix(); m.setMatrixAt(i, O.matrix); };
  function move(t, dt, tx, tz) {
    for (let i = 0; i < 12; i++) { const u = (i / 12 + t * .012) % 1, up = u < .5, [x, y, z] = along(up ? u * 2 : 2 - u * 2); set(cabin, i, x + (up ? 3.4 : -3.4), y, z, 0, 1.15); } cabin.instanceMatrix.needsUpdate = true;
    if (!snowy) return; run.forEach(([k, a, v, off], i) => { const u = (k + t * v) % 1, z = RUN.z - 6 - (1 - u) * (RUN.long - 24), w = u * 26 + a, x = RUN.x + 14 + off * .45 + Math.sin(w) * 9; set(riders[i % 2], i >> 1, x, ground(x, z), z, Math.cos(w) * .9, 1.7); }); for (const m of riders) m.instanceMatrix.needsUpdate = true;
    for (let i = 0; i < 12; i++) { const a = t * (.28 + i % 3 * .07) + i * 1.9, r = .45 + (i % 4) * .17; set(skaters[i % 2], i >> 1, WEST - 6 + Math.cos(a) * 26 * r, .5, ROW(4) + 24 + Math.sin(a) * 13 * r, -a, 1.5); } for (const m of skaters) m.instanceMatrix.needsUpdate = true;
    fall.position.set(tx, 0, tz); const p = fall.geometry.attributes.position; for (let i = 0; i < p.count; i++) { let y = p.getY(i) - dt * (7 + i % 5); if (y < 0) y += 130; p.setY(i, y); } p.needsUpdate = true;
  }
  flock.forEach(([x, z, a], i) => set(sheep, i, x, ground(x, z), z, a, 1.5));
  return { group, curb, move, mood({ snow, night, calm }) { snowy = snow; g.setAttribute('color', dress[snow ? 1 : 0]); ice.material.color.set(snow ? '#c4e4f0' : '#c2764e'); lake.material.color.set(snow ? night ? '#6f93b5' : '#b9d9e6' : night ? '#1d4a72' : '#3b9dbb'); road.material.color.set('#5a6068'); for (const m of [...riders, ...skaters]) m.visible = snow; fall.visible = snow && !calm; sheep.visible = !snow; } };
}
