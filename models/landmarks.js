// One ruined grand building in each city, and what it looks like as it is restored (#210).
// stage: 0 a ruin, 1 made safe, 2 walls and roofs, 3 open again. AT says where each one stands: [x, z, turn, height of its name tag].
// None of them may stand in a road, on a crossing or on a lot. The tests check that.
import { T, Kit, random } from './tools.js';

export const AT = { avalon: [128, 262, 0, [26, 34, 38, 40]] };
const Q = Math.PI / 2, GOLD = '#e9b949', WOOD = '#a8824f', IVY = ['#3f7a45', '#4f8f4a', '#5f9a4c'];

// ---------- parts any of them can use ----------
// a broken wall: w wide, h high where it still stands, with a torn top and holes where the windows were. lo: how much of it is left, 0 to 1
function torn(k, r, w, h, lo, x, y, z, ry, c, holes = 0) {
  const n = Math.max(3, Math.round(w / 1.5)), top = [], left = r() < .5;
  for (let i = 0; i <= n; i++) { const t = left ? i / n : 1 - i / n; top.push([w / 2 - w * i / n, h * Math.min(1, lo + (1 - lo) * (1 - t) * 1.25 - r() * .16)]); }
  const s = new T.Shape([[-w / 2, 0], [w / 2, 0], ...top].map(p => new T.Vector2(...p)));
  for (let i = 0; i < holes; i++) { const X = -w / 2 + (i + .5) * w / holes, H = 3.6, at = top.reduce((a, p) => Math.abs(p[0] - X) < 1.6 ? Math.min(a, p[1]) : a, h); if (at < H + 2) continue; const q = new T.Path(); q.moveTo(X - .8, 1.2); q.lineTo(X + .8, 1.2); q.lineTo(X + .8, H); q.absarc(X, H, .8, 0, Math.PI, false); q.lineTo(X - .8, 1.2); s.holes.push(q); }
  return k.at(x, y, z, ry, q => q.add(new T.ExtrudeGeometry(s, { depth: .8, bevelEnabled: false, curveSegments: 6 }), 0, 0, -.4, c, .78));
}
const heap = (k, r, x, z, wide, n, c, y = 0) => { for (let i = 0; i < n; i++) { const a = r() * 6.28, d = Math.sqrt(r()) * wide, s = .5 + r() * 1.1; k.at(x + Math.cos(a) * d, y, z + Math.sin(a) * d * .7, r() * 3, q => q.box(s * 1.5, s * .8, s, 0, 0, 0, c[i % c.length])); } };
const ivy = (k, r, x, y, z, w, h, n) => { for (let i = 0; i < n; i++) k.ball(.5 + r() * .7, x + (r() - .5) * w, y + r() * r() * h, z + r() * .3, IVY[i % 3], 0); };
const wild = (k, r, x, z, w, d, n, y = 0) => { for (let i = 0; i < n; i++) { const X = x + (r() - .5) * w, Z = z + (r() - .5) * d; k.ball(.5 + r() * .8, X, y + .3, Z, IVY[i % 3], 0); } };
// scaffolding in front of a wall, w along it and h high
const scaffold = (k, w, h, x, y, z, ry = 0) => k.at(x, y, z, ry, q => { const n = Math.max(1, Math.round(w / 3)), m = Math.round(h / 2.6); for (let i = 0; i <= n; i++) for (const e of [0, 1.5]) q.box(.16, h + .8, .16, -w / 2 + i * w / n, 0, e, '#7f8b92'); for (let j = 1; j <= m; j++) { q.box(w + .4, .16, 1.6, 0, j * h / m - .2, .75, '#d2a866').box(w, .1, .1, 0, j * h / m + .7, 1.5, '#7f8b92'); } for (let i = 0; i < n; i++) q.slab([[-.07, 0], [.07, 0], [w / n + .07, h / m], [w / n - .07, h / m]], .08, -w / 2 + i * w / n, (i % m) * h / m, 1.5, '#7f8b92'); });

