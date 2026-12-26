// One ruined grand building in each city, and what it looks like as it is restored (#210).
// stage: 0 a ruin, 1 made safe, 2 walls and roofs, 3 open again. AT says where each one stands: [x, z, turn, height of its name tag].
// None of them may stand in a road, on a crossing or on a lot. The tests check that.
import { T, Kit, random, round, rect } from './tools.js';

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

// ---------- the kit for the other fourteen: a building is a few wings, towers and domes, and each of them knows how it looks at every stage ----------
// p: { w: walls, w2: a second wall color, tile: roofs, trim, seed }. Fronts face +z. Only the front and the right side are ever seen, so only they get windows
const RUB = ['#b3a892', '#9d937f', '#c4b9a3', '#8d7058'], DARK = '#3b3a35', BOARD = '#8a6b45', Y = 1.8;
const dull = (c, to = '#8f8873', k = .45) => '#' + new T.Color(c).lerp(new T.Color(to), k).getHexString();
function works(k, stage, p) {
  const r = random(p.seed), ruin = stage < 2, fresh = !ruin, done = stage === 3, W = fresh ? p.w : dull(p.w), W2 = fresh ? p.w2 : dull(p.w2), TRIM = fresh ? p.trim || '#ffffff' : dull(p.trim || '#ffffff', '#8f8873', .3), TILE = done ? p.tile : dull(p.tile, '#8b8f86', fresh ? .35 : .6);
  const S = { k, r, stage, ruin, fresh, done, W, W2, TRIM, TILE };
  // a row of openings along a wall, seen from outside
  S.row = (w, y, h, ww, { step = 3.4, arch = 0, z = .04 } = {}) => { const n = Math.max(1, Math.floor((w - 1) / step)); for (let i = 0; i < n; i++) { const X = (i - (n - 1) / 2) * w / n; if (fresh) arch ? k.arch(X, y, z, ww, h - ww / 2, TRIM) : k.win(X, y, z, ww, h, { frame: TRIM }); else { k.box(ww, h, .12, X, y, z, DARK); if (r() < .4) k.box(ww + .4, .36, .2, X, y + h * .3, z + .08, BOARD).box(ww + .4, .36, .2, X, y + h * .65, z + .08, BOARD); } } };
  S.sides = (x, z, w, d, f) => { k.at(x, 0, z + d / 2, 0, () => f(w)); k.at(x + w / 2, 0, z, Q, () => f(d)); };
  S.ruinBox = (x, z, w, d, h, y = Y, c = W) => { torn(k, r, w, h, .4, x, y, z + d / 2 - .4, 0, c, Math.max(1, Math.round(w / 4))); torn(k, r, d, h, .5, x + w / 2 - .4, y, z, Q, W2, Math.max(1, Math.round(d / 5))); torn(k, r, w, h, .75, x, y, z - d / 2 + .4, 0, W2); torn(k, r, d, h, .7, x - w / 2 + .4, y, z, Q, W2); k.box(w - .8, .2, d - .8, x, y, z, '#6d6553');
    if (!stage) { heap(k, r, x, z, Math.min(w, d) * .4, 18, RUB, y); wild(k, r, x, z, w * .7, d * .6, 7, y); heap(k, r, x + w * .2, z + d / 2 + 2.4, 3.4, 10, RUB, y); if (w > 12) k.tree(x + 1, z, 1.2, y, 0); } else for (let i = 0; i < Math.floor(w / 4); i++) k.slab([[0, 0], [.4, 0], [2.6, h * .6], [2.2, h * .6]], .4, x - w / 2 + 1 + i * 4, y, z + d / 2 + 1, WOOD); };
  // roofs. hip and gable run along x, front has its gable to the street
  S.roof = (x, y, z, w, d, h, kind, c = TILE) => { if (kind === 'hip') k.hip(w + 1, d + 1, h, Math.abs(w - d) + .1, x, y, z, c); else if (kind === 'gable') k.at(x, y, z, Q, q => q.gable(d + 1.4, w + 1, h, 0, 0, 0, c)).at(x, y, z, Q, q => q.gable(d - .4, w + 1.1, h * .8, 0, .02, 0, W)); else if (kind === 'front') k.gable(w + 1.4, d + 1, h, x, y, z, c).gable(w - .4, d + 1.1, h * .8, x, y + .02, z, W); else if (kind === 'mansard') k.taper(w + .8, d + .8, h * .75, w - 3, d - 3, x, y, z, c).box(w - 3, .3, d - 3, x, y + h * .75, z, TRIM).box(w - 4.4, .1, d - 4.4, x, y + h * .75 + .3, z, '#a9a493'); else k.box(w - .6, .3, d - .6, x, y - .1, z, '#a9a493').box(w + .5, 1, .5, x, y, z + d / 2, TRIM).box(.5, 1, d + .5, x + w / 2, y, z, TRIM).box(w + .5, 1, .5, x, y, z - d / 2, TRIM).box(.5, 1, d + .5, x - w / 2, y, z, TRIM);
    if (ruin && kind !== 'flat') for (let i = 0; i < 3; i++) { const u = .2 + r() * .4, s = 1 + r() * 1.1; if (kind === 'hip' || kind === 'gable') k.at(x + (i - 1) * w * .27, y + h * u + .15, z + (d + 1.2) / 2 * (1 - u) + .1, 0, q => q.add(new T.CircleGeometry(s, 6).rotateX(-Q + Math.atan2(h, d / 2) * .98), 0, .15, 0, DARK)); } };
  S.wing = (x, z, w, d, h, { roof = 'hip', rh = 4, floors = 2, lost = 0, arch = 1, step = 3.4, y = Y, c = W } = {}) => { if (lost && ruin) return S.ruinBox(x, z, w, d, h, y, c); const fh = h / floors; k.box(w, h, d, x, y, z, c).box(w + .7, .6, d + .7, x, y + h - .1, z, TRIM); for (let f = 1; f < floors; f++) k.box(w + .4, .35, d + .4, x, y + f * fh, z, TRIM); S.sides(x, z, w, d, q => { for (let f = 0; f < floors; f++) S.row(q, y + f * fh + .9, fh * (f ? .5 : .62), f ? 1.4 : 1.7, { step, arch: arch && !f }); }); if (roof !== 'none') S.roof(x, y + h + .4, z, w, d, rh, roof); if (!stage && r() < .8) ivy(k, r, x - w * .2, y, z + d / 2 + .1, w * .5, h * .8, 16); };
  S.cap = (x, y, z, w, kind, h, c = TILE) => { if (kind === 'dome') k.cyl(w * .47, w * .5, 1, x, y, z, W, 16).dome(w * .5, x, y + 1, z, c); else if (kind === 'cone') k.cone(w * .66, h, x, y, z, c, 14); else if (kind === 'pyr') k.taper(w + 1.4, w + 1.4, h, .2, .2, x, y, z, c); else if (kind === 'onion') k.add(new T.LatheGeometry([[.36, 0], [.5, .12], [.56, .28], [.5, .46], [.32, .64], [.13, .8], [0, 1]].map(([a, b]) => new T.Vector2(a * w, b * h)), 16), x, y, z, c, .8); else if (kind === 'wall') S.teeth(x, y, z, w); if (done && kind !== 'wall') k.finial(x, y + (kind === 'dome' ? w * .5 + .7 : h - .3), z, Math.min(1.4, w * .16)); };
  S.teeth = (x, y, z, w, d = w, c = W) => { k.box(w + 1, 1, d + 1, x, y, z, c); for (const [len, turn, off] of [[w + 1, 0, d / 2 + .1], [w + 1, 0, -d / 2 - .1], [d + 1, Q, w / 2 + .1], [d + 1, Q, -w / 2 - .1]]) { const n = Math.max(2, Math.round(len / 2.4)); for (let i = 0; i < n; i++) { if (ruin && r() < .35) continue; const u = -len / 2 + (i + .5) * len / n; k.box(turn ? .8 : 1.2, 1.3, turn ? 1.2 : .8, x + (turn ? off : u), y + 1, z + (turn ? u : off), c); } } };
  S.tower = (x, z, w, h, { cap = 'cone', ch = w * 1.3, lost = 0, round = 0, y = Y, c = W, slit = 1.2, step = 5 } = {}) => {
    if (lost && ruin) { if (round) { k.cyl(w / 2, w / 2 + .2, h * .36, x, y, z, c, 14).cyl(w / 2 - .8, w / 2 - .8, .1, x, y + h * .36, z, DARK, 14); for (let i = 0; i < 6; i++) if (r() < .7) k.at(x, y + h * .36, z, i * 1.05, q => q.box(w * .36, .8 + r() * 3, .8, 0, 0, w / 2 - .5, c)); if (!stage) { heap(k, r, x, z + w / 2 + 1, 3, 12, RUB, y); ivy(k, r, x, y, z + w / 2, w * .7, h * .3, 8); } } else S.ruinBox(x, z, w, w, h * .55, y, c); return; }
    if (round) { k.cyl(w / 2, w / 2 + .25, h, x, y, z, c, 16).cyl(w / 2 + .5, w / 2 + .3, .8, x, y + h - .4, z, TRIM, 16); for (const a of [.1, Q - .1]) for (let f = 0; f < Math.floor(h / step); f++) k.at(x, y, z, a, q => fresh ? q.win(0, 1.4 + f * step, w / 2 + .12, slit, 2.2, { frame: TRIM }) : q.box(slit, 2.2, .2, 0, 1.4 + f * step, w / 2 + .1, DARK)); }
    else { k.box(w, h, w, x, y, z, c).box(w + .8, .8, w + .8, x, y + h - .4, z, TRIM); S.sides(x, z, w, w, () => { for (let f = 0; f < Math.floor(h / step); f++) S.row(w, y + 1.4 + f * step, 2.6, slit, { step: w }); }); }
    S.cap(x, y + h + .4, z, w, cap, ch); if (!stage) ivy(k, r, x, y, z + w / 2 + .1, w * .7, h * .5, 10); };
  S.porch = (x, z, w, h, n, deep, name) => { for (let i = 0; i < n; i++) { const X = x - w / 2 + 1 + i * (w - 2) / (n - 1); if (!stage && i > n - 3) { k.cyl(.75, .85, 2 + r() * 3, X, Y, z, W2, 10); continue; } k.cyl(.6, .72, h, X, Y, z, TRIM, 10).box(1.7, .4, 1.7, X, Y + h - .1, z, TRIM); }
    if (!stage) { k.box(w * .6, 1.3, deep, x - w * .2, Y + h + .3, z - deep / 2 + .8, W2); k.at(x + w * .34, 1, z + 5, .5, q => q.add(new T.CylinderGeometry(.6, .7, 5, 10).rotateZ(Q), 0, .5, 0, TRIM)); } else { k.box(w + .6, 1.6, deep, x, Y + h + .3, z - deep / 2 + .8, W).gable(w + 1.4, deep + .2, w * .19, x, Y + h + 1.9, z - deep / 2 + .8, TRIM); if (done) k.gable(w * .78, .1, w * .13, x, Y + h + 2.2, z + .95, TILE).sign(name, w * .72, 1.1, p.sign || '#24415c', '#f6dc98', x, Y + h + 1.1, z + .88); } };
  S.board = (name, w, x, y, z) => { if (done) k.box(w + .5, 1.7, .2, x, y - .85, z - .12, '#2c363d').sign(name, w, 1.3, p.sign || '#24415c', '#f6dc98', x, y, z + .02); };
  S.base = (w = 74, d = 31, z = -8) => { k.box(w, 1.6, d, 0, 0, z, done ? p.stone || '#e9dcc3' : fresh ? '#d8ccb4' : '#a9a18c').box(w + 1, .4, d + 1, 0, 1.4, z, done ? '#fff6e2' : '#bdb39c'); for (let i = 0; i < 4; i++) k.box(14, 1.6 - i * .4, 1, 0, 0, z + d / 2 + .5 + i, fresh ? '#fff6e2' : '#b5ab95'); };
  S.busy = (list) => { if (stage === 1 || stage === 2) for (const [w, h, x, z, ry = 0, y = Y] of list) scaffold(k, w, h, x, y, z, ry); };
  // what is around it: weeds and rubble, a building yard, or gardens
  S.yard = ({ plant = 'tree', front = 0 } = {}) => {
    const tree = (x, z, s) => plant === 'palm' ? k.palm(x, z, s, 0) : plant === 'cypress' ? k.cypress(x, z, s) : plant === 'none' ? 0 : k.tree(x, z, s, 0, 0);
    if (!stage) { wild(k, r, -22, 18, 26, 14, 22); wild(k, r, 22, 18, 26, 14, 22); wild(k, r, 0, 16, 16, 8, 6); for (const [x, z, s] of [[-32, 13, 1.4], [-25, 23, 1.1], [24, 14, 1.5], [34, 21, 1.2]]) tree(x, z, s); heap(k, r, 13, 13, 5, 12, RUB); }
    if (stage === 1 || stage === 2) { for (const [x, z, c] of [[-28, 14, '#2c5d8f'], [-28, 19.4, '#e9a820']]) k.box(9, 3, 3.2, x, .1, z, c).box(9.2, .2, 3.4, x, 3.1, z, '#dfe6ea').box(1.2, 2.2, .1, x + 2.6, .1, z + 1.62, '#ffffff').box(2.2, 1.1, .1, x - 1.4, 1.2, z + 1.62, '#33424b'); for (const [x, z, c] of [[22, 14, '#c98b5a'], [26, 14, '#c98b5a'], [22, 17.6, '#d8ccb4'], [26.6, 17.6, '#d2a866'], [31, 15, '#d2a866']]) k.box(3, 1.7, 2.4, x, .1, z, c); if (stage < 2) heap(k, r, 24, 23, 4, 20, RUB); }
    if (done && !front) { k.box(8, .1, 18, 0, .1, 20, '#e6d9bf'); for (const e of [-1, 1]) { k.box(20, .1, 2, e * 20, .1, 19, '#e6d9bf').hedge(17, 1.2, e * 21, 13.4).hedge(17, 1.2, e * 21, 25); for (let i = 0; i < 4; i++) tree(e * (13.5 + i * 5.4), 15.8, plant === 'palm' ? .9 : .8); for (const c of [0, 1, 2]) k.box(4.4, .35, 2, e * (14.5 + c * 5.6), .1, 22.2, ['#d6504a', '#e9b949', '#b56aa8'][c]); k.lamp(.5, e * 5.4, 3.6, 14).cyl(.1, .14, 3.2, e * 5.4, .2, 14, '#2c363d', 6).lamp(.5, e * 5.4, 3.6, 26).cyl(.1, .14, 3.2, e * 5.4, .2, 26, '#2c363d', 6); } k.cyl(3.4, 3.6, .8, 0, .1, 20, '#fff6e2', 20).cyl(3, 3, .1, 0, .85, 20, '#4fd0d6', 20).cyl(.4, .7, 2, 0, .8, 20, '#fff6e2', 10).ball(.6, 0, 3, 20, '#bdeef0', 0); } };
  return S;
}
// a lawn on a stone edge, deep enough to stand on a slope or in the water. water: color of the shallows around it
function ground(k, w, d, z, deep, top, edge, water) { const ring = (m, c) => round(rect([-w / 2 - m, z - d / 2 - m, w / 2 + m, z + d / 2 + m]), c).map(([x, y]) => new T.Vector2(x, -y)), slab = (m, y0, y1, c, cut = 9) => k.add(new T.ExtrudeGeometry(new T.Shape(ring(m, cut)), { depth: y1 - y0, bevelEnabled: false }).rotateX(-Q), 0, y0, 0, c); slab(0, -deep, .02, edge); slab(-1.4, 0, .1, top, 8); if (water) slab(7, -deep, -deep + .3, water, 15); }
const beam = (k, x, y, z, long, turn, w, c) => k.at(x, y, z, 0, q => { const g = new T.BoxGeometry(w, long, w); g.translate(0, long / 2, 0); g.rotateZ(turn); q.add(g, 0, 0, 0, c); });

