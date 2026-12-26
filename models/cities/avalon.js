// Port Avalon: a harbor town. Streets run on the same two lines as everywhere, but no two blocks are alike: a boat basin cuts in from the sea,
// a canal bends around the old quay, and streets stop where something is in the way. x runs down to the right of the screen, z down to the left.
import { T, Kit, make, mix, ease, clamp, neon, pools, random, south, east, traffic, islands, blocksOf, paint, homes, along, dressed, rail, bridge, lay, rect, grow, round } from '../tools.js';

const Q = Math.PI / 2;
const BLOCKS = [[-306, -166, -257, -122], [-244, -166, -150, -122], [-137, -166, -43, -122], [-23, -166, 71, -122], [84, -166, 172, -122], [185, -166, 300, -122],
  [-306, -102, -150, 11], [-137, -102, -43, -46], [-137, -33, -43, 11], [-98, 24, -43, 112], [-98, 125, -4, 169],
  [-23, -102, 71, -58], [-23, -45, 71, -1], [-23, 12, 21, 112], [9, 125, 21, 169], [34, 12, 100, 46],
  [84, -102, 178, -58], [84, -45, 178, -1], [191, -102, 298, -58], [191, -45, 298, -1], [113, 12, 157, 100], [170, 12, 222, 100], [113, 113, 207, 157],
  [-306, 58, -207, 146], [-194, 58, -150, 146]];
const STREETS = [[-306, -112, 300, -112, 20, 0], [-306, 17.5, -43, 17.5, 13, 1], [-137, -39.5, -43, -39.5, 13, 0], [-23, -51.5, 298, -51.5, 13, 1], [-23, 5.5, 300, 5.5, 13, 1], [-98, 118.5, 20, 118.5, 13, 2], [-98, 175.5, 30, 175.5, 13, 2], [34, 52, 100, 52, 12, 2], [113, 106.5, 222, 106.5, 13, 2], [113, 163.5, 222, 163.5, 13, 2], [-300, 52.8, -140, 52.8, 9],
  [-143.5, -102, -143.5, 11, 13, 0], [-250.5, -166, -250.5, -122, 13], [-33, -102, -33, 112, 20, 1], [-33, -172, -33, -122, 20], [-104.5, 24, -104.5, 180, 13, 2], [27.5, 12, 27.5, 180, 13, 2], [77.5, -166, 77.5, -122, 13], [77.5, -102, 77.5, -1, 13, 1], [106.5, 12, 106.5, 164, 13, 2], [178.5, -166, 178.5, -122, 13], [184.5, -102, 184.5, -1, 13, 1], [163.5, 12, 163.5, 100, 13, 2], [-200.5, 58, -200.5, 146, 13], [-143.5, 58, -143.5, 152, 12]];
const plan = {
  lots: [ // by street: Airport Road, Downtown, Waterfront
    [south(-137, -166), south(-244, -166), east(-194, -102), south(-137, -90), south(-23, -166)],
    [south(-23, -45), south(84, -45), east(-87, 24), south(-137, -33), south(84, -102)],
    [south(-98, 125), east(113, 12), south(113, 113), east(-23, 18), east(-194, 58)]],
  hq: [49, -80, 0], view: [[-60, -120], [20, -20], [20, 110]], blocks: BLOCKS, streets: STREETS, ...traffic(BLOCKS, STREETS)
};
export const city = {
  order: [0, 1, 2], styles: [['starter', 'modern', 'city'], ['city', 'modern', 'old', 'starter'], ['resort', 'old', 'resort', 'modern']], plan,
  open: [16, 46, 250], lim: { x: [-250, 260], z: [-190, 262] },
  spots: () => ({ bank: [212, -81, 27], club: [-254, 92, 22], hall: [2, -80, 44], exchange: [260, -80, 53], auction: [57, 28, 24], deals: [89, 30, 17], home: [-220, -64, 19] }),
  gifts: () => ({ school: [210, -23, 0], library: [250, -23, 0], wing: [192, 34, 0] }),
  build
};
// the shore, clockwise from the far right. Corners are square, like a quay
const SHORE = [[900, -900], [900, -260], [312, -260], [312, 12], [236, 12], [236, 196], [100, 196], [100, 58], [34, 58], [34, 208], [-111, 208], [-111, 24], [-900, 24], [-900, -900]], REST = [[84, 232], [172, 232], [172, 293], [84, 293]], ISLE = [[-900, 48], [-137, 48], [-137, 158], [-320, 158], [-320, 196], [-900, 196]];