// ---------- Port Avalon: the Halcyon, a sea bathing palace on an island of its own ----------
function halcyon(k, stage) {
  const r = random(210), ruin = stage < 2, done = stage === 3, fresh = stage > 1;
  const W = fresh ? '#f6e6cf' : '#c9bda6', W2 = fresh ? '#e8c9a8' : '#ab9f8a', TRIM = fresh ? '#ffffff' : '#ded5c3', TILE = done ? '#2a9d94' : '#6f9188', DIRT = '#8d8570', STAIN = '#8c8471';
  const RUB = ['#b3a892', '#9d937f', '#c4b9a3', '#8d7058'];
  // the terrace it stands on, and steps down to the landing
  k.box(74, 1.6, 31, 0, 0, -8, done ? '#e9dcc3' : fresh ? '#d8ccb4' : '#a9a18c').box(75, .4, 32, 0, 1.4, -8, done ? '#fff6e2' : '#bdb39c');
  for (let i = 0; i < 4; i++) k.box(16 - i * .1, 1.6 - i * .4, 1, 0, 0, 8 + i, fresh ? '#fff6e2' : '#b5ab95');
  const Y = 1.8;
  // the two wings: an arcade on the ground floor, windows above
  for (const e of [-1, 1]) {
    const x = e * 19.5, broken = ruin && e > 0;
    if (broken) { // the east wing lost its roof in the storm
      torn(k, r, 21, 10, .42, x, Y, -2, 0, W, 6); torn(k, r, 21, 10, .7, x, Y, -16, 0, W2, 6); k.box(20, .2, 13, x, Y, -9, '#6d6553');
      for (const X of [13, 18.4, 23.6]) k.box(.6, 6 + r() * 3, .6, X, Y, -9, W2); if (stage < 1) { heap(k, r, x, -9, 8, 34, RUB, Y); for (let i = 0; i < 6; i++) k.at(x - 7 + i * 3, Y + .6, -9 + (r() - .5) * 6, r() * 3, q => q.slab([[-4, 0], [4, 1.8], [4, 2.3], [-4, .5]], .5, 0, 0, 0, '#5b4632')); wild(k, r, x, -9, 16, 9, 12, Y); k.tree(x + 2, -10, 1.5, Y, 0); } else for (let i = 0; i < 5; i++) k.slab([[0, 0], [.4, 0], [3.4, 6.5], [3, 6.5]], .4, x - 8 + i * 4, Y, -.6, WOOD);
    } else {
      k.box(21, 10, 14, x, Y, -9, W).box(21.6, .5, 14.6, x, Y + 5, -9, TRIM).box(21.8, .7, 14.8, x, Y + 10, -9, TRIM);
      if (fresh) { k.hip(21, 14, 4.2, 14, x, Y + 10.7, -9, TILE); if (done) for (let i = 0; i < 3; i++) k.at(x - 5 + i * 5, Y + 12, -4.6, 0, q => q.box(1.9, 1.9, 2.4, 0, 0, 0, TRIM).gable(2.6, 2.8, 1.1, 0, 1.9, 0, TILE).pane(0, 1, 1.25, 1.1, 1.2)); }
      else { k.hip(21, 14, 4.2, 14, x, Y + 10.7, -9, '#7d8a80'); for (const [a, b, s] of [[-5, -5.6, 2.6], [2, -4.6, 1.9], [6, -5.4, 1.6]]) k.at(x + a, Y + 11.6, b, 0, q => q.slab([[-s, 0], [s * .8, .2], [s, 1.2], [s * .3, 1.7], [-s * .7, 1.3]], .2, 0, .4, 1.1, '#3b3a35')); }
      for (let i = 0; i < 6; i++) { const X = x - 8.6 + i * 3.44; if (fresh) k.arch(X, Y + .5, -1.96, 1.9, 2.4, TRIM).win(X, Y + 6.6, -1.96, 1.5, 2.2, { frame: TRIM }); else { k.box(1.9, 3.4, .12, X, Y + .5, -1.95, '#3b3a35').box(1.5, 2.2, .12, X, Y + 6.6, -1.95, '#3b3a35'); if (i % 2) k.box(2.2, .4, .2, X, Y + 1.4, -1.86, '#8a6b45').box(2.2, .4, .2, X, Y + 2.5, -1.86, '#8a6b45'); k.box(.5, 1 + r() * 2.4, .05, X + 1.5, Y + 6 - r(), -1.97, STAIN); } }
    }
  }
  // the end pavilions, each with a small dome. In the ruin the east one is a stump
  for (const e of [-1, 1]) {
    const x = e * 32.4, lost = ruin && e > 0;
    if (lost) { torn(k, r, 9.6, 11, .5, x, Y, -3.4, 0, W, 2); torn(k, r, 9.6, 13, .6, x + 4.4, Y, -8, Q, W2, 2); torn(k, r, 9.6, 12, .8, x, Y, -12.6, 0, W2); torn(k, r, 9.6, 12, .7, x - 4.4, Y, -8, Q, W2); if (!stage) { heap(k, r, x + 1, -1, 4.4, 16, RUB, Y); ivy(k, r, x + 5, Y, -8, 1, 5, 9); } continue; }
    k.box(9.6, 14, 10, x, Y, -8, W).box(10.2, .5, 10.6, x, Y + 5, -8, TRIM).box(10.6, .9, 11, x, Y + 13.6, -8, TRIM); for (const X of [-4.7, 4.7]) k.box(.7, 13.6, .3, x + X, Y, -2.9, TRIM);
    if (fresh) { k.arch(x, Y + .6, -2.94, 2.8, 2.6, TRIM).win(x, Y + 7.4, -2.94, 2.4, 3.4, { frame: TRIM }); if (e > 0) for (const z of [-10.4, -5.6]) k.at(x + 4.84, Y, z, Q, q => q.arch(0, .6, 0, 1.9, 2.6, TRIM).win(0, 7.4, 0, 1.7, 3.2, { frame: TRIM })); }
    else k.box(2.8, 4, .12, x, Y + .6, -2.94, '#3b3a35').box(2.4, 3.4, .12, x, Y + 7.4, -2.94, '#3b3a35').box(3.4, .4, .2, x, Y + 8.2, -2.86, '#8a6b45').box(3.4, .4, .2, x, Y + 9.6, -2.86, '#8a6b45');
    k.cyl(4, 4.3, 1.6, x, Y + 14.5, -8, W, 16).dome(4.3, x, Y + 16.1, -8, ruin ? '#7b9086' : TILE); if (done) k.cyl(.8, .9, 1.4, x, Y + 20, -8, TRIM, 10).dome(1, x, Y + 21.4, -8, GOLD).finial(x, Y + 22.2, -8, .9);
  }
  // the ballroom in the middle, under the great dome
  k.box(20, 12.4, 19, 0, Y, -8.5, W).box(20.8, .8, 19.8, 0, Y + 12, -8.5, TRIM);
  const D = Y + 12.8, z0 = -8.5; k.cyl(8.6, 9, 4.6, 0, D, z0, W, 24).cyl(9.2, 9.2, .6, 0, D + 4.4, z0, TRIM, 24);
  for (let i = 0; i < 12; i++) k.at(0, D, z0, i * Math.PI / 6 + .26, q => fresh ? q.win(0, 1, 8.98, 1.7, 2.6, { frame: TRIM }) : q.box(1.7, 2.6, .12, 0, 1, 8.92, '#3b3a35'));
  const rib = (a, c, till = Q, fat = .5) => { const R = 8.9, n = 8; for (let j = 0; j < n; j++) { const t = j / n * till, u = (j + 1) / n * till; k.at(0, D + 5, z0, a, q => { const g = new T.BoxGeometry(fat, R * till / n * 1.08, fat); g.rotateX(-(t + u) / 2); q.add(g, 0, Math.sin((t + u) / 2) * R, Math.cos((t + u) / 2) * R, c); }); } };
  if (done) { // glass between gold ribs, lit from inside at night
    k.dome(8.5, 0, D + 5, z0, '#59bdb8'); for (let i = 0; i < 12; i++) rib(i * Math.PI / 6, GOLD, Q, .34); for (let i = 0; i < 24; i++) for (const [t, s] of [[.12, .3], [.7, .22]]) k.lamp(s, Math.sin(i * Math.PI / 12) * Math.cos(t) * 9, D + 5 + Math.sin(t) * 9, z0 + Math.cos(i * Math.PI / 12) * Math.cos(t) * 9);
    k.cyl(1.7, 2, 2.4, 0, D + 13.4, z0, TRIM, 12).dome(2, 0, D + 15.8, z0, TILE).cyl(.14, .2, 1.4, 0, D + 17.6, z0, GOLD, 8).finial(0, D + 18.6, z0, 2.2);
  } else for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; rib(a, fresh ? '#55636b' : '#6b5d4c', ruin && i > 0 && i < 5 ? .45 + r() * .5 : Q, .42); } 
  if (!done) { k.cyl(8.3, 8.3, .2, 0, D + 4.95, z0, '#3f3d37', 24); for (const t of [.45, .95]) { const g = new T.TorusGeometry(8.9 * Math.cos(t), .18, 5, 24, ruin ? 4.2 : 6.283).rotateX(Q).rotateY(ruin ? 1.75 : 0); k.add(g, 0, D + 5 + 8.9 * Math.sin(t), z0, fresh ? '#55636b' : '#6b5d4c'); } }
  if (ruin) for (const [a, w] of [[3.5, 1.3], [5.1, .9]]) k.add(new T.SphereGeometry(8.7, 10, 7, a, w, .25, 1.3), 0, D + 5, z0, '#7b9086');
  // the porch: six columns and a pediment
  const cols = [-7.4, -4.4, -1.5, 1.5, 4.4, 7.4]; cols.forEach((X, i) => { if (!stage && (i === 4 || i === 5)) { k.cyl(.75, .85, i === 4 ? 2.6 : 4.4, X, Y, 4.4, W2, 10); return; } k.cyl(.62, .74, 9.2, X, Y, 4.4, TRIM, 12).box(1.9, .5, 1.9, X, Y + 9.2, 4.4, TRIM).box(1.9, .4, 1.9, X, Y, 4.4, TRIM); });
  if (!stage) { k.box(12, 1.6, 5, -2.8, Y + 9.7, 3, W2).slab([[-8.8, 0], [3, 0], [1.6, 1.9], [0, 2.9]], 4.6, 0, Y + 11.3, 3, W2); for (const [X, Z, a] of [[8.6, 9.8, .5], [4.2, 14.6, -.9]]) k.at(X, 1, Z, a, q => { const g = new T.CylinderGeometry(.62, .72, 5.6, 10); g.rotateZ(Q); q.add(g, 0, 0, 0, TRIM); }); }
  else { k.box(18.4, 1.6, 5.4, 0, Y + 9.7, 3, W).gable(19.2, 5.6, 3.6, 0, Y + 11.3, 3, TRIM); if (done) k.gable(15, .1, 2.6, 0, Y + 11.75, 5.86, TILE).sign('THE HALCYON', 13, 1.15, '#1c6f78', '#f6dc98', 0, Y + 10.5, 5.76); }
  if (fresh) { k.at(0, 0, 0, 0, q => { for (const X of [-6, 0, 6]) q.arch(X, Y + .1, 1.06, 2.6, 4.2, TRIM); }); } else for (const X of [-6, 0, 6]) k.box(2.6, 5.6, .12, X, Y, 1.06, '#2f2e2a');
  // out front: the sea pool, the gardens and the landing
  k.box(30, .5, 12, 0, 0, 19, done ? '#fff6e2' : fresh ? '#d8ccb4' : '#a39a86').box(27, .1, 9, 0, .46, 19, done ? '#4fd0d6' : '#6f7a5e'); if (done) for (let i = 0; i < 5; i++) k.box(27, .03, .16, 0, .56, 15.4 + i * 1.8, '#c9f3f2');
  if (done) { for (const e of [-1, 1]) { k.hedge(15, 1.2, e * 25, 9.6).hedge(15, 1.2, e * 25, 23.6); for (let i = 0; i < 4; i++) k.cypress(e * (19 + i * 4), 11.8, .95); for (let i = 0; i < 3; i++) k.parasol(e * (20 + i * 4.4), 19.5, ['#e9a820', '#2a9d94', '#ffffff'][i], .1).lounger(e * (20 + i * 4.4) + 1.6, 20, .1); k.palm(e * 36, 15, 1.2).palm(e * 37.4, 21, 1).flag(e * 14, .5, 10.6, e > 0 ? GOLD : '#2a9d94', 7); k.lamp(.5, e * 9, 3.6, 12.6).cyl(.1, .14, 3.2, e * 9, .2, 12.6, '#2c363d', 6).lamp(.5, e * 16.4, 3.6, 26).cyl(.1, .14, 3.2, e * 16.4, .2, 26, '#2c363d', 6); } for (let i = 0; i < 10; i++) k.lamp(.24, -13.6 + i * 3, 1.1, 25.2); }
  if (!stage) { wild(k, r, 0, 19, 26, 9, 16, .4); wild(k, r, -26, 14, 22, 18, 26); wild(k, r, 26, 14, 22, 18, 26); for (const [x, z, s] of [[-34, 12, 1.5], [-27, 22, 1.2], [23, 13, 1.7], [35, 19, 1.3], [-18, 11, 1], [30, 24, .9]]) k.tree(x, z, s, 0, 0); heap(k, r, 11, 10.5, 6, 14, RUB); heap(k, r, 24, 1, 7, 14, RUB, Y); ivy(k, r, -20, Y, -1.8, 20, 7, 36); ivy(k, r, -32, Y, -2.7, 9, 10, 22); ivy(k, r, -5, Y, 1.2, 9, 9, 18); ivy(k, r, 6, D - 1, 1.4, 8, 3, 10); }
  // the landing, where the launch from town ties up
  const plank = (z, c = WOOD) => k.box(7, .35, 1.5, 0, -.3, z, c); if (stage) { for (let i = 0; i < 7; i++) plank(31.4 + i * 1.6, i % 2 ? '#b48a5e' : WOOD); for (const z of [32, 36.5, 41]) for (const x of [-3.3, 3.3]) k.cyl(.3, .3, 5, x, -4, z, '#7a5a3a', 6); } else { for (const i of [0, 1, 3]) plank(31.4 + i * 1.6, '#8a7455'); for (const z of [32, 36.5, 41]) for (const x of [-3.3, 3.3]) k.cyl(.3, .3, 3.4 + r() * 2, x, -4, z, '#6b5540', 6); }
  if (stage) k.at(9, -2.6, 37, Q, q => { q.slab([[-5, 1.7], [5.4, 2], [4, 0], [-4.6, 0]], 3.4, 0, 0, 0, done ? '#1c6f78' : '#55606a', .1); if (done) q.box(5, 1.3, 2.4, -.8, 1.8, 0, '#ffffff').box(5.8, .2, 3, -.8, 3.1, 0, GOLD); else q.box(5, 1.2, 2.4, -1.4, 1.8, 0, '#c98b5a'); });
  // work under way
  if (stage === 1 || stage === 2) {
    const sheds = [[-28, 13, '#2c5d8f'], [-28, 18.4, '#e9a820']]; for (const [x, z, c] of sheds) k.box(9, 3, 3.2, x, .1, z, c).box(9.2, .2, 3.4, x, 3.1, z, '#dfe6ea').box(1.2, 2.2, .1, x + 2.6, .1, z + 1.62, '#ffffff').box(2.2, 1.1, .1, x - 1.4, 1.2, z + 1.62, '#33424b');
    for (const [x, z, c] of [[22, 12, '#c98b5a'], [26, 12, '#c98b5a'], [22, 15.6, '#d8ccb4'], [26.6, 15.6, '#d2a866'], [31, 13, '#d2a866']]) k.box(3, 1.7, 2.4, x, .1, z, c); if (stage < 2) heap(k, r, 25, 22, 5, 26, RUB);
    scaffold(k, 18, 12.6, 0, Y, 6.6); scaffold(k, 9, 15, -32.4, Y, -2.4); if (stage > 1) { scaffold(k, 9, 15, 32.4, Y, -2.4); scaffold(k, 9, 15, 37.6, Y, -8, Q); scaffold(k, 16, 5.4, 0, D, 1.2); k.box(18.6, 1.4, .1, 0, Y + 6, 8.2, '#1c6f78').sign('OPENING SOON', 12, 1.1, '#1c6f78', '#fff6e2', 0, Y + 6.7, 8.32); } else k.at(-19.5, Y + 10.9, -5.4, 0, q => q.slab([[0, 0], [3.6, -4.2], [3.8, -4], [.2, .2]], 15, 0, 4.4, 0, '#3f7fb0').fixLast(0, 4.6, 0));
  }
}
const SITE = { avalon: halcyon };
const LIT = { avalon: [[-9, 12.6, 9, '#ffd9a0'], [9, 12.6, 9, '#ffd9a0'], [-16.4, 26, 8, '#ffc873'], [16.4, 26, 8, '#ffc873'], [0, 19, 13, '#2c7f86', .65], [-24, 2, 12, '#6b4c22', 2.1], [24, 2, 12, '#6b4c22', 2.1]] }; // pools of light at night, when it is open
const crane = { avalon: [-12, -26] };
export function landmark(city, stage) { const k = new Kit(); SITE[city](k, stage); return { model: k.done('landmark'), lit: stage === 3 ? LIT[city] : [], crane: stage === 1 || stage === 2 ? crane[city] : null }; }
