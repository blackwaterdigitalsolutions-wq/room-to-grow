// What a city's own street plan is built with. A plan is a list of blocks and the streets between them, all on the same two lines, so the
// view never changes. What makes a city its own is the size of its blocks, where streets stop, and what cuts through: water, rails, a park, a wall.
// x runs down to the right of the screen, z down to the left. A block is [x0, z0, x1, z1]. A street is [x0, z0, x1, z1, width, which of the three streets it counts for].
import { T, Kit, random, make } from './tools.js';

const Q = Math.PI / 2;
// ---------- hotels ----------
// A lot with its neighbors is 88 x 38: give a block 94 x 44, or 44 x 88 when it faces +x. south() faces +z, east() faces +x. x, z: the block's corner at the top of the screen
export const LOTW = 94, LOTD = 44;
export const south = (x, z) => [x + 38.8, z + 21.4, 0], east = (x, z) => [x + 21.4, z + 52, Q];
const lane = (d, x0, z0, x1, z1) => { const along = z0 === z1, len = along ? x1 - x0 : z1 - z0; return { len, d, at: (u, off) => along ? [x0 + u, z0 + off, 0] : [x0 + off, z1 - u, Q] }; };
// where cars and people go: the longer streets, and the pavement on the near side of the longer blocks
export const traffic = (blocks, streets) => ({
  roads: streets.filter(s => s[4] > 9 && s[5] !== undefined && Math.hypot(s[2] - s[0], s[3] - s[1]) > 90).map(s => lane(s[5], ...s)),
  walks: blocks.flatMap(b => { const near = (x, z) => streets.reduce((a, s) => { const d = Math.max(0, s[0] - x, x - s[2]) + Math.max(0, s[1] - z, z - s[3]); return s[5] !== undefined && d < a[0] ? [d, s[5]] : a; }, [1e9, 0])[1]; return [...b[2] - b[0] > 60 ? [lane(near((b[0] + b[2]) / 2, b[3]), b[0] + 3, b[3] - 1.6, b[2] - 3, b[3] - 1.6)] : [], ...b[3] - b[1] > 60 ? [lane(near(b[2], (b[1] + b[3]) / 2), b[2] - 1.6, b[1] + 3, b[2] - 1.6, b[3] - 3)] : []]; }) });

// ---------- flat shapes ----------
export const rect = ([a, b, c, d]) => [[a, b], [c, b], [c, d], [a, d]];
export function round(pts, c) { // cut the corners to a curve
  const o = []; pts.forEach((p, i) => { const t = q => { const l = Math.hypot(q[0] - p[0], q[1] - p[1]), m = Math.min(c, l / 2.2) / l; return [p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m]; }, s = t(pts[(i + pts.length - 1) % pts.length]), e = t(pts[(i + 1) % pts.length]); for (let k = 0; k <= 5; k++) { const u = k / 5; o.push([0, 1].map(j => (1 - u) ** 2 * s[j] + 2 * u * (1 - u) * p[j] + u * u * e[j])); } }); return o; }
export function grow(pts, m) { // push every side out by m
  let area = 0; pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }); const w = area > 0 ? 1 : -1, n = (u, v) => { const l = Math.hypot(v[0] - u[0], v[1] - u[1]); return [(v[1] - u[1]) / l * w, -(v[0] - u[0]) / l * w]; };
  return pts.map((p, i) => { const s = n(pts[(i + pts.length - 1) % pts.length], p), e = n(p, pts[(i + 1) % pts.length]), k = m / Math.max(.3, 1 + s[0] * e[0] + s[1] * e[1]); return [p[0] + (s[0] + e[0]) * k, p[1] + (s[1] + e[1]) * k]; }); }