// a landing and a boat, for the ones that stand in the water
const landing = (k, stage, x, z, ry, c, up = 0) => k.at(x, 0, z, ry, q => { const r = random(77); for (let i = 0; i < 7; i++) if (stage || [0, 1, 3].includes(i)) q.box(7, .35, 1.5, 0, -.3, .8 + i * 1.6, stage ? i % 2 ? '#b48a5e' : WOOD : '#8a7455'); for (const Z of [2, 6.5, 11]) for (const X of [-3.3, 3.3]) q.cyl(.3, .3, stage ? 6 : 4 + r() * 2, X, -5, Z, '#6b5540', 6); if (stage) q.at(9, up - 2.6, 7, Q, b => { b.slab([[-5, 1.7], [5.4, 2], [4, 0], [-4.6, 0]], 3.4, 0, 0, 0, stage === 3 ? c : '#55606a', .1); if (stage === 3) b.box(5, 1.3, 2.4, -.8, 1.8, 0, '#ffffff').box(5.8, .2, 3, -.8, 3.1, 0, GOLD); else b.box(5, 1.2, 2.4, -1.4, 1.8, 0, '#c98b5a'); }); });

const HOUSE = {
  // the Stag Lodge: a hunting palace of logs and stone
  pine(k, stage) {
    const S = works(k, stage, { seed: 311, w: '#a9683c', w2: '#8f5732', tile: '#2f6b4d', trim: '#f0dcb8', sign: '#2f4a3c' }), { fresh, done, ruin } = S, stone = fresh ? '#b9b3a6' : '#979184'; S.base(); k.box(70, 3, 14, 0, Y, -9, stone);
    S.wing(-19, -9, 21, 13, 10, { roof: 'gable', rh: 8, arch: 0 }); S.wing(19, -9, 21, 13, 10, { roof: 'gable', rh: 8, arch: 0, lost: 1 });
    S.wing(0, -7, 17, 19, 12, { roof: 'front', rh: 11, arch: 0, step: 4 }); S.tower(-33, -9, 9, 23, { cap: 'pyr', ch: 11, c: stone }); S.tower(33, -9, 9, 16, { cap: 'pyr', ch: 9, c: stone, lost: 1 });
    for (const [x, z] of [[-10, -13], [10, -13]]) k.box(2.4, fresh || x < 0 ? 24 : 15, 2.4, x, Y, z, stone); if (fresh) for (const x of [-24, -14, 14, 24]) k.at(x, Y + 11.4, -3, 0, q => q.box(3, 2.4, 3, 0, 0, 0, S.W).gable(4.4, 4, 2.4, 0, 2.4, 0, S.TILE).pane(0, 1.2, 1.55, 1.8, 1.5));
    k.box(18, .4, 4, 0, Y + 6.4, 4.4, S.TRIM); for (const x of [-8, -3, 3, 8]) k.box(.7, 6.4, .7, x, Y, 5.8, S.W2); if (ruin) k.box(12, .3, 4, 2, Y + 3, 5, '#5b4632');
    if (done) { for (const e of [-1, 1]) for (const [x, y, a, l] of [[.5, 0, .95, 2.6], [2.5, 1.4, .15, 2.4], [1.3, .7, .05, 1.9], [2.5, 1.4, 1.3, 1.4]]) beam(k, e * x, Y + 17.3 + y, 3.2, l, -e * a, .34, GOLD); k.taper(.5, .4, 1.8, 1.4, .8, 0, Y + 15.8, 3.2, GOLD); S.board('THE STAG LODGE', 12, 0, Y + 7.8, 6.5); }
    S.busy([[17, 12, 0, 3], [9, 22, -33, -4.2], ...fresh ? [[9, 15, 33, -4.2], [9, 15, 37.8, -9, Q]] : []]); S.yard();
  },
  // the Queen's Opera: a round house behind a wide front of columns
  kings(k, stage) {
    const S = works(k, stage, { seed: 322, w: '#ece0c8', w2: '#d8c6a4', tile: '#4d9c86', sign: '#7d1f2c' }), { fresh, done, ruin, r } = S; S.base(74, 34, -9);
    k.cyl(15, 15.4, 17, 0, Y, -11, S.W2, 28).cyl(15.8, 15.8, .9, 0, Y + 16.6, -11, S.TRIM, 28); for (let i = 0; i < 14; i++) k.at(0, Y, -11, i * .45, q => fresh ? q.win(0, 12.4, 15.3, 1.8, 2.6, { frame: S.TRIM }) : q.box(1.8, 2.6, .3, 0, 12.4, 15.2, DARK));
    if (ruin) { k.cyl(14.4, 14.4, .2, 0, Y + 17.4, -11, '#3f3d37', 28).add(new T.SphereGeometry(15, 22, 7, 2.6, 3.4, 0, Q).scale(1, .62, 1), 0, Y + 17.4, -11, S.TILE); if (!stage) wild(k, r, 5, -8, 10, 8, 5, Y + 17.4); } else k.add(new T.SphereGeometry(15, 28, 8, 0, 6.3, 0, Q).scale(1, .62, 1), 0, Y + 17.4, -11, S.TILE);
    if (fresh) { k.cyl(2.6, 3, 2.6, 0, Y + 26.2, -11, S.TRIM, 14); S.cap(0, Y + 28.6, -11, 5, 'dome', 4); }
    S.wing(-24, -10, 20, 20, 13, { roof: 'mansard', rh: 5 }); S.wing(24, -10, 20, 20, 13, { roof: 'mansard', rh: 5, lost: 1 }); k.box(29, 14.6, 8, 0, Y, .4, S.W).box(30, .7, 9, 0, Y + 14.4, .4, S.TRIM); k.at(0, 0, 4.42, 0, () => { S.row(28, Y + .4, 6.4, 2.6, { step: 5, arch: 1 }); S.row(28, Y + 9.2, 3, 1.8, { step: 5 }); });
    S.porch(0, 7.4, 26, 8.4, 8, 4, "THE QUEEN'S OPERA"); if (done) { for (const x of [-13, 13]) k.cyl(.8, 1, 1.4, x, Y + 15, 3, S.TRIM, 10).ball(.7, x, Y + 18.6, 3, GOLD, 1).cone(.9, 2.4, x, Y + 16.2, 3, GOLD, 10); for (const x of [-30, -18, 18, 30]) k.box(1.8, 7, .16, x, Y + 5, .3, '#b3263a').box(1.8, .4, .24, x, Y + 12, .3, GOLD); }
    S.busy([[26, 14, 0, 9], ...fresh ? [[20, 13, 24, .6], [20, 13, 34.6, -10, Q]] : [[20, 13, -24, .6]]]); S.yard();
  },
  // the Marlow Observatory: brick wings and a great telescope
  millbrook(k, stage) {
    const S = works(k, stage, { seed: 333, w: '#b5583c', w2: '#9c4a33', tile: '#4f7f78', trim: '#f7efdd', sign: '#22384a' }), { fresh, done, ruin } = S; S.base();
    S.wing(-20, -9, 20, 12, 9.4, { roof: 'hip', rh: 4 }); S.wing(20, -9, 20, 12, 9.4, { roof: 'hip', rh: 4, lost: 1 }); k.cyl(10, 10.4, 14, 0, Y, -9, S.W, 26).cyl(10.8, 10.8, .9, 0, Y + 13.6, -9, S.TRIM, 26).cyl(10.6, 10.6, .5, 0, Y + 6.6, -9, S.TRIM, 26);
    for (let i = 0; i < 9; i++) k.at(0, Y, -9, -.62 + i * .36, q => { if (fresh) q.arch(0, 1, 10.35, 1.8, 3, S.TRIM).win(0, 8.6, 10.2, 1.6, 2.8, { frame: S.TRIM }); else q.box(1.8, 4, .3, 0, 1, 10.2, DARK).box(1.6, 2.8, .3, 0, 8.6, 10.1, DARK); });
    const D = Y + 14.4; // the dome has a slit, and the telescope looks out of it
    k.cyl(9.6, 9.6, .3, 0, D, -9, '#3f3d37', 26); if (ruin) k.add(new T.SphereGeometry(10, 18, 8, 2.2, 3.1, 0, Q), 0, D, -9, S.TILE).add(new T.SphereGeometry(10, 6, 5, .1, .8, .7, .87), 0, D, -9, S.TILE); else k.add(new T.SphereGeometry(10, 26, 9, 3.58, 5.6, 0, Q), 0, D, -9, done ? '#dfe7e6' : S.TILE);
    if (stage !== 1) k.at(0, D + 1, -9, ruin ? .5 : 1.75, q => { const g = new T.CylinderGeometry(1.5, 1.8, 15, 14); g.translate(0, 6.5, 0); g.rotateX(ruin ? 1.5 : .78); q.add(g, 0, .5, 0, done ? GOLD : '#7d8a86'); });
    for (const e of [-1, 1]) { S.tower(e * 33, -9, 8.6, 12, { cap: 'dome', round: 1, lost: e > 0 }); } S.porch(0, 6, 15, 8, 4, 5, 'MARLOW OBSERVATORY'); k.box(15, 9, 5, 0, Y, 1, S.W);
    S.busy([[15, 13, 0, 7], ...fresh ? [[20, 9, 20, -2.6], [8, 13, 33, -4]] : [[20, 9, -20, -2.6]]]); S.yard();
  },
  // the Old Sea Fort: a ring of walls around a lantern keep
  calder(k, stage) {
    const S = works(k, stage, { seed: 344, w: '#cdc6b4', w2: '#b8b09c', tile: '#b5452f', sign: '#24415c' }), { fresh, done, ruin, r } = S, R = 24, n = 12, L = 2 * R * Math.tan(Math.PI / n) + .8; k.cyl(R + 3, R + 4, 1.8, 0, 0, -2, S.W2, 24).cyl(R - 1, R - 1, .12, 0, 1.75, -2, done ? '#9dbb6c' : '#8d8570', 24);
    for (let i = 0; i < n; i++) { const a = i * Math.PI * 2 / n, gap = i === 0, down = ruin && [1, 2, 7].includes(i); k.at(0, Y, -2, a, q => { if (down) { torn(q, r, L, 9, .3, 0, 0, R, 0, S.W); if (!stage) heap(q, r, 0, R + 3, 3.4, 9, RUB, -1); return; } if (gap) { for (const e of [-1, 1]) q.box(4.4, 13, 6, e * 4.6, 0, R, S.W2); q.box(6, 5, 4, 0, 7, R, S.W2).box(5, 6.4, .2, 0, .2, R - 2.4, DARK); return; } q.box(L, 9, 3.4, 0, 0, R, S.W).box(L, .6, 4, 0, 6.8, R, S.TRIM); for (let j = 0; j < 4; j++) if (!ruin || r() < .65) q.box(1.8, 1.4, 1, -L / 2 + (j + .5) * L / 4, 9, R + 1.2, S.W); for (const x of [-3, 3]) q.box(1.1, 2.2, .2, x, 3, R + 1.66, DARK); }); }
    if (stage) k.at(0, 0, 0, 0, () => { for (const e of [-1, 1]) S.teeth(e * 4.6, Y + 13, 22, 4.4, 6, S.W2); });
    k.cyl(8.6, 9.6, 17, 0, Y, -4, S.W, 20).cyl(9.4, 9, 1, 0, Y + 16.6, -4, S.TRIM, 20); for (const a of [0, .6, 1.2, Q + .1, -.5]) for (const y of [4, 10.5]) k.at(0, Y, -4, a, q => fresh ? q.win(0, y, 9.3, 1.5, 2.6, { frame: S.TRIM }) : q.box(1.5, 2.6, .5, 0, y, 9.1, DARK));
    if (stage) for (let i = 0; i < 10; i++) k.at(0, Y + 17.6, -4, i * .628, q => q.box(1.9, 1.4, 1, 0, 0, 8.6, S.W)); else { heap(k, r, 0, -4, 6, 14, RUB, Y + 17.4); wild(k, r, 0, -4, 9, 9, 5, Y + 17.4); }
    if (!ruin) k.cyl(4, 4.4, 8, 0, Y + 17.6, -4, S.W2, 14).cyl(4.8, 4.8, .5, 0, Y + 25.4, -4, S.TRIM, 14).cyl(3, 3, 4, 0, Y + 25.8, -4, done ? '#dff0f5' : '#8d989c', 12); if (done) { k.lamp(1.8, 0, Y + 27.8, -4).cone(4.2, 3.6, 0, Y + 29.8, -4, S.TILE, 14).finial(0, Y + 33, -4, 1.1); for (const x of [-4.6, 4.6]) k.flag(x, Y + 14, 22, '#c4452f', 5); for (const [x, z] of [[-14, 4], [14, 4], [-15, -8], [15, -10], [0, -19]]) k.tree(x, z, .9, Y, 0); for (const [x, z] of [[-34, 22], [-28, 27], [34, -20], [33, 24], [-34, -20]]) k.tree(x, z, 1.1, 0, 0); for (const e of [-1, 1]) k.cyl(.1, .14, 3.2, e * 7, .2, 28, '#2c363d', 6).lamp(.5, e * 7, 3.6, 28); k.box(8, .1, 6, 0, .1, 27, '#e6d9bf'); S.board('THE OLD SEA FORT', 7.6, 0, Y + 10.4, 24.2); }
    else if (ruin) k.cyl(4, 4.4, 3, 0, Y + 17.4, -4, S.W2, 14); if (!stage) { ivy(k, r, -12, Y, 20.4, 9, 7, 16); ivy(k, r, 0, Y, 5.6, 10, 12, 18); wild(k, r, -26, 24, 16, 8, 14); wild(k, r, 28, 22, 14, 10, 14); k.tree(-33, 22, 1.3, 0, 0).tree(32, 20, 1.1, 0, 0); } S.busy([[12, 16, 0, 5.8], [11, 9, 13.4, 21.2, .5236]]); if (stage === 1 || stage === 2) for (const [x, c] of [[-31, '#2c5d8f'], [31, '#e9a820']]) k.box(9, 3, 3.2, x, .1, 24, c).box(9.2, .2, 3.4, x, 3.1, 24, '#dfe6ea');
  },
  // the Swan House: a boathouse palace on piles over the lake
  merrin(k, stage) {
    const S = works(k, stage, { seed: 355, w: '#f3ead6', w2: '#d9cbad', tile: '#3f7a5a', trim: '#7a4b2c', sign: '#2f4a3c' }), { fresh, done, ruin, r } = S; for (let x = -36; x <= 36; x += 8) for (const z of [-22, -8, 6, 20]) k.cyl(.5, .5, 5, x, -4.6, z, '#5b4632', 6); k.box(78, .8, 46, 0, .1, -1, done ? '#c08f5c' : ruin ? '#8a7455' : '#b48a5e'); if (!stage) for (const [x, z, w, d] of [[24, 17, 11, 6], [-30, 18, 6, 9], [8, 20, 7, 4]]) k.box(w, .1, d, x, .86, z, '#1d4a52');
    const y = .9; S.wing(-22, -10, 22, 13, 7, { roof: 'gable', rh: 6.4, floors: 1, y, step: 4.2 }); S.wing(22, -10, 22, 13, 7, { roof: 'gable', rh: 6.4, floors: 1, y, step: 4.2, lost: 1 });
    k.cyl(12, 12, 8, 0, y, -7, S.W, 8).cyl(12.6, 12.6, .6, 0, y + 7.8, -7, S.TRIM, 8); for (let i = 0; i < 8; i++) k.at(0, y, -7, i * Math.PI / 4 + Math.PI / 8, q => { fresh ? q.arch(-2, .4, 11.2, 2.6, 4, S.TRIM).arch(2, .4, 11.2, 2.6, 4, S.TRIM) : q.box(2.6, 5, .2, -2, .4, 11.1, DARK).box(2.6, 5, .2, 2, .4, 11.1, DARK); });
    k.cyl(8, 15.6, 6, 0, y + 8.4, -7, S.TILE, 8).cyl(7.4, 7.4, 4.4, 0, y + 14.4, -7, S.W, 8); for (let i = 0; i < 8; i++) k.at(0, y + 15, -7, i * Math.PI / 4 + Math.PI / 8, q => fresh ? q.win(0, .3, 6.92, 2.6, 2.4, { frame: S.TRIM }) : q.box(2.6, 2.4, .2, 0, .3, 6.86, DARK)); if (ruin) { k.cyl(6.6, 6.6, .1, 0, y + 18.8, -7, '#3f3d37', 8); for (let i = 0; i < 8; i++) if (i % 3) k.at(0, y + 18.8, -7, i * Math.PI / 4, q => q.slab([[0, 6], [.4, 6.4], [9, .3], [9, 0]], .35, -9, 0, 0, '#5b4632')); } else { k.cone(10.6, 7, 0, y + 18.6, -7, S.TILE, 8); }
    if (done) k.cyl(.3, .4, 1.4, 0, y + 25, -7, GOLD, 8).at(0, y + 27, -7, 0, q => q.ball(1.3, 0, 0, 0, '#ffffff', 1).ball(1, -1.2, .3, 0, '#ffffff', 1).cyl(.26, .36, 2.6, 1, .3, 0, '#ffffff', 8).ball(.5, 1.2, 3, 0, '#ffffff', 1).slab([[0, 0], [1, -.2], [0, -.4]], .3, 1.6, 3.1, 0, '#e08a2c')); // the swan
    S.tower(-36, -8, 6.6, 18, { cap: 'cone', ch: 9, y, round: 1 }); for (const e of [-1, 1]) { k.box(3, .5, 14, e * 14, -.6, 27, ruin ? '#7a6648' : '#c08f5c'); for (const z of [24, 32]) k.cyl(.3, .3, 4, e * 14, -3.6, z, '#5b4632', 6); }
    if (done) { for (const [x, c] of [[-18.4, '#c4452f'], [-9.6, '#ffffff'], [9.6, '#e9b949'], [18.4, '#3f7a5a']]) k.at(x, -1, 28, Q, q => q.slab([[-4, 1.2], [4.4, 1.6], [3, 0], [-3, 0]], 2.4, 0, 0, 0, c, .1).box(3, .3, 1.6, 0, 1.2, 0, '#a8824f')); for (const x of [-37, -26, -13, 13, 26, 37]) k.cyl(.1, .14, 3.4, x, y, 20.6, '#2c363d', 6).lamp(.5, x, y + 3.8, 20.6); for (const x of [-30, -22, 22, 30]) k.parasol(x, 11, x < 0 ? '#c4452f' : '#e9b949', y).lounger(x + 1.6, 11.6, y); for (const e of [-1, 1]) k.box(24, .7, 1.4, e * 25, y, 20.4, '#7a4b2c').box(23.6, .6, 1.1, e * 25, y + .6, 20.4, '#d6504a'); S.board('THE SWAN HOUSE', 9, 0, y + 7, 4.4); }
    if (!stage) { wild(k, r, -20, 12, 30, 14, 14, y); heap(k, r, 18, 8, 6, 14, ['#6b5540', '#8a7455', '#5b4632'], y); ivy(k, r, -20, y, -3, 18, 5, 22); ivy(k, r, -36, y, -4.6, 5, 10, 12); } S.busy([[18, 5.4, 0, 4.6, 0, y], ...fresh ? [[22, 7, 22, -3, 0, y]] : [[22, 7, -22, -3, 0, y]]]); if (stage === 1 || stage === 2) for (const [x, z, c] of [[-28, 14, '#2c5d8f'], [28, 14, '#d2a866'], [32, 14, '#c98b5a']]) k.box(x < 0 ? 9 : 3, x < 0 ? 3 : 1.7, 3, x, y, z, c);
  },
  // the Mirador: a film star's desert palace around a bell tower
  mesa(k, stage) {
    const S = works(k, stage, { seed: 366, w: '#f7ecd9', w2: '#ead8ba', tile: '#c65f3a', trim: '#d9a066', sign: '#1c6f78', stone: '#e3c795' }), { fresh, done, ruin, r } = S; S.base();
    S.wing(20, -9, 26, 14, 7.4, { roof: 'hip', rh: 3, floors: 1, step: 3.6, lost: 1 }); S.wing(-8, -11, 24, 16, 11, { roof: 'hip', rh: 3.6 }); S.wing(-30, -9, 12, 20, 8, { roof: 'hip', rh: 3, floors: 1 });
    // the bell tower, in three steps with open arches
    const x = -18, z = 1; k.box(9, 18, 9, x, Y, z, S.W).box(9.8, .8, 9.8, x, Y + 18, z, S.TRIM); S.sides(x, z, 9, 9, () => S.row(9, Y + 12, 3, 1.6, { step: 4 })); const open = (w, y, h) => { for (const a of [-1, 1]) for (const b of [-1, 1]) k.box(1.6, h, 1.6, x + a * (w / 2 - .8), y, z + b * (w / 2 - .8), S.W); k.box(w, 1.6, w, x, y + h, z, S.W).box(w + .7, .5, w + .7, x, y + h + 1.6, z, S.TRIM); }; if (ruin) { torn(k, r, 8, 6, .3, x, Y + 18.8, z + 3.4, 0, S.W); torn(k, r, 8, 6, .4, x + 3.4, Y + 18.8, z, Q, S.W2); if (stage < 1) heap(k, r, x + 8, z + 6, 3, 12, RUB); } else { open(7.4, Y + 18.8, 4.4); open(5, Y + 25.4, 3); S.cap(x, Y + 30.4, z, 5, 'dome', 3); k.cyl(.5, 1.1, 1.6, x, Y + 20.4, z, done ? GOLD : '#7d6a4a', 10); }
    // the arcade across the front, and a tiled dome over the hall
    for (let i = 0; i < 8; i++) { const X = 8.4 + i * 3.5; if (!stage && [3, 5, 6].includes(i)) { k.box(.9, 1.6 + r() * 2, .9, X, Y, 2.4, S.W); continue; } k.box(.9, 4.6, .9, X, Y, 2.4, S.W); } if (stage) k.box(25.6, 1.4, 1.2, 20.6, Y + 4.6, 2.4, S.W).box(26, .3, 4.6, 20.6, Y + 6, .8, S.TILE); k.cyl(5.4, 5.6, 2.4, -4, Y + 13, -11, S.W, 18); if (ruin) k.add(new T.SphereGeometry(5.6, 14, 7, 2.4, 3.9, 0, Q), -4, Y + 15.4, -11, '#7f9a96'); else k.dome(5.6, -4, Y + 15.4, -11, done ? '#2a8fa8' : '#7f9a96').finial(-4, Y + 20.6, -11, 1);
    if (done) { S.board('THE MIRADOR', 11, -4, Y + 8.4, -2.7); for (let i = 0; i < 9; i++) k.lamp(.26, 7 + i * 3.4, Y + 4, 3.2); for (const [a, b, c] of [[-34, 13, '#b8336a'], [-25, 13, '#d6504a'], [9, 8.4, '#b8336a'], [33, 8.4, '#d6504a']]) for (let i = 0; i < 6; i++) k.ball(.7 + r() * .5, a + r() * 4, 1 + r() * 1.6, b + r(), c, 0); }
    S.busy([[9, 20, x, z + 5.2], ...fresh ? [[26, 7, 20, -1.6]] : [[18, 11, -6, -2.6]]]); S.yard({ plant: 'palm' });
  },
  // the Sovereign Depot: a station built for one royal train
  halden(k, stage) {
    const S = works(k, stage, { seed: 377, w: '#dcc9a2', w2: '#c2ab80', tile: '#3d5a66', sign: '#7d1f2c' }), { fresh, done, ruin, r } = S; S.base();
    // the train shed behind: iron ribs, then glass
    const L = 62, R = 8.6; for (let i = 0; i <= 10; i++) { if (!stage && [6, 7, 9].includes(i)) continue; k.at(-L / 2 + i * L / 10, Y + 5, -15, Q, q => q.add(new T.TorusGeometry(R, .28, 5, 14, Math.PI), 0, 0, 0, fresh ? '#2f5d52' : '#6b5d4c')); for (const e of [-1, 1]) k.box(.6, 5, .6, -L / 2 + i * L / 10, Y, -15 + e * R, fresh ? '#2f5d52' : '#6b5d4c'); } if (done) k.add(new T.CylinderGeometry(R - .2, R - .2, L, 18, 1, true, 0, Math.PI).rotateZ(Q), 0, Y + 5, -15, '#a9d6d2').lamp(.5, L / 2 - 1, Y + 9, -15); else if (ruin) k.add(new T.CylinderGeometry(R - .2, R - .2, 16, 10, 1, true, .7, 1.8).rotateZ(Q), -20, Y + 5, -15, '#8fa39d');
    k.box(76, .2, 1, 0, Y, -13.6, '#5b4632').box(76, .3, .2, 0, Y + .2, -14, '#8b969e').box(76, .3, .2, 0, Y + .2, -17, '#8b969e');
    S.wing(-19, -2, 24, 8, 9, { roof: 'mansard', rh: 4, step: 3.8 }); S.wing(19, -2, 24, 8, 9, { roof: 'mansard', rh: 4, step: 3.8, lost: 1 }); S.wing(0, -1, 15, 11, 14, { roof: 'front', rh: 7, step: 4.4 }); S.tower(-33, -1, 8, 15, { cap: 'cone', ch: 11, round: 1 }); S.tower(33, -1, 8, 15, { cap: 'cone', ch: 11, round: 1, lost: 1 });
    k.add(new T.CylinderGeometry(2.6, 2.6, .4, 24).rotateX(Q), 0, Y + 16.6, 5.2, S.TRIM).add(new T.CylinderGeometry(2.2, 2.2, .5, 24).rotateX(Q), 0, Y + 16.6, 5.2, done ? '#ffffff' : '#a39c8b'); beam(k, 0, Y + 16.6, 5.52, 1.7, ruin ? 2 : -.9, .2, DARK); beam(k, 0, Y + 16.6, 5.52, 1.3, ruin ? 2.6 : .7, .2, DARK); // it stopped long ago
    if (stage) k.box(20, .5, 6, 0, Y + 6.4, 7, fresh ? '#2f5d52' : '#7d8a80'); for (const x of [-9, -3.4, 3.4, 9]) k.cyl(.25, .3, 6.4, x, Y, 9.6, fresh ? '#2f5d52' : '#6b5d4c', 8);
    if (done) { S.board('SOVEREIGN DEPOT', 13, 0, Y + 7.8, 9.8); k.at(27, Y + .4, -15.5, 0, q => q.box(17, 4, 3.4, 0, .8, 0, '#7d1f2c').box(17.2, .5, 3.6, 0, 3, 0, GOLD).box(17, .6, 3, 0, 4.8, 0, '#fff6e2').box(16, .8, 2.6, 0, 0, 0, '#2c363d')); for (let i = 0; i < 6; i++) k.at(27 - 6.6 + i * 2.6, Y, -13.7, 0, q => q.win(0, 2.2, 0, 1.5, 1.3, { frame: GOLD, bar: 0 })); for (const x of [-26, -12, 12, 26]) k.flag(x, Y + 13.4, 1, '#7d1f2c', 5); }
    S.busy([[15, 14, 0, 5.4], [8, 15, -33, 3.6], ...fresh ? [[24, 9, 19, 2.6], [8, 15, 33, 3.6]] : []]); S.yard();
  },
  // Skald Hall: a tarred timber hall with a roof in five steps
  frost(k, stage) {
    const S = works(k, stage, { seed: 388, w: '#5a3a28', w2: '#4a2f22', tile: '#2b3138', trim: '#c9803a', sign: '#24303a', stone: '#8d9499' }), { fresh, done, ruin, r } = S; S.base(74, 31, -8);
    const tier = (w, d, y, h, rh, x = 0) => { k.box(w, h, d, x, Y + y, -8, S.W); S.sides(x, -8, w, d, q => S.row(q, Y + y + h * .25, h * .5, 1.1, { step: 3.6 })); k.at(x, Y + y + h, -8, Q, q => q.gable(d + 4.4, w + 3, rh, 0, 0, 0, S.TILE)); for (const e of [-1, 1]) k.at(x, Y + y + h, -8, 0, q => q.box(w + 3.2, .3, .4, 0, -.1, e * (d / 2 + 2.1), S.TRIM)); };
    if (ruin) { k.box(48, 7, 17, 0, Y, -8, S.W); S.sides(0, -8, 48, 17, q => S.row(q, Y + 1.8, 3.4, 1.3, { step: 4 })); k.at(-10, Y + 7, -8, Q, q => q.gable(21.4, 30, 9, 0, 0, 0, S.TILE)); k.box(18, .2, 15, 15, Y + 7, -8, '#2d2620'); for (let i = 0; i < 6; i++) for (const e of [-1, 1]) if (stage || (i + e) % 3) k.at(8 + i * 3.4, Y + 7, -8, Q, q => q.slab(e > 0 ? [[10, 0], [10.6, 0], [.3, 9], [-.3, 9]] : [[-10, 0], [-10.6, 0], [-.3, 9], [.3, 9]].reverse(), .5, 0, 0, 0, '#5b4632')); torn(k, r, 14, 8, .4, -12, Y + 13, -5, 0, S.W); }
    else { tier(48, 17, 0, 7, 8); tier(34, 11, 11, 4.4, 6); tier(20, 7, 18.4, 3.6, 5); k.box(4, 5, 4, 0, Y + 25, -8, S.W); S.cap(0, Y + 30, -8, 4, 'pyr', 11); }
    for (const e of [-1, 1]) { S.tower(e * 32, -8, 8, 10, { cap: 'pyr', ch: 9, lost: e > 0, c: S.W2, step: 6 }); } k.box(9, 6, 5, 0, Y, 2.6, S.W2); if (stage) k.gable(13, 7, 7, 0, Y + 6, 3, S.TILE).gable(8, 7.2, 4, 0, Y + 6.02, 3, S.W2); k.box(3.4, 4.6, .2, 0, Y, 5.2, fresh ? '#c9803a' : DARK);
    if (done) { for (const [x, y] of [[-25.4, 14.6], [25.4, 14.6], [-18.4, 21], [18.4, 21], [-11.4, 26.6], [11.4, 26.6]]) k.at(x, Y + y, -8, x < 0 ? Math.PI : 0, q => q.slab([[-1.4, 0], [.6, -.4], [2.2, 2.2], [3.8, 2], [3.5, 3], [1.6, 3.6]], .7, 0, 0, 0, GOLD)); S.board('SKALD HALL', 7, 0, Y + 6.2, 6.7); for (const x of [-16, -8, 8, 16]) k.box(1.6, 4, .2, x, Y + 2, .9, '#b3263a').cyl(.1, .12, 3, x * 1.2, 0, 10.4, '#2c363d', 6).lamp(.55, x * 1.2, 3.4, 10.4); k.cyl(2.2, 2.6, .7, 0, .1, 21, '#6d7479', 10).lamp(1, 0, 1.4, 21); for (const e of [-1, 1]) for (let i = 0; i < 3; i++) k.at(e * (18 + i * 7), 0, 18, 0, q => q.cone(1.8, 5, 0, .8, 0, '#2f7350', 7)); }
    S.busy([[14, 13, -14, 1.6], ...fresh ? [[14, 13, 14, 1.6], [8, 10, 32, -3.6]] : [[8, 10, -32, -3.6]]]); S.yard({ plant: 'none', front: 1 }); if (!stage) heap(k, r, 15, 5, 6, 14, ['#5b4632', '#4a3a2a', '#6b5540'], Y);
  },
  // Chateau Verdane: slate cones over a wine lord's house
  vine(k, stage) {
    const S = works(k, stage, { seed: 399, w: '#f0dfb8', w2: '#ddc794', tile: '#4a6b8a', sign: '#6b2440' }), { fresh, done } = S; S.base();
    S.wing(-17, -9, 19, 13, 11, { roof: 'mansard', rh: 7 }); S.wing(17, -9, 19, 13, 11, { roof: 'mansard', rh: 7, lost: 1 }); S.wing(0, -8, 16, 17, 15, { roof: 'hip', rh: 10, floors: 3 }); S.tower(-30, -5, 9, 16, { round: 1, cap: 'cone', ch: 13 }); S.tower(30, -5, 9, 16, { round: 1, cap: 'cone', ch: 13, lost: 1 }); S.tower(-8.6, -1, 5.6, 20, { round: 1, cap: 'cone', ch: 10 }); S.tower(8.6, -1, 5.6, 20, { round: 1, cap: 'cone', ch: 10 });
    if (fresh) for (const x of [-21, -13, 13, 21]) k.at(x, Y + 11.4, -3, 0, q => q.box(2.4, 3, 2, 0, 0, 0, S.TRIM).gable(3.2, 2.4, 1.6, 0, 3, 0, S.TILE).pane(0, 1.5, 1.05, 1.4, 1.9)); k.box(7, .6, 5, 0, Y + 6.2, 2.4, S.TRIM); for (const x of [-3, 3]) k.cyl(.5, .6, 6.2, x, Y, 4.2, S.TRIM, 10); k.box(3, 4.6, .2, 0, Y, .6, fresh ? '#6b2440' : DARK); S.board('CHATEAU VERDANE', 11, 0, Y + 7.8, 1);
    if (done) { for (const e of [-1, 1]) for (let j = 0; j < 4; j++) k.box(22, 1.5, .8, e * 22, .1, 12 + j * 4, j % 2 ? '#5f8f3c' : '#4c7a34').box(22, .5, .5, e * 22, 1.5, 12 + j * 4, '#7b4a8c'); k.box(8, .1, 18, 0, .1, 20, '#e6d9bf'); for (const e of [-1, 1]) for (let i = 0; i < 3; i++) k.cypress(e * 6, 13 + i * 6, 1); k.lamp(.5, -4.6, 3.6, 11).cyl(.1, .14, 3.2, -4.6, .2, 11, '#2c363d', 6).lamp(.5, 4.6, 3.6, 11).cyl(.1, .14, 3.2, 4.6, .2, 11, '#2c363d', 6); }
    S.busy([[14, 15, 0, 3.4], ...fresh ? [[18, 11, 17, -2], [8, 16, 30, 0]] : [[18, 11, -17, -2]]]); S.yard({ plant: 'cypress', front: 1 });
  },
  // the Zafira: onion domes and horseshoe arches off the beach
  brisa(k, stage) {
    const S = works(k, stage, { seed: 410, w: '#f6b8a0', w2: '#e99a86', tile: '#2f6fb5', trim: '#fff6e2', sign: '#2f4f8f' }), { fresh, done, ruin, r } = S; S.base();
    S.wing(-20, -9, 22, 13, 9, { roof: 'flat', step: 3.2 }); S.wing(20, -9, 22, 13, 9, { roof: 'flat', step: 3.2, lost: 1 }); k.box(19, 14, 18, 0, Y, -8, S.W).box(20, .8, 19, 0, Y + 13.6, -8, S.TRIM); k.at(0, 0, 1.02, 0, () => { S.row(19, Y + .4, 7.4, 3.6, { step: 6, arch: 1 }); S.row(19, Y + 9.8, 2.4, 1.2, { step: 2.6 }); }); k.at(9.52, 0, -8, Q, () => S.row(18, Y + 2, 7, 2.6, { step: 5, arch: 1 }));
    k.cyl(7.4, 7.8, 5, 0, Y + 14.4, -8, S.W2, 20).cyl(8, 8, .6, 0, Y + 19, -8, S.TRIM, 20); for (let i = 0; i < 12; i++) k.at(0, Y + 15, -8, i * .524, q => fresh ? q.win(0, .4, 7.64, 1.3, 2.6, { frame: S.TRIM }) : q.box(1.3, 2.6, .2, 0, .4, 7.6, DARK));
    if (ruin) { k.cyl(7, 7, .2, 0, Y + 19.5, -8, '#3f3d37', 20); for (let i = 0; i < 10; i++) if (stage || i % 4 !== 1) k.at(0, Y + 19.6, -8, i * .628, q => q.slab([[6.4, 0], [7, 0], [8.6, 4], [7.6, 8], [4, 12], [3.7, 11.6], [7, 7.6], [7.9, 4]], .35, 0, 0, 0, '#7a6a58')); } else { S.cap(0, Y + 19.6, -8, 15.4, 'onion', 17); if (done) for (let i = 0; i < 16; i++) k.lamp(.26, Math.sin(i * .393) * 8.8, Y + 24.6, -8 + Math.cos(i * .393) * 8.8); }
    for (const [x, z, lost] of [[-32.6, -4, 0], [32.6, -4, 1], [-11.4, 1, 0], [11.4, 1, 0]]) S.tower(x, z, 4.6, 20, { round: 1, cap: 'onion', ch: 6.4, lost, slit: .9, step: 6.4, c: S.W2 }); for (const e of [-1, 1]) if (fresh) S.teeth(e * 20, Y + 9.4, -9, 21, 12, S.TRIM);
    if (done) { S.board('THE ZAFIRA', 9, 0, Y + 9, 1.3); for (let i = 0; i < 14; i++) k.box(2.4, .1, 2.4, -33 + i * 5, 1.86, 5.2, i % 2 ? '#2f6fb5' : '#f6dc98'); }
    S.busy([[18, 14, 0, 2.6], ...fresh ? [[22, 9, 20, -2]] : [[22, 9, -20, -2]]]); S.yard({ plant: 'palm' });
  },
  // Carrow Keep: four square towers on the hill above the minster
  carrow(k, stage) {
    const S = works(k, stage, { seed: 421, w: '#c9bfa8', w2: '#b3a88f', tile: '#8f4a34', trim: '#ded5c0', sign: '#5a1f2a', stone: '#b9ae96' }), { fresh, done, ruin, r } = S; S.base(66, 40, -4);
    S.wing(0, -11, 25, 18, 18, { roof: 'none', floors: 3, step: 5, arch: 1 }); S.teeth(0, Y + 18, -11, 24, 17); for (const [x, z, h, lost] of [[-14, -20, 25, 0], [14, -20, 23, 0], [-14, -2, 24, 0], [14, -2, 24, 1]]) S.tower(x, z, 8, h, { cap: 'wall', lost, slit: .9, step: 6 });
    for (const [x, w, lost] of [[-20, 20, 0], [20, 20, 1]]) { if (lost && ruin) torn(k, r, w, 8, .25, x, Y, 11, 0, S.W, 3); else { k.box(w, 8, 2.6, x, Y, 11, S.W); S.teeth(x, Y + 8, 11, w - 1, 1.8); } } for (const x of [-31, 31]) { k.box(2.6, x < 0 || fresh ? 8 : 3, 30, x, Y, -4, S.W); S.tower(x, 11, 7, 12, { cap: fresh ? 'cone' : 'wall', ch: 7, round: 1, lost: x > 0 }); }
    for (const e of [-1, 1]) k.box(4, 13, 6, e * 5.4, Y, 11.6, S.W2); k.box(8, 5, 5, 0, Y + 7.4, 11.6, S.W2).box(6.4, 7.4, .3, 0, Y, 10, fresh ? '#5b4632' : DARK); if (stage) S.teeth(0, Y + 13, 11.6, 14, 5, S.W2); S.wing(-23, -8, 11, 20, 7, { roof: 'gable', rh: 6, floors: 1, lost: 0 });
    if (done) { for (const [x, z, y] of [[-14, -20, 27.6], [14, -20, 25.6], [-14, -2, 26.6], [14, -2, 26.6]]) k.flag(x, Y + y, z, '#b3263a', 6); for (const x of [-6, 0, 6]) k.box(2, 7, .16, x, Y + 9, -1.9, '#b3263a').box(2, .4, .22, x, Y + 16, -1.9, GOLD); S.board('CARROW KEEP', 8, 0, Y + 11, 14.7); for (const e of [-1, 1]) k.lamp(.5, e * 5.4, Y + 6, 15).tree(e * 20, 4, .9, Y, 0); }
    if (!stage) { heap(k, r, 18, 15, 6, 22, RUB, Y); ivy(k, r, -20, Y, 12.4, 16, 6, 24); } S.busy([[20, 18, 0, -1.6], ...fresh ? [[8, 24, 14, 2.2]] : [[14, 8, -20, 12.6]]]); S.yard({ front: 1 }); if (done) { k.box(7, .1, 13, 0, .1, 22, '#e6d9bf'); for (const e of [-1, 1]) for (let i = 0; i < 3; i++) k.tree(e * (12 + i * 8), 23, .9, .1, 0); }
  },
  // the Relay: the first radio palace, under a mast that called across the sea
  silver(k, stage) {
    const S = works(k, stage, { seed: 432, w: '#eef0ea', w2: '#d5dad4', tile: '#1f8f8a', trim: '#1f8f8a', sign: '#10363c' }), { fresh, done, ruin, r } = S; S.base();
    for (const e of [-1, 1]) { const x = e * 23; if (ruin && e > 0) S.ruinBox(x, -8, 24, 13, 9); else { k.box(20, 9, 13, e * 21, Y, -8, S.W).add(new T.CylinderGeometry(6.5, 6.5, 9, 20), e * 31, Y + 4.5, -8, S.W); for (const y of [1.6, 5.6]) { k.box(20.2, 2, 13.2, e * 21, Y + y, -8, fresh ? '#6fa3b8' : DARK).cyl(6.6, 6.6, 2, e * 31, Y + y, -8, fresh ? '#6fa3b8' : DARK, 20); if (done) k.glow(19.6, .16, .1, e * 21, Y + y + 2.1, -1.4); } k.box(20.6, .7, 13.6, e * 21, Y + 8.8, -8, S.TRIM).cyl(6.9, 6.9, .7, e * 31, Y + 8.8, -8, S.TRIM, 20); } }
    const step = (w, d, y, h) => { k.box(w, h, d, 0, Y + y, -8, S.W).box(w + .5, .6, d + .5, 0, Y + y + h, -8, S.TRIM); const n = Math.round(w / 3); for (let i = 0; i <= n; i++) k.box(.7, h + .8, .5, -w / 2 + i * w / n, Y + y, -8 + d / 2 + .2, fresh ? '#ffffff' : S.W2); for (let i = 0; i < n; i++) for (let f = 0; f < Math.floor(h / 4); f++) fresh ? k.lite(-w / 2 + (i + .5) * w / n, Y + y + 1 + f * 4, -8 + d / 2 + .06, 1.5, 2.4) : k.box(1.5, 2.4, .1, -w / 2 + (i + .5) * w / n, Y + y + 1 + f * 4, -8 + d / 2 + .04, DARK); k.at(w / 2, 0, -8, Q, () => { for (let f = 0; f < Math.floor(h / 4); f++) S.row(d, Y + y + 1 + f * 4, 2.4, 1.5, { step: 3 }); }); };
    step(24, 17, 0, 14); step(16, 12, 14.4, 10); if (ruin) { torn(k, r, 9, 8, .4, 0, Y + 24.8, -4, 0, S.W); torn(k, r, 8, 8, .5, 4, Y + 24.8, -8, Q, S.W2); } else step(9, 8, 24.8, 9);
    const mast = (y, h, x = 0, tilt = 0) => k.at(x, y, -8, 0, q => { for (const a of [-1.1, 1.1]) for (const b of [-1.1, 1.1]) { const g = new T.BoxGeometry(.3, h, .3); g.translate(a, h / 2, 0); g.rotateZ(tilt); q.add(g, 0, 0, b, done ? '#e0523a' : '#8a5a45'); } for (let i = 1; i < h / 3; i++) { const g = new T.BoxGeometry(2.4, .24, 2.4); g.translate(0, i * 3, 0); g.rotateZ(tilt); q.add(g, 0, 0, 0, done && i % 2 ? '#ffffff' : done ? '#e0523a' : '#8a5a45'); } }); if (ruin) { mast(Y + 25, 8); if (!stage) mast(Y + 27, 17, 1, -2.1); } else { mast(Y + 34.4, done ? 24 : 12); if (done) for (const [y, R] of [[44, 3.6], [50, 2.8], [56, 2]]) { k.add(new T.TorusGeometry(R, .22, 6, 20).rotateX(Q), 0, Y + y, -8, S.TILE); for (let i = 0; i < 8; i++) k.lamp(.24, Math.sin(i * .785) * R, Y + y, -8 + Math.cos(i * .785) * R); } }
    if (done) { k.lamp(.8, 0, Y + 59, -8); S.board('THE RELAY', 11, 0, Y + 5.6, 1.6); } k.box(13, .5, 4, 0, Y + 4.4, 2.4, S.TRIM); k.box(5, 4, .2, 0, Y, .64, fresh ? '#33424b' : DARK); S.busy([[24, 14, 0, 2.2], ...fresh ? [[16, 10, 0, -.6, 0, Y + 14.6]] : [[18, 9, -20, -1.4]]]); S.yard();
  },
  // the Pearl Palace: three scallop shells where the divers sold their pearls
  coral(k, stage) {
    const S = works(k, stage, { seed: 443, w: '#fff1e0', w2: '#f3d6c2', tile: '#f08f7f', trim: '#ffffff', sign: '#1c6f78', stone: '#f3e3c3' }), { fresh, done, ruin, r } = S; S.base();
    // a shell standing up: ribs in a fan
    const shell = (x, y, z, R, part = 1) => { const n = 11, d = Math.PI * .94 / n; for (let i = 0; i < n * part; i++) { const a = Math.PI * .03 + i * d, b = a + d, m = (a + b) / 2, L = R * (.86 + .14 * Math.sin(m)) * (ruin && r() < .4 ? .6 + r() * .3 : 1), P = [[0, 0], [Math.cos(a) * L * .95, Math.sin(a) * L * .95], [Math.cos(m) * L * 1.03, Math.sin(m) * L * 1.03], [Math.cos(b) * L * .95, Math.sin(b) * L * .95]]; k.slab(P, i % 2 ? 2.2 : 1.6, x, y, z, i % 2 ? S.TILE : done ? '#ffd3c4' : dull(S.TILE, '#ffffff', .25)); if (done) k.lamp(.34, x + Math.cos(m) * L * 1.04, y + Math.sin(m) * L * 1.04, z + .6); } k.cyl(R * .16, R * .2, 1, x, y - .4, z + .6, S.TRIM, 12); };
    S.wing(-19, -9, 22, 13, 7.4, { roof: 'flat', floors: 1, step: 3.6 }); S.wing(19, -9, 22, 13, 7.4, { roof: 'flat', floors: 1, step: 3.6, lost: 1 }); k.cyl(11.4, 11.8, 9.4, 0, Y, -8, S.W, 26).cyl(12.2, 12.2, .8, 0, Y + 9.2, -8, S.TRIM, 26); for (let i = 0; i < 9; i++) k.at(0, Y, -8, -.75 + i * .38, q => fresh ? q.arch(0, .4, 11.75, 2.5, 4.6, S.TRIM) : q.box(2.5, 5.8, .4, 0, .4, 11.6, DARK));
    shell(0, Y + 9.6, -5, 17, stage ? 1 : .8); if (!ruin || true) shell(-24, Y + 7.8, -6, 9); if (fresh) shell(24, Y + 7.8, -6, 9); if (done) k.ball(2.2, 0, Y + 12.2, -2.4, '#ffffff', 2); if (ruin && !stage) k.at(17, 1.2, 9, 0, q => q.at(0, 0, 0, .4, m => m.slab([[0, 0], [7, 1.6], [6.4, 4], [3, 5]], 1.6, 0, 0, 0, S.TILE)));
    for (const x of [-34, 34]) S.tower(x, -7, 6, 11, { round: 1, cap: 'dome', lost: x > 0 }); S.board('THE PEARL PALACE', 11, 0, Y + 7.6, 4.3); S.busy([[18, 12, 0, 4.8], ...fresh ? [[22, 8, 19, -2]] : [[22, 8, -19, -2]]]); S.yard({ plant: 'palm' });
  },
  // the Sunburst Palace: left over from a world's fair
  aurelia(k, stage) {
    const S = works(k, stage, { seed: 454, w: '#f5e7c4', w2: '#e3cd98', tile: '#c99a35', sign: '#5a1f2a' }), { fresh, done, ruin, r } = S; S.base();
    // two curved colonnades, coming forward at the ends
    for (const e of [-1, 1]) for (let i = 0; i < 9; i++) { const a = .12 + i * .155, x = e * (11 + Math.sin(a) * 25), z = 12 - Math.cos(a) * 26, gone = ruin && e > 0 && i > 2; k.at(x, Y, z, -e * a * .9, q => { if (gone) { if (!stage || i % 2) q.cyl(.8, .9, 1 + r() * 3, 0, 0, 0, S.W2, 10); return; } q.cyl(.75, .85, 9, 0, 0, 0, S.TRIM, 10).cyl(.75, .85, 9, 0, 0, -4.4, S.TRIM, 10).box(4.6, 1.8, 6.6, 0, 9, -2.2, S.W).box(5, .5, 7, 0, 10.8, -2.2, S.TRIM); if (done) q.lamp(.35, 0, 8.4, -2.2).ball(.7, 0, 12, -2.2, GOLD, 1); }); } if (!stage) heap(k, r, 25, -2, 7, 20, RUB, Y);
    const tier = (w, y, h) => { k.box(w, h, w * .8, 0, Y + y, -11, S.W).box(w + .8, .8, w * .8 + .8, 0, Y + y + h, -11, S.TRIM); S.sides(0, -11, w, w * .8, q => { for (let f = 0; f < Math.floor(h / 6); f++) S.row(q, Y + y + 1.2 + f * 6, 4, 1.5, { step: 3.4, arch: 1 }); }); }; tier(20, 0, 14); tier(14, 14.8, 9); if (ruin) { torn(k, r, 9, 9, .35, 0, Y + 24.6, -7.6, 0, S.W); torn(k, r, 7, 9, .5, 4, Y + 24.6, -11, Q, S.W2); } else { tier(9, 24.6, 10); k.taper(8, 6.4, 5, 3, 2.4, 0, Y + 35.4, -11, S.TILE); }
    const sun = (y, R, n = 24) => { for (let i = 0; i < n; i++) { if (ruin && r() < .45) continue; beam(k, Math.sin(i * 6.283 / n) * R * .5, y + Math.cos(i * 6.283 / n) * R * .5, -5.4, R * (i % 2 ? .42 : .62), -i * 6.283 / n, .5, done ? GOLD : '#9a8455'); } k.add(new T.CylinderGeometry(R * .5, R * .5, .7, 28).rotateX(Q), 0, y, -5.4, done ? '#ffd65c' : '#a08a5a'); if (done) for (let i = 0; i < 12; i++) k.lamp(.34, Math.sin(i * .5236) * R * .43, y + Math.cos(i * .5236) * R * .43, -4.9); }; if (stage !== 1) sun(ruin ? Y + 18 : Y + 30, ruin ? 7 : 8.4); if (done) k.cyl(.3, .5, 6, 0, Y + 40, -11, GOLD, 8).ball(1.2, 0, Y + 46.4, -11, GOLD, 1);
    k.box(12, 6, 4, 0, Y, -1.6, S.W2).box(13, .7, 5, 0, Y + 6, -1.6, S.TRIM); k.at(0, 0, .42, 0, () => S.row(12, Y + .2, 4.8, 2.4, { step: 3.6, arch: 1 })); S.board('THE SUNBURST PALACE', 11.4, 0, Y + 7.8, .6); S.busy([[20, 15, 0, -1.6], ...fresh ? [[14, 9, 0, -4.8, 0, Y + 15]] : []]); S.yard();
  }
};
// where each one stands. at: x, z. y: how high the land is there. also: more ground to clear of scenery. boat: its landing. pad: [width, depth, how far the edge goes down, grass, stone, shallows]. lit: pools of light at night
const LAWN = [[-5.4, 14, 8, '#ffc873'], [5.4, 14, 8, '#ffc873'], [-5.4, 26, 8, '#ffc873'], [5.4, 26, 8, '#ffc873'], [-22, 8, 11, '#6b4c22', 2.1], [22, 8, 11, '#6b4c22', 2.1]];
export const SITES = {
  avalon: { at: [128, 262], lit: [[-9, 12.6, 9, '#ffd9a0'], [9, 12.6, 9, '#ffd9a0'], [-16.4, 26, 8, '#ffc873'], [16.4, 26, 8, '#ffc873'], [0, 19, 13, '#2c7f86', .65], [-24, 2, 12, '#6b4c22', 2.1], [24, 2, 12, '#6b4c22', 2.1]] },
  pine: { at: [-240, 10], y: 4.6, also: [[-252, -54, -214, -20]], pad: [84, 60, 8, '#7fb35c', '#a39c8d'] },
  kings: { at: [205, 288], pad: [84, 60, 4, '#8fc257', '#d3c8b2'] },
  millbrook: { at: [150, 292], y: 7.8, pad: [84, 60, 9, '#86bb50', '#c9bda6'] },
  calder: { at: [250, 256], boat: [42, 8, Q, '#b5452f'], pad: [84, 60, 2.7, '#8f9a78', '#9a9d98'] },
  merrin: { at: [130, 262] },
  mesa: { at: [70, 268], y: 3, pad: [84, 60, 4, '#e6c78f', '#cfa468'] },
  halden: { at: [398, 138], pad: [84, 60, 4, '#93a566', '#c2ab80'] },
  frost: { at: [272, 178], boat: [0, 32, 0, '#b3263a'], pad: [84, 60, 5, '#7d8f6a', '#3b4147'] },
  vine: { at: [448, 92], y: 2.8, pad: [84, 60, 6, '#b9bd62', '#cbb27c'] },
  brisa: { at: [345, 232], boat: [0, 32, 0, '#2f6fb5'], pad: [84, 60, 3, '#e9d59c', '#fff1d6', '#7fe3df'] },
  carrow: { at: [-216, -262], y: 13, pad: [76, 58, 15, '#8fae58', '#a89e88'] },
  silver: { at: [-75, 308], pad: [84, 60, 6, '#8fcb62', '#dfe3da'] },
  coral: { at: [330, 300], boat: [0, 32, 0, '#f08f7f', 1.6], pad: [84, 60, 3, '#f0dca8', '#f7ead0', '#8ff0e2'] },
  aurelia: { at: [-352, 135], y: 1.2, pad: [84, 60, 4.2, '#7fb84f', '#e3d3ad'] }
};
HOUSE.avalon = halcyon;
// the whole thing at one stage, standing at 0,0
export function landmark(city, stage) { const k = new Kit(), s = SITES[city], p = s.pad; if (p) ground(k, p[0], p[1], 2, p[2], p[3], p[4], p[5]); HOUSE[city](k, stage); if (s.boat) landing(k, stage, ...s.boat); const work = stage === 1 || stage === 2; return { model: k.done('landmark'), lit: stage === 3 ? s.lit || LAWN : [], crane: work ? [-12, -26] : null }; }
// makes room for it: takes away whatever scenery stood on its spot. Land stays, and so does anything a city marks as fixed
export function clearSite(city, town) {
  const { at: [cx, cz], pad } = SITES[city], a = (pad ? pad[0] : 80) / 2 + 2, b = (pad ? pad[1] : 56) / 2 + 2, z = cz + 2, also = SITES[city].also || [], inside = (x, y) => Math.abs(x - cx) < a && Math.abs(y - z) < b || also.some(q => x > q[0] && x < q[2] && y > q[1] && y < q[3]); if (city === 'avalon') return;
  const M = new T.Matrix4(), v = new T.Vector3(); town.updateMatrixWorld(true); town.traverse(m => {
    if (m.isInstancedMesh) { let hit = 0; for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); if (!inside(M.elements[12], M.elements[14])) continue; M.elements[13] = -900; m.setMatrixAt(i, M); if (m.userData.list) M.toArray(m.userData.list, i * 16); hit = 1; } if (hit) m.instanceMatrix.needsUpdate = true; return; }
    if (!m.isMesh || m.userData.dress || m.userData.fixed) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const q = g.boundingBox.clone().applyMatrix4(m.matrixWorld); if (q.max.x - q.min.x > 700 || ![[cx - a, z - b, cx + a, z + b], ...also].some(t => q.max.x > t[0] && q.min.x < t[2] && q.max.z > t[1] && q.min.z < t[3])) return;
    const p = g.attributes.position, ix = g.index && g.index.array, N = ix ? ix.length : p.count, keep = []; for (let i = 0; i < N; i += 3) { const t = [0, 1, 2].map(j => ix ? ix[i + j] : i + j); if (!t.some(j => { v.fromBufferAttribute(p, j).applyMatrix4(m.matrixWorld); return inside(v.x, v.z); })) keep.push(...t); }
    if (keep.length === N) return; if (!keep.length) { m.visible = false; m.userData.empty = 1; return; } const h = g.clone(); h.setIndex(keep); m.geometry = h; });
}
