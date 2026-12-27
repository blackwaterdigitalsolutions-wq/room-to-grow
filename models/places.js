// The three big projects a grown company builds far from any city (#214), and what each looks like as it goes up. Looks only, no rules: it draws what it is told.
// F: { dest: 'ski' | 'isle' | 'ship', st: stages finished, 0 to 3, busy: 1 while a stage is being built, pick: the choice made for each stage, 0 or 1, shut: 1 while it waits for repairs }
import { T, Kit, random, mix, ease, dress } from './tools.js';

const Q = Math.PI / 2, WOOD = '#8a5a38', DARK = '#5b3a26', BEAM = '#3f2a1e', STONE = '#8d8a86', SNOW = '#fafdff', GOLD = '#e9b949', STEEL = '#7f8b92', RED = '#c93a26', BLUE = '#2a7f9e', INK = '#22313a', CREAM = '#fff3cf', THATCH = ['#c9a45e', '#b98f4a'];
const X0 = -50, X1 = 50, Z0 = -42, Z1 = 42;

// ---------- light at night ----------
// a lamp that also lights what stands near it. The light is baked into each corner as "indoors" (see mats.body), so it costs nothing and only shows at night
function glim(k, x, y, z, reach = 8, r = .3) { k.lamp(r, x, y, z); (k.glims = k.glims || []).push([...new T.Vector3(x, y, z).applyMatrix4(k.m).toArray(), reach]); return k; }
const glow = (k, x, y, z, reach) => { (k.glims = k.glims || []).push([...new T.Vector3(x, y, z).applyMatrix4(k.m).toArray(), reach]); }; // light with no lamp to see
const post = (k, x, y, z, reach = 9, h = 3.6) => glim(k.cyl(.09, .14, h, x, y, z, INK, 6), x, y + h + .2, z, reach, .34);
function shine(k) {
  const L = k.glims || []; if (!L.length) return; const cell = 14, at = new Map(); for (const l of L) for (let i = Math.floor((l[0] - l[3]) / cell); i <= Math.floor((l[0] + l[3]) / cell); i++) for (let j = Math.floor((l[2] - l[3]) / cell); j <= Math.floor((l[2] + l[3]) / cell); j++) { const q = i + ',' + j; if (!at.has(q)) at.set(q, []); at.get(q).push(l); }
  for (const g of k.b) { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), near = at.get(Math.floor(x / cell) + ',' + Math.floor(z / cell)); if (!near) continue; let b = 0; for (const [a, h, d, R] of near) b = Math.max(b, 1 - Math.hypot(x - a, (y - h) * .8, z - d) / R); if (b > 0) c.setW(i, 1 - Math.min(.82, b * b * .55 + b * .5)); } }
}
// triangles with a color each. pos: corners, col: 0 to 255 with a fourth number for how much is lit
function skin(k, pos, col) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(new Uint8Array(col.map(v => Math.max(0, Math.min(255, v)))), 4, true)); g.computeVertexNormals(); k.b.push(g); }
// a block of land or sea, cut out like a slice of cake. height(x, z), tint(x, z, y, slope), nudge moves a point onto an edge that should be smooth. cut: [color, how deep] down the sides
function slice(k, r, step, height, tint, cut, floor, nudge) {
  const nx = Math.round((X1 - X0) / step), nz = Math.round((Z1 - Z0) / step), P = [], pos = [], col = [], c = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3();
  for (let i = 0; i <= nx; i++) { P.push([]); for (let j = 0; j <= nz; j++) { const e = i && j && i < nx && j < nz ? .7 : 0; let x = X0 + i * (X1 - X0) / nx + (r() - .5) * e * step, z = Z0 + j * (Z1 - Z0) / nz + (r() - .5) * e * step; if (e && nudge) [x, z] = nudge(x, z, step); P[i].push([x, height(x, z), z]); } }
  const tri = (p, q, s) => { a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); b.set(s[0] - p[0], s[1] - p[1], s[2] - p[2]); n.crossVectors(a, b).normalize(); c.set(tint((p[0] + q[0] + s[0]) / 3, (p[2] + q[2] + s[2]) / 3, (p[1] + q[1] + s[1]) / 3, n.y)).multiplyScalar(.975 + r() * .05); for (const v of [p, q, s]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const p = P[i][j], q = P[i][j + 1], s = P[i + 1][j + 1], t = P[i + 1][j]; if ((i + j) % 2) { tri(p, q, s); tri(p, s, t); } else { tri(p, q, t); tri(q, s, t); } }
  const edge = (p, q) => { let t = 0; for (const [h, deep] of cut) { const u = t + deep, y = (v, d) => Math.max(floor, v[1] - d); c.set(h); const A = [p[0], y(p, t), p[2]], B = [q[0], y(q, t), q[2]], C = [q[0], y(q, u), q[2]], D = [p[0], y(p, u), p[2]]; for (const v of [A, D, C, A, C, B]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } t = u; } };
  for (let i = 0; i < nx; i++) edge(P[i][nz], P[i + 1][nz]); for (let j = 0; j < nz; j++) edge(P[nx][j + 1], P[nx][j]); skin(k, pos, col);
}
const site = (k, x, y, z) => k.box(6, 2.8, 2.6, x, y, z, '#e9a820').box(6.1, .2, 2.7, x, y + 2.8, z, '#f3ead6').box(1.6, 1.2, .1, x - 1, y + 1, z + 1.32, '#33424b');
const planks = (k, x, y, z) => { for (let i = 0; i < 9; i++) k.box(8, .6, .6, x, y + Math.floor(i / 3) * .7, z + (i % 3) * .8, i % 2 ? '#c99a62' : '#d9b27c'); };
const forSale = (k, x, y, z, t = 'FOR SALE') => k.box(.2, 2.6, .2, x - 2, y, z, BEAM).box(.2, 2.6, .2, x + 2, y, z, BEAM).sign(t, 5, 1.5, '#f3ead6', RED, x, y + 2.5, z + .15);
const person = (k, x, y, z, ry, c, s = 1.15) => k.at(x, y, z, ry, q => q.box(.42 * s, .75 * s, .32 * s, 0, 0, 0, '#2b3944').cyl(.25 * s, .32 * s, .8 * s, 0, .7 * s, 0, c, 7).ball(.26 * s, 0, 1.75 * s, 0, ['#f0c9a4', '#a86f4a', '#e3b083', '#6f4630'][Math.abs(Math.round(x * 7 + z * 3)) % 4], 1));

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
const GENTLE = [[[-25, -13], [-23, -4], [-26, 3], [-17, 10], [-12, 17]], [[13, -30], [15, -20], [9, -11], [12, -1], [4, 9]], [[13, -30], [4, -19], [1, -8], [-6, 2], [-6, 15]]];
const STEEP = [[[-27, -22], [-22, -12], [-26, -2], [-17, 8], [-12, 17]], [[-27, -22], [-13, -16], [-7, -6], [-10, 6], [-8, 15]], [[13, -30], [15, -20], [9, -11], [12, -1], [4, 9]]];
let RUNS = STEEP; // set by ski() before it draws
const away = (x, z, line) => { let b = 1e9; for (let i = 0; i + 1 < line.length; i++) { const [a, c] = line[i], [e, f] = line[i + 1], t = Math.max(0, Math.min(1, ((x - a) * (e - a) + (z - c) * (f - c)) / ((e - a) ** 2 + (f - c) ** 2))); b = Math.min(b, Math.hypot(x - a - (e - a) * t, z - c - (f - c) * t)); } return b; };
const runAt = (x, z) => Math.min(...RUNS.map(l => away(x, z, l)));
function hill(x, z) {
  let h = 0, wild = 0; TOPS.forEach(([a, b, H, R], i) => { const d = Math.hypot(x - a, z - b), w = Math.atan2(z - b, x - a), k = Math.max(0, 1 - d * (1 + .13 * Math.sin(w * 5 + i * 2) + .06 * Math.sin(w * 11 + i)) / R); h = Math.max(h, H * k ** 1.35); wild = Math.max(wild, k); });
  const bump = (Math.sin(x * .55 + z * .31) * Math.cos(z * .47 - x * .23) + .6 * Math.sin(x * 1.1 - z * .9)) * 1.05 * Math.min(1, wild * 3); return 3 + h + bump * ease(3, 6.5, runAt(x, z));
}
function ground(k, r, cut) {
  const edge = 3.1, tint = (x, z, y, n) => cut && runAt(x, z) < edge ? '#ffffff' : n < .4 ? '#7d8593' : n < .47 ? '#b4c0cc' : y > 30 ? '#f1f7fc' : '#dbe8f2';
  slice(k, r, 1.6, hill, tint, [['#dfe9f0', 1], ['#8b7460', 1.2], ['#6a5a50', 99]], -4, cut ? (x, z, step) => { const d = runAt(x, z); if (Math.abs(d - edge) > step * .62) return [x, z]; const a = (runAt(x + .1, z) - d) / .1, b = (runAt(x, z + .1) - d) / .1, l = a * a + b * b || 1; return [x + a / l * (edge - d) * .9, z + b / l * (edge - d) * .9]; } : null);
}
// a chairlift from a to b
function lift(k, a, b, c, chairs = 1) {
  const ry = Math.atan2(b[0] - a[0], b[1] - a[1]), len = Math.hypot(b[0] - a[0], b[1] - a[1]), at = t => [mix(a[0], b[0], t), mix(a[1], b[1], t)], n = Math.max(3, Math.round(len / 9)), tops = [];
  for (let i = 0; i <= n; i++) { const [x, z] = at(i / n), y = hill(x, z), end = i === 0 || i === n, h = end ? 4.2 : 6.4; tops.push([x, y + h, z]); if (!end) k.cyl(.2, .34, h + 1, x, y - 1, z, STEEL, 8).at(x, y + h, z, ry, q => q.box(3.8, .26, .4, 0, 0, 0, STEEL)); else k.at(x, y, z, ry, q => q.box(4.6, .5, 5.4, 0, -.4, 0, '#a7adb1').box(.5, 3.6, .5, 0, 0, 0, STEEL).box(4.6, 1.4, 5, 0, 3.6, 0, c).box(4.8, .3, 5.2, 0, 5, 0, SNOW)); }
  for (let i = 0; i < n; i++) { const p = tops[i], q = tops[i + 1], d = Math.hypot(q[0] - p[0], q[2] - p[2]), rise = q[1] - p[1], tilt = Math.atan2(rise, d); for (const e of [-1.7, 1.7]) { k.at(p[0], p[1] + .3, p[2], ry, u => { const g = new T.BoxGeometry(.09, .09, Math.hypot(d, rise)); g.rotateX(-tilt); u.add(g, e, rise / 2, d / 2, '#33424b'); if (chairs) for (const t of [.3, .8]) u.box(.07, 1.9, .07, e, rise * t - 1.9, d * t, '#33424b').box(1.5, .14, .6, e, rise * t - 2.1, d * t, c).box(1.5, .8, .12, e, rise * t - 2, d * t + (e > 0 ? -.3 : .3), c); }); } }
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

function ski(k, F, name) {
  const { st, busy, pick } = F, r = random(214), Y = 3, steep = pick[0], village = pick[1], hot = pick[2], cut = st > 0 || busy, open = st > 2; RUNS = steep ? STEEP : GENTLE; ground(k, r, cut);
  const top = steep ? [-24, -21] : [-24.5, -11], foot = [-1, 16], top2 = [17, -29], foot2 = [17, 3], homes = [[43, -3, 0, 1], [34, -9, 0, .9], [-36, 26, .1, 1], [-26, 33, 0, 1.05], [-42, 36, .1, .9]], hut = [-16.5, -26];
  // where the lodge, the rink, the road and the cabins are, so no tree stands there
  const busy_ = (x, z) => x > -5 && x < 48 && z > 2 && z < 40 || x > -20 && z > 24 || runAt(x, z) < 5.4 || away(x, z, [foot, top]) < 3.4 || away(x, z, [foot2, top2]) < 3.4 || Math.hypot(x - hut[0], z - hut[1]) < 7 || homes.some(h => Math.hypot(x - h[0], z - h[1]) < 5.4 || Math.abs(x - z - h[0] + h[1]) < 3 && x > h[0] && x < h[0] + 7);
  for (let i = 0; i < 900; i++) { const x = X0 + 2 + r() * (X1 - X0 - 4), z = Z0 + 2 + r() * (Z1 - Z0 - 4), y = hill(x, z), s = .62 + r() * .5; if (y > 27 + r() * 6 || r() < .35) continue; if (Math.abs(hill(x + 1.5, z) - hill(x - 1.5, z)) + Math.abs(hill(x, z + 1.5) - hill(x, z - 1.5)) > 6.4) continue; if (cut ? busy_(x, z) : x > 0 && x < 40 && z > 8 && z < 38 && (r() < .8 || Math.hypot(x - 16, z - 22) < 8 || Math.hypot(x - 9, z - 35) < 6)) continue; fir(k, x, y, z, s, r); }
  if (!cut) { // an old herder's hut and a sign
    k.at(16, Y, 22, .25, q => { q.box(5, 2.4, 4, 0, 0, 0, '#7d6650'); roof(q, 6.4, 5.4, 2.4, 0, 2.1, 0); q.box(1.1, 1.8, .1, 0, 0, 2.02, '#3b2f26'); }); glim(k, 17.6, Y + 2, 24.4, 8, .24); for (let i = 0; i < 7; i++) k.box(.2, 1.3, .2, 24 + i * 2.4, Y, 30, '#6b5442').box(2.5, .14, .12, 25.2 + i * 2.4, Y + .8, 30, '#7d6650'); return forSale(k, 9, Y, 34); }
  lift(k, foot, top, RED, st > 0); lift(k, foot2, top2, BLUE, st > 0);
  // poles along the runs, and floodlights once they are open
  RUNS.forEach((l, i) => { let n = 0; for (let j = 0; j + 1 < l.length; j++) for (let t = .1; t < 1; t += .22) for (const e of [-1, 1]) { const [a, b] = l[j], [c, d] = l[j + 1], L = Math.hypot(c - a, d - b), x = mix(a, c, t) - (d - b) / L * 3.2 * e, z = mix(b, d, t) + (c - a) / L * 3.2 * e; if (runAt(x, z) < 2.8) continue; const y = hill(x, z); if (st && n++ % 5 === 0) post(k, x, y - .3, z, 9.5, 4); else k.box(.14, 1.5, .14, x, y, z, steep && i === 1 ? INK : i === 1 ? '#2f8a5c' : i ? BLUE : RED); } });
  for (const [x, z] of [foot, top, foot2, top2]) glim(k, x + 2.6, hill(x, z) + 3.4, z + 2.8, 8, .3);
  k.box(32, .12, 6, 34, Y - .04, 36, '#aeb9c1').box(7, .12, 14, 30, Y - .03, 30, '#aeb9c1'); post(k, 20.4, Y, 39.8); post(k, 35.4, Y, 32.2);
  if (st < 2) { site(k, 39, Y, 28); planks(k, 11, Y + .05, 27); }
  if (st < 1) { k.at(-4, Y, 26, .6, q => q.box(4, 1.2, 2.4, 0, .9, 0, '#e9a820').box(1.8, 1.8, 2, -.8, 2.1, 0, '#e9a820').box(1.6, 1, 2.1, -.7, 2.6, 0, '#33424b').box(4.4, .9, .6, 0, 0, -1.2, INK).box(4.4, .9, .6, 0, 0, 1.2, INK).box(.3, 1.6, 3.4, 2.8, .1, 0, STEEL)); return; }
  if (st < 2 && !busy) { k.box(34, .14, 17, 22, Y, 15, '#a58d72'); for (const [x, z] of [[5, 6.5], [39, 6.5], [5, 23.5], [39, 23.5]]) k.box(.24, 1.6, .24, x, Y, z, RED); k.box(34, .06, .06, 22, Y + 1.3, 23.5, '#ffffff').box(.06, .06, 17, 39, Y + 1.3, 15, '#ffffff'); return; } // pegs and string where the lodge will go
  const plots = []; for (let j = 0; j < 3; j++) for (let i = 0; i < 4; i++) if (j < 2) plots.push([6 + i * 11, 6.4 + j * 9.4]);
  if (st < 2) {
    if (village) { plots.forEach(([x, z], i) => { if (i % 3 === 0) return cabin(k, x, z, 1.05); k.box(6.7, 1, 6.7, x, Y - .4, z, STONE); if (i % 3 === 1) { for (const a of [-3, 0, 3]) for (const b of [-3, 3]) k.box(.3, 3.4, .3, x + a, Y + .6, z + b, '#c99a62'); for (const b of [-3, 0, 3]) k.slab([[-3.6, 0], [3.6, 0], [0, 3.8]], .3, x, Y + 4, z + b, '#c99a62'); } }); hall(k, 22.5, Y, 24.4, name); scaffold(k, 10, 6, 22.5, Y, 29.2); return crane(k, 11.6, Y, 11.4, 26, 24, .5); }
    wing(k, 21, 14, 15, 15, 3, Y, { big: 1, up: 0 }); wing(k, 37, 13, 12, 11, 3, Y); const H = 1.6 + 9.9;
    for (let i = 0; i < 7; i++) for (const e of [-1, 1]) k.slab([[0, 11.2], [e * 9, 0], [e * 9, -.5], [0, 10.7]], .35, 21, Y + H - .9, 7 + i * 2.35, '#c99a62'); k.box(.4, .5, 17, 21, Y + H + 9.9, 14, '#c99a62');
    k.at(6, Y, 13, 0, q => { q.box(12.6, 1.6, 11.6, 0, 0, 0, STONE); for (let f = 0; f < 3; f++) { for (const x of [-6, -2, 2, 6]) for (const z of [-5.5, 0, 5.5]) q.box(.36, 3.3, .36, x, 1.6 + f * 3.3, z, '#c99a62'); if (f < 2) q.box(12.4, .3, 11.4, 0, 4.7 + f * 3.3, 0, '#d9b27c'); } for (const z of [-5.5, 0, 5.5]) q.box(12.4, .36, .36, 0, 11.4, z, '#c99a62'); });
    scaffold(k, 12, 10, 37, Y, 20.4); scaffold(k, 15, 12, 21, Y, 26.7); return crane(k, 13.2, Y, 4.4, 33, 27, .5);
  }
  if (village) { plots.forEach(([x, z]) => cabin(k, x, z, 1.05)); hall(k, 22.5, Y, 24.4, name); for (const x of [11.5, 33.6]) for (const z of [11.6, 21]) post(k, x, Y, z, 8.5, 2.8); }
  else { wing(k, 6, 13, 12, 11, 3, Y); wing(k, 37, 13, 12, 11, 3, Y); wing(k, 21.5, 14, 16, 15, 3, Y, { big: 1 }); chimney(k, 13.4, Y + 8, 9, 12); chimney(k, 30, Y + 8, 9, 12); k.box(9.6, 1.9, .3, 21.5, Y + 1.8, 27.2, BEAM).brand(name, 9.2, 1.6, RED, CREAM, 21.5, Y + 2.75, 27.4); for (const x of [2, 10, 33, 41]) glim(k, x, Y + 3.4, 19.4, 7.5, .22); for (const x of [15, 28]) glim(k, x, Y + 4.4, 27, 10, .3); }
  if (!open) { if (busy) { site(k, 40, Y, 30); planks(k, 4, Y + .05, 30); k.add(new T.CylinderGeometry(1, 1, .3, 32).scale(9.6, 1, 6.2), 6, Y + .1, 32, '#a58d72'); } return; }
  // the rink, with lights strung over it
  k.at(6, Y, 32, 0, q => { q.add(new T.CylinderGeometry(1, 1, .5, 32).scale(9.6, 1, 6.2), 0, .25, 0, '#a8714a').add(new T.CylinderGeometry(1, 1, .5, 32).scale(9, 1, 5.6), 0, .32, 0, '#9fd6ea'); for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + .2, x = Math.cos(a) * 9.4, z = Math.sin(a) * 6, b = a + Math.PI / 4, u = Math.cos(b) * 9.4, v = Math.sin(b) * 6; q.box(.18, 4.4, .18, x, 0, z, BEAM); for (let j = 0; j < 7; j++) { const t = j / 7; glim(q, mix(x, u, t), 4.4 - Math.sin(t * Math.PI), mix(z, v, t), j % 3 ? 5 : 9, .17); } } for (let i = 0; i < 9; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * .82; skier(q, Math.cos(a) * 8 * d, .55, Math.sin(a) * 4.8 * d, r() * 6, COATS[i % 7], .95, 0); } });
  if (hot) for (const [x, z, s] of [[39, 28.6, 1], [46, 26.6, .8]]) k.at(x, Y, z, 0, q => { q.cyl(3.2 * s, 3.4 * s, .7, 0, 0, 0, STONE, 18).cyl(2.8 * s, 2.8 * s, .1, 0, .66, 0, '#35bcd8', 18); [.6, 2.3, 4.4].forEach((a, i) => q.ball(.32, Math.cos(a) * 1.8 * s, 1, Math.sin(a) * 1.8 * s, ['#f0c9a4', '#a86f4a', '#e3b083'][i], 1)); glim(q, 0, 1.1, -3.5 * s, 7, .26); });
  else { RUNS.forEach((l, i) => { const [a, b] = l[2], x = a + 4.4, z = b + (i ? 1.4 : 0), y = hill(x, z); k.at(x, y, z, 2.4, q => { q.box(1.6, .5, 1.6, 0, 0, 0, INK).cyl(.2, .3, 1.6, 0, .4, 0, GOLD, 8); const g = new T.CylinderGeometry(.75, .55, 1.9, 12); g.rotateX(Q - .5); q.add(g, 0, 2.5, .2, GOLD); for (let j = 0; j < 9; j++) q.ball(.16 + j * .07, (r() - .5) * j * .35, 3.2 + j * .32 - j * j * .03, 1.4 + j * .75, '#ffffff', 0); }); });
    k.at(41, Y, 28.4, .3, q => q.box(4.4, 1.3, 2.6, 0, .9, 0, RED).box(1.9, 1.5, 2.4, .6, 2.2, 0, '#33424b').box(2, .2, 2.5, .6, 3.7, 0, RED).box(4.8, .9, .8, 0, 0, -1.2, INK).box(4.8, .9, .8, 0, 0, 1.2, INK).box(.3, 1.4, 3.8, 3, .1, 0, STEEL)); glim(k, 43.4, Y + 2, 30, 7, .24); }
  if (!village) homes.forEach(h => chalet(k, ...h)); else homes.slice(2).forEach(h => chalet(k, ...h)); for (const [x, z] of village ? homes.slice(2) : homes) glim(k, x + 2.2, hill(x, z) + 2.4, z + 4, 6.5, .2);
  { const [x, z] = hut, y = hill(x, z); k.at(x, y - 1.4, z, 0, q => { q.box(8, 3, 7, 0, -1, 0, STONE).box(7.4, 3.4, 6.4, 0, 2, 0, '#a06a42'); roof(q, 9.4, 8.4, 4, 0, 5, 0); q.gable(7.4, 6.4, 3.1, 0, 5.4, 0, '#a06a42'); for (const e of [-2, 0, 2]) q.win(e, 3, 3.25, 1.4, 1.7, { frame: '#f3e3c4' }); q.box(9, .25, 4, 0, 1.9, 5, '#a8714a').parasol(-2.4, 5.2, RED, 2.1).parasol(2.4, 5.2, GOLD, 2.1).flag(4, 2, 6.6, RED, 6); glim(q, -4, 4.4, 5, 8, .24); glim(q, 4, 4.4, 4, 8, .24); }); }
  k.flag(14, Y, 40.4, RED, 7).flag(41, Y, 40.4, BLUE, 7);
  k.at(44, Y, 35, 0, q => { q.box(5.4, 2.2, 2.4, 0, .5, 0, RED).box(5, 1, 2.3, 0, 1.5, 0, '#33424b').box(5.5, .3, 2.5, 0, 2.7, 0, SNOW).box(.9, .9, 2.6, -1.6, 0, 0, INK).box(.9, .9, 2.6, 1.6, 0, 0, INK); glim(q, -2.8, 1, .8, 5, .2); });
  if (F.shut) return; let n = 0; for (const l of RUNS) for (let j = 0; j + 1 < l.length; j++) for (let i = 0; i < 3; i++) { const t = r(), [a, b] = l[j], [c, d] = l[j + 1], x = mix(a, c, t) + (r() - .5) * 3.6, z = mix(b, d, t) + (r() - .5) * 2; skier(k, x, hill(x, z) + .1, z, Math.atan2(c - a, d - b) + (r() - .5) * 1.2, COATS[n++ % 7]); } for (let i = 0; i < 12; i++) { const x = -15 + r() * 12, z = 20 + r() * 4; skier(k, x, hill(x, z), z, r() * 6, COATS[n++ % 7], 1); }
}
const cabin = (k, x, z, s) => { chalet(k, x, z, 0, s * .92); glim(k, x + 1.8, 5.6, z + 3.6, 5.5, .18); };
// the warm hall in the middle of the village
const hall = (k, x, y, z, name) => k.at(x, y, z, 0, q => { q.box(12.6, 1, 8.6, 0, 0, 0, STONE).box(12, 3.6, 8, 0, 1, 0, WOOD).gable(12, 8, 5, 0, 4.6, 0, WOOD); roof(q, 14, 9.6, 5.9, 0, 4, 0); for (const e of [-4.4, 4.4]) q.win(e, 1.9, 4.05, 2, 2, { frame: '#f3e3c4' }); for (const e of [-1.3, 0, 1.3]) q.pane(e, 2.5, 4.06, 1.1, 2.6); q.box(7.6, 1.3, .2, 0, 4.7, 4.1, BEAM).brand(name, 7.3, 1.1, RED, CREAM, 0, 5.35, 4.25); q.at(6, 0, 0, Q, u => u.win(-2, 1.9, .05, 1.6, 1.8, { frame: '#f3e3c4' }).win(2, 1.9, .05, 1.6, 1.8, { frame: '#f3e3c4' })); for (const e of [-5.4, 5.4]) glim(q, e, 3.6, 5, 9, .24); });