export const flat = (pts, y) => { const g = new T.ShapeGeometry(new T.Shape(pts.map(([x, z]) => new T.Vector2(x, -z)))); g.rotateX(-Q); g.translate(0, y, 0); return g; };
export const matte = c => new T.MeshStandardMaterial({ color: c, roughness: .95 });
export const lay = (town, pts, y, c) => { const m = new T.Mesh(flat(pts, y), matte(c)); m.receiveShadow = true; town.add(m); return m; };
// a wall along the edge of a shape, seen from outside, or from inside with turn
export function wall(town, pts, y0, y1, c, turn) { const p = [], x = []; pts.forEach((a, i) => { const b = pts[(i + 1) % pts.length], n = p.length / 3; p.push(a[0], y0, a[1], b[0], y0, b[1], b[0], y1, b[1], a[0], y1, a[1]); x.push(...turn ? [n, n + 1, n + 2, n, n + 2, n + 3] : [n, n + 2, n + 1, n, n + 3, n + 2]); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(x); g.computeVertexNormals(); const m = new T.Mesh(g, matte(c)); m.material.side = T.DoubleSide; town.add(m); return m; }
// land with a quay around it, standing in water: shore is one shape or a few
export function islands(town, shapes, { road = '#5a6068', stone = '#b9ad98', shoal = '#49b3c6', deep = -2.6, corner = 9, reach = 7 } = {}) { const pale = shoal ? shapes.map(s => lay(town, round(grow(s, reach), corner + 6), deep + .2, shoal)) : []; for (const s of shapes) { const e = round(s, corner); wall(town, e, deep, .1, stone); lay(town, e, .02, road); } return pale; }
export function blocksOf(town, blocks, color = '#d8d0c1', corner = 5) { const P = [], X = []; for (const b of blocks) { const g = flat(round(rect(b), corner), .17), n = P.length / 3, q = g.attributes.position; for (let i = 0; i < q.count; i++) P.push(q.getX(i), q.getY(i), q.getZ(i)); for (const i of g.index.array) X.push(i + n); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(P, 3)); g.setIndex(X); g.computeVertexNormals(); const m = new T.Mesh(g, matte(color)); m.receiveShadow = true; town.add(m); return m; }

// ---------- paint on the road: lines down the middle, and crossings where streets meet ----------
export function paint(town, blocks, streets, { color = '#f3e9c8', dash = true, zebra = true } = {}) {
  const O = new T.Object3D(), marks = [], free = (x, z) => !blocks.some(b => x > b[0] && x < b[2] && z > b[1] && z < b[3]), along = s => s[1] === s[3], put = (x, z, ry, sx = 1, sz = 1) => marks.push([x, z, ry, sx, sz]);
  if (dash) for (const s of streets) { const a = along(s), w = s[4], e = w / 2 + 2, l = a ? s[2] - s[0] : s[3] - s[1]; if (w < 10) continue; for (let u = 4; u < l; u += 8) { const x = a ? s[0] + u : s[0], z = a ? s[1] : s[1] + u, l1 = a ? free(x, z - e) : free(x - e, z), l2 = a ? free(x, z + e) : free(x + e, z); if (l1 && l2) continue; for (const o of w > 16 ? [-.45, .45] : [0]) put(a ? x : x + o, a ? z + o : z, a ? 0 : Q, w > 16 ? 2.6 : 1, w > 16 ? .9 : 1); } }
  if (zebra) for (const h of streets) if (along(h)) for (const v of streets) if (!along(v) && v[0] > h[0] - v[4] / 2 - 3 && v[0] < h[2] + v[4] / 2 + 3 && h[1] > v[1] - h[4] / 2 - 3 && h[1] < v[3] + h[4] / 2 + 3) for (const e of [-1, 1]) {
    const z = h[1] + e * (h[4] / 2 + 3.4), x = v[0] + e * (v[4] / 2 + 3.4), side = 2, row = (len, f) => { for (let i = 0; i < Math.round(len / 2) - 1; i++) f(-len / 2 + 2 + i * 2); };
    if (z > v[1] && z < v[3] && !free(v[0] - v[4] / 2 - side, z) && !free(v[0] + v[4] / 2 + side, z)) row(v[4], o => put(v[0] + o, z, Q, 1, 3.4)); if (x > h[0] && x < h[2] && !free(x, h[1] - h[4] / 2 - side) && !free(x, h[1] + h[4] / 2 + side)) row(h[4], o => put(x, h[1] + o, 0, 1, 3.4)); }
  if (!marks.length) return null; const n = new T.InstancedMesh(new T.PlaneGeometry(3, .25).rotateX(-Q), matte(color), marks.length); marks.forEach(([x, z, ry, sx, sz], i) => { O.position.set(x, .12, z); O.rotation.y = ry; O.scale.set(sx, 1, sz); O.updateMatrix(); n.setMatrixAt(i, O.matrix); }); n.receiveShadow = true; town.add(n); return n;
}

// ---------- the ordinary town: homes, shops and offices that fill the blocks ----------
// walls, trims, roofs: colors to pick from. pitch: how many of the low ones have a pitched roof. kind: brick by default, or timber, adobe, nordic, villa, glass, island, cabin
export const TOWN = { walls: ['#e8dcc4', '#c98f6b', '#a9573d', '#d9c39a', '#b9c4c4', '#8f5a45', '#efe6d3', '#c7a27c', '#9aa7a0', '#d8b7a0'], trims: ['#ffffff', '#f3ead6', '#5a6068', '#ffffff'], roofs: ['#8c4a3a', '#5a4a44', '#6b737b', '#a5533a'], awn: ['#c4452f', '#1d8f94', '#e9a820', '#2f5d46'], pitch: .45, shop: .6, top: '#9a9d99', floor: 3.1 };
export function house(k, r, w, d, tall, look = TOWN) {
  const L = { ...TOWN, ...look }, pick = a => a[r() * a.length | 0], n = Math.max(1, Math.round(tall * (.75 + r() * .5))), F = L.floor, H = n * F + 1.2, wallC = pick(L.walls), trim = pick(L.trims), pitched = n < 5 && r() < L.pitch, kind = L.kind || 'brick', glass = kind === 'glass';
  k.box(w, H, d, 0, 0, 0, wallC); if (kind === 'cabin') k.box(w + .3, .5, d + .3, 0, 0, 0, '#8b8f8a');
  const rows = (q, len, off) => { const m = Math.max(2, Math.round(len / (glass ? 4 : 3.1))), s = len / m, first = r() < L.shop ? 1 : 0;
    for (let f = first; f < n; f++) if (glass) { q.box(len - .8, F * .62, .06, 0, .9 + f * F, off, '#4d7486'); for (let i = 0; i < m; i++) q.pane(-len / 2 + s * (i + .5), .9 + f * F + F * .31, off + .06, s - .7, F * .55); } else for (let i = 0; i < m; i++) q.pane(-len / 2 + s * (i + .5), 2.1 + f * F, off + .04, kind === 'adobe' ? 1.1 : 1.5, kind === 'adobe' ? 1.2 : 1.7);
    if (kind === 'timber') { for (let f = 0; f <= n; f++) q.box(len + .1, .26, .14, 0, Math.min(H - .3, f * F + .5), off, '#4f3626'); for (let i = 0; i <= m; i++) q.box(.24, H, .14, -len / 2 + i * s, 0, off, '#4f3626'); } else if (kind === 'cabin') for (let y = .7; y < H; y += .75) q.box(len + .2, .12, .12, 0, y, off, '#5b3a24'); else if (kind === 'adobe') for (let i = 0; i < m; i++) q.box(.3, .3, .7, -len / 2 + s * (i + .5), H - 1.1, off + .3, '#6b4a30'); else if (n > 2 && !glass) for (let f = 1; f < n; f += 2) q.box(len + .16, .22, .16, 0, f * F + .5, off, trim); };
  rows(k, w, d / 2); k.at(0, 0, 0, Q, q => rows(q, d, w / 2)); if (r() < L.shop) k.box(w - .8, 2.2, .1, 0, .3, d / 2 + .03, '#33424b').box(w - .4, .25, 1.4, 0, 2.7, d / 2 + .7, pick(L.awn));
  const roof = pick(L.roofs); if (pitched && kind === 'villa') k.hip(w + 1.2, d + 1.2, 2.2, Math.max(1, Math.abs(w - d)), 0, H, 0, roof); else if (pitched) { const steep = kind === 'nordic' || kind === 'timber' ? .55 : .3, long = w > d, a = long ? d : w; k.at(0, H, 0, long !== (kind === 'timber' || kind === 'nordic') ? Q : 0, q => { const flip = kind === 'timber' || kind === 'nordic', p = flip ? w : a, l = flip ? d : long ? w : d; q.gable(p + .9, l + .7, p * steep, 0, 0, 0, roof); }); if (r() < .6) k.box(.9, 2.4, .9, w * .25, H + .4, -d * .2, '#8c5a48'); }
  else { k.box(w + .5, .7, d + .5, 0, H, 0, kind === 'adobe' ? wallC : trim).box(w - .3, .1, d - .3, 0, H + .66, 0, L.top); if (w > 8 && kind !== 'adobe') { k.box(2, 1.2, 1.6, w * .2 - 1, H + .7, -d * .15, '#c9cfd1').box(3, 2, 2.6, -w * .22, H + .7, -d * .2, wallC); if (L.garden && r() < L.garden) k.box(w * .5, .3, d * .4, w * .1, H + .72, d * .2, '#5fae52'); } }
}
// rows of them in an area. tall: about how many floors. wide, deep: about how big each one is
export function homes(B, r, [x0, z0, x1, z1], tall, look, { wide = 13, deep = 12, gap = .8, y = .15, yard = 3 } = {}) {
  const nz = Math.max(1, Math.floor((z1 - z0) / (deep + yard))), dz = (z1 - z0) / nz; for (let j = 0; j < nz; j++) for (let x = x0; x < x1 - 5;) { let w = Math.min(wide * (.75 + r() * .6), x1 - x); if (x1 - x - w < 7) w = x1 - x; const d = Math.min(deep, dz - 1) * (.88 + r() * .12), seed = 1 + Math.floor(r() * 99999); B.kit(k => house(k, random(seed), w - gap, d, tall, look), x + w / 2, z0 + dz * (j + 1) - d / 2 - .8, 0, y); x += w; } }
// one model again and again along a line
export function along(put, x0, z0, x1, z1, id, step, y = .15, s = 1, skip) { const l = Math.hypot(x1 - x0, z1 - z0); for (let u = step / 2; u < l; u += step) { const x = x0 + (x1 - x0) * u / l, z = z0 + (z1 - z0) * u / l; if (!skip || !skip(x, z)) put(id, x, z, u, y, s); } }
// trees and lamps on the pavement of every block: ids is one model or a few that take turns
export function dressed(put, blocks, { lamp = 'lamp', step = 24, tree, every = 13, s = .8, skip } = {}) { for (const [a, b, c, d] of blocks) { if (lamp && c - a > 26) along(put, a + 4, d - 1.4, c - 4, d - 1.4, lamp, step, .15, 1, skip); if (lamp && d - b > 26) along(put, c - 1.4, b + 4, c - 1.4, d - 4, lamp, step, .15, 1, skip); if (tree) { along(put, a + 6, d - 2.6, c - 6, d - 2.6, tree, every, .1, s, skip); along(put, c - 2.6, b + 6, c - 2.6, d - 6, tree, every, .1, s, skip); } } }
export const rail = (k, x0, z0, x1, z1, c = '#f3ead6', h = 1.1) => { const l = Math.hypot(x1 - x0, z1 - z0), n = Math.max(1, Math.round(l / 6)), a = z0 === z1; k.box(a ? l : .16, .14, a ? .16 : l, (x0 + x1) / 2, h, (z0 + z1) / 2, c); for (let i = 0; i <= n; i++) k.box(.24, h + .1, .24, x0 + (x1 - x0) * i / n, 0, z0 + (z1 - z0) * i / n, c); };
// a stone bridge that carries a street over water, along x. Turn it with ry
export const bridge = (len, wide, { stone = '#e6dcc6', post = '#d8cbb0', road = '#5a6068', arches = Math.max(1, Math.round(len / 11)) } = {}) => k => { k.box(len, 1, wide, 0, -.8, 0, '#6b6f73').box(len, .05, wide - 2.6, 0, .22, 0, road); for (const e of [-1, 1]) { k.box(len, 1.3, .7, 0, .2, e * (wide / 2 - .35), stone).box(len, 1.5, .5, 0, -1.4, e * (wide / 2 - .1), stone); for (let i = 0; i < arches; i++) k.box(len / arches * .66, 1.5, .2, -len / 2 + (i + .5) * len / arches, -2.7, e * (wide / 2 + .1), '#33454f'); for (let i = 0; i <= arches; i++) k.box(1.4, 3.4, 1.4, clampIn(-len / 2 + i * len / arches, len / 2 - .8), -2.6, e * (wide / 2 - .1), post); for (const x of [-len / 2 + 1, len / 2 - 1]) k.box(1.8, 3.4, 1.8, x, 0, e * (wide / 2 - .3), post).lamp(.5, x, 4, e * (wide / 2 - .3)); } };
const clampIn = (x, m) => Math.max(-m, Math.min(m, x));

// ---------- moving a city's old scenery to a new plan ----------
// Cities were first drawn around one shared grid. rezone() takes what stood on that grid and carries it, block by block, to where the new plan wants it.
// to: { w0, w1, w2, w3: the column on the left, big: the square in the southwest, b0, b1, b2: the block of each street } each [x, z] for its new middle, or nothing to leave it out
// out: { n, e, s, w } how far to push everything that stood around the grid. order: the city's order of streets
const OLD = [-249, -160, 145, 170], R = r => -128 + 51 * r;
export function rezone(to = {}, out = {}, order = [0, 1, 2], extra = []) {
  const cx = [86, -86, 0], zones = [...extra.map(e => [...e.from, e.to[0], e.to[1], 1]), ...[0, 1, 2, 3].map(i => [-226, R(i) - 25.5, -142, R(i) + 25.5, to['w' + i]]), [-249, R(4) - 25.5, -132, R(5) + 30, to.big], ...[0, 1, 2].map(d => [cx[d] - 43, R(order[d] * 2 + 1) - 25.5, cx[d] + 43, R(order[d] * 2 + 1) + 25.5, to['b' + d]])], { n = 0, e = 0, s = 0, w = 0 } = out;
  return (x, z) => { for (const q of zones) if (x > q[0] && x < q[2] && z > q[1] && z < q[3]) return q[6] ? [q[4], q[5]] : q[4] ? [q[4][0] - (q[0] === -249 ? -195 : (q[0] + q[2]) / 2), q[4][1] - (q[1] + q[3] - (q[0] === -249 ? 4.5 : 0)) / 2] : null; if (x > OLD[0] && x < OLD[2] && z > OLD[1] && z < OLD[3]) return null; return [x <= OLD[0] ? -w : x >= OLD[2] ? e : 0, z <= OLD[1] ? -n : z >= OLD[3] ? s : 0]; };
}
// carry everything already in the town, then in anything that moves later
export function carry(town, group, move) {
  const M = new T.Matrix4(), v = new T.Vector3(), gone = []; town.updateMatrixWorld(true); town.traverse(m => { if (m.isPoints) return; if (m.isInstancedMesh) { for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); const d = move(M.elements[12], M.elements[14]); if (d) { M.elements[12] += d[0]; M.elements[14] += d[1]; } else M.elements[13] = -900; m.setMatrixAt(i, M); } m.computeBoundingSphere(); return; }
    if (!m.isMesh) return; const g = m.geometry; g.computeBoundingBox(); const b = g.boundingBox.clone().applyMatrix4(m.matrixWorld), still = m.userData.fixed; if (still) return; if (b.max.x - b.min.x < 70 && b.max.z - b.min.z < 48 || m.name === 'sign') { const d = move((b.min.x + b.max.x) / 2, (b.min.z + b.max.z) / 2); if (d) { m.position.x += d[0]; m.position.z += d[1]; m.updateMatrix(); } else gone.push(m); return; }
    const q = g.attributes.position, wide = Math.max(b.max.x - b.min.x, b.max.z - b.min.z) > 700, ix = g.index && g.index.array, off = new Uint8Array(q.count), inv = m.matrixWorld.clone().invert(), p = g.clone().attributes.position; for (let i = 0; i < q.count; i++) { v.fromBufferAttribute(q, i).applyMatrix4(m.matrixWorld); const d = move(v.x, v.z); if (!d) { off[i] = 1; continue; } v.x += d[0]; v.z += d[1]; v.applyMatrix4(inv); p.setXYZ(i, v.x, v.y, v.z); }
    const h = g.clone(); h.setAttribute('position', p); h.userData = {}; const keep = [], N = ix ? ix.length : q.count; for (let i = 0; i < N; i += 3) { const a = ix ? [ix[i], ix[i + 1], ix[i + 2]] : [i, i + 1, i + 2]; if (!(off[a[0]] || off[a[1]] || off[a[2]]) || wide && !(off[a[0]] && off[a[1]] && off[a[2]]) && N < 200) keep.push(...a); } h.setIndex(keep); h.computeBoundingSphere(); h.boundingBox = null; m.geometry = h; });
  for (const m of gone) m.removeFromParent(); if (!group) return () => { }; group.userData.move = move; const lone = group.children.filter(c => !c.isInstancedMesh && !c.isPoints).map(c => { const h = new T.Group(); group.remove(c); h.add(c); group.add(h); return h; });
  return () => { for (const h of lone) { const c = h.children[0], d = c && move(c.position.x, c.position.z); if (d) h.position.set(d[0], 0, d[1]); else if (c) h.position.set(0, -900, 0); } };
}
