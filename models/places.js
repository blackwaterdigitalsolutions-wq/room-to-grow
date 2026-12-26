// The big projects a grown company builds far from any city (#214): what each looks like as it goes up. Looks only, no rules: it draws what it is told.
// stage: 0 the bare site, 1 to 3 the stages that are done. pick: the choice made at each stage, 0 or 1.
import { T, Kit, random, mix, ease } from './tools.js';

const Q = Math.PI / 2, WOOD = '#8a5a38', DARK = '#5b3a26', BEAM = '#3f2a1e', STONE = '#8d8a86', SNOW = '#fafdff', GOLD = '#e9b949', STEEL = '#7f8b92', RED = '#c93a26';
const X0 = -50, X1 = 50, Z0 = -42, Z1 = 42;

// ---------- parts ----------
const crane = (k, x, y, z, h, arm, ry) => k.at(x, y, z, ry, q => { const c = '#e2a820'; for (const [a, b] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) q.box(.2, h, .2, a, 0, b, c); for (let i = 0; i < h / 1.6; i++) for (const e of [-.7, .7]) { const s = i % 2 ? 1 : -1; q.slab([[-.7 * s, 0], [-.55 * s, 0], [.7 * s, 1.6], [.55 * s, 1.6]], .1, 0, i * 1.6, e, c); q.box(.1, .1, 1.4, e, i * 1.6, 0, c); } q.box(2, 2, 1.8, 0, h, 0, '#f3ead6').box(arm, .24, .24, arm / 2 - 1, h + 2, -.5, c).box(arm, .24, .24, arm / 2 - 1, h + 2, .5, c).box(arm, .2, .2, arm / 2 - 1, h + 3.2, 0, c); for (let i = 0; i < arm; i += 1.6) q.slab([[0, 0], [.14, 0], [.94, 1.2], [.8, 1.2]], .1, i - 1, h + 2, 0, c).slab([[.8, 1.2], [.94, 1.2], [1.6, 0], [1.46, 0]], .1, i - 1, h + 2, 0, c); q.box(8, .3, 1.2, -4.5, h + 2, 0, c).box(2.4, 2, 1.6, -7.4, h + .8, 0, '#8d9298').box(.08, h * .45, .08, arm * .7, h * .55 + 2, 0, '#33424b').box(3.4, .4, .5, arm * .7, h * .55 + 1.4, 0, WOOD); });
const scaffold = (k, w, h, x, y, z, ry = 0) => k.at(x, y, z, ry, q => { const n = Math.max(1, Math.round(w / 3)), m = Math.max(1, Math.round(h / 2.6)); for (let i = 0; i <= n; i++) for (const e of [0, 1.5]) q.box(.16, h + .8, .16, -w / 2 + i * w / n, 0, e, STEEL); for (let j = 1; j <= m; j++) q.box(w + .4, .16, 1.6, 0, j * h / m - .2, .75, '#d2a866').box(w, .1, .1, 0, j * h / m + .7, 1.5, STEEL); });
// a pine with snow on its branches
const fir = (k, x, y, z, s, r) => { const a = r() < .5 ? '#2c6a4c' : '#24583f'; k.cyl(.2 * s, .28 * s, 1.2 * s, x, y - .3, z, '#5f4330', 5); for (let i = 0; i < 3; i++) { const R = (2 - i * .5) * s, H = 2.5 * s, Y = y + (.8 + i * 1.5) * s; k.cone(R, H, x, Y, z, a, 7).cone(R * .62, H * .64, x, Y + H * .39, z, SNOW, 7); } };
// a roof with a ridge along z, timber under a thick layer of snow
const roof = (k, w, d, h, x, y, z, snow = 1) => k.at(x, y, z, 0, q => { const t = .5, u = .55; for (const e of [-1, 1]) { q.slab([[0, h], [e * w / 2, 0], [e * w / 2, -t], [0, h - t]], d, 0, 0, 0, DARK); if (snow) q.slab([[0, h + u], [e * (w / 2 - .5), .28 + u * .6], [e * (w / 2 - .5), .28], [0, h]], d - .5, 0, 0, 0, SNOW); } });
const skier = (k, x, y, z, ry, c, s = 1.15, skis = 1) => k.at(x, y, z, ry, q => { if (skis) for (const e of [-.2, .2]) q.box(.14 * s, .07, 2 * s, e, .02, 0, '#22313a'); q.box(.44 * s, .75 * s, .34 * s, 0, .1, 0, '#2b3944').cyl(.26 * s, .32 * s, .8 * s, 0, .8 * s, .06, c, 7).ball(.27 * s, 0, 1.85 * s, .1, c, 1); if (skis) for (const e of [-1, 1]) q.box(.06, 1.1 * s, .06, e * .5 * s, .05, .2, STEEL); });
const COATS = ['#d8412c', '#e9a820', '#2a7f9e', '#7b3560', '#2f8a5c', '#ef7f3a', '#31526e'];