// ---------- the private island ----------
const BAY = [18, 20]; // the lagoon in front
function shore(x, z) { // above 0 is land, below is how deep the water is
  const d = Math.hypot((x + 6) / 35, (z + 4) / 27), w = Math.atan2(z + 4, x + 6); let h = (1 - d * (1 + .09 * Math.sin(w * 3 + .6) + .05 * Math.sin(w * 7))) * 9; h -= 7.5 * Math.max(0, 1 - Math.hypot(x - BAY[0], z - BAY[1]) / 17); return h;
}
const land = (x, z) => { const h = shore(x, z); if (h <= 0) return 0; const flat_ = Math.min(h * .55, 1.5), d = Math.hypot(x + 21, z + 17), w = Math.atan2(z + 17, x + 21), k = Math.max(0, 1 - d * (1 + .12 * Math.sin(w * 6)) / 20); return flat_ + 22 * k ** 1.25 - (d < 4 ? (4 - d) * 1.3 : 0); };
const sea = (d, x, z) => d > -.7 ? '#9fe6dd' : d > -1.8 ? '#5fd0cf' : d > -3.4 ? '#35b5c4' : d > -5.4 ? '#2199b6' : Math.sin(x * .3 + z * .21) > .75 ? '#1a86a8' : '#177fa3';
const hutch = (k, r, s = 1, stilts = 0) => { if (stilts) for (const a of [-2.4, 2.4]) for (const b of [-2.4, 2.4]) k.cyl(.18, .18, stilts + 1.4, a * s, -1.4, b * s, DARK, 6); const y = stilts; k.box(7 * s, .3, 8 * s, 0, y, .6 * s, '#c99a62').box(5 * s, 2.7, 5 * s, 0, y + .3, -.4 * s, '#f6e6cf').box(5.1 * s, .5, 5.1 * s, 0, y + .3, -.4 * s, '#a8714a'); k.add(new T.ConeGeometry(4.9 * s, 3.4 * s, 4).rotateY(Q / 2), 0, y + 3 + 1.7 * s, -.4 * s, THATCH[r() < .5 ? 0 : 1], .8).cyl(.2, .5, .6, 0, y + 3 + 3.1 * s, -.4 * s, '#8a6a35', 6); k.pane(-1.1 * s, y + 1.8, 2.12 * s, 1.5 * s, 1.7).pane(1.1 * s, y + 1.8, 2.12 * s, 1.5 * s, 1.7).box(.12, 2, .1, 0, y + .7, 2.14 * s, '#a8714a').at(2.5 * s, 0, 0, Q, q => q.pane(.4 * s, y + 1.9, .06, 1.8 * s, 1.4)); glim(k, 2.7 * s, y + 2.4, 3.2 * s, 6.5, .22); };
const boat = (k, x, z, ry, c, s = 1, sail = 0) => k.at(x, 0, z, ry, q => { q.slab([[-2.6 * s, 0], [2.4 * s, 0], [3.8 * s, 1.1 * s], [-2.9 * s, 1.1 * s]], 2 * s, 0, 0, 0, c).box(5 * s, .1, 1.6 * s, -.2 * s, 1.1 * s, 0, '#e8d3ac'); if (sail) q.cyl(.08, .1, 8 * s, .4 * s, 1, 0, '#f3ead6', 6).slab([[0, 0], [-3 * s, 0], [0, 6.4 * s]], .08, .2 * s, 2.2, 0, '#ffffff').slab([[0, 0], [2.6 * s, 0], [0, 5.4 * s]], .08, .7 * s, 2.2, 0, sail); else q.box(2.2 * s, 1 * s, 1.5 * s, -.3 * s, 1.1 * s, 0, '#ffffff').box(2.3 * s, .4 * s, 1.55 * s, -.3 * s, 1.4 * s, 0, '#33424b'); });
function jetty(k, pts, w = 1.8, lamps = 1) { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b); k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(-(d - b), c - a), q => { q.box(L + w * .6, .24, w, 0, 1.2, 0, '#c99a62'); const n = Math.max(1, Math.round(L / 5)); for (let j = 0; j <= n; j++) for (const e of [-1, 1]) q.cyl(.14, .14, 3.1, -L / 2 + j * L / n, -1.4, e * w * .45, DARK, 6); if (lamps) for (let j = 0; j <= n; j += 2) glim(q.box(.12, 1, .12, -L / 2 + j * L / n, 1.4, w * .45, DARK), -L / 2 + j * L / n, 2.5, w * .45, 7, .2); }); } }
const torch = (k, x, z) => { const y = land(x, z); glim(k.cyl(.07, .1, 2, x, y, z, DARK, 5), x, y + 2.2, z, 7.5, .26); };
function isle(k, F, name) {
  const { st, busy, pick } = F, r = random(77), started = st > 0 || busy, plane = pick[0], beach = pick[1], reef = pick[2], open = st > 2, rooms = st > 1, HX = -8, HZ = 5;
  slice(k, r, 1.7, land, (x, z, y, n) => { const h = shore(x, z); if (h <= .12) return sea(h, x, z); if (y < 1.05) return '#f4e0b0'; if (Math.hypot(x + 21, z + 17) < 3.6) return '#6b4a3c'; return n < .55 ? '#8b7f6d' : y > 15 ? '#7d8a55' : y > 7 ? '#4f8f4a' : '#7fc05a'; }, [['#2199b6', 2.4], ['#14688c', 2.2], ['#d9c08c', 99]], -6);
  const path = (x, z) => away(x, z, [[HX, HZ + 6], [4, 14], [6, 18]]) < 2.4, taken = (x, z) => started && (Math.hypot(x - HX, (z - HZ) * 1.1) < 13 || path(x, z) || Math.hypot(x - 14, z + 9) < (reef && st > 1 ? 9 : 0) || beach && SPOTS.some(([a, b]) => Math.hypot(x - a, z - b) < 5.5));
  for (let i = 0; i < 460; i++) { const x = -44 + r() * 80, z = -34 + r() * 64, y = land(x, z), h = shore(x, z), k_ = .55 + r() * .5; if (h < .9 || y > 15 || taken(x, z) || r() < .35) continue; if (y < 5 && r() < .62) k.palm(x, z, k_, y - .1); else if (y >= 1.2) k.ball(1 + r() * 1.2, x, y + .8, z, ['#3f8a4d', '#4f9a4a', '#5fae52', '#2f7350'][r() * 4 | 0], 0); }
  for (const [x, z, s] of [[-38, 10, 1.7], [30, -16, 1.4], [27, -20, 1], [-30, 26, 1.1], [33, -12, .8]]) k.ball(1.6 * s, x, .3, z, '#8b7f6d', 0);
  if (!started) { k.at(9.5, land(9.5, 8.5), 8.5, 2.2, q => { q.slab([[-2.6, 0], [2.4, 0], [3.8, 1.3], [-2.9, 1.3]], 2, 0, -.2, 0, '#9a6b45').cyl(.1, .12, 4.4, .6, .8, 0, '#a98560', 6); }); torch(k, 3.4, 9.6); return forSale(k, -2, land(-2, 10), 10); }
  // the way in: a yacht harbor or a seaplane dock
  const wharf = [[8, 12], [17, 21], [17, 31]]; jetty(k, wharf, 2.2, st > 0);
  if (st > 0) { if (plane) { k.box(9, .5, 7, 22, .9, 31, '#c99a62').box(5, 2.6, 3.4, 23, 1.4, 29.6, '#f6e6cf').box(5.6, .3, 4, 23, 4, 29.6, RED); glim(k, 20.6, 4.4, 32, 9, .26);
    k.at(22, .2, 37.5, -.25, q => { for (const e of [-1.5, 1.5]) q.slab([[-3, 0], [3, 0], [3.8, .7], [-3, .7]], .8, 0, 0, e, '#f3ead6').box(.16, 1.3, .16, -1, .6, e, STEEL).box(.16, 1.3, .16, 1.4, .6, e, STEEL); q.slab([[-5, 1.4], [-4.8, .7], [2.8, 0], [4, .6], [4, 1.5], [2.4, 2.2], [-1, 2.2]], 1.7, 0, 1.6, 0, '#ffffff', .2).box(7, .2, 1.72, -.6, 2.6, 0, RED).box(1.8, .26, 12, 1, 4, 0, RED).box(1.2, .2, 4.2, -4.6, 3, 0, RED).slab([[-5.6, 0], [-4, 0], [-5, 2], [-5.8, 2]], .2, 0, 3, 0, RED).box(1.8, .8, 1.76, 1.6, 2.9, 0, '#33424b').box(.12, 2.8, .3, 4.3, 1, 0, INK); }); }
    else { jetty(k, [[17, 25], [27, 25]], 1.8, 1); jetty(k, [[17, 31], [27, 31]], 1.8, 1); boat(k, 23, 28.2, 0, '#ffffff', 1.2); boat(k, 23, 22, 0, '#1f4a50', 1.25, '#f3c9a8'); boat(k, 23, 34.2, 0, '#ffffff', 1.5); boat(k, 11, 28, 1.2, '#c93a26', .8); } }
  else { boat(k, 23, 27, .2, INK, 1.5); }
  boat(k, 44, 37, -.5, '#ffffff', 1.4, RED);
  const Y = land(HX, HZ);
  if (st < 2) { site(k, HX + 6, Y, HZ + 6); planks(k, HX - 4, Y, HZ + 5); torch(k, 2, 12); if (!busy || st < 1) return; }
  // the main house, with a pool that looks over the bay
  const up = rooms ? 1 : 0; k.at(HX, Y - .1, HZ, 0, q => {
    q.box(22, .8, 15, 0, 0, 0, '#e9dcc3'); q.water(12, 4.4, 1, .6, 5.6); for (const e of [-1, 0, 1]) q.at(e * 7.2, .8, e ? -1.6 : -3, 0, u => { const s = e ? 1 : 1.35; if (!up && e > 0) { for (const a of [-2.6, 2.6]) for (const b of [-2.4, 2.4]) u.box(.3, 3.4, .3, a, 0, b, '#c99a62'); return; }
      u.box(6 * s, 3.4 * s, 5.4 * s, 0, 0, 0, '#fbf1de').box(6.2 * s, .4, 5.6 * s, 0, 0, 0, '#a8714a'); for (let i = 0; i < 3; i++) u.pane((i - 1) * 1.8 * s, 1.7 * s, 2.72 * s, 1.4 * s, 2.3 * s); u.at(3 * s, 0, 0, Q, w => w.pane(-1.2, 1.7 * s, .05, 1.4, 2).pane(1.2, 1.7 * s, .05, 1.4, 2)); if (up) { u.hip(8.6 * s, 8 * s, 3.8 * s, 2.4, 0, 3.4 * s, 0, THATCH[e ? 0 : 1]); if (!e) u.hip(4.4, 4, 2, .8, 0, 6.8 * s, 0, THATCH[0]); } });
    if (up) { for (const x of [-6, -3.6, 5.6, 8]) q.lounger(x + 1, 6, .8); q.parasol(-8.8, 6.4, RED, .8).parasol(9.6, 6.4, BLUE, .8).box(.2, 1.9, .2, 3.4, .8, 8.4, BEAM).box(.2, 1.9, .2, 10.4, .8, 8.4, BEAM).box(7.6, 1.3, .2, 6.9, 1.7, 8.5, BEAM).brand(name, 7.3, 1.1, '#1f6f78', CREAM, 6.9, 2.35, 8.63); for (const x of [-10, -3.8, 3.8, 10]) glim(q, x, 3.4, 2, 8.5, .24); glim(q, 1, 1.2, 3.2, 6, .16); glim(q, 1, 1.2, 8.4, 6, .16); }
  });
  if (!rooms) { scaffold(k, 8, 5, HX, Y + .7, HZ + 1.4); crane(k, HX - 11, Y, HZ - 3, 22, 20, .3); }
  for (const [x, z] of [[0, 12.6], [4, 15.4], [-16, 14], [-30, 7], [-27, 14], [14, 8], [22, 2], [26, -7], [-14, 21]]) if (shore(x, z) > .3) torch(k, x, z);
  // where guests sleep: over the water, or along the beach
  if (beach) SPOTS.forEach(([x, z, a], i) => { if (!rooms && i % 2) return; k.at(x, land(x, z) - .1, z, a, q => hutch(q, r, .82)); });
  else { const walk = [[-14, 16], [-18, 25], [-12, 34], [0, 38]]; jetty(k, walk, 1.7, 1); HUTS.forEach(([x, z, a, b], i) => { if (!rooms && i % 2) return; jetty(k, [[x, z], [a, b]], 1.2, 0); k.at(x, 0, z, 0, q => hutch(q, r, .92, 1.2)); }); }
  if (!open) { if (busy) site(k, HX + 13, land(HX + 13, 2), 2); return; }
  if (reef) { const s = land(14, -9); k.at(14, s - .1, -9, 0, q => { q.cyl(7, 7.2, .6, 0, 0, 0, '#e9dcc3', 24).cyl(2.6, 2.6, .3, 3, .4, 3, '#35bcd8', 18).cyl(1.8, 1.8, .3, -3.4, .4, 3.6, '#35bcd8', 16); for (let i = 0; i < 8; i++) q.cyl(.2, .2, 3, Math.cos(i * .785) * 3.6, .6, -2 + Math.sin(i * .785) * 3.6, '#ffffff', 8); q.cone(5.2, 3.6, 0, 3.6, -2, THATCH[0], 14); glim(q, 0, 2.6, 0, 9, .3); glim(q, 5, 1.6, 4, 7, .2); });
    for (let i = 0; i < 46; i++) { const a = r() * 6.3, d = Math.sqrt(r()) * 7; k.ball(.3 + r() * .6, 38 + Math.cos(a) * d, -.05, 8 + Math.sin(a) * d * 1.2, ['#e4586a', '#f0b429', '#7b3560', '#ef7f3a', '#58b566'][i % 5], 0); } boat(k, 31, 4, 1.1, GOLD, .9); }
  else { for (let i = 0; i < 50; i++) { const t = i / 49, a = -.62 + t * 1.46, x = 6 + Math.cos(a) * 40, z = 6 + Math.sin(a) * 32.5; k.ball(1 + r() * .9, x, .2 + r() * .5, z, ['#8d8a86', '#a5a29c', '#77746f'][i % 3], 0); if (i % 12 === 0) post(k, x, 1.2, z, 7, 1.6); } k.at(43.5, 0, 15.5, 0, q => { q.cyl(1.5, 2, 9, 0, 0, 0, '#ffffff', 14).cyl(1.72, 1.86, 2, 0, 3, 0, RED, 14).cyl(2, 2, .4, 0, 9, 0, INK, 14).cyl(1.1, 1.1, 1.6, 0, 9.4, 0, '#fff1cf', 12).cone(1.7, 1.4, 0, 11, 0, RED, 14); glim(q, 0, 10.2, 1.2, 13, .5); }); }
  for (const [x, z, c] of [[1.4, 11, RED], [4.4, 11.4, BLUE], [-20, 17, GOLD], [-17, 18, RED]]) { if (shore(x, z) > .5) k.parasol(x, z, c, land(x, z) - .1); }
  if (F.shut) return; for (let i = 0; i < 44; i++) { const x = -26 + r() * 40, z = 8 + r() * 12; if (shore(x, z) > .3 && land(x, z) < 1.3) person(k, x, land(x, z), z, r() * 6, COATS[i % 7]); }
}
const SPOTS = [[-19, 13, .1], [-26, 8, 0], [-32, 1, 0], [15, 2, 0], [21, -4, 0], [22, -12, 0], [-2, 13, 0], [8, 4, 0]].filter(([x, z]) => shore(x, z) > .8);
const HUTS = [[-24, 23, -17.4, 24], [-22, 33, -15, 30], [-9, 27, -12, 34], [-13, 40, -10, 35], [0, 32, -2, 37.4], [6, 39, 0, 38]].map(([x, z, a, b]) => [x, z > 37 ? 37.4 : z, a, b]);

