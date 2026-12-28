// The far places out in the country (#463): what each looks like as it goes up. Looks only, no rules. places.js calls draw(k, F, name), F as described there.
import { T, random, mix, ease } from './tools.js';
import { Q, WOOD, DARK, BEAM, STONE, GOLD, STEEL, RED, BLUE, INK, CREAM, X0, X1, Z0, Z1, glim, glow, post, slice, site, planks, forSale, person, crane, scaffold, COATS, away } from './place-parts.js';

// ---------- parts ----------
const digger = (k, x, y, z, ry, c = GOLD) => k.at(x, y, z, ry, q => q.box(4.2, .9, .8, 0, 0, -1.2, INK).box(4.2, .9, .8, 0, 0, 1.2, INK).box(3.4, 1.2, 2.6, -.2, .9, 0, c).box(1.7, 1.7, 1.5, .4, 2.1, .4, '#33424b').box(1.9, .2, 1.7, .4, 3.8, .4, c).slab([[1.4, 0], [4.6, 3.4], [4.9, 2.9], [1.8, -.5]], .5, 0, 2, -.6, c).slab([[4.4, 3.4], [6.6, .2], [6.1, 0], [4.2, 2.8]], .4, 0, 2, -.6, c).box(1.1, 1, 1.2, 6.2, .9, -.6, STEEL));
// a flat shape with a wavy edge, h thick, its top at y. wob: how wavy, sx and sz: how wide each way
const blob = (R, h, seed, wob = .12, sx = 1, sz = 1, n = 26) => { const s = new T.Shape(Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2, d = R * (1 + wob * Math.sin(a * 3 + seed) + wob * .55 * Math.sin(a * 5 + seed * 2.3)); return new T.Vector2(Math.cos(a) * d * sx, Math.sin(a) * d * sz); })), g = new T.ExtrudeGeometry(s, { depth: h, bevelEnabled: false }); g.rotateX(-Q); return g; };
const flatTo = (g, x, y, z) => g.translate(x, y, z);
// a curl of steam, thin enough to see past
const steam = (k, x, y, z, s = 1) => { for (const [a, b, h] of [[0, 0, 1], [1.5, -.9, .72], [-1.3, .9, .6]]) { const n = 12, side = e => Array.from({ length: n + 1 }, (_, i) => { const t = i / n, w = .2 * Math.sin(Math.PI * Math.min(1, t * .92 + .06)); return [(Math.sin(t * 5.4 + a) * .55 * (.5 + t) + e * w) * s, t * 4.6 * h * s]; }); k.at(x + a * s, y, z + b * s, Q / 2, q => q.slab([...side(-1), ...side(1).reverse()], .1, 0, 0, 0, '#ffffff')); } };

