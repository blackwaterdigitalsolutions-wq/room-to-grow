// What the far places are built from: ground cut out like cake, light for the night, builders' gear, people. Looks only.
// models/places.js puts one picture together. Each group of places has its own file.
import { T, Kit, mix, ease, dress } from './tools.js';

export const Q = Math.PI / 2, WOOD = '#8a5a38', DARK = '#5b3a26', BEAM = '#3f2a1e', STONE = '#8d8a86', SNOW = '#fafdff', GOLD = '#e9b949', STEEL = '#7f8b92', RED = '#c93a26', BLUE = '#2a7f9e', INK = '#22313a', CREAM = '#fff3cf', THATCH = ['#c9a45e', '#b98f4a'];
export const X0 = -50, X1 = 50, Z0 = -42, Z1 = 42; const X0_ = X0, X1_ = X1, Z0_ = Z0, Z1_ = Z1;

// ---------- light at night ----------
// a lamp that also lights what stands near it. The light is baked into each corner as "indoors" (see mats.body), so it costs nothing and only shows at night
export function glim(k, x, y, z, reach = 8, r = .3) { k.lamp(r, x, y, z); (k.glims = k.glims || []).push([...new T.Vector3(x, y, z).applyMatrix4(k.m).toArray(), reach]); return k; }
export const glow = (k, x, y, z, reach) => { (k.glims = k.glims || []).push([...new T.Vector3(x, y, z).applyMatrix4(k.m).toArray(), reach]); }; // light with no lamp to see
export const post = (k, x, y, z, reach = 9, h = 3.6) => glim(k.cyl(.09, .14, h, x, y, z, INK, 6), x, y + h + .2, z, reach, .34);
export function shine(k) {
  const L = k.glims || []; if (!L.length) return; const cell = 14, at = new Map(); for (const l of L) for (let i = Math.floor((l[0] - l[3]) / cell); i <= Math.floor((l[0] + l[3]) / cell); i++) for (let j = Math.floor((l[2] - l[3]) / cell); j <= Math.floor((l[2] + l[3]) / cell); j++) { const q = i + ',' + j; if (!at.has(q)) at.set(q, []); at.get(q).push(l); }
  for (const g of k.b) { const p = g.attributes.position, c = g.attributes.color; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), near = at.get(Math.floor(x / cell) + ',' + Math.floor(z / cell)); if (!near) continue; let b = 0; for (const [a, h, d, R] of near) b = Math.max(b, 1 - Math.hypot(x - a, (y - h) * .8, z - d) / R); if (b > 0) c.setW(i, 1 - Math.min(.82, b * b * .55 + b * .5)); } }
}
// triangles with a color each. pos: corners, col: 0 to 255 with a fourth number for how much is lit
export function skin(k, pos, col) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.BufferAttribute(new Uint8Array(col.map(v => Math.max(0, Math.min(255, v)))), 4, true)); g.computeVertexNormals(); g.applyMatrix4(k.m); k.b.push(g); }
// a block of land or sea, cut out like a slice of cake. height(x, z), tint(x, z, y, slope), nudge moves a point onto an edge that should be smooth. cut: [color, how deep] down the sides
// in a city (F.bare) a place that needs its own ground keeps it, but as a patch with a soft edge that sinks into the city's land: rim is 1 at that edge, and wrap(height) is the ground to stand things on
const WIDE = 8, rimAt = (x, z) => { const w = Math.atan2(z, x); return (Math.abs(x / (X1 + WIDE)) ** 3.4 + Math.abs(z / (Z1 + WIDE)) ** 3.4) ** (1 / 3.4) * (1 + .03 * Math.sin(w * 5 + 1) + .02 * Math.sin(w * 11)); };
export const patch = { rim: rimAt, wrap: (height, y) => (x, z) => { const e = ease(.76, .99, rimAt(x, z)); return mix(height(x, z), y - .25, e); } };
export function slice(k, r, step, height, tint, cut, floor, nudge, bare) {
  const wide = bare ? WIDE : 0, X0 = X0_ - wide, X1 = X1_ + wide, Z0 = Z0_ - wide, Z1 = Z1_ + wide;
  const nx = Math.round((X1 - X0) / step), nz = Math.round((Z1 - Z0) / step), P = [], pos = [], col = [], c = new T.Color(), a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3();
  for (let i = 0; i <= nx; i++) { P.push([]); for (let j = 0; j <= nz; j++) { const e = i && j && i < nx && j < nz ? .7 : 0; let x = X0 + i * (X1 - X0) / nx + (r() - .5) * e * step, z = Z0 + j * (Z1 - Z0) / nz + (r() - .5) * e * step; if (e && nudge) [x, z] = nudge(x, z, step); P[i].push([x, height(x, z), z]); } }
  const tri = (p, q, s) => { a.set(q[0] - p[0], q[1] - p[1], q[2] - p[2]); b.set(s[0] - p[0], s[1] - p[1], s[2] - p[2]); n.crossVectors(a, b).normalize(); c.set(tint((p[0] + q[0] + s[0]) / 3, (p[2] + q[2] + s[2]) / 3, (p[1] + q[1] + s[1]) / 3, n.y)).multiplyScalar(.975 + r() * .05); for (const v of [p, q, s]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } };
  for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) { const p = P[i][j], q = P[i][j + 1], s = P[i + 1][j + 1], t = P[i + 1][j]; if (bare && [p, q, s, t].every(v => rimAt(v[0], v[2]) > 1.01)) continue; if ((i + j) % 2) { tri(p, q, s); tri(p, s, t); } else { tri(p, q, t); tri(q, s, t); } }
  const edge = (p, q) => { let t = 0; for (const [h, deep] of cut) { const u = t + deep, y = (v, d) => Math.max(floor, v[1] - d); c.set(h); const A = [p[0], y(p, t), p[2]], B = [q[0], y(q, t), q[2]], C = [q[0], y(q, u), q[2]], D = [p[0], y(p, u), p[2]]; for (const v of [A, D, C, A, C, B]) { pos.push(...v); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } t = u; } };
  if (!bare) for (let i = 0; i < nx; i++) edge(P[i][nz], P[i + 1][nz]); if (!bare) for (let j = 0; j < nz; j++) edge(P[nx][j + 1], P[nx][j]); skin(k, pos, col);
}
export const site = (k, x, y, z) => k.box(6, 2.8, 2.6, x, y, z, '#e9a820').box(6.1, .2, 2.7, x, y + 2.8, z, '#f3ead6').box(1.6, 1.2, .1, x - 1, y + 1, z + 1.32, '#33424b');
export const planks = (k, x, y, z) => { for (let i = 0; i < 9; i++) k.box(8, .6, .6, x, y + Math.floor(i / 3) * .7, z + (i % 3) * .8, i % 2 ? '#c99a62' : '#d9b27c'); };
export const forSale = (k, x, y, z, t = 'FOR SALE') => k.box(.2, 2.6, .2, x - 2, y, z, BEAM).box(.2, 2.6, .2, x + 2, y, z, BEAM).sign(t, 5, 1.5, '#f3ead6', RED, x, y + 2.5, z + .15);
export const person = (k, x, y, z, ry, c, s = 1.15) => k.at(x, y, z, ry, q => q.box(.42 * s, .75 * s, .32 * s, 0, 0, 0, '#2b3944').cyl(.25 * s, .32 * s, .8 * s, 0, .7 * s, 0, c, 7).ball(.26 * s, 0, 1.75 * s, 0, ['#f0c9a4', '#a86f4a', '#e3b083', '#6f4630'][Math.abs(Math.round(x * 7 + z * 3)) % 4], 1));