function build({ town, scene, slab, bag, calm }) {
  const B = bag(120), rnd = random(41), kept = {}, put = (id, x, z, ry = 0, y = .15, s = 1) => B.add(kept[id] = kept[id] || make(id), x, z, ry, y, s);
  const sea = slab(2600, 2600, 0, 0, '#2f93b5', -2.6, .3), shoal = [...islands(town, [SHORE, ISLE]), ...islands(town, [REST], { road: '#d3c8b2' })]; lay(town, round(grow(REST, -1.4), 8), .09, '#9dbb6c'); // the last one is for the landmark, see landmarks.js
  for (const p of [[[-900, -900], [900, -900], [900, -262], [312, -262], [312, -172], [-312, -172], [-312, 24], [-900, 24]], [[-900, 48], [-312, 48], [-312, 158], [-320, 158], [-320, 196], [-900, 196]]]) lay(town, p, .07, '#86b566');
  const curb = blocksOf(town, BLOCKS); paint(town, BLOCKS, STREETS);
  // the beaches at the end of town, and the promenades behind them
  lay(town, rect([-109, 182, 32, 190]), .1, '#e6d9bf'); lay(town, rect([-109, 190, 32, 206]), .09, '#efdfb4'); lay(town, rect([112, 170, 234, 194]), .09, '#efdfb4'); lay(town, rect([222, 14, 234, 194]), .085, '#efdfb4'); lay(town, rect([112, 166, 222, 171]), .11, '#e6d9bf');
  // quays with railings along the basin and the canal
  B.kit(k => { rail(k, 33.2, 66, 33.2, 180); rail(k, 100.8, 66, 100.8, 164); rail(k, 42, 57.2, 92, 57.2); rail(k, -110.2, 32, -110.2, 92); rail(k, -110.2, 114, -110.2, 180); rail(k, -137.8, 58, -137.8, 92); rail(k, -137.8, 114, -137.8, 150); rail(k, -300, 23.2, -210, 23.2); rail(k, -190, 23.2, -120, 23.2); rail(k, -300, 48.8, -210, 48.8); rail(k, -190, 48.8, -146, 48.8); }, 0, 0, 0, 0);
  B.kit(bridge(32, 13), -124, 103, 0, 0); B.kit(bridge(30, 13), -200, 36, Q, 0);
  // ---------- public buildings ----------
  put('cityHall', 2, -80); put('bank', 212, -81); put('office', 260, -80); put('auction', 57, 28); put('shops', 89, 30, 0, .15, .8); put('ballpark', -256, 99); put('gas', 104, -140); put('flats', 146, -146); put('townhouses', -220, -64);
  // ---------- fill the rest of each block ----------
  const rows = (x0, z0, x1, z1, tall, wide, deep) => homes(B, rnd, [x0, z0, x1, z1], tall, undefined, { wide, deep });
  rows(-304, -164, -259, -124, 3); rows(-304, -100, -241, 9, 3); rows(-240, -100, -198, -78, 3); rows(-240, -50, -198, 9, 4, 14, 13); rows(-135, -100, -45, -91, 2, 12, 8);
  rows(-197, -12, -152, 9, 4, 12, 13); rows(-97, 26, -88, 110, 3, 9, 10); rows(187, -164, 298, -124, 3, 15, 13); rows(122, -164, 170, -152, 2); rows(272, -43, 296, -3, 6, 12, 12); rows(284, -100, 297, -60, 5, 13, 12);
  rows(172, 54, 220, 98, 3, 12, 12); rows(210, 16, 221, 50, 3, 11, 11); rows(-23 + 2, 13, 19, 19, 1, 12, 5);
  // trees and lamps along the streets
  const line = (...a) => along(put, ...a);
  line(-33, -98, -33, 108, 'tree', 14, .1, .78); B.kit(k => { for (const [a, b] of [[-96, -52], [-28, 6], [32, 108]]) k.box(3, .3, b - a, -33, 0, (a + b) / 2, '#d8d0c1').box(2.4, .15, b - a - .6, -33, .3, (a + b) / 2, '#5fae52'); }, 0, 0, 0, 0);
  line(-98, 186.5, 30, 186.5, 'palm', 12, .1); line(116, 168.6, 220, 168.6, 'palm', 13, .1); line(29.8, 60, 29.8, 176, 'lamp', 19, .05); line(104, 60, 104, 160, 'lamp', 19, .05); line(-108, 32, -108, 176, 'lamp', 20, .05); line(-21.4, -56, 70, -56 - 3.4, 'lamp', 23); line(86, -59.6, 296, -59.6, 'lamp', 26); line(-240, -123.6, 296, -123.6, 'lamp', 26); line(-20, -2.6, 296, -2.6, 'lamp', 28); line(-96, 167.6, -6, 167.6, 'lamp', 24);
  put('bench', 25.6, -62.6); put('tree', 21, -94); put('tree', 30, -94); for (const z of [131, 143, 155]) put('tree', 15, z, z, .15, .9); put('bench', 15, 164); put('busstop', -70, -99, 0); put('busstop', 60, 14.6); put('busstop', 130, -99.4);
  // ---------- the pier, the beach and the big wheel ----------
  const C = ['#d63d2a', '#1d8f94', '#e9a820', '#2c5d8f'], HUT = ['#e9a3a8', '#8fc7cf', '#f2d48c', '#a9cf9a', '#c9b2dd'], shore = new Kit(); let n = 0;
  for (let i = 0; i < 17; i++) { const x = -104 + i * 7.6, z = 197 + rnd() * 6; if (Math.abs(x + 48) > 8) shore.parasol(x, z, C[i % 4], .1).lounger(x + 1.7, z + .6, .1).lounger(x - 1.7, z + .6, .1); } for (let i = 0; i < 26; i++) { const e = i > 12, x = e ? 226 + rnd() * 4 : 120 + i * 8, z = e ? 24 + (i - 13) * 12 : 178 + rnd() * 9; shore.parasol(x, z, C[i % 4], .1).lounger(x + 1.5, z + .6, .1); }
  for (let i = 0; i < 12; i++) shore.at(118 + i * 5.2, .1, 173.4, 0, q => q.box(4, 3, 3.6, 0, 0, 0, HUT[n++ % 5]).box(1.3, 2.1, .1, 0, 0, 1.82, '#ffffff').gable(4.8, 4.4, 1.9, 0, 3, 0, '#ffffff'));
  shore.box(12, .8, 72, -48, -.1, 240, '#b48a5e').box(54, .8, 36, -48, -.1, 290, '#b48a5e'); for (const x of [-53.8, -42.2]) { shore.box(.16, 1, 66, x, .7, 238, '#ffffff'); for (let i = 0; i < 7; i++) shore.box(.7, 4, .7, x, -4, 212 + i * 10, '#7a5a3a').cyl(.08, .1, 3, x, .7, 212 + i * 10, '#2c363d', 6).lamp(.34, x, 3.9, 212 + i * 10); } for (let i = 0; i < 6; i++) for (const z of [274, 306]) shore.box(.7, 4, .7, -72 + i * 9.6, -4, z, '#7a5a3a'); for (const [x, z, c] of [[-70, 278, 0], [-60, 278, 1], [-36, 278, 2], [-26, 278, 3]]) shore.box(7, 3.4, 5, x, .7, z, '#fff6e2').hip(8.4, 6.4, 2, 2, x, 4.1, z, C[c]);
  B.add(shore.done('shore'), 0, 0, 0, 0);
  B.kit(k => { for (let i = 0; i < 34; i++) { const t = i * 2.4; k.ball(2 + (i % 4) * .9, Math.sin(t) * (8 + i * .55), -1.2, Math.cos(t) * (8 + i * .55), i % 2 ? '#8b918d' : '#a3a8a2', 0); } k.cyl(9, 11, 2, 0, -.6, 0, '#8fae6a', 20).cyl(4.8, 5.2, 1.4, 0, 1.4, 0, '#c9c1b0', 20); ['#ffffff', '#d63d2a', '#ffffff', '#d63d2a'].forEach((c, i) => k.cyl(3.6 - i * .4, 4 - i * .4, 6, 0, 2.8 + i * 6, 0, c, 20)); k.cyl(3.4, 3.4, .5, 0, 26.8, 0, '#2c363d', 20).cyl(1.7, 1.7, 3, 0, 27.3, 0, '#dff0f5', 14).lamp(1.2, 0, 28.8, 0).cone(2.5, 2.2, 0, 30.3, 0, '#d63d2a', 16).box(8, 4, 6, 9, 1.2, -4, '#ffffff').hip(9, 7, 2.6, 3, 9, 5.2, -4, '#d63d2a'); }, 232, 214, 0, -1);
  // ---------- boats in the basin ----------
  const hull = (k, x, z, ry, c, sail) => k.at(x, -1.2, z, ry, q => { q.slab([[-3.6, 1.1], [4, 1.3], [2.9, 0], [-3.2, 0]], 2.2, 0, 0, 0, c, .08).box(2.4, .8, 1.4, -1.2, 1.1, 0, '#fff6e2'); if (sail) q.cyl(.07, .08, 8, .4, 1.1, 0, '#efe6d3', 6).box(3, .3, .3, -1.2, 2.4, 0, sail); });
  B.kit(k => { for (const [z, x0, len] of [[78, 34, 44], [104, 34, 34], [130, 34, 44]]) { k.box(len, .5, 2.6, x0 + len / 2, -1.2, z, '#c9a676'); for (let i = 0; i < Math.floor((len - 4) / 6); i++) for (const e of [-1, 1]) { k.box(.4, .4, 6, x0 + 7 + i * 6, -1.2, z + e * 4, '#c9a676'); if ((i * 7 + z + e) % 6) hull(k, x0 + 10 + i * 6, z + e * 5.4, e * Q, ['#ffffff', '#24415c', '#c4452f', '#1d8f94', '#f3ead6'][(i * 3 + z + e + 5) % 5], C[(i + (e > 0 ? 1 : 0)) % 4]); } } hull(k, -124, 70, Q, '#c4452f', '#f2d48c'); hull(k, -124, 86, Q, '#ffffff'); hull(k, -124, 134, Q, '#24415c', '#e9a3a8'); hull(k, -250, 36, 0, '#1d8f94'); hull(k, -168, 36, 0, '#ffffff', '#c4452f'); }, 0, 0, 0, -.9);
  // a ferry at the end of the basin
  B.kit(k => k.at(88, -2, 172, Q, q => q.slab([[-17, 2.4], [18, 2.8], [14, 0], [-16, 0]], 9, 0, 0, 0, '#24415c', .1).box(26, 3, 7.6, -2, 2.4, 0, '#ffffff').box(18, 2.6, 6.4, -3, 5.4, 0, '#ffffff').box(5, 2.2, 5, 5, 8, 0, '#ffffff').cyl(1.2, 1.4, 4, -5, 8, 0, '#d63d2a', 12).box(24, .7, 7.8, -2, 3.7, 0, '#33424b').box(16, .7, 6.6, -3, 6.6, 0, '#33424b')), 0, 0, 0, 0);
  // ---------- the airfield ----------
  B.kit(k => { k.box(700, .1, 26, 0, .05, -246, '#4d545c').box(230, .1, 44, -33, .06, -212, '#6b737b'); for (let i = 0; i < 42; i++) k.box(9, .03, .7, -330 + i * 16, .15, -246, '#ffffff'); for (let i = 0; i < 46; i++) for (const e of [-13.6, 13.6]) k.lamp(.3, -340 + i * 15.2, .5, -246 + e); k.box(74, 7, 13, -33, .1, -182, '#f3ead6').box(76, .6, 15, -33, 7, -182, '#1d8f94').box(26, 3, 11, -33, 7.6, -182, '#f3ead6').box(27, .5, 12, -33, 10.6, -182, '#1d8f94'); for (let i = 0; i < 22; i++) k.win(-67 + i * 3.25, 1.6, -175.45, 2.4, 3.6); k.sign('PORT AVALON', 24, 2.6, '#1d8f94', '#fff6e2', -33, 9.3, -176).cyl(2.4, 3, 19, 18, .1, -184, '#f3ead6', 14).cyl(5, 3.6, 4, 18, 19, -184, '#33424b', 14).cyl(5.4, 5.4, .7, 18, 23, -184, '#d63d2a', 14); }, 0, 0, 0, 0);
  const jet = c => { const k = new Kit(), g = new T.CylinderGeometry(1.7, 1.7, 17, 14).rotateZ(Math.PI / 2); k.add(g, 0, 3, 0, '#ffffff').add(new T.SphereGeometry(1.7, 14, 10).scale(1.7, 1, 1), 8.5, 3, 0, '#ffffff').add(new T.ConeGeometry(1.7, 6, 14).rotateZ(Math.PI / 2), -11.4, 3, 0, c); for (const e of [-1, 1]) k.at(0, 0, 0, 0, q => { const w = new T.BufferGeometry(), v = [[2.5, 0, 0], [-2.5, 0, 0], [-4.6, .6, 11], [-2.6, .6, 11]].map(([x, y, z]) => [x, y, z * e]), up = e > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2], all = [...up, ...up.slice().reverse()]; w.setAttribute('position', new T.Float32BufferAttribute(all.flatMap(i => v[i]), 3)); w.computeVertexNormals(); q.add(w, 0, 2.4, 0, '#dfe6ea').box(3, 1.2, 1.2, -.6, 1.2, e * 4.4, '#8b969e').box(2.2, .2, 4, -12, 3.6, e * 2.2, '#dfe6ea'); }); return k.slab([[-13.6, 0], [-9.4, 0], [-12.4, 5.4], [-14.4, 5.4]], .4, 0, 4, 0, c).box(3, .5, 2.5, 7.9, 3.5, 0, '#33424b').done('jet'); };
  B.add(jet('#d63d2a'), -112, -210, 0, .1); B.add(jet('#1d8f94'), -60, -210, 0, .1); B.add(jet('#e9a820'), 4, -210, 0, .1);
  for (const [cx, cz, m, s] of [[-360, -120, 26, 40], [-370, 0, 24, 34], [-370, 110, 26, 40], [-200, -300, 26, 44], [-40, -310, 26, 44], [130, -300, 26, 44], [280, -290, 20, 36], [-400, -240, 30, 50], [200, -200, 14, 18], [250, -206, 12, 16], [-220, -200, 14, 20], [-280, -204, 12, 18]]) for (let i = 0; i < m; i++) { const a = rnd() * 6.28, d = Math.sqrt(rnd()) * s; put(i % 3 ? 'tree' : 'pine', cx + Math.cos(a) * d, cz + Math.sin(a) * d * .7, a, .05, .9 + rnd() * .5); }
  B.done();

  // ---------- things that move: the big wheel, boats and a plane ----------
  const group = new T.Group(); scene.add(group); const wx = -48, wz = 293, wr = 0, wheel = new T.Group(), spokes = new Kit(), base = new Kit(), H = 23;
  for (let i = 0; i < 24; i++) { const t = i * Math.PI / 12; for (const e of [-1.5, 1.5]) spokes.b.push(...(() => { const k = new Kit(); k.box(.45, 5.4, .45, 0, 17.6, e, '#ffffff'); const g = k.b[0]; g.translate(0, -20.3, 0); g.rotateZ(Math.PI / 2); g.translate(0, 20.3, 0); g.rotateZ(t); return [g]; })()); if (i % 2 === 0) for (const e of [-1.5, 1.5]) { const k = new Kit(); k.box(.28, 20.3, .28, 0, 0, e, '#dfe6ea'); k.b[0].rotateZ(t); spokes.b.push(k.b[0]); } const l = new Kit(); l.lamp(.42, Math.sin(t) * 20.3, Math.cos(t) * 20.3, 1.9); spokes.l.push(...l.l); }
  spokes.add(new T.CylinderGeometry(1.6, 1.6, 4.4, 16).rotateX(Math.PI / 2), 0, 0, 0, '#d63d2a'); wheel.add(spokes.done('wheel')); for (const e of [-3, 3]) for (const x of [-9, 9]) { base.box(1, H + 1, 1, 0, 0, 0, '#1d8f94'); const g = base.b[base.b.length - 1]; g.translate(0, -(H + 1), 0); g.rotateZ(Math.atan2(x, H)); g.translate(0, H + 1.6, e); } base.box(24, .8, 9, 0, .6, 0, '#efe6d3');
  const stand = base.done('stand'); stand.position.set(wx, .2, wz); group.add(stand); wheel.position.set(wx, H + 1.6, wz); group.add(wheel);
  const glow = []; for (const [x0, z0, x1, z1, s] of [[-98, 182, 30, 182, 12], [30, 62, 30, 176, 19], [104, 62, 104, 160, 19], [-107, 34, -107, 176, 20], [-20, -61, 296, -61, 25], [-240, -121, 296, -121, 26], [-20, 0, 296, 0, 28], [116, 166, 220, 166, 13]]) { const l = Math.hypot(x1 - x0, z1 - z0); for (let u = s / 2; u < l; u += s) glow.push([x0 + (x1 - x0) * u / l, z0 + (z1 - z0) * u / l, 9, '#ffc873']); } for (let i = 0; i < 7; i++) glow.push([-48, 212 + i * 10, 9, '#ffd08a', 1]); glow.push([wx, wz - 3, 27, '#ff9d6b', 1], [2, -64, 18, '#ffd9a0'], [228, 214, 24, '#fff0c0', 2]); const lights = pools(town, glow, .62);
  const rim = neon(wheel, k => { for (let i = 0; i < 48; i++) { const t = i * Math.PI / 24; for (const e of [-1.8, 1.8]) k.ball(.5, Math.sin(t) * 20.4, Math.cos(t) * 20.4, e, ['#ffd45c', '#ff6b57', '#59d6d6', '#ff8fc0'][i >> 2 & 3], 0); } for (let i = 0; i < 12; i++) for (let j = 1; j < 6; j++) { const t = i * Math.PI / 6; k.ball(.3, Math.sin(t) * j * 3.3, Math.cos(t) * j * 3.3, 1.9, '#fff0c0', 0); } }, 0);
  const cabs = Array.from({ length: 12 }, (_, i) => { const k = new Kit(); k.cyl(1.5, 1.3, 2, 0, -3, 0, C[i % 4], 10).cyl(1.7, 1.7, .3, 0, -.6, 0, '#ffffff', 10).box(.14, 1.8, .14, 1.2, -1.4, 0, '#ffffff').box(.14, 1.8, .14, -1.2, -1.4, 0, '#ffffff'); const g = k.done('cab'); group.add(g); return g; });
  const boats = [[-190, 214, 2], [70, 330, -1.6], [250, 292, 1.8], [290, 120, 1.6]].map(([x, z, v], i) => { const k = new Kit(); k.slab([[-6, 1.6], [6.4, 1.9], [4.6, 0], [-5.4, 0]], 3.4, 0, 0, 0, i === 2 ? '#24415c' : '#ffffff', .1).box(4, 1.2, 2.2, -2, 1.7, 0, i === 2 ? '#ffffff' : '#c4452f').cyl(.12, .12, 11, .6, 1.6, 0, '#7a5a3a', 6).slab([[1, 0], [5.4, 0], [1, 9]], .1, 0, 3, 0, '#fff8e8').slab([[.2, 0], [-4.4, 0], [.2, 8]].reverse(), .1, 0, 3, 0, ['#f3ead6', '#e9a820', '#f3ead6', '#d63d2a'][i]); const g = k.done('boat'); g.userData = { v, x, z }; group.add(g); return g; });
  const plane = jet('#d63d2a'); group.add(plane); let flight = calm ? .06 : .3;
  return { group, curb, move(clock, dt) {
    const t = clock * .09; wheel.rotation.z = -t; cabs.forEach((c, i) => { const a = t + i * Math.PI / 6; c.position.set(wx + Math.sin(a) * 20.3, H + 1.6 + Math.cos(a) * 20.3, wz); });
    for (const b of boats) { const u = b.userData, s = Math.sin(clock * u.v * .02); b.position.set(u.x + s * 46, -3.2 + Math.sin(clock + u.x) * .2, u.z); b.rotation.y = Math.cos(clock * u.v * .02) * u.v > 0 ? 0 : Math.PI; }
    flight = (flight + dt * .022) % 1; const x = mix(-300, 560, ease(0, 1, flight)), up = Math.max(0, x - 80); plane.position.set(x, .1 + up * .22, -246); plane.rotation.set(0, 0, clamp(up / 60, 0, 1) * .2); plane.visible = flight < .86;
  }, mood({ night }) { lights.visible = !!night; rim.power(night ? 1.35 : 0); sea.material.color.set(night ? '#1d4a72' : '#2f93b5'); for (const s of shoal) s.material.color.set(night ? '#27607f' : '#49b3c6'); } };
}