// ---------- the hot springs ----------
const CLAY = ['#d99a6c', '#cf8c5e', '#e0a778'], TEAL = '#2aa5a0', RIM = '#f4e3c8', POOL = '#2fc0cf', SAND = '#e9bd8a';
const MESAS = [[-31, -25, 22, 15.5, 1.08, .92], [-2, -33, 15, 13, 1.25, .62], [-42, 5, 10, 7, .8, 1.15], [27, -35, 9.5, 11, 1.25, .5]]; // x, z, height, how wide, and how much of that each way
const mesaIn = (x, z, m = 1) => Math.min(...MESAS.map(([a, b, , R, u, v]) => Math.hypot((x - a) / u, (z - b) / v) - R * m)); // below 0 is under a cliff
const mesa = (x, z) => 3 + 1.9 * ease(7, -1, mesaIn(x, z)) + .2 * Math.sin(x * .4 + z * .2) * Math.cos(z * .35) * (x > 18 && z > 30 ? 0 : 1);
const BANDS = ['#b5522f', '#d07a48', '#c4623a', '#e2a071', '#b95a34', '#d98a5a'];
// red cliffs in layers, the hard ones sticking out over the soft
function cliff(k, [x, z, H, R, u, v], seed) { let y = 2.5, i = 0; while (y < H + 2.5) { const h = [2.6, 1.1, 3.2, .9, 2.2, 1.5][i % 6], t = (y - 2.5) / H, w = R * (1.06 - .24 * t - (t > .55 ? .1 : 0)) + (i % 2 ? .55 : 0), top = y + h >= H + 2.5; k.add(blob(w, h, seed + i * .16, .075, u, v, 30), x, y, z, top ? '#df9560' : BANDS[(i + seed) % 6 | 0], .9); y += h; i++; } return y; }
const saguaro = (k, x, y, z, s = 1) => { const c = '#4c8558'; k.cyl(.42 * s, .48 * s, 4.6 * s, x, y - .2, z, c, 7).ball(.42 * s, x, y + 4.4 * s, z, c, 0); for (const [e, h] of [[1, 1.6], [-1, 2.3]]) k.box(1.1 * s, .5 * s, .5 * s, x + e * .7 * s, y + h * s, z, c).cyl(.28 * s, .28 * s, 1.6 * s, x + e * 1.15 * s, y + h * s, z, c, 6).ball(.28 * s, x + e * 1.15 * s, y + (h + 1.6) * s, z, c, 0); };
// a clay house: thick walls, beam ends under the roof line, a blue door. floors, and which side the door is on
function adobe(k, w, h, d, x, y, z, c, { door = 0, n = 1, side = 1 } = {}) { k.at(x, y, z, 0, q => {
  q.taper(w + .5, d + .5, h, w, d, 0, 0, 0, c).box(w + .1, .45, d + .1, 0, h - .05, 0, RIM).box(w - .8, .1, d - .8, 0, h + .34, 0, '#c98c60');
  q.sides(w, d, (u, zz, len, on) => { const m = Math.max(2, Math.round(len / 1.9)), g = Math.max(1, Math.floor((len - 1) / 3)); for (let i = 0; i < m; i++) u.box(.28, .28, .9, (i - (m - 1) / 2) * (len - 1.2) / (m - 1), h - 1, zz + .3, DARK); for (let f = 0; f < n; f++) for (let i = 0; i < g; i++) { const X = (i - (g - 1) / 2) * 3; if (door && !f && on === 's' && i === (g >> 1)) u.door(X, .1, zz + .24, TEAL); else u.box(1.7, .2, .4, X, f * h / n + 2.65, zz + .16, DARK).pane(X, f * h / n + 1.8, zz + .28, 1.3, 1.5).box(.09, 1.5, .1, X, f * h / n + 1.05, zz + .27, TEAL); } }, side ? 'se' : 's');
}); }
const casita = (k, x, z, i) => { const y = mesa(x, z) - .3; adobe(k, 6.4, 3.8, 5.6, x, y, z, CLAY[i % 3], { door: 1 }); adobe(k, 3.2, 2.9, 4, x + 4.4, y, z - .6, CLAY[(i + 1) % 3]); k.box(3.4, .16, 2.2, x - 1, y + 2.9, z + 4, WOOD); for (const e of [-2.5, .5]) k.box(.2, 3, .2, x + e, y, z + 4.9, DARK); k.box(6.6, .1, 3, x, y + .32, z + 4.4, '#d9b27c'); glim(k, x + 1.6, y + 2.7, z + 3.4, 6.5, .2); };
// stone basins stepping down from the mouth of the spring: x, z, top, how big, stretch
const STEPS = [[-13, -9, 14.4, 4.6, 1.1], [-7, -4.6, 11.6, 5.4, 1.25], [-14.6, 0, 11, 4.4, 1], [.6, .8, 8.8, 5.8, 1.2], [-8.6, 5.6, 8.2, 6, 1.15], [7.6, 7.6, 6, 6.2, 1.2], [-1.6, 12.4, 5.4, 7, 1.3]];
const BIG = [-3, 8, 13.5]; // the one big pool
const CASITAS = [[-36, 17], [-24, 20], [-38, 31], [-25, 33], [-12, 28.4], [-11, 39.2 - 1.6]].map(([x, z]) => [x, z]);
const HOUSE = [28, -4];
const bather = (k, x, y, z, i) => k.ball(.34, x, y + .22, z, ['#f0c9a4', '#a86f4a', '#e3b083', '#6f4630'][i % 4], 1);
function spring(k, F, name) {
  const { st, busy, pick } = F, r = random(463), steps = pick[0], grand = pick[1], spa = pick[2], open = st > 2, wet = st > 0;
  slice(k, r, 1.6, mesa, (x, z, y, n) => { const j = Math.sin(x * .5 + z * .3) * .4; return y > 4 + j ? '#d58f5c' : away(x, z, [[-4, 8], [9, 20], [22, 44]]) < 5 && !wet ? '#d9a873' : Math.sin(x * .21) * Math.cos(z * .27 + x * .1) > .35 ? '#dfae79' : SAND; }, [['#d79563', 1.4], ['#b5633d', 1.6], ['#8d3b26', 99]], -4);
  MESAS.forEach((m, i) => { const y = cliff(k, m, i * 2 + 1); for (let j = 0; j < 5; j++) { const a = r() * 6.3, d = m[3] * .55 * Math.sqrt(r()), x = m[0] + Math.cos(a) * d * m[4], z = m[1] + Math.sin(a) * d * m[5]; if (j < 2) saguaro(k, x, y, z, .7 + r() * .3); else k.ball(.6 + r() * .5, x, y + .3, z, '#8ea065', 0); } });
  for (let i = 0; i < 70; i++) { const x = X0 + 3 + r() * 94, z = Z0 + 3 + r() * 60, d = mesaIn(x, z, 1.08); if (d > 0 && d < 4 && !(x > 8 && z > -18) && Math.hypot(x + 8, z + 2) > 11) k.ball(.5 + r() * 1.3, x, mesa(x, z) + .2, z, BANDS[i % 6], 0); }
  // rocks fallen from the cliffs, and what grows in between
  const taken = (x, z) => { const a = st > 0 || busy; return Math.hypot((x - BIG[0]) * .8, z - BIG[1] + 3) < 17 || a && (x > 10 && x < 48 && z > -16 && z < 18 || CASITAS.some(([a, b]) => Math.abs(x - a - 1) < 7 && Math.abs(z - b - 1) < 6) && !grand || x > 6 && z > 19); };
  for (let i = 0; i < 480; i++) { const x = X0 + 2 + r() * (X1 - X0 - 4), z = Z0 + 2 + r() * (Z1 - Z0 - 4), y = mesa(x, z), q = r(); if (Math.abs(mesa(x + 1, z) - y) + Math.abs(mesa(x, z + 1) - y) > 1.2 || mesaIn(x, z, 1.1) < 1.5 || taken(x, z)) continue; if (q < .22) saguaro(k, x, y, z, .75 + r() * .45); else if (q < .5) k.ball(.6 + r() * .5, x, y + .3, z, ['#7f9a5a', '#93a866', '#6d8f5c'][i % 3], 0); else if (q < .62) k.ball(.6 + r() * .9, x, y + .2, z, BANDS[i % 6], 0); else if (q < .7) k.cone(.7, 1.1, x, y, z, '#6fa06a', 6).ball(.2, x, y + 1.2, z, '#e4586a', 0); }
  const Y = 3;
  if (!wet) { // a warm pool nobody looks after, and a miner's shack
    const [a, b] = BIG; k.add(flatTo(blob(6, .4, 2, .16, 1.3), 0, 0, 0), a + 2, Y - .1, b, '#d9b98f').add(blob(5, .3, 2, .16, 1.3), a + 2, Y + .1, b, POOL); steam(k, a + 1, Y + .4, b, .8);
    k.at(20, Y, 8, -.2, q => { q.box(5, 2.6, 4, 0, 0, 0, '#8f6f52').slab([[-3.2, 0], [3.2, 1.2], [3.2, 1.5], [-3.2, .3]], 5, 0, 2.5, 0, '#7f8b92').box(1.1, 1.9, .1, -1, 0, 2.02, '#3b2f26'); q.win(1.2, 1, 2.02, 1, 1, { frame: DARK }); }); glim(k, 19.6, Y + 2.3, 10.8, 8, .24); for (let i = 0; i < 6; i++) k.box(.2, 1.2, .2, 12 + i * 3, Y, 24, '#7a5a40').box(3, .13, .12, 13.5 + i * 3, Y + .8, 24, '#8f6f52');
    if (!busy) return forSale(k, 6, Y, 28); site(k, 24, Y, 22); planks(k, 12, Y, 20); digger(k, a + 12, Y, b + 6, 2.7); for (let i = 0; i < 5; i++) k.ball(1.4 + r(), a - 9 + i * 2.2, Y + .5, b + 9 + r() * 2, '#c98552', 0); for (const [x, z] of [[a - 9, b - 6], [a + 13, b - 6]]) post(k, x, Y, z, 11, 5); return person(k, a + 7, Y, b + 8, .5, '#ef7f3a'); }
  // the pools
  if (steps) for (const [i, [x, z, top, R, s]] of STEPS.entries()) { k.add(blob(R + .9, top - Y + 1.6, i * 1.7, .1, s), x, Y - 1.2, z, '#d8b48c').add(blob(R + 1, .7, i * 1.7, .1, s), x, top - .32, z, RIM).add(blob(R + .1, .16, i * 1.7, .1, s), x, top + .28, z, i % 2 ? POOL : '#48cdd6').add(blob(R * .5, .04, i * 1.7, .1, s), x, top + .44, z, '#1fa5bd'); glim(k, x + R * s * .8, top + 1, z + R * .55, 9, .2); glow(k, x, top + .5, z, R * 1.25); if (i < 5) k.box(1.8, 2.6, .3, x + R * s * .55, top - 2.1, z + R * .86, '#dff6f4'); }
  else { const [a, b, R] = BIG; k.add(blob(R + 1.6, .9, 1, .09, 1.1), a, Y - .2, b, RIM).add(blob(R + .3, .2, 1, .09, 1.1), a, Y + .62, b, '#5fd3d8').add(blob(R * .86, .06, 1, .1, 1.1), a, Y + .8, b, POOL).add(blob(R * .5, .05, 1.4, .12, 1.1), a, Y + .85, b - 1.5, '#1fa5bd'); for (const [u, v] of [[-6, -3], [6, -3], [0, 6]]) glow(k, a + u, Y + 1, b + v, 9); for (let i = 0; i < 13; i++) { const w = i / 13 * 6.3; k.ball(.8 + r() * .8, a + Math.cos(w) * (R + 2.4) * 1.1, Y + .5, b + Math.sin(w) * (R + 2.2), BANDS[i % 6], 0); if (i % 3 === 0) glim(k, a + Math.cos(w) * (R + 1.4) * 1.1, Y + 1.7, b + Math.sin(w) * (R + 1.4), 9, .24); }
    cliff(k, [-12.4, -15, 9.5, 6.4, 1.1, 1.1], 3); k.add(blob(2.3, .2, 4, .1, 1, 1.7), -10.4, Y + 9.6, -12.4, '#5fd3d8').slab([[-1.3, 0], [1.5, 0], [1.1, 10], [-1, 10]], .5, -10.4, Y + .6, -7.6, '#bfeef0').slab([[-.5, 0], [.1, 0], [.1, 10], [-.3, 10]], .6, -10.4, Y + .6, -7.55, '#ffffff'); for (let i = 0; i < 7; i++) k.ball(.4 + r() * .4, -12.4 + i * .65, Y + 1, -6.6 + r() * .6, '#ffffff', 0); }
  if (st > 0) { const at = steps ? [[-14, 14.8, -9, 1], [0, 9.4, 1, 1], [-3, 6, 12, 1.1]] : [[-5, 4, 4, 1.2], [3, 4, 10, 1], [-10, 4, 12, 1]]; for (const [x, y, z, s] of at) steam(k, x, y, z, s); }
  // a stone path from the road to the pools
  for (let i = 0; i < 17; i++) { const t = i / 16; k.add(blob(1.25, .16, i, .12), mix(8, 24, t) + Math.sin(i) * .4, Y + .02, mix(18.5, 40, t), i % 2 ? '#cfa27c' : '#dcb48e'); }
  k.box(26, .12, 5, 37, Y, 38.6, '#a98a72'); post(k, 26, Y, 35.4); post(k, 43, Y, 35.4);
  if (st < 2) { site(k, 42, Y, 31); planks(k, 13, Y, 31); if (!busy) { const [a, b] = HOUSE; k.box(28, .14, 20, a, Y + .3, b, '#c98552'); for (const x of [-14, 14]) for (const z of [-10, 10]) k.box(.24, 1.8, .24, a + x, Y, b + z, RED); k.box(28, .06, .06, a, Y + 1.6, b + 10, '#ffffff').box(.06, .06, 20, a + 14, Y + 1.6, b, '#ffffff'); return; } }
  // the rooms
  if (grand) bathhouse(k, r, st > 1, name); else {
    CASITAS.forEach(([x, z], i) => { if (st > 1 || i % 2 === 0) casita(k, x, z, i); else k.box(7, .9, 6, x, mesa(x, z) - .4, z, STONE).box(6.4, 2, .5, x, mesa(x, z), z - 2.6, CLAY[0]).box(.5, 2, 5.6, x - 3, mesa(x, z), z, CLAY[0]); });
    k.at(HOUSE[0], Y - .2, HOUSE[1], 0, q => { adobe(q, 14, st > 1 ? 5.4 : 3.4, 10, 0, 0, 0, CLAY[0], { door: 1 }); if (st > 1) { adobe(q, 8, 8.6, 8, -8.4, 0, -1.4, CLAY[1], { n: 2 }); adobe(q, 7, 3.8, 7, 9.6, 0, .4, CLAY[2]); for (const x of [-4, 0, 4]) glim(q, x, 3.9, 6, 7, .22); q.box(10, .2, 3, 1, 3.2, 6.6, WOOD); for (const x of [-3.8, 1, 5.8]) q.box(.26, 3.2, .26, x, 0, 7.9, DARK); q.box(8.4, 1.5, .24, .6, 3.5, 8, DARK).brand(name, 8, 1.2, '#1f6f78', CREAM, .6, 4.25, 8.16); } else { scaffold(q, 13, 5, 0, 0, 5.6); } });
  }
  if (st < 2) return crane(k, 13, Y, -10, grand ? 27 : 20, 22, -.1);
  for (const [x, z] of [[14, 14], [40, 13], [47, 4], [12, 21], [-19, 13]]) k.palm(x, z, .95, mesa(x, z) - .1);
  if (!open) { if (busy) { site(k, 42, Y, 31); planks(k, 14, Y, 31); digger(k, 30, Y, 27, .4); } return; }
  // the finishing touch
  if (spa) k.at(34, Y, 26, 0, q => { q.add(blob(8, .4, 3, .05, 1.25), 0, 0, 0, '#e9cfa9'); for (const [x, z, R] of [[-5.4, 2.4, 2.4], [-.4, 4.4, 2]]) q.add(blob(R + .5, .8, x, .05), x, .1, z, RIM).add(blob(R, .1, x, .05), x, .86, z, POOL); adobe(q, 7, 3.6, 5, 3, .3, -2.4, CLAY[2], { door: 1 }); q.dome(2.6, 3, 4.1, -2.4, TEAL).finial(3, 6.7, -2.4, .8); for (const [x, z] of [[-6.8, -2], [6.8, 3.6]]) q.parasol(x, z, '#e4586a', .3); for (const x of [2.6, 4.2, 5.8]) q.lounger(x, 5, .3); glim(q, -3, 1.9, 4.6, 8, .24); glim(q, 7, 3, .8, 7, .22); });
  else k.at(34, Y, 26, 0, q => { q.box(10, .3, 8, 0, 0, 0, '#c98552').box(4.6, 3, 4, -1.4, .3, -1, CLAY[1]).box(4.9, .4, 4.3, -1.4, 3.2, -1, RIM).pane(-1.4, 1.9, 1.04, 2.6, 1.4); q.cyl(1.5, 1.7, 5.2, 3.2, .3, -1.4, '#a8714a', 14).cone(2, 1.4, 3.2, 5.5, -1.4, RED, 14); for (const h of [1.4, 3, 4.6]) q.cyl(1.72, 1.72, .16, 3.2, h, -1.4, STEEL, 14); for (const x of [-1, 1]) for (const z of [-1, 1]) for (let i = 0; i < 6; i++) q.box(.22, 2.1, .22, -1.4 + x * (1.7 - i * .24), 3.4 + i * 2, -1 + z * (1.7 - i * .24), i % 2 ? '#f3ead6' : WOOD); for (let i = 1; i < 6; i++) q.box(3.4 - i * .48, .14, 3.4 - i * .48, -1.4, 3.4 + i * 2, -1, WOOD);
    q.at(-1.4, 15.8, .3, .5, u => { for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6, g = new T.BoxGeometry(.75, 2.1, .1); g.translate(0, 1.75, 0); g.rotateZ(a); u.add(g, 0, 0, 0, i % 2 ? '#ffffff' : RED); } u.ball(.45, 0, 0, .1, GOLD, 1).box(.2, .2, 3.6, 0, -.1, -1.8, STEEL).slab([[0, -.9], [0, .9], [1.6, 1.3], [1.6, -1.3]], .12, 0, 0, 0, TEAL).spin(0, 0, -3); }); glim(q, 1, 3.4, 1.6, 8, .24); });
  for (const [x, z, c] of steps ? [[17, 16, RED], [-20, 6, GOLD], [14.6, 1.6, '#e4586a']] : [[15.6, 8, RED], [14.8, 14, GOLD], [-20, 10, RED], [-19, 16, '#e4586a']]) { const y = mesa(x, z); k.parasol(x, z, c, y).lounger(x + 1.8, z + .4, y); }
  k.flag(46, Y, 34, TEAL, 7);
  k.at(33, Y, 38.6, 0, q => { q.box(5, 1.9, 2.3, 0, .5, 0, TEAL).box(4.6, .9, 2.35, 0, 1.4, 0, '#33424b').box(5.1, .3, 2.4, 0, 2.3, 0, CREAM).box(.9, .9, 2.5, -1.5, 0, 0, INK).box(.9, .9, 2.5, 1.5, 0, 0, INK); glim(q, 2.6, 1, .8, 5, .2); });
  if (F.shut) return; let n = 0; if (steps) for (const [x, z, top, R, s] of STEPS) for (let i = 0; i < 4; i++) { const a = r() * 6.3, d = R * (.35 + r() * .45); bather(k, x + Math.cos(a) * d * s, top + .4, z + Math.sin(a) * d, n++); } else for (let i = 0; i < 24; i++) { const a = r() * 6.3, d = BIG[2] * (.25 + r() * .6); bather(k, BIG[0] + Math.cos(a) * d * 1.1, Y + .8, BIG[1] + Math.sin(a) * d, n++); }
  for (let i = 0; i < 26; i++) { const t = r(), x = mix(9, 24, t) + (r() - .5) * 5, z = mix(20, 38, t) + (r() - .5) * 3; person(k, x, Y, z, r() * 6, i % 3 ? COATS[i % 7] : '#ffffff', 1.05); } for (let i = 0; i < 8; i++) person(k, 16 + r() * 24, Y, 9 + r() * 7, r() * 6, COATS[i % 7], 1.05);
}
// the grand bathhouse: a long clay front with arches, a dome over the hot room and a bell tower
function bathhouse(k, r, done, name) { k.at(HOUSE[0], 2.8, HOUSE[1], 0, q => {
  adobe(q, 11, done ? 11 : 7.4, 12, -9.6, 0, -3, CLAY[1], { n: done ? 3 : 2 }); adobe(q, 11, done ? 11 : 3.8, 12, 9.6, 0, -3, CLAY[1], { n: done ? 3 : 1 });
  q.taper(10.6, 14.5, 8, 10, 14, 0, 0, -1.4, CLAY[0]); if (!done) { scaffold(q, 10, 9, -9.6, 0, 3.6); scaffold(q, 10, 6, 9.6, 0, 3.6); return; }
  q.box(10.4, .5, 14.4, 0, 8, -1.4, RIM).cyl(4.9, 5.1, 2.2, 0, 8.4, -2, CLAY[2], 20).dome(4.9, 0, 10.6, -2, TEAL).finial(0, 15.4, -2, 1.3); for (let i = 0; i < 9; i++) { const a = i / 9 * 6.3; q.at(Math.cos(a) * 5, 9.2, -2 + Math.sin(a) * 5, Q - a, u => u.pane(0, .5, .08, .9, 1)); }
  q.arch(0, 0, 5.9, 3.4, 3.4, RIM); for (const x of [-3.6, 3.6]) q.arch(x, .8, 5.9, 1.5, 2.4, RIM); q.box(9, 1.6, .24, 0, 6.2, 5.9, DARK).brand(name, 8.6, 1.3, '#1f6f78', CREAM, 0, 7, 6.06);
  q.box(27, .5, 4.6, 0, 0, 8, '#e0b78c'); for (const e of [-1, 1]) { for (let i = 0; i < 4; i++) q.cyl(.32, .4, 3.4, e * (5.8 + i * 2.7), .4, 9.4, RIM, 10); q.box(9.6, .5, 5.6, e * 9.9, 3.7, 6.8, CLAY[2]).box(9.8, .2, 5.8, e * 9.9, 4.2, 6.8, RIM); for (const i of [0, 1.5, 3]) glim(q, e * (5.8 + i * 2.7), 3, 9.9, 7, .22); }
  q.taper(4.4, 4.4, 17, 4, 4, 16.4, 0, -5.6, CLAY[0]).box(4.5, .5, 4.5, 16.4, 13, -5.6, RIM).hip(5, 5, 2.2, .3, 16.4, 17, -5.6, '#b5522f'); q.at(16.4, 0, -5.6, 0, u => { u.sides(4.2, 4.2, (s, z) => s.pane(0, 14.9, z + .02, 1.6, 2.2).pane(0, 9, z + .1, 1, 1.8), 'se'); }); glim(q, 16.4, 18, -2.8, 9, .2); glim(q, 0, 5, 7, 10, .24);
}); }

export const COUNTRY = { spring: { draw: spring, high: 46 } };
