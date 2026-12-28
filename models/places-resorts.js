// Five big resorts (#463): the northern lights resort, the water park, the convention hotel, the space center and the sky tower. Looks only, no rules. See places.js for F.
import { T, random, mix, ease } from './tools.js';
import { Q, WOOD, DARK, BEAM, STONE, SNOW, GOLD, STEEL, RED, BLUE, INK, CREAM, glim, glow, post, slice, site, planks, forSale, person, crane, scaffold, fir, skier, COATS, away } from './place-parts.js';

// ---------- colored light ----------
// Shapes that shine in their own color at night: the northern lights, lit ice, a tower's crown. Added to the scene by place(). By day they are left out, or painted like anything else
const BRIGHT = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, toneMapped: false }), SKY = new T.MeshBasicMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, blending: T.AdditiveBlending, depthWrite: false, toneMapped: false });
const more = (k, pos, col, mat) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); (k.more = k.more || []).push(new T.Mesh(g, mat)); };
// g: a shape, in place. lo and hi: its color at the foot and at the top. Sides that face the camera are brighter
function shiny(k, g, lo, hi) {
  g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); g.applyMatrix4(k.m); g.computeBoundingBox(); const p = g.attributes.position, n = g.attributes.normal, { min, max } = g.boundingBox, a = new T.Color(lo), b = new T.Color(hi), c = new T.Color(), col = [];
  for (let i = 0; i < p.count; i++) { c.lerpColors(a, b, (p.getY(i) - min.y) / (max.y - min.y || 1)).multiplyScalar(.62 + .3 * Math.max(0, n.getZ(i)) + .16 * Math.max(0, n.getX(i)) + .12 * Math.max(0, n.getY(i))); col.push(c.r, c.g, c.b); } more(k, Array.from(p.array), col, BRIGHT);
}
// one curtain of light across the sky behind everything. at: how far back, y: its lower edge, h: how tall
function curtain(k, r, at, y, h, wide, colors, power) {
  const N = 150, a = r() * 6, b = r() * 6, pos = [], col = [], stop = [0, .07, .3, .62, 1], shade = [0, 1, .62, .24, 0], C = colors.map(c => new T.Color(c));
  const P = i => { const t = i / N * 2 - 1, u = t * wide, fold = 5 * Math.sin(t * 5 + a) + 2.4 * Math.sin(t * 13 + b); return [u - at - fold, y + 5 * Math.sin(t * 2.6 + b) + 1.6 * Math.sin(t * 9 + a), -u - at - fold, h * (.75 + .25 * Math.sin(t * 7 + b)), Math.max(0, 1 - t * t) ** .7 * (.55 + .45 * Math.sin(t * 31 + a) * Math.sin(t * 17 + b)) * power]; };
  const put = (p, j) => { const v = p[4] * shade[j], c = C[Math.min(C.length - 1, j)]; pos.push(p[0], p[1] + p[3] * stop[j], p[2]); col.push(c.r * v, c.g * v, c.b * v); };
  for (let i = 0; i < N; i++) { const p = P(i), q = P(i + 1); for (let j = 0; j < 4; j++) for (const [v, e] of [[p, j], [q, j], [q, j + 1], [p, j], [q, j + 1], [p, j + 1]]) put(v, e); } more(k, pos, col, SKY);
}
const stars = (k, r, n) => { for (let i = 0; i < n; i++) { const u = (r() - .5) * 150, s = .1 + r() * .16; shiny(k, new T.IcosahedronGeometry(s, 0).translate(u - 62, r() * 22, -u - 62), '#ffffff', '#ffffff'); } };