// ---------- parts ----------
export const crane = (k, x, y, z, h, arm, ry) => k.at(x, y, z, ry, q => { const c = '#e2a820'; for (const [a, b] of [[-.7, -.7], [.7, -.7], [-.7, .7], [.7, .7]]) q.box(.2, h, .2, a, 0, b, c); for (let i = 0; i < h / 1.6; i++) for (const e of [-.7, .7]) { const s = i % 2 ? 1 : -1; q.slab([[-.7 * s, 0], [-.55 * s, 0], [.7 * s, 1.6], [.55 * s, 1.6]], .1, 0, i * 1.6, e, c); q.box(.1, .1, 1.4, e, i * 1.6, 0, c); } q.box(2, 2, 1.8, 0, h, 0, '#f3ead6').box(arm, .24, .24, arm / 2 - 1, h + 2, -.5, c).box(arm, .24, .24, arm / 2 - 1, h + 2, .5, c).box(arm, .2, .2, arm / 2 - 1, h + 3.2, 0, c); for (let i = 0; i < arm; i += 1.6) q.slab([[0, 0], [.14, 0], [.94, 1.2], [.8, 1.2]], .1, i - 1, h + 2, 0, c).slab([[.8, 1.2], [.94, 1.2], [1.6, 0], [1.46, 0]], .1, i - 1, h + 2, 0, c); q.box(8, .3, 1.2, -4.5, h + 2, 0, c).box(2.4, 2, 1.6, -7.4, h + .8, 0, '#8d9298').box(.08, h * .45, .08, arm * .7, h * .55 + 2, 0, '#33424b').box(3.4, .4, .5, arm * .7, h * .55 + 1.4, 0, WOOD); });
export const scaffold = (k, w, h, x, y, z, ry = 0) => k.at(x, y, z, ry, q => { const n = Math.max(1, Math.round(w / 3)), m = Math.max(1, Math.round(h / 2.6)); for (let i = 0; i <= n; i++) for (const e of [0, 1.5]) q.box(.16, h + .8, .16, -w / 2 + i * w / n, 0, e, STEEL); for (let j = 1; j <= m; j++) q.box(w + .4, .16, 1.6, 0, j * h / m - .2, .75, '#d2a866').box(w, .1, .1, 0, j * h / m + .7, 1.5, STEEL); });
// a pine with snow on its branches
export const fir = (k, x, y, z, s, r, snow = 1) => { const a = r() < .5 ? '#2c6a4c' : '#24583f'; k.cyl(.2 * s, .28 * s, 1.2 * s, x, y - .3, z, '#5f4330', 5); for (let i = 0; i < 3; i++) { const R = (2 - i * .5) * s, H = 2.5 * s, Y = y + (.8 + i * 1.5) * s; k.cone(R, H, x, Y, z, a, 7); if (snow) k.cone(R * .62, H * .64, x, Y + H * .39, z, SNOW, 7); } };
// a roof with a ridge along z, timber under a thick layer of snow
export const roof = (k, w, d, h, x, y, z, snow = 1) => k.at(x, y, z, 0, q => { const t = .5, u = .55; for (const e of [-1, 1]) { q.slab([[0, h], [e * w / 2, 0], [e * w / 2, -t], [0, h - t]], d, 0, 0, 0, DARK); if (snow) q.slab([[0, h + u], [e * (w / 2 - .5), .28 + u * .6], [e * (w / 2 - .5), .28], [0, h]], d - .5, 0, 0, 0, SNOW); } });
export const skier = (k, x, y, z, ry, c, s = 1.15, skis = 1) => k.at(x, y, z, ry, q => { if (skis) for (const e of [-.2, .2]) q.box(.14 * s, .07, 2 * s, e, .02, 0, '#22313a'); q.box(.44 * s, .75 * s, .34 * s, 0, .1, 0, '#2b3944').cyl(.26 * s, .32 * s, .8 * s, 0, .8 * s, .06, c, 7).ball(.27 * s, 0, 1.85 * s, .1, c, 1); if (skis) for (const e of [-1, 1]) q.box(.06, 1.1 * s, .06, e * .5 * s, .05, .2, STEEL); });
export const COATS = ['#d8412c', '#e9a820', '#2a7f9e', '#7b3560', '#2f8a5c', '#ef7f3a', '#31526e'];
export const away = (x, z, line) => { let b = 1e9; for (let i = 0; i + 1 < line.length; i++) { const [a, c] = line[i], [e, f] = line[i + 1], t = Math.max(0, Math.min(1, ((x - a) * (e - a) + (z - c) * (f - c)) / ((e - a) ** 2 + (f - c) ** 2))); b = Math.min(b, Math.hypot(x - a - (e - a) * t, z - c - (f - c) * t)); } return b; };
export const boat = (k, x, z, ry, c, s = 1, sail = 0) => k.at(x, 0, z, ry, q => { q.slab([[-2.6 * s, 0], [2.4 * s, 0], [3.8 * s, 1.1 * s], [-2.9 * s, 1.1 * s]], 2 * s, 0, 0, 0, c).box(5 * s, .1, 1.6 * s, -.2 * s, 1.1 * s, 0, '#e8d3ac'); if (sail) q.cyl(.08, .1, 8 * s, .4 * s, 1, 0, '#f3ead6', 6).slab([[0, 0], [-3 * s, 0], [0, 6.4 * s]], .08, .2 * s, 2.2, 0, '#ffffff').slab([[0, 0], [2.6 * s, 0], [0, 5.4 * s]], .08, .7 * s, 2.2, 0, sail); else q.box(2.2 * s, 1 * s, 1.5 * s, -.3 * s, 1.1 * s, 0, '#ffffff').box(2.3 * s, .4 * s, 1.55 * s, -.3 * s, 1.4 * s, 0, '#33424b'); });
export function jetty(k, pts, w = 1.8, lamps = 1) { for (let i = 0; i + 1 < pts.length; i++) { const [a, b] = pts[i], [c, d] = pts[i + 1], L = Math.hypot(c - a, d - b); k.at((a + c) / 2, 0, (b + d) / 2, Math.atan2(-(d - b), c - a), q => { q.box(L + w * .6, .24, w, 0, 1.2, 0, '#c99a62'); const n = Math.max(1, Math.round(L / 5)); for (let j = 0; j <= n; j++) for (const e of [-1, 1]) q.cyl(.14, .14, 3.1, -L / 2 + j * L / n, -1.4, e * w * .45, DARK, 6); if (lamps) for (let j = 0; j <= n; j += 2) glim(q.box(.12, 1, .12, -L / 2 + j * L / n, 1.4, w * .45, DARK), -L / 2 + j * L / n, 2.5, w * .45, 7, .2); }); } }

// ---------- one place, ready to stand somewhere ----------
// what: { draw, high } from one of the groups. F.bare: it stands in a city (city.dest), so it leaves out its own ground and sea, or lets them run out into the city's. 1, or the color of the land around it
export function raise(what, key, v, F) {
  // k.more: meshes of its own, such as colored light at night
  const st = Math.max(0, Math.min(3, F.st | 0)), k = new Kit(), pick = [0, 1, 2].map(i => F.pick && F.pick[i] ? 1 : 0); what.draw(k, { night: v.night ? 1 : 0, dest: key, st, busy: st < 3 && F.busy ? 1 : 0, pick, shut: F.shut ? 1 : 0, bare: F.bare || 0, season: F.season }, 'NAME'); shine(k);
  const G = k.done(key); for (const m of k.more || []) G.add(m); dress(G, { name: F.name || 'Somewhere far', color: v.color || RED, mark: v.mark || null }); G.userData = { size: [X1 - X0, Z1 - Z0, what.high], live: [] }; return G;
}