// ---------- the ski lodge ----------
// two tops, a high meadow, and level ground in front. Runs are smooth strips down to the lodge
const TOPS = [[-29, -25, 47, 47], [13, -33, 33, 37], [-46, 10, 21, 30]];
const RUNS = [[[-27, -22], [-22, -12], [-26, -2], [-17, 8], [-12, 17]], [[-27, -22], [-13, -16], [-7, -6], [-10, 6], [-8, 15]], [[13, -30], [15, -20], [9, -11], [12, -1], [4, 9]]];
const away = (x, z, line) => { let b = 1e9; for (let i = 0; i + 1 < line.length; i++) { const [a, c] = line[i], [e, f] = line[i + 1], t = Math.max(0, Math.min(1, ((x - a) * (e - a) + (z - c) * (f - c)) / ((e - a) ** 2 + (f - c) ** 2))); b = Math.min(b, Math.hypot(x - a - (e - a) * t, z - c - (f - c) * t)); } return b; };
const runAt = (x, z) => Math.min(...RUNS.map(l => away(x, z, l)));
function hill(x, z) {
  let h = 0, wild = 0; TOPS.forEach(([a, b, H, R], i) => { const d = Math.hypot(x - a, z - b), w = Math.atan2(z - b, x - a), k = Math.max(0, 1 - d * (1 + .13 * Math.sin(w * 5 + i * 2) + .06 * Math.sin(w * 11 + i)) / R); h = Math.max(h, H * k ** 1.35); wild = Math.max(wild, k); });
  const bump = (Math.sin(x * .55 + z * .31) * Math.cos(z * .47 - x * .23) + .6 * Math.sin(x * 1.1 - z * .9)) * 1.05 * Math.min(1, wild * 3); return 3 + h + bump * ease(3, 6.5, runAt(x, z));
}
function ground(k, r, stage) {
  const step = 1.6, nx = Math.round((X1 - X0) / step), nz = Math.round((Z1 - Z0) / step), P = [], pos = [], col = [], c = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3();
  for (let i = 0; i <= nx; i++) { P.push([]); for (let j = 0; j <= nz; j++) { const e = i && j && i < nx && j < nz ? .7 : 0, x = X0 + i * (X1 - X0) / nx + (r() - .5) * e * step, z = Z0 + j * (Z1 - Z0) / nz + (r() - .5) * e * step; let X = x, Z = z; const d = runAt(x, z); if (stage && e && Math.abs(d - 3.1) < step * .62) { const gx = (runAt(x + .1, z) - d) / .1, gz = (runAt(x, z + .1) - d) / .1, l = gx * gx + gz * gz || 1; X += gx / l * (3.1 - d) * .9; Z += gz / l * (3.1 - d) * .9; } P[i].push([X, hill(X, Z), Z]); } }
  const tri = (p, q, s) => { a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); b.set(s[0] - p[0], s[1] - p[1], s[2] - p[2]); n.crossVectors(a, b).normalize(); const x = (p[0] + q[0] + s[0]) / 3, z = (p[2] + q[2] + s[2]) / 3, y = (p[1] + q[1] + s[1]) / 3, run = stage > 0 && runAt(x, z) < 3.1;
    c.set(run ? '#ffffff' : n.y < .4 ? '#7d8593' : n.y < .47 ? '#b4c0cc' : y > 30 ? '#f1f7fc' : '#dbe8f2').multiplyScalar(run ? 1 : .97 + r() * .05); for (const v of [p, q, s]) { pos.push(...v); col.push(Math.min(255, c.r * 255), Math.min(255, c.g * 255), Math.min(255, c.b * 255), 255); } };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const p = P[i][j], q = P[i][j + 1], s = P[i + 1][j + 1], t = P[i + 1][j]; if ((i + j) % 2) { tri(p, q, s); tri(p, s, t); } else { tri(p, q, t); tri(q, s, t); } }
  // the cut edge: snow, then earth, then rock
  const edge = (p, q) => { for (const [t, u, h] of [[0, 1, '#dfe9f0'], [1, 2.2, '#8b7460'], [2.2, 99, '#6a5a50']]) { const y = (v, d) => Math.max(-4, v[1] - d); c.set(h); const A = [p[0], y(p, t), p[2]], B = [q[0], y(q, t), q[2]], C = [q[0], y(q, u), q[2]], D = [p[0], y(p, u), p[2]]; for (const v of [A, D, C, A, C, B]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } } };
  for (let i = 0; i < nx; i++) { edge(P[i][nz], P[i + 1][nz]); edge(P[i + 1][0], P[i][0]); } for (let j = 0; j < nz; j++) { edge(P[nx][j + 1], P[nx][j]); edge(P[0][j], P[0][j + 1]); }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(new Uint8Array(col), 4, true)); g.computeVertexNormals(); k.b.push(g);
}
// a chairlift from a to b
function lift(k, a, b, c) {
  const ry = Math.atan2(b[0] - a[0], b[1] - a[1]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), at = t => [mix(a[0], b[0], t), mix(a[1], b[1], t)], n = Math.max(3, Math.round(len / 9)), tops = [];
  for (let i = 0; i <= n; i++) { const [x, z] = at(i / n), y = hill(x, z), end = i === 0 || i === n, h = end ? 4.2 : 6.4; tops.push([x, y + h, z]); if (!end) k.cyl(.2, .34, h + 1, x, y - 1, z, STEEL, 8).at(x, y + h, z, ry, q => q.box(3.8, .26, .4, 0, 0, 0, STEEL)); else k.at(x, y, z, ry, q => q.box(4.6, .5, 5.4, 0, -.4, 0, '#a7adb1').box(.5, 3.6, .5, 0, 0, 0, STEEL).box(4.6, 1.4, 5, 0, 3.6, 0, c).box(4.8, .3, 5.2, 0, 5, 0, SNOW)); }
  for (let i = 0; i < n; i++) { const p = tops[i], q = tops[i + 1], d = Math.hypot(q[0] - p[0], q[2] - p[2]), rise = q[1] - p[1], tilt = Math.atan2(rise, d); for (const e of [-1.7, 1.7]) { k.at(p[0], p[1] + .3, p[2], ry, u => { const g = new T.BoxGeometry(.09, .09, Math.hypot(d, rise)); g.rotateX(-tilt); u.add(g, e, rise / 2, d / 2, '#33424b'); for (const t of [.3, .8]) u.box(.07, 1.9, .07, e, rise * t - 1.9, d * t, '#33424b').box(1.5, .14, .6, e, rise * t - 2.1, d * t, c).box(1.5, .8, .12, e, rise * t - 2, d * t + (e > 0 ? -.3 : .3), c); }); } }
}
// one timber wing: stone foot, planked walls, balconies, a gabled front that faces +z
function wing(k, x, z, w, d, floors, y, { big = 0, up = 1 } = {}) { k.at(x, y, z, 0, q => {
  const F = 3.3, H = 1.6 + floors * F, rh = w * .62; q.box(w + .6, 1.6, d + .6, 0, 0, 0, STONE).box(w, floors * F, d, 0, 1.6, 0, WOOD).gable(w, d, rh, 0, H, 0, WOOD);
  for (let i = 1; i < floors * 4; i++) q.box(w + .06, .1, d + .06, 0, 1.6 + i * F / 4, 0, DARK);
  if (up) { roof(q, w + 3, d + 3, rh * (w + 3) / w, 0, H - .9, 0); for (const e of [-1, 1]) q.box(.3, H - .4, .3, e * (w / 2 + .9), 0, d / 2 + 1.1, BEAM); }
  for (let f = 0; f < floors; f++) { const Y = 1.6 + f * F, n = Math.max(2, Math.floor(w / 3.1)); for (let i = 0; i < n; i++) q.win((i - (n - 1) / 2) * w / n, Y + .7, d / 2 + .06, 1.5, 1.8, { frame: '#f3e3c4' }); if (f && !big) q.box(w + .4, .2, 1.4, 0, Y, d / 2 + .7, DARK).box(w + .4, .12, .12, 0, Y + 1.05, d / 2 + 1.35, BEAM).box(w + .4, .5, .06, 0, Y + .35, d / 2 + 1.35, '#a8714a');
    q.at(w / 2, 0, 0, Q, s => { const m = Math.max(2, Math.floor(d / 3.2)); for (let i = 0; i < m; i++) s.win((i - (m - 1) / 2) * d / m, Y + .7, .06, 1.4, 1.8, { frame: '#f3e3c4' }); }); }
  if (big) { // the great window, all the way up into the roof
    const b = w * .62, t = rh * .7; q.box(b + .8, floors * F - .2, .3, 0, 1.7, d / 2 + .05, BEAM).slab([[-b / 2 - .4, 0], [b / 2 + .4, 0], [0, t + .6]], .3, 0, H - .2, d / 2 + .05, BEAM); for (let f = 0; f < floors; f++) for (let i = 0; i < 4; i++) q.pane((i - 1.5) * b / 4, 1.7 + F * (f + .5), d / 2 + .24, b / 4 - .25, F - .4); for (const e of [-1, 1]) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(e > 0 ? [.12, 0, 0, b / 2 - .5, 0, 0, .12, t - .5, 0] : [-b / 2 + .5, 0, 0, -.12, 0, 0, -.12, t - .5, 0], 3)); g.setIndex([0, 1, 2]); g.computeVertexNormals(); g.translate(0, H + .1, d / 2 + .24); g.applyMatrix4(q.m); q.w.push(g); }
    q.box(w + 1, .25, 5, 0, 1.5, d / 2 + 2.6, '#a8714a').box(w + 1, .12, .12, 0, 2.6, d / 2 + 5, BEAM); for (let i = 0; i <= 8; i++) q.box(.12, 1.1, .12, (i / 8 - .5) * (w + 1), 1.6, d / 2 + 5, BEAM);
  } else if (up) q.win(0, H + .5, d / 2 + .06, 1.6, 1.9, { frame: '#f3e3c4' });
}); }
const chimney = (k, x, y, z, h) => k.box(1.9, h, 1.9, x, y, z, STONE).box(2.3, .4, 2.3, x, y + h, z, '#6d6a66').box(1.6, .3, 1.6, x, y + h + .4, z, SNOW);
const chalet = (k, x, z, ry, s = 1) => k.at(x, hill(x, z) - .4, z, ry, q => { q.box(6.4 * s, 1, 6.4 * s, 0, 0, 0, STONE).box(6 * s, 3.4 * s, 6 * s, 0, 1, 0, '#a06a42').gable(6 * s, 6 * s, 3.4 * s, 0, 1 + 3.4 * s, 0, '#a06a42'); roof(q, 8 * s, 7.8 * s, 4.5 * s, 0, .6 + 3.4 * s, 0); q.win(-1.4 * s, 1.8, 3.05 * s, 1.2, 1.5, { frame: '#f3e3c4' }).door(1.4 * s, 1, 3.05 * s, RED).win(0, 1 + 3.6 * s, 3.05 * s, 1.1, 1.2, { frame: '#f3e3c4' }).at(3 * s, 0, 0, Q, u => u.win(-1.4 * s, 1.9, .05, 1.2, 1.5, { frame: '#f3e3c4' }).win(1.4 * s, 1.9, .05, 1.2, 1.5, { frame: '#f3e3c4' })); q.box(.9, 2.6, .9, 1.6 * s, 3.6 * s + 1.6, -1.4 * s, STONE); });