// ---------- the cruise ship ----------
// the hull is a stack of outlines, wide in the middle and drawn to a point at the bow
function hull(k, L, B, levels, colors) {
  const N = 26, half = (t, f) => { const u = t < .5 ? 1 : Math.sqrt(Math.max(0, 1 - ((t - .5) / .5) ** (f > .9 ? 2.6 : 2))), s = t < .1 ? .8 + t * 2 : 1; return B / 2 * f * u * s; }, at = (i, [y, f, over]) => { const t = i / N; return [-L / 2 + t * (L + over), y + (t > .7 ? (t - .7) * (y > 4 ? 5 : 0) : 0), half(t, f)]; };
  levels.slice(1).forEach((b, j) => { const a = levels[j], c = new T.Color(colors[j]), pos = [], col = []; const quad = (p, q, r, s) => { for (const v of [p, q, r, p, r, s]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } };
    for (let i = 0; i < N; i++) { const [x0, y0, w0] = at(i, a), [x1, y1, w1] = at(i + 1, a), [x2, y2, w2] = at(i + 1, b), [x3, y3, w3] = at(i, b); quad([x0, y0, w0], [x1, y1, w1], [x2, y2, w2], [x3, y3, w3]); quad([x1, y1, -w1], [x0, y0, -w0], [x3, y3, -w3], [x2, y2, -w2]); } const [x0, y0, w0] = at(0, a), [x3, y3, w3] = at(0, b); quad([x0, y0, -w0], [x0, y0, w0], [x3, y3, w3], [x3, y3, -w3]); skin(k, pos, col); });
  const top = levels[levels.length - 1], pos = [], col = [], c = new T.Color('#c99a62'); for (let i = 0; i < N; i++) { const [x0, y0, w0] = at(i, top), [x1, y1, w1] = at(i + 1, top); for (const v of [[x0, y0, w0], [x1, y1, w1], [x1, y1, -w1], [x0, y0, w0], [x1, y1, -w1], [x0, y0, -w0]]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } } skin(k, pos, col); return (t, f = 1) => half(t, f);
}
function vessel(k, F, name, y, done) { // done: 1 the bare hull, 2 decks and cabins, 3 finished
  const [small, plain, shop] = F.pick, L = small ? 62 : 80, B = small ? 12 : 15, decks = (small ? 3 : 4) + (plain ? 1 : 0), H = 7, dh = 2.7; k.at(small ? -2 : -3, y, 0, 0, q => {
    const wide = hull(q, L, B, [[-3, .55, -2], [0, .92, 0], [.9, .95, .6], [H, 1, 4]], done > 2 ? ['#8c2f26', '#8c2f26', '#1f3f52'] : ['#a5563f', '#a5563f', '#9aa3a8']);
    for (let j = 0; j < 2; j++) for (let i = 0; i < Math.floor(L * .74 / 2.6); i++) { const x = -L * .44 + i * 2.6, z = wide((x + L / 2) / L) + .06; if (done > 1) q.pane(x, 3 + j * 2, z, .9, .9); }
    if (done > 2) q.brand(name, 13, 1.7, '#1f3f52', CREAM, L * .16, 5.7, wide(.62) + .14);
    if (done < 2) { for (let i = 0; i < 11; i++) for (const e of [-1, 1]) { const x = -L * .44 + i * L * .08, w = wide((x + L / 2) / L); q.box(.3, 3.4, .3, x, H, e * (w - .3), '#c46a4a'); if (i % 2) q.box(.3, .3, w * 2, x, H + 3.2, 0, '#c46a4a'); } scaffold(q, 30, 9, -8, 0, B / 2 + .5); return; }
    // decks, each one shorter than the one below
    let x0 = -L * .42, x1 = L * .33; for (let d = 0; d < decks; d++) { const w = B - 1.6 - d * .5, len = x1 - x0, mid = (x0 + x1) / 2, Y = H + d * dh, ready = done > 2 || d < decks - 1; if (!ready) { for (let i = 0; i <= 8; i++) for (const e of [-1, 1]) q.box(.26, dh, .26, x0 + len * i / 8, Y, e * w / 2, '#c46a4a'); break; }
      q.box(len, dh, w, mid, Y, 0, '#ffffff').box(len + .5, .2, w + .7, mid, Y + dh - .1, 0, '#e4e9ea'); const n = Math.floor(len / (plain ? 2 : 2.9)); for (let i = 0; i < n; i++) { const x = x0 + (i + .5) * len / n; q.pane(x, Y + 1.35, w / 2 + .05, plain ? 1 : 1.9, plain ? 1.1 : 1.8); if (!plain) q.box(len / n - .3, .8, .08, x, Y + .1, w / 2 + 1, '#8fd0d6').box(.1, dh, 1, x - len / n / 2, Y, w / 2 + .5, '#ffffff'); } if (!plain) q.box(len, .16, 1.1, mid, Y, w / 2 + .55, '#e4e9ea'); q.at(x1, 0, 0, Q, u => { for (let i = 0; i < 4; i++) u.pane((i - 1.5) * w / 4.4, Y + 1.4, .06, w / 6, 1.3); }); x1 -= 2.4 + d * .6; x0 += 1.6; }
    const Y = H + decks * dh; if (done < 3) { scaffold(q, 24, 14, -6, 0, B / 2 + 1.8); return; }
    // the bridge, funnels, boats and what is on the top deck
    q.box(6, 2.6, B + 1, x1 - 3, Y, 0, '#ffffff').box(6.4, .3, B + 1.4, x1 - 3, Y + 2.6, 0, '#e4e9ea'); q.at(x1, 0, 0, Q, u => { for (let i = 0; i < 7; i++) u.pane((i - 3) * 2, Y + 1.5, .06, 1.6, 1.3); }); for (let i = 0; i < 2; i++) q.pane(x1 - 4.2 + i * 2.4, Y + 1.5, B / 2 + .56, 1.7, 1.2);
    q.cyl(.12, .2, 6, x1 - 4, Y + 2.8, 0, '#ffffff', 8).box(.2, .2, 4, x1 - 4, Y + 6.4, 0, '#ffffff'); glim(q, x1 - 4, Y + 9, 0, 6, .3);
    for (const [i, x] of (small ? [-10] : [-14, -4]).concat(shop ? [small ? -18 : -24] : []).entries()) q.at(x, Y, 0, 0, u => { u.slab([[-2.2, 0], [2.2, 0], [1.2, 6], [-2.6, 6]], 3.6, 0, 0, 0, i > 1 || small && i ? GOLD : RED, .3).slab([[-2.6, 6], [1.2, 6], [1, 7], [-2.7, 7]], 3.7, 0, 0, 0, INK, .2).box(3.9, 1, 3.66, -.1, 3.4, 0, CREAM); });
    for (let i = 0; i < (small ? 4 : 6); i++) { const x = -L * .36 + i * (small ? 6 : 6.4); q.slab([[-2, 0], [2, 0], [2.6, 1.2], [-2.6, 1.2]], 1.5, x, H + .3, B / 2 + 1.2, '#ef7f3a').box(4, .5, 1.3, x, H + 1.5, B / 2 + 1.2, '#ffffff'); }
    if (shop) { q.at(x0 + 4, Y, 0, 0, u => { u.box(5, 2.2, 6, 0, 0, 0, '#d9dfe1').box(5.2, .3, 6.2, 0, 2.2, 0, GOLD).box(.3, 5, .3, 0, 2.4, 0, GOLD).box(6, .3, .3, 2, 7.2, 0, GOLD); }); q.water(5, 3.4, small ? 2 : 6, Y, 0); }
    else { q.water(8, 5, small ? 0 : 5, Y, 0); q.water(4, 3.4, x0 + 5, Y, 0); q.at(x0 + 4, Y, 0, 0, u => { u.cyl(.2, .2, 7, -2, 0, -3, STEEL, 6).box(2.4, .2, 2.4, -2, 7, -3, GOLD); for (let i = 0; i < 26; i++) { const t = i / 26, a = t * 9.4; u.box(1.5, .5, 1.3, -1 + Math.cos(a) * 3.2, 6.6 - t * 6, Math.sin(a) * 3.2, i % 6 < 3 ? '#e4586a' : '#f0b429'); } }); for (let i = 0; i < 6; i++) q.parasol(-7 + i * 3.4 + (small ? 0 : 3), i % 2 ? 4 : -4, i % 3 ? RED : BLUE, Y); }
    for (let i = 0; i <= 10; i++) { const x = mix(x0, x1 - 6, i / 10); glim(q, x, Y + 1.6 + Math.sin(i / 10 * Math.PI) * -.2, B / 2 - 1.6, 6.5, .2); if (i % 2) glim(q, x, H + 1.4, B / 2 + 2.2, 7, .2); } for (let i = 0; i <= 14; i++) { const t = i / 14; q.lamp(.2, mix(x1 - 4, L / 2 + 2.6, t), mix(Y + 6.4, H + 3.4, t) - Math.sin(t * Math.PI) * 1.6, 0); q.lamp(.2, mix(x1 - 4, x0, t), mix(Y + 6.4, Y + 1.5, t) + Math.sin(t * Math.PI) * 2.4, 0); } glim(q, L / 2 - 2, H + 3, 2, 9, .24); for (let i = 0; i < 9; i++) glow(q, -L * .42 + i * L * .09, 1.6, B / 2 + 3.5, 10); q.flag(L / 2 - 1, H + 1.8, 0, RED, 4).flag(x0 - 1.6, H, 0, RED, 5);
    if (!F.shut) { const r = random(31); for (let i = 0; i < 26; i++) person(q, mix(x0 + 1, x1 - 7, r()), Y + .1, (r() < .5 ? 1 : -1) * (3.4 + r() * 1.6), r() * 6, COATS[i % 7], 1); for (let i = 0; i < 7; i++) person(q, L * .36 + r() * L * .09, H + .6, (r() - .5) * 4, r() * 6, COATS[i % 7], 1); }
  });
}
function ship(k, F, name) {
  const { st, busy } = F, r = random(12), sail = st > 2 && !F.shut, wake = (x, z) => sail && x < 34 && Math.abs(z) < 7.6 + (34 - x) * .1 && Math.abs(z) > 5.6 + (34 - x) * .085;
  const swell = (x, z) => .55 * Math.sin(x * .24 + z * .12) + .4 * Math.sin(z * .37 - x * .1), basin = (x, z) => x > -46 && x < 48 && Math.abs(z) < 12.5;
  if (sail) { slice(k, r, 2, swell, (x, z, y) => wake(x, z) ? '#e6f6f8' : y > .62 ? '#3fb0c6' : y < -.45 ? '#15749a' : '#1c8bb0', [['#1c8bb0', 1.6], ['#14688c', 2.6], ['#0f4f70', 99]], -7);
    for (let i = 0; i < 9; i++) { const x = -40 + r() * 84, z = (r() < .5 ? -1 : 1) * (20 + r() * 18); if (Math.abs(z) < 36) for (let j = 0; j < 4; j++) k.box(1.6 - j * .2, .1, .3, x + j * 1.5, swell(x, z) + .3, z + (j % 2) * .5, '#dff4f6'); } boat(k, 34, 31, .5, '#ffffff', 1.3, RED); boat(k, -30, 33, -.3, '#ffffff', 1, GOLD);
    for (const [x, z] of [[20, 18], [26, 22], [15, 21]]) k.at(x, 7 + (x % 5), z, .5, q => q.slab([[-1.1, .5], [0, 0], [1.1, .5], [0, .22]], .3, 0, 0, 0, '#ffffff')); return vessel(k, F, name, .4, 3); }
  // the shipyard: a dry dock, a big crane that straddles it, and sheds
  slice(k, r, 2.6, () => 3, (x, z) => basin(x, z) ? '#1c8bb0' : '#b9bdb8', [['#a8aca7', 1.4], ['#7d817d', 2], ['#5f6462', 99]], -5); k.box(96, .3, 26.6, 1, 2.9, 0, '#8d928f').box(93, .34, 24.4, 1, 2.92, 0, '#5a676b');
  for (const e of [-1, 1]) k.box(96, .8, .5, 1, 3, e * 13.4, GOLD); for (let i = 0; i < 12; i++) k.box(1.4, .9, 8, -40 + i * 7, 3.2, 0, '#8a6b45');
  const Y = 3; if (st || busy) vessel(k, F, name, Y + 3.6, st < 1 ? 1 : st < 2 ? busy ? 2 : 1 : st > 2 ? 3 : busy ? 3 : 2);
  k.at(st || busy ? -26 : 8, Y, 0, 0, q => { for (const e of [-1, 1]) for (const x of [-3, 3]) q.box(1.1, 30, 1.1, x, 0, e * 17, RED).box(2, .8, 3, x, 0, e * 17, INK); for (const e of [-1, 1]) q.box(7, .8, .8, 0, 9, e * 17, RED).box(7, .8, .8, 0, 20, e * 17, RED); q.box(2.6, 2.6, 44, 0, 30, 0, RED).box(3.4, 2, 4, 0, 32.4, 4, '#f3ead6').box(.12, 9, .12, 0, 21, 5, INK).box(.12, 9, .12, 0, 21, 3, INK).box(3, .8, 3, 0, 20.4, 4, GOLD).at(1.31, 0, 0, Q, u => u.sign('SLIP SEVEN', 11, 2, RED, CREAM, -12, 31.3, .06)); for (const z of [-17, 0, 17]) glim(q, 1.6, 29.4, z, 21, .5); });
  for (const [x, w, h, c] of [[-34, 20, 9, '#7fa3b0'], [-10, 16, 7, '#d9c39a']]) k.at(x, Y, -30, 0, q => { q.box(w, h, 13, 0, 0, 0, c).gable(w + .8, 13.8, 3, 0, h, 0, '#5a6b73').box(w * .5, h * .7, .2, 0, 0, 6.55, '#33424b'); for (const e of [-1, 1]) q.win(e * w * .36, h * .5, 6.55, 1.8, 1.6); glim(q, 0, h * .8, 7.4, 12, .3); });
  for (let i = 0; i < 9; i++) k.box(6, 2.4, 2.4, 14 + (i % 3) * 7, Y + Math.floor(i / 6) * 2.5, -32 + (i % 6 > 2 ? 4 : 0), [BLUE, RED, GOLD, '#2f8a5c'][i % 4]); for (let i = 0; i < 6; i++) k.box(12, .3, 3, -30 + (i % 2), Y + i * .32, 24, i % 2 ? '#9aa3a8' : '#8b9498');
  site(k, 8, Y, 28); k.at(24, Y, 25, .2, q => q.box(6, 1.6, 2.6, 0, .8, 0, GOLD).box(1.8, 1.6, 2.5, 2, 2.4, 0, '#33424b').box(1, 1, 2.8, -2, 0, 0, INK).box(1, 1, 2.8, 2, 0, 0, INK)); for (let i = 0; i < 6; i++) post(k, -42 + i * 17, Y, 17.6, 10, 5); for (let i = 0; i < 5; i++) post(k, -36 + i * 18, Y, -18, 10, 5); if (!st && !busy) forSale(k, 38, Y, 24, 'TO LET');
  if (!F.shut) for (let i = 0; i < 16; i++) person(k, -42 + r() * 84, Y, 18.6 + r() * 4, r() * 6, i % 2 ? '#ef7f3a' : GOLD);
}

// HIGH: how far up the picture the top of it reaches
// ---------- one picture ----------
const DRAW = { ski, isle, ship }, HIGH = { ski: 65, isle: 40, ship: 48 };
export const PLACES = Object.keys(DRAW);
export function place(v, F) {
  const key = DRAW[F.dest] ? F.dest : 'ski', st = Math.max(0, Math.min(3, F.st | 0)), k = new Kit(), pick = [0, 1, 2].map(i => F.pick && F.pick[i] ? 1 : 0); DRAW[key](k, { dest: key, st, busy: st < 3 && F.busy ? 1 : 0, pick, shut: F.shut ? 1 : 0 }, 'NAME'); shine(k);
  const G = k.done(key); dress(G, { name: F.name || 'Somewhere far', color: v.color || RED, mark: v.mark || null }); G.userData = { size: [X1 - X0, Z1 - Z0, HIGH[key]], live: [] }; return G;
}