// ---------- the northern lights resort ----------
const FELLS = [[-41, -37, 18, 34], [-4, -47, 13, 30], [-56, 2, 12, 26], [50, -48, 9, 20]], LAKE = [27, 24, 21, 15];
const onLake = (x, z) => { const w = Math.atan2(z - LAKE[1], x - LAKE[0]); return Math.hypot((x - LAKE[0]) / LAKE[2], (z - LAKE[1]) / LAKE[3]) * (1 + .06 * Math.sin(w * 3 + 1) + .04 * Math.sin(w * 7)); };
const fell = (x, z) => { let h = 0; for (const [a, b, H, R] of FELLS) h = Math.max(h, H * Math.max(0, 1 - Math.hypot(x - a, z - b) * (1 + .1 * Math.sin(Math.atan2(z - b, x - a) * 5)) / R) ** 1.3); h += (Math.sin(x * .55 + z * .31) * Math.cos(z * .47 - x * .23) + .6 * Math.sin(x * 1.1 - z * .9)) * .8 * ease(1, 7, h); const l = onLake(x, z); return l < 1 ? 2.5 : 3 + h + .35 * Math.sin(x * .32 + z * .2) * Math.cos(z * .27) * ease(1, 1.5, l) * Math.min(1, h * .4 + .3); };
// where the cabins stand, in three bent rows that look out over the lake, all facing the open sky
const ROOMS = []; for (const [n, R, from] of [[5, 30, 4.18], [6, 39.5, 3.95], [7, 49, 3.8]]) for (let i = 0; i < n; i++) { const a = from + i * 8.6 / R, x = 25 + Math.cos(a) * R, z = 25 + Math.sin(a) * R * .93; ROOMS.push([x, z, Math.atan2(24 - x, 26 - z) * .5 + .35]); }
// a round room of glass on a warm timber floor
function bubble(k, x, z, ry, done = 1) { k.at(x, fell(x, z) - .5, z, ry, q => {
  q.cyl(3.1, 3.3, 1.1, 0, 0, 0, '#a06a42', 20).cyl(3.35, 3.35, .2, 0, 1, 0, SNOW, 20).box(2.4, .3, 1.8, 0, .75, 3.6, '#a8714a'); const ribs = '#f4fafc';
  if (done) { const g = new T.SphereGeometry(2.8, 16, 6, 0, Math.PI * 2, 0, Q); if (k.night) shiny(q, g.translate(0, 1.1, 0), '#ffc566', '#6f8fa3'); else q.add(g, 0, 1.1, 0, '#8fcfe6'); glow(q, 0, 2.2, 0, 5.5); } else q.box(2.6, .5, 1.8, 0, 1.1, 0, '#d9b27c');
  for (let i = 0; i < 4; i++) { const g = new T.TorusGeometry(2.84, .07, 4, 18, Math.PI); g.rotateY(i * Q / 2); q.add(g, 0, 1.1, 0, done ? ribs : '#c99a62'); } for (const [h, R] of [[.95, 2.68], [1.9, 2.12]]) { const g = new T.TorusGeometry(R, .06, 4, 20); g.rotateX(Q); q.add(g, 0, 1.1 + h, 0, done ? ribs : '#c99a62'); }
  if (done) { q.box(1.5, 2, 1, 0, 1, 2.5, '#a06a42').box(1.8, .3, 1.3, 0, 3, 2.55, SNOW).box(.9, 1.6, .1, 0, 1.05, 3.02, RED); glim(q, 1.05, 2.6, 3.2, 5, .16); }
}); }
// a log cabin with half its roof in glass, so you can watch from bed
function log(k, x, z, ry, done = 1) { k.at(x, fell(x, z) - .5, z, ry, q => {
  q.box(6, 1, 6.6, 0, 0, 0, STONE).box(5.4, 2.6, 6, 0, 1, 0, '#a06a42').gable(5.4, 6, 2.7, 0, 3.6, 0, '#a06a42'); for (let i = 1; i < 4; i++) q.box(5.5, .1, 6.1, 0, 1 + i * .65, 0, DARK);
  if (!done) { for (const e of [-2.8, -1, 1, 2.8]) q.slab([[-3.2, 0], [3.2, 0], [0, 3.2]], .22, 0, 3.4, e, '#c99a62'); return; }
  for (const e of [-1, 1]) q.slab([[0, 3], [e * 3.3, 0], [e * 3.3, -.35], [0, 2.65]], 7, 0, 3.4, 0, DARK).slab([[0, 3.45], [e * 3.2, .5], [e * 3.2, .1], [0, 3]], e > 0 ? 2.6 : 6.8, 0, 3.4, e > 0 ? -2.1 : 0, SNOW); q.slab([[.2, 3.05], [3.1, .4], [3.1, .15], [.2, 2.8]], 3.9, 0, 3.5, 1.35, '#8fcfe6'); for (const e of [-.55, .75, 2.05, 3.3]) q.slab([[.1, 3.3], [3.2, .45], [3.2, .2], [.1, 3.05]], .12, 0, 3.5, e, '#f4fafc'); glow(q, 1.6, 4.6, 1.4, 3.6);
  q.win(-1.2, 1.7, 3.04, 1.5, 1.4, { frame: '#f3e3c4' }).door(1.3, 1, 3.04, RED).win(0, 4, 3.04, 1.1, 1.1, { frame: '#f3e3c4' }).at(2.7, 0, 0, Q, u => u.win(-1.3, 1.7, .05, 1.5, 1.4, { frame: '#f3e3c4' }).win(1.3, 1.7, .05, 1.5, 1.4, { frame: '#f3e3c4' })).box(.8, 2.4, .8, -1.7, 4.6, -1.8, STONE).box(1, .25, 1, -1.7, 7, -1.8, SNOW); glim(q, 2.2, 3.1, 3.5, 5, .16);
}); }
// the great hall: three tall timber tents that share one fire
function tents(k, x, z, name) { k.at(x, fell(x, z) - .2, z, .3, q => {
  const tent = (a, b, R, H) => { q.cyl(R + .5, R + .7, 1, a, 0, b, STONE, 10).cyl(R, R, 2.8, a, 1, b, WOOD, 10).cone(R + 1.3, H, a, 3.5, b, DARK, 10).cone((R + 1.3) * .86, H * .86, a, 3.75 + H * .14, b, SNOW, 10).cyl(.7, .95, 2, a, 2.3 + H, b, BEAM, 8); for (let i = 0; i < 5; i++) q.cyl(.09, .09, 3.4, a + Math.cos(i * 1.26) * .45, 3.4 + H, b + Math.sin(i * 1.26) * .45, BEAM, 4); glow(q, a, 4 + H, b, 3.6); };
  tent(-8.6, -1, 4.2, 7.4); tent(8.6, -1, 4.2, 7.4); tent(0, 0, 6.6, 12);
  for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5 + Math.PI / 10; q.at(0, 0, 0, a, u => u.pane(0, 2.45, 6.42, 3, 2)); for (const e of [-8.6, 8.6]) q.at(e, 0, -1, a, u => u.pane(0, 2.4, 4.1, 1.7, 1.7)); }
  q.box(5.6, 3.6, 3.4, 0, .6, 7.4, WOOD).gable(6.6, 4.2, 2.6, 0, 4.2, 7.6, DARK); for (const e of [-1, 1]) q.slab([[0, 3.2], [e * 3.6, .35], [e * 3.6, 0], [0, 2.7]], 4, 0, 4.1, 7.5, SNOW); q.box(2.4, 2.6, .2, 0, .8, 9.15, '#33424b').pane(0, 2, 9.3, 2, 2.2).box(7.4, 1.4, .2, 0, 4.1, 9.75, BEAM).brand(name, 7.1, 1.15, RED, CREAM, 0, 4.8, 9.9); for (const e of [-3.6, 3.6]) glim(q, e, 3.4, 9.6, 8.5, .26);
}); }
// ice that is white and blue by day and lit from inside after dark
const ICE = ['#c4e8f5', '#a5d9ee', '#d9f1f9'], ice = (k, F, g, i = 0) => F.night ? shiny(k, g, ['#2ad6c4', '#1fa6e0', '#48e3a8'][i % 3], ['#0d4f86', '#0c3f7a', '#11697f'][i % 3]) : k.add(g, 0, 0, 0, ICE[i % 3]);
const curve = (w, h, n = 14) => Array.from({ length: n + 1 }, (_, i) => { const t = i / n * 2 - 1; return [t * w / 2, h * (1 - Math.abs(t) ** 2.5)]; });
// a long vault of packed snow with a wall of ice in front. h goes with w
function vault(k, F, x, y, z, w, h, d, { door = 2.4, up = 1 } = {}) { k.at(x, y, z, 0, q => {
  q.slab(curve(w, h), d, 0, 0, 0, SNOW); for (let i = 1; i < d / 3; i++) q.slab(curve(w + .24, h + .12), .22, 0, 0, -d / 2 + i * 3, '#dcebf3'); if (!up) return;
  const s = new T.Shape(curve(w * .84, h * .88).map(p => new T.Vector2(...p))); if (door) { const a = new T.Path(curve(door, door * 1.35, 10).map(p => new T.Vector2(p[0], p[1] + .02))); s.holes.push(a); } ice(q, F, new T.ExtrudeGeometry(s, { depth: .5, bevelEnabled: false }).translate(0, 0, d / 2), 1);
  if (door) { q.slab(curve(door, door * 1.35, 10), .2, 0, 0, d / 2 + .12, '#1d4a63'); glow(q, 0, 1.4, d / 2 + 2, 6); } for (const e of [-1, 1]) ice(q, F, new T.CylinderGeometry(.34, .46, h * .52, 8).translate(e * w * .3, h * .26, d / 2 + .8), 2);
}); }
function icehall(k, F, up) { // up: 1 half built, 2 done
  const Y = 3; k.at(-21, Y, 25, 0, q => {
    vault(q, F, 0, 0, 0, 12, 10.4, 17, { door: 3.2, up: up > 1 }); vault(q, F, -10, 0, -1, 8, 6.4, 14, { door: 1.9, up: up > 1 }); if (up > 1) vault(q, F, 10, 0, -1, 8, 6.4, 14, { door: 1.9 }); if (up < 2) return;
    // spires of clear ice on each side of the way in, and two bears to greet you
    for (const e of [-1, 1]) for (const [a, b, h, i] of [[6.5, 9.6, 8.4, 0], [7.8, 10.2, 5.6, 1], [5.4, 10.6, 4.6, 2]]) ice(q, F, new T.ConeGeometry(.95, h, 6).translate(e * a, h / 2, b), i);
    for (const e of [-1, 1]) q.at(e * 3.6, 0, 13.6, 0, u => { ice(u, F, new T.IcosahedronGeometry(.95, 1).scale(1, 1.2, .9).translate(0, 1.6, 0), 2); ice(u, F, new T.IcosahedronGeometry(.62, 1).translate(0, 3, .25), 2); for (const s of [-.4, .4]) ice(u, F, new T.IcosahedronGeometry(.2, 0).translate(s, 3.55, .2), 2); u.box(1.8, .7, 1.8, 0, 0, 0, SNOW); });
    if (F.night) glow(q, 0, 1, 12, 13);
  });
}
function icering(k, F, up) { const n = 7; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + .3, x = -21 + Math.cos(a) * 11.6, z = 24.5 + Math.sin(a) * 10, R = 3.5; if (up < 2 && i % 2) { k.cyl(R, R, 1.2, x, 3, z, '#dcebf3', 16); continue; } igloo(k, F, x, z, R, Math.atan2(4, 6) * (z > 24 ? 1 : .6)); } if (up > 1) igloo(k, F, -21, 24.5, 5.4, .5, 1); }
const igloo = (k, F, x, z, R, ry, big = 0) => k.at(x, 3, z, ry, q => { q.dome(R, 0, 0, 0, SNOW); for (let i = 1; i < 4; i++) { const h = R * Math.sin(i * .36), g = new T.TorusGeometry(R * Math.cos(i * .36) + .03, .07, 4, 28); g.rotateX(Q); q.add(g, 0, h, 0, '#cfe1ec'); } const w = R * .62; q.slab(curve(w * 1.25, w * 1.1, 10), 1.8, 0, 0, R * .98, SNOW).slab(curve(w * .8, w * .8, 10), .2, 0, 0, R * .98 + .95, '#1d4a63'); const s = new T.Shape(curve(w * 1.3, w * 1.2, 10).map(p => new T.Vector2(...p))); s.holes.push(new T.Path(curve(w * .84, w * .84, 10).map(p => new T.Vector2(p[0], p[1] + .02)))); ice(q, F, new T.ExtrudeGeometry(s, { depth: .35, bevelEnabled: false }).translate(0, 0, R * .98 + .9), big); glow(q, 0, 1.2, R + 2.4, 5); if (big) for (const a of [-2.4, 2.4]) ice(q, F, new T.ConeGeometry(.7, 5, 6).translate(a, 2.5, R + 1.4), 0); });
const beast = (k, x, y, z, ry, c, horns, s = 1) => k.at(x, y, z, ry, q => { for (const a of [-.55, .55]) for (const b of [-.2, .2]) q.box(.13 * s, .9 * s, .13 * s, b * s, 0, a * s, DARK); q.box(.6 * s, .65 * s, 1.6 * s, 0, .8 * s, 0, c).box(.32 * s, .8 * s, .34 * s, 0, 1.2 * s, .8 * s, horns ? '#e9dcc6' : c).box(.34 * s, .36 * s, .7 * s, 0, 1.8 * s, 1.05 * s, c); if (horns) for (const e of [-1, 1]) q.slab([[0, 0], [.12, 0], [.75, .8], [.55, 1.5], [.45, 1.45], [.55, .85]].map(([a, b]) => [a * e * s, b * s]), .1, 0, 2.1 * s, .85 * s, '#c9a985'); else q.box(.14 * s, .5 * s, .14 * s, 0, 1.4 * s, -.85 * s, c); });
// dogs, a sled and the one who steers it
const sled = (k, x, z, ry, c) => k.at(x, 2.55, z, ry, q => { for (let i = 0; i < 3; i++) for (const e of [-.5, .5]) beast(q, e, 0, 3.2 + i * 1.7, 0, (i + (e > 0 ? 1 : 0)) % 2 ? '#5d6872' : '#e8edf0', 0, .62); q.box(.05, .05, 6.4, 0, .7, 3.6, INK).box(1.1, .25, 2.6, 0, .35, 0, '#a8714a').box(1.1, .8, .12, 0, .5, -1.3, '#a8714a'); for (const e of [-.55, .55]) q.box(.12, .12, 3.6, e, .08, -.3, DARK); person(q, 0, .5, .3, 0, c, .9); person(q, 0, .25, -1.8, 0, RED, 1.1); });
function frost(k, F, name) {
  const { st, busy, pick } = F, r = random(808), begun = st > 0 || busy, open = st > 2, Y = 3; k.night = F.night; const HALL = [3, 6], room = pick[0] ? log : bubble, camp = [40, -22];
  slice(k, r, 1.7, fell, (x, z, y, n) => { const l = onLake(x, z); if (l < 1) return l > .9 ? '#d3ecf5' : Math.sin(x * .5 + z * .8) + Math.sin(x * .9 - z * .4) > .9 ? '#a9dcee' : '#93cfe6'; return n < .72 ? '#b9c7d5' : n < .86 ? '#d3e0eb' : y > 14 ? '#f3f8fc' : '#e6f0f7'; }, [['#dfe9f0', 1], ['#8b7460', 1.2], ['#6a5a50', 99]], -4);
  const clear = (x, z) => onLake(x, z) < 1.12 || begun && (Math.hypot(x - HALL[0], (z - HALL[1]) * 1.1) < 15.5 || ROOMS.some(([a, b]) => Math.hypot(x - a, z - b) < 5) || ROOMS.some(([a, b]) => x - z > a - b - 4 && x - z < a - b + 4 && x > a && x < a + 7 && z > b - 3)) || x < -4 && x > -42 && z > 12 && z < 41 || Math.hypot(x - camp[0], z - camp[1]) < 8 || x > -7 && x < 17 && z > 22 || x > 0 && z > 36;
  for (let i = 0; i < 900; i++) { const x = X(r) , z = Z(r), y = fell(x, z), s = .5 + r() * .5; if (clear(x, z) || y > 17 + r() * 5 || r() < .3) continue; fir(k, x, y, z, s, r); }
  // the northern lights, on any clear night. When the winter is bad there is only cloud
  if (F.night) { stars(k, random(5), 70); if (!F.shut) { const q = random(41); curtain(k, q, 46, 7, 26, 60, ['#1fe08a', '#3bf0a0', '#22c08c', '#3a6fc0', '#7a3f9c'], .8); curtain(k, q, 56, 12, 28, 66, ['#1fd09a', '#2fe0a8', '#1f9fa0', '#5a55b8', '#8a3f8c'], .5); } }
  if (!begun) { k.at(6, Y, 4, .3, q => { q.box(5, 2.2, 4, 0, 0, 0, '#7d6650').gable(6, 5, 2.4, 0, 2.1, 0, SNOW).box(1.1, 1.7, .1, 0, 0, 2.02, '#3b2f26'); }); glim(k, 8, Y + 2, 7, 8, .24); forSale(k, -18, Y, 30); return; }
  const n = st ? ROOMS.length : 0; ROOMS.forEach(([x, z, ry], i) => { if (i < n) room(k, x, z, ry); else if (i % 3 < 2) room(k, x, z, ry, 0); else k.at(x, fell(x, z) - .4, z, ry, q => q.box(6, .8, 6, 0, 0, 0, STONE)); });
  if (st) { tents(k, HALL[0], HALL[1], name); for (const [x, z] of [[-9, 14], [-13, 2], [14, 13], [19, -2], [-1, 18]]) post(k, x, fell(x, z), z, 8.5, 2.8); }
  else { k.cyl(7.4, 7.6, 1, HALL[0], Y - .2, HALL[1], STONE, 10); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5; k.at(HALL[0], Y, HALL[1], a, q => q.slab([[0, 14.8], [.3, 14.4], [7.6, 3], [6.6, 0], [6.2, 0], [7, 3]], .3, 0, .6, 0, '#c99a62')); } scaffold(k, 12, 5, HALL[0], Y, HALL[1] + 9); crane(k, 14, Y, -2, 24, 22, 2.4); planks(k, -8, Y, 20); site(k, -20, Y, 26); return; }
  if (st < 2) { if (busy) { (pick[1] ? icering : icehall)(k, F, 1); if (!pick[1]) scaffold(k, 8, 6, -11, Y, 32); // the ice is sawn out of the lake
    for (let i = 0; i < 9; i++) k.add(new T.BoxGeometry(2, 1.6, 1.4), -4 + (i % 3) * 2.2, Y + .8 + Math.floor(i / 6) * 1.6, 27 + (Math.floor(i / 3) % 2) * 1.8, ICE[i % 3]); k.box(7, .12, 5, 20, 2.44, 25, '#1d6d92'); for (let i = 0; i < 3; i++) k.box(2, .5, 1.4, 14.8, 2.5, 22 + i * 2.2, ICE[i]); for (const [x, z] of [[15.6, 28.6], [24.6, 23], [12.6, 26]]) skier(k, x, 2.5, z, 1, GOLD, 1.15, 0); site(k, 6, Y, 34); crane(k, -30, Y, 12, 22, 22, -.7); } else { site(k, -12, Y, 30); for (const [x, z] of [[-38, 16], [-6, 16], [-38, 36], [-6, 36]]) k.box(.24, 1.6, .24, x, Y, z, RED); } return; }
  (pick[1] ? icering : icehall)(k, F, 2); for (const [x, z] of [[-37, 38], [-5, 38], [-6, 29], [7, 26], [15, 38], [42, 36]]) post(k, x, Y, z, 8.5, 2.8);
  if (!open) { if (busy) { site(k, 8, Y, 36); planks(k, 14, Y, 38); } return; }
  // a lookout on the ridge, for watching the sky
  k.at(camp[0], fell(...camp), camp[1], .6, q => { for (const a of [-3, 3]) for (const b of [-3, 3]) q.box(.4, 5, .4, a, -.6, b, BEAM); q.box(8, .4, 8, 0, 4, 0, '#a8714a').box(5, 2.6, 4, 0, 4.4, -1.4, WOOD).gable(6, 5, 2, 0, 7, -1.4, SNOW).box(8, .12, .12, 0, 5.4, 4, BEAM).box(.12, .12, 8, 4, 5.4, 0, BEAM).pane(0, 5.7, .66, 3.6, 1.6); glim(q, 3.4, 6, 3.4, 9, .26); for (const [a, c] of [[-2, 0], [0, 3], [2, 1]]) person(q, a, 4.4, 2.6, 3.6, COATS[c]); });
  if (pick[2]) { // the sauna house, its steps into the lake, and a warm pool
    k.at(33, 2.4, 11.4, -.2, q => { q.box(9, .7, 6, 0, 0, 0, '#a8714a').box(6.4, 3, 4.4, -.6, .7, -.4, DARK).gable(7.4, 5.4, 2.6, -.6, 3.7, -.4, SNOW).pane(-.6, 2.4, 1.86, 4.6, 1.9).cyl(.3, .3, 3, -2.4, 5, -1, INK, 6); for (const e of [-1, 0, 1]) q.ball(.7 - e * .16, -2.4 + e * .5 + .5, 9 + e, -1, '#ffffff', 1); glim(q, 3.4, 3.2, 2, 8, .24); });
    k.at(27, 2.5, 22, 0, q => { q.add(new T.CylinderGeometry(1, 1, .5, 26).scale(6.4, 1, 4.2), 0, .15, 0, STONE).add(new T.CylinderGeometry(1, 1, .5, 26).scale(5.7, 1, 3.6), 0, .24, 0, '#22b0c8').box(1.6, .5, 8, 3.4, .1, -6, '#a8714a'); for (let i = 0; i < 7; i++) q.ball(.34, Math.cos(i * .9) * 3.8, .7, Math.sin(i * .9) * 2.2, ['#f0c9a4', '#a86f4a', '#e3b083'][i % 3], 1); for (let i = 0; i < 8; i++) { const a = i * Q / 2; glim(q, Math.cos(a) * 6.4, .8, Math.sin(a) * 4.2, 5, .18); } });
  } else { // sleds across the ice, and reindeer in a pen
    sled(k, 20, 21, 1.1, COATS[2]); sled(k, 31, 30, 2, COATS[4]); sled(k, 34, 17, -2.2, COATS[3]); for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2, x = 7 + Math.cos(a) * 6.4, z = 35.6 + Math.sin(a) * 4.4; k.box(.2, 1.3, .2, x, Y, z, DARK).at(x, Y + .9, z, -a - Q - .06, q => q.box(3.9, .14, .12, 1.6, 0, .4, '#7d6650')); }
    for (const [x, z, a] of [[4, 34.6, .8], [8.4, 36.6, 2], [7, 33.4, 4], [10.4, 34.4, 1.2]]) beast(k, x, Y, z, a, '#8a6a50', 1, 1.15); glim(k, 1.6, Y + 1.7, 38, 7, .24); }
  k.flag(-4, Y, 40.4, RED, 7).flag(12, Y, 40.8, BLUE, 5);
  if (F.shut) return; for (let i = 0; i < 34; i++) { const [x, z] = i < 16 ? [-9 + r() * 16, 17 + r() * 8] : i < 24 ? [-34 + r() * 26, 36.4 + r() * 3.6] : [16 + r() * 22, 14 + r() * 20]; if (i < 24 ? onLake(x, z) > 1.05 : onLake(x, z) < .85) skier(k, x, fell(x, z), z, r() * 6, COATS[i % 7], 1.1, 0); }
}
const X = r => -48 + r() * 96, Z = r => -40 + r() * 80;

// high: how far up the picture the top of it reaches
export const RESORTS = { frost: { draw: frost, high: 60 } };