export function lodge(k, stage, name = 'SNOWLINE') {
  const r = random(214), Y = 3; ground(k, r, stage);
  // where the lodge, the rink and the road are, so no tree stands there
  const busy = (x, z) => x > -4 && x < 48 && z > 2 && z < 40 || x > -20 && z > 24 || stage > 0 && runAt(x, z) < 5.4 || stage > 0 && (away(x, z, [[-1, 16], [-24, -21]]) < 3.4 || away(x, z, [[17, 3], [17, -29]]) < 3.4) || Math.hypot(x + 27, z + 22) < 7;
  for (let i = 0; i < 900; i++) { const x = X0 + 2 + r() * (X1 - X0 - 4), z = Z0 + 2 + r() * (Z1 - Z0 - 4), y = hill(x, z), s = .62 + r() * .5; if (y > 27 + r() * 6 || r() < .35) continue; if (Math.abs(hill(x + 1.5, z) - hill(x - 1.5, z)) + Math.abs(hill(x, z + 1.5) - hill(x, z - 1.5)) > 6.4) continue; if (stage ? busy(x, z) : x > 0 && x < 40 && z > 8 && z < 38 && (r() < .8 || Math.hypot(x - 16, z - 22) < 8 || Math.hypot(x - 9, z - 35) < 6)) continue; fir(k, x, y, z, s, r); }
  if (!stage) { // an old herder's hut and a sign
    k.at(16, Y, 22, .25, q => { q.box(5, 2.4, 4, 0, 0, 0, '#7d6650'); roof(q, 6.4, 5.4, 2.4, 0, 2.1, 0); q.box(1.1, 1.8, .1, 0, 0, 2.02, '#3b2f26'); }); for (let i = 0; i < 7; i++) k.box(.2, 1.3, .2, 24 + i * 2.4, Y, 30, '#6b5442').box(2.5, .14, .12, 25.2 + i * 2.4, Y + .8, 30, '#7d6650'); k.box(.2, 2.6, .2, 7, Y, 34, BEAM).box(.2, 2.6, .2, 11, Y, 34, BEAM).sign('FOR SALE', 5, 1.5, '#f3ead6', RED, 9, Y + 2.5, 34.15); return; }
  lift(k, [-1, 16], [-24, -21], RED); lift(k, [17, 3], [17, -29], '#2a7f9e');
  // poles along the runs
  RUNS.forEach((l, i) => { for (let j = 0; j + 1 < l.length; j++) for (let t = .1; t < 1; t += .22) for (const e of [-1, 1]) { const [a, b] = l[j], [c, d] = l[j + 1], L = Math.hypot(c - a, d - b), x = mix(a, c, t) - (d - b) / L * 3.2 * e, z = mix(b, d, t) + (c - a) / L * 3.2 * e; if (runAt(x, z) < 2.8) continue; const y = hill(x, z); k.box(.14, 1.5, .14, x, y, z, i === 1 ? '#22313a' : i ? '#2a7f9e' : RED); } });
  k.at(0, 0, 0, 0, q => { q.box(32, .12, 6, 34, Y - .04, 36, '#aeb9c1').box(7, .12, 14, 30, Y - .03, 30, '#aeb9c1'); });
  if (stage === 1) { // pegs and string where the lodge will go
    k.box(34, .14, 17, 22, Y, 15, '#a58d72'); for (const [x, z] of [[5, 6.5], [39, 6.5], [5, 23.5], [39, 23.5]]) k.box(.24, 1.6, .24, x, Y, z, RED); k.box(34, .06, .06, 22, Y + 1.3, 23.5, '#ffffff').box(.06, .06, 17, 39, Y + 1.3, 15, '#ffffff'); k.box(6, 2.8, 2.6, 39, Y, 28, '#e9a820').box(6.1, .2, 2.7, 39, Y + 2.8, 28, SNOW).box(1.6, 1.2, .1, 38, Y + 1, 29.32, '#33424b'); for (let i = 0; i < 9; i++) k.at(11 + (i % 3) * .1, Y + .15 + Math.floor(i / 3) * .7, 27 + (i % 3) * .8, 0, q => q.box(8, .6, .6, 0, 0, 0, i % 2 ? '#a8714a' : WOOD)); return people(k, r, stage); }
  if (stage === 2) {
    wing(k, 21, 14, 15, 15, 3, Y, { big: 1, up: 0 }); wing(k, 37, 13, 12, 11, 3, Y); const F = 1.6 + 9.9;
    for (let i = 0; i < 7; i++) for (const e of [-1, 1]) k.slab([[0, 11.2], [e * 9, 0], [e * 9, -.5], [0, 10.7]], .35, 21, Y + F - .9, 7 + i * 2.35, '#c99a62'); k.box(.4, .5, 17, 21, Y + F + 9.9, 14, '#c99a62');
    k.at(6, Y, 13, 0, q => { q.box(12.6, 1.6, 11.6, 0, 0, 0, STONE); for (let f = 0; f < 3; f++) { for (const x of [-6, -2, 2, 6]) for (const z of [-5.5, 0, 5.5]) q.box(.36, 3.3, .36, x, 1.6 + f * 3.3, z, '#c99a62'); if (f < 2) q.box(12.4, .3, 11.4, 0, 4.7 + f * 3.3, 0, '#d9b27c'); } for (const z of [-5.5, 0, 5.5]) q.box(12.4, .36, .36, 0, 11.4, z, '#c99a62'); });
    scaffold(k, 12, 10, 37, Y, 20.4); scaffold(k, 15, 12, 21, Y, 26.7); crane(k, 13.2, Y, 4.4, 33, 27, .5);
    k.box(6, 2.8, 2.6, 40, Y, 30, '#e9a820').box(6.1, .2, 2.7, 40, Y + 2.8, 30, SNOW).box(1.6, 1.2, .1, 39, Y + 1, 31.32, '#33424b'); for (let i = 0; i < 9; i++) k.box(8, .6, .6, 8, Y + .05 + Math.floor(i / 3) * .7, 29 + (i % 3) * .8, i % 2 ? '#c99a62' : '#d9b27c'); return people(k, r, stage);
  }
  wing(k, 6, 13, 12, 11, 3, Y); wing(k, 37, 13, 12, 11, 3, Y); wing(k, 21.5, 14, 16, 15, 3, Y, { big: 1 }); chimney(k, 13.4, Y + 8, 9, 12); chimney(k, 30, Y + 8, 9, 12);
  k.box(9.6, 1.9, .3, 21.5, Y + 1.8, 27.2, BEAM).brand(name, 9.2, 1.6, RED, '#fff3cf', 21.5, Y + 2.75, 27.4);
  // the rink, with lights strung over it
  k.at(6, Y, 31, 0, q => { q.add(new T.CylinderGeometry(1, 1, .5, 32).scale(9.6, 1, 6.2), 0, .25, 0, '#a8714a').add(new T.CylinderGeometry(1, 1, .5, 32).scale(9, 1, 5.6), 0, .32, 0, '#9fd6ea'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, x = Math.cos(a) * 9.4, z = Math.sin(a) * 6, b = a + Math.PI / 4, u = Math.cos(b) * 9.4, v = Math.sin(b) * 6; q.box(.18, 4.4, .18, x, 0, z, BEAM); for (let j = 0; j < 7; j++) { const t = j / 7; q.lamp(.17, mix(x, u, t), 4.4 - Math.sin(t * Math.PI) * 1, mix(z, v, t)); } } for (let i = 0; i < 9; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * .82; skier(q, Math.cos(a) * 8 * d, .55, Math.sin(a) * 4.8 * d, r() * 6, COATS[i % 7], .95, 0); } });
  // hot pools with steam
  for (const [x, z, s] of [[38, 27.4, 1], [45, 25, .8]]) k.at(x, Y, z, 0, q => { q.cyl(3.4 * s, 3.6 * s, .7, 0, 0, 0, STONE, 18).cyl(2.9 * s, 2.9 * s, .1, 0, .66, 0, '#35bcd8', 18); for (const a of [.6, 2.3, 4.4]) q.ball(.32, Math.cos(a) * 1.8 * s, 1, Math.sin(a) * 1.8 * s, ['#f0c9a4', '#a86f4a', '#e3b083'][a | 0] || '#f0c9a4', 1); });
  chalet(k, 43, -3, 0); chalet(k, 34, -9, 0, .9); chalet(k, -36, 26, .1); chalet(k, -26, 33, 0, 1.05); chalet(k, -42, 36, .1, .9);
  // the hut near the top
  { const x = -16.5, z = -26, y = hill(x, z); k.at(x, y - 1.4, z, 0, q => { q.box(8, 3, 7, 0, -1, 0, STONE).box(7.4, 3.4, 6.4, 0, 2, 0, '#a06a42'); roof(q, 9.4, 8.4, 4, 0, 5, 0); q.gable(7.4, 6.4, 3.1, 0, 5.4, 0, '#a06a42'); for (const e of [-2, 0, 2]) q.win(e, 3, 3.25, 1.4, 1.7, { frame: '#f3e3c4' }); q.box(9, .25, 4, 0, 1.9, 5, '#a8714a').parasol(-2.4, 5.2, RED, 2.1).parasol(2.4, 5.2, GOLD, 2.1).flag(4, 2, 6.6, RED, 6); }); }
  for (const x of [17.2, 35.4]) k.cyl(.1, .14, 3.8, x, Y, 32, BEAM, 6).lamp(.4, x, Y + 4, 32); for (const x of [14, 40]) k.flag(x, Y, 40.4, x < 20 ? RED : '#2a7f9e', 7);
  k.at(44, Y, 33.4, 0, q => q.box(5.4, 2.2, 2.4, 0, .5, 0, RED).box(5, 1, 2.3, 0, 1.5, 0, '#33424b').box(5.5, .3, 2.5, 0, 2.7, 0, SNOW).box(.9, .9, 2.6, -1.6, 0, 0, '#22313a').box(.9, .9, 2.6, 1.6, 0, 0, '#22313a')); people(k, r, stage);
}
function people(k, r, stage) { if (stage < 3) return; let n = 0; for (const l of RUNS) for (let j = 0; j + 1 < l.length; j++) for (let i = 0; i < 3; i++) { const t = r(), [a, b] = l[j], [c, d] = l[j + 1], x = mix(a, c, t) + (r() - .5) * 3.6, z = mix(b, d, t) + (r() - .5) * 2, y = hill(x, z); skier(k, x, y + .1, z, Math.atan2(c - a, d - b) + (r() - .5) * 1.2, COATS[n++ % 7]); } for (let i = 0; i < 16; i++) { const x = -14 + r() * 26, z = 20 + r() * 3.5; skier(k, x, 3, z, r() * 6, COATS[n++ % 7], 1); } }
export const DRAWN = { lodge };
