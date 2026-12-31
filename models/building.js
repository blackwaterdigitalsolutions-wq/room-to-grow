// Building work, week by week (#861). Nothing here is a model of its own: it takes the finished building apart and puts it together again in the order builders would,
// so every style and size grows into itself, and a new style needs no work here. Holds no rules: street.js says how far along the job is, from 0 to 1.
//   pegs and chalk, a pit, footings  ->  the frame, floor by floor  ->  bare walls behind scaffolding  ->  the real walls, windows and roof  ->  paths, trees and the sign
import * as T from 'three';
import { Kit, sketch, weld, mats, dress, signMats } from './models.js';
import { pools } from './tools.js';

const PI = Math.PI, mix = (a, b, k) => a + (b - a) * k, clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const hash = (...a) => { let h = 7; for (const x of a) h = Math.imul(h ^ Math.round(x * 16), 0x9e3779b1) ^ h >>> 13; return (h >>> 8 & 65535) / 65536; };
const DIRT = '#b89a72', DARK = '#7f6243', BANK = '#a88a60', STONE = '#c4c6c2', POST = '#aeb1ad', PLY = '#dcb87c', STUD = '#c99a5e', IRON = '#a4452f', REBAR = '#a5583c', BLOCK = '#cf9a78', PANEL = '#d5dbd9', POLE = '#e07a2e', PLANK = '#b48a5e', NET = '#7fb0a4', YEL = '#f0b51f', INK = '#33424b', GREY = '#8b9498', WHITE = '#ffffff';
// when things happen, as a share of the whole job
const PEGS = .07, DIG = .14, POUR = .2, FRAME = [.17, .6], SKIN = [.36, .85], GARDEN = [.85, .985], DOWN = [.9, .8];

// ---------- taking a building apart ----------
// Remembers the solid blocks of a building while it is drawn: they say where the frame goes, how high it gets and where a scaffold can stand
class Plan extends Kit {
  constructor() { super(); this.mass = []; }
  note(w, h, d, x, y, z) { if (h < 2.6 || w < 3.4 || d < 3.4) return; const p = new T.Vector3(x, y, z).applyMatrix4(this.m), e = this.m.elements; this.mass.push({ w, h, d, x: p.x, y: p.y, z: p.z, ry: Math.atan2(e[8], e[0]), c: e[0], s: e[8] }); }
  box(w, h, d, x, y, z, c) { this.note(w, h, d, x, y, z); return super.box(w, h, d, x, y, z, c); }
  cyl(a, b, h, x, y, z, c, n) { const r = Math.max(a, b) * 1.78; this.note(r, h, r, x, y, z); return super.cyl(a, b, h, x, y, z, c, n); }
  taper(w, d, h, w2, d2, x, y, z, c) { if (w2 > w * .6 && d2 > d * .6) this.note(w, h, d, x, y, z); return super.taper(w, d, h, w2, d2, x, y, z, c); }
}
const into = (m, x, z) => { const X = x - m.x, Z = z - m.z; return [X * m.c - Z * m.s, X * m.s + Z * m.c]; }, out = (m, x, z) => [m.x + x * m.c + z * m.s, m.z - x * m.s + z * m.c];
const over = (m, x, z, r = 0) => { const [a, b] = into(m, x, z); return Math.abs(a) < m.w / 2 + r && Math.abs(b) < m.d / 2 + r; };
// Blocks inside other blocks say nothing new
function tidy(list) {
  const keep = []; for (const a of [...list].sort((p, q) => q.w * q.d * q.h - p.w * p.d * p.h)) { const [x0, x1, z0, z1] = [-a.w / 2, a.w / 2, -a.d / 2, a.d / 2]; if (keep.some(b => a.y > b.y - .8 && a.y + a.h < b.y + b.h + 1.6 && [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].every(([x, z]) => over(b, ...out(a, x, z), 1.2)))) continue; keep.push(a); }
  return keep;
}
// Cuts triangles along a grid, so a wall fifty meters high can go up a floor at a time. v: ten numbers for each corner, position, normal and color
function slice(v, axis, step) {
  const to = [], tri = []; for (let i = 0; i < v.length; i += 30) {
    const a = v[i + axis], b = v[i + 10 + axis], c = v[i + 20 + axis], lo = Math.floor(Math.min(a, b, c) / step + 1e-3), hi = Math.ceil(Math.max(a, b, c) / step - 1e-3); if (hi - lo < 2) { for (let j = 0; j < 30; j++) to.push(v[i + j]); continue; }
    for (let n = lo; n < hi; n++) { let poly = [0, 10, 20].map(o => v.slice(i + o, i + o + 10)); for (const [at, side] of [[n * step, 1], [(n + 1) * step, -1]]) { tri.length = 0; for (let j = 0; j < poly.length; j++) { const p = poly[j], q = poly[(j + 1) % poly.length], u = (p[axis] - at) * side, w = (q[axis] - at) * side; if (u >= 0) tri.push(p); if (u * w < 0) { const k = u / (u - w); tri.push(p.map((x, m) => x + (q[m] - x) * k)); } } poly = tri.slice(); }
      for (let j = 1; j < poly.length - 1; j++) to.push(...poly[0], ...poly[j], ...poly[j + 1]); }
  } return to;
}
const flat = g => { if (g.index) g = g.toNonIndexed(); const p = g.attributes.position.array, n = g.attributes.normal.array, c = g.attributes.color ? g.attributes.color.array : null, v = new Array(p.length / 3 * 10); for (let i = 0, j = 0, k = 0, m = 0; i < p.length; i += 3, j += 10) { v[j] = p[i]; v[j + 1] = p[i + 1]; v[j + 2] = p[i + 2]; v[j + 3] = n[i]; v[j + 4] = n[i + 1]; v[j + 5] = n[i + 2]; if (c) { v[j + 6] = c[k++]; v[j + 7] = c[k++]; v[j + 8] = c[k++]; v[j + 9] = c[k++]; } else v[j + 6] = v[j + 7] = v[j + 8] = v[j + 9] = 255; } return v; };
const boxOf = g => { if (!g.boundingBox) g.computeBoundingBox(); const { min: a, max: b } = g.boundingBox; return [a.x, a.y, a.z, b.x, b.y, b.z]; };
const slopes = v => { for (let i = 4; i < v.length; i += 30) if (v[i] > .2 && v[i] < .95) return true; return false; };
// Everything that is ever on the site, once. from and to: when each piece comes and goes. Asking for a week only picks the pieces, so a week costs next to nothing
function pack(parts) { // parts: [from, to, numbers, whole shapes]
  const size = p => p[3].reduce((n, g) => n + (g.index ? g.index.count : g.attributes.position.count), p[2].length / 10), n = parts.reduce((a, p) => a + size(p), 0), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), col = new Uint8Array(n * 4).fill(255), runs = []; let i = 0;
  for (const p of parts) {
    const [from, to, v, whole] = p; runs.push([from, to, i, size(p)]); for (let j = 0; j < v.length; j += 10, i++) { for (let a = 0; a < 3; a++) { pos[i * 3 + a] = v[j + a]; nor[i * 3 + a] = v[j + 3 + a]; } for (let a = 0; a < 4; a++) col[i * 4 + a] = v[j + 6 + a]; }
    for (let g of whole) { if (g.index) g = g.toNonIndexed(); const { position: q, normal: m, color: c } = g.attributes; pos.set(q.array, i * 3); nor.set(m.array, i * 3); if (c) col.set(c.array, i * 4); i += q.count; }
  }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(pos, 3)); g.setAttribute('normal', new T.BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(col, 4, true)); return { g: weld(g), runs };
}
function pickOut({ g, runs }, p) {
  const on = runs.filter(r => r[0] <= p && p < r[1]); let n = 0; for (const r of on) n += r[3]; if (!n) return null; const ix = g.index.array, all = new (g.attributes.position.count > 65535 ? Uint32Array : Uint16Array)(n); let i = 0; for (const [, , a, c] of on) { all.set(ix.subarray(a, a + c), i); i += c; }
  const o = new T.BufferGeometry(); o.attributes = { ...g.attributes }; o.setIndex(new T.BufferAttribute(all, 1)); return o;
}

// ---------- the plan of a job ----------
const SIDES = [0, PI / 2, PI, -PI / 2], frameOf = (m, turn = 0) => ({ x: m.x, z: m.z, c: Math.cos(m.ry + turn), s: Math.sin(m.ry + turn) }), at = (F, a, b) => [F.x + a * F.c + b * F.s, F.z - a * F.s + b * F.c];
const tone = new Map(), rgb = c => { if (!tone.has(c)) { const q = new T.Color(c); tone.set(c, [q.r * 255, q.g * 255, q.b * 255]); } return tone.get(c); };
class Job {
  constructor() { this.b = new Map(); }
  list(from, to) { from = Math.round(from * 400) / 400; to = Math.round(to * 400) / 400; const k = from + '|' + to; if (!this.b.has(k)) this.b.set(k, [from, to, [], []]); return this.b.get(k)[2]; }
  whole(from, g) { const l = this.list(from, 2); this.b.get(Math.round(from * 400) / 400 + '|2')[3].push(g); return l; } // a finished piece that comes in one go, and stays
  // a box in a frame F: a along the wall, b away from the middle. from and to: when it stands there
  box(from, to, F, w, h, d, a, y, b, c, lo = h > 2 ? .82 : 1) {
    if (to - from < .004) return this; const v = this.list(from, to), q = rgb(c), P = [[-w / 2, -d / 2], [-w / 2, d / 2], [w / 2, d / 2], [w / 2, -d / 2]].map(([i, j]) => at(F, a + i, b + j)); // clockwise from above, the back left corner first
    const pt = i => { const [x, z] = P[i & 3]; return [x, i < 4 ? y + h : y, z]; };
    for (const [nx, ny, nz, i, j, k, l] of [[0, 1, 0, 0, 1, 2, 3], [-1, 0, 0, 1, 0, 4, 5], [0, 0, 1, 2, 1, 5, 6], [1, 0, 0, 3, 2, 6, 7], [0, 0, -1, 0, 3, 7, 4]]) { const X = nx * F.c + nz * F.s, Z = nz * F.c - nx * F.s; for (const n of [i, j, k, i, k, l]) { const e = pt(n), s = n < 4 ? 1 : lo; v.push(e[0], e[1], e[2], X, ny, Z, q[0] * s, q[1] * s, q[2] * s, 255); } } return this;
  }
  // a thin bar between two points
  bar(from, to, F, [a0, y0, b0], [a1, y1, b1], t, c) { if (to - from < .004) return this; const v = this.list(from, to), q = rgb(c), [x0, z0] = at(F, a0, b0), [x1, z1] = at(F, a1, b1), L = new T.Vector3(x1 - x0, y1 - y0, z1 - z0).normalize(), U = new T.Vector3(F.s, 0, F.c), W = new T.Vector3().crossVectors(L, U).normalize(); U.crossVectors(W, L).normalize(); const E = [[1, 1], [-1, 1], [-1, -1], [1, -1]].map(([i, j]) => [(U.x * i + W.x * j) * t / 2, (U.y * i + W.y * j) * t / 2, (U.z * i + W.z * j) * t / 2]);
    for (let i = 0; i < 4; i++) { const p = E[i], r = E[(i + 1) % 4], N = [0, 1, 2].map(k => (p[k] + r[k]) / t), g = [[x0 + p[0], y0 + p[1], z0 + p[2]], [x0 + r[0], y0 + r[1], z0 + r[2]], [x1 + r[0], y1 + r[1], z1 + r[2]], [x1 + p[0], y1 + p[1], z1 + p[2]]]; for (const n of [0, 2, 1, 0, 3, 2]) v.push(...g[n], ...N, ...q, 255); } return this; }
  done() { return pack([...this.b.values()].filter(p => p[2].length || p[3].length)); }
}
// every stretch of outside wall, one floor high and about three meters wide. The ones inside another block are left out
function bays(mass, f_) { for (const m of mass) SIDES.forEach((turn, s) => { const f = frameOf(m, turn), len = s % 2 ? m.d : m.w, dist = (s % 2 ? m.w : m.d) / 2, n = Math.max(1, Math.round(m.h / 3.3)), fh = m.h / n, c = Math.max(1, Math.round(len / 3.4)), bw = len / c; for (let i = 0; i < c; i++) { const a = -len / 2 + (i + .5) * bw, [x, z] = at(f, a, dist + 1.4); for (let j = 0; j < n; j++) { const y = m.y + j * fh; if (!mass.some(q => q !== m && y + fh / 2 > q.y && y + fh / 2 < q.y + q.h && over(q, x, z))) f_({ m, f, a, y, bw, fh, dist, i, last: i === c - 1, x, z, h: hash(i, j, s, m.x) }); } } }); }
const scaffold = (J, from, to, { f, a, y, bw, fh, dist, last, h }) => { J.box(from, to, f, .16, fh, .16, a - bw / 2, y, dist + 1.5, POLE, 1).box(from, to, f, bw, .14, 1.25, a, y + fh - .1, dist + .85, PLANK).box(from, to, f, bw, .12, .12, a, y + fh + .95, dist + 1.5, POLE); if (last) J.box(from, to, f, .16, fh, .16, a + bw / 2, y, dist + 1.5, POLE, 1); if (h > .72) J.bar(from, to, f, [a - bw / 2, y, dist + 1.5], [a + bw / 2, y + fh, dist + 1.5], .14, POLE); };
const net = (J, from, to, { f, a, y, bw, fh, dist, h }) => J.box(from, to, f, bw - .2, fh - .2, .08, a, y + .1, dist + 1.62, h < .14 ? WHITE : NET), screen = (J, from, to, { f, a, y, bw, fh, dist, i }) => J.box(from, to, f, bw - .12, fh - .1, .12, a, y + .2, dist + 1.1, i % 4 === 1 ? WHITE : NET).box(from, to, f, bw, .16, 1.2, a, y, dist + .7, PLANK);
// how high the blocks go and how much ground they cover
function shape(mass, o) { const box = [1e9, 1e9, -1e9, -1e9]; let H = 0; for (const m of mass) { H = Math.max(H, m.y + m.h); for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const [x, z] = out(m, a * m.w / 2, b * m.d / 2); box[0] = Math.min(box[0], x); box[1] = Math.min(box[1], z); box[2] = Math.max(box[2], x); box[3] = Math.max(box[3], z); } } if (!mass.length) box.splice(0, 4, -o.w / 2, -o.d / 2, o.w / 2, o.d / 2); return { H, box }; }
const LOT = { w: 42, d: 32 }, PAD = { w: 18, d: 15, add: 1 }, TOWER = 34;
// how far the builders have come when they reach a spot, from 0 to 1: a tower grows floor by floor, a motel from one end to the other
const order = (H, box, top) => { const lean = H < 9 ? .6 : H < 22 ? .28 : .08; return (x, y, z) => clamp((1 - lean) * y / top + lean * (x - box[0] + z - box[1]) / (box[2] - box[0] + box[3] - box[1] || 1)); };
const outlines = new Map(), outline = id => { if (!outlines.has(id)) { const k = new Plan(); sketch(id, k); const mass = tidy(k.mass), { H, box } = shape(mass, LOT); outlines.set(id, { mass, H, box, tower: H > TOWER, u: order(H, box, H) }); } return outlines.get(id); }; // only the blocks, for a scaffold on a hotel that stays
// o: { w, d } the lot, add: an extra on its own small pad
const kept = new Map(); // the buildings that were last taken apart
function plan(key, draw, o) {
  if (kept.has(key)) { const x = kept.get(key); kept.delete(key); kept.set(key, x); return x; }
  const k = new Plan(); draw(k); const mass = tidy(k.mass), J = new Job(), glass = new Job(), parts = k.b.map(g => [g, boxOf(g)]);
  const near = (x, z, r) => mass.some(m => over(m, x, z, r)), green = g => { const c = g.attributes.color.array; return c[1] > c[0] * 1.25 && c[1] > c[2] * 1.25; };
  // what belongs to the building, and what stands around it. An open pavilion has no solid block, so all of it is the building
  const own = ([v, b]) => { const x = (b[0] + b[3]) / 2, z = (b[2] + b[5]) / 2, long = Math.max(b[3] - b[0], b[5] - b[2]); if (b[4] < .45 && (b[3] - b[0]) * (b[5] - b[2]) > o.w * o.d * .2) return 'lot'; if (!mass.length || o.add) return green(v) || b[4] < .4 && b[1] < .2 ? 'garden' : 'building'; if (near(x, z, .4) && b[4] > .5) return 'building'; if (green(v) && b[1] < 5.5 || b[4] < .5) return 'garden'; return near(x, z, long > 6 || b[1] > 2.5 ? 3 : 1.3) ? 'building' : 'garden'; };
  const kind = parts.map(own);
  // a bowl or a curved hall is not made of blocks, so it gets no frame: its own ribs and rings go up piece by piece. One big block stands in for it, to keep the trucks off and to dig a pit
  const bare = mass.length && !o.add ? parts.map(([g, b], i) => kind[i] === 'garden' && !green(g) && (Math.max(b[3] - b[0], b[5] - b[2]) > 12 && b[4] > 6 || b[4] > 18) ? b : null).filter(Boolean) : []; let hull = null;
  if (bare.length) { const lo = i => Math.min(...bare.map(b => b[i])), hi = i => Math.max(...bare.map(b => b[i])), [a, c, d, e] = [lo(0), hi(3), lo(2), hi(5)]; hull = { w: Math.min(c - a, o.w - 5), d: Math.min(e - d, o.d - 5), h: hi(4), x: (a + c) / 2, y: .15, z: (d + e) / 2, ry: 0, c: 1, s: 0 }; parts.forEach(([g, b], i) => { if (kind[i] === 'garden' && (b[4] > 1.5 || b[4] - b[1] > .3) && over(hull, (b[0] + b[3]) / 2, (b[2] + b[5]) / 2, 2.5)) kind[i] = 'bare'; }); }
  const { H, box } = shape(hull ? [...mass, hull] : mass, o); let top = 1;
  parts.forEach(([, b], i) => { if ((kind[i] === 'building' || kind[i] === 'bare') && b[3] - b[0] + b[5] - b[2] > 5) top = Math.max(top, b[4]); }); top = Math.max(top, H);
  const u = order(H, box, top), R = q => mix(.22, .83, q), F = q => mix(...FRAME, q), S = o.add ? q => mix(.3, .9, q) : q => mix(...SKIN, q);
  // ---------- the finished building, cut into pieces small enough to arrive one by one ----------
  const mid = (a, step) => (Math.floor(a / step) + .5) * step, outside = kind.filter(x => x === 'garden').length || 1; let g = 0;
  parts.forEach(([shape_, b], i) => {
    if (kind[i] === 'lot') { J.whole(o.add ? .22 : GARDEN[0], shape_); return; } if (kind[i] === 'garden') { J.whole(mix(...GARDEN, g++ / outside), shape_); return; }
    const low = o.add && b[4] < 1, cx = !low && b[3] - b[0] > 7, cy = b[4] - b[1] > 4.8, cz = !low && b[5] - b[2] > 7; // a pool on its pad is filled all at once
    const S_ = kind[i] === 'bare' ? R : S; if (!cx && !cy && !cz) { J.whole(S_(u((b[0] + b[3]) / 2, (b[1] + b[4]) / 2, (b[2] + b[5]) / 2)), shape_); return; } let v = flat(shape_); if (cy) v = slice(v, 1, 3.2); if (cx) v = slice(v, 0, 4.2); if (cz) v = slice(v, 2, 4.2);
    for (let j = 0; j < v.length; j += 30) { const c = [0, 1, 2].map(a => (v[j + a] + v[j + 10 + a] + v[j + 20 + a]) / 3), l = J.list(S_(u(cx ? mid(c[0], 4.2) : (b[0] + b[3]) / 2, cy ? mid(c[1], 3.2) : (b[1] + b[4]) / 2, cz ? mid(c[2], 4.2) : (b[2] + b[5]) / 2)), 2); for (let n = 0; n < 30; n++) l.push(v[j + n]); }
  });
  for (const p of k.w) { const b = boxOf(p), x = (b[0] + b[3]) / 2, y = (b[1] + b[4]) / 2, z = (b[2] + b[5]) / 2; glass.whole(hull && !near(x, z, 1) && over(hull, x, z, 2.5) ? R(u(x, y, z)) + .012 : !o.add && mass.length && !near(x, z, 3) ? GARDEN[0] + .03 : S(u(x, y, z)) + .012, p); }
  // ---------- what only the builders see ----------
  const Z = frameOf({ x: 0, z: 0, ry: 0 }), wood = H < 9.5, steel = H > 44, tower = H > TOWER, base = [...hull ? [hull] : [], ...mass.filter(m => (m.y < 1.2 || m.y < 3.5 && !mass.some(q => q !== m && q.y < m.y - .4 && over(q, m.x, m.z, 1))) && !(hull && over(hull, m.x, m.z, 1)))]; J.box(0, o.add ? .22 : GARDEN[0], Z, o.w, .15, o.d, 0, 0, 0, DIRT);
  for (const m of base) { const f = frameOf(m), W = m.w, D = m.d, e = o.add ? .7 : 1.3;
    for (const [w, d, a, b] of [[W, .4, 0, D / 2], [W, .4, 0, -D / 2], [.4, D, W / 2, 0], [.4, D, -W / 2, 0]]) J.box(0, PEGS, f, w, .06, d, a, .15, b, WHITE); for (const a of [-1, 1]) for (const b of [-1, 1]) J.box(0, PEGS, f, .3, 1.3, .3, a * W / 2, .15, b * D / 2, POLE); // chalk lines and pegs
    J.box(PEGS, POUR + .02, f, W + .6, .04, D + .6, 0, .15, 0, DARK); for (const [w, d, a, b] of [[W + 2 * e, e, 0, D / 2 + e * .7], [W + 2 * e, e, 0, -D / 2 - e * .7], [e, D + e, W / 2 + e * .7, 0], [e, D + e, -W / 2 - e * .7, 0]]) J.box(PEGS, DIG, f, w, .95, d, a, .15, b, BANK, .7); // the pit, with the soil banked up around it
    const nx = Math.max(1, Math.round(W / 5)), nz = Math.max(1, Math.round(D / 5)); for (let i = 0; i <= nx; i++) J.box(DIG, F(0) + .05, f, .7, .3, D, -W / 2 + i * W / nx, .16, 0, STONE); for (let j = 0; j <= nz; j++) J.box(DIG, F(0) + .05, f, W, .3, .7, 0, .16, -D / 2 + j * D / nz, STONE); // footings, with the iron sticking out
    for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) for (const s of [-.18, .18]) J.box(DIG, F(0) + .04, f, .1, 1.5, .1, -W / 2 + i * W / nx + s, .4, -D / 2 + j * D / nz + s, REBAR); }
  let high = null; for (const m of mass) { // the frame
    const f = frameOf(m), n = Math.max(1, Math.round(m.h / 3.3)), fh = m.h / n, W = m.w - .8, D = m.d - .8, nx = Math.max(1, Math.round(W / (wood ? 4 : 5))), nz = Math.max(1, Math.round(D / (wood ? 4 : 5))), uOf = (g, a, y, b) => { const [x, z] = at(g, a, b); return u(x, y, z); }, t = (a, y, b) => F(uOf(f, a, y, b)), gone = (g, a, y, b) => S(uOf(g, a, y, b)) + .05; if (!high || m.y + m.h > high.y + high.h) high = m;
    for (let j = 0; j <= n; j++) { const y = m.y + j * fh, end = j === n; for (let i = 0; i < nx; i++) { const a = -W / 2 + (i + .5) * W / nx, from = t(a, y, 0) + (end ? .012 : 0), next = end ? 9 : t(a, y + fh, 0); J.box(from, end ? S(1) + .02 : gone(f, a, y + fh, 0) + .04, f, W / nx + .01, wood ? .22 : .38, D, a, y - (end ? .4 : 0), 0, wood ? PLY : steel ? '#a9b2b5' : STONE); if (!wood && !end) J.box(from + .02, Math.max(from + .05, next), f, W / nx + .5, .3, D + .5, a, y + fh - .5, 0, PLY); // the boards the next floor is poured on
        if (end) continue; }
      if (end) continue; const posts = []; for (let i = 0; i <= nx; i++) for (const b of [-D / 2, D / 2]) posts.push([-W / 2 + i * W / nx, b]); for (let i = 1; i < nz; i++) for (const a of [-W / 2, W / 2]) posts.push([a, -D / 2 + i * D / nz]);
      for (const [a, b] of posts) { const from = t(a, y, b) + .008; const to = gone(f, a, y + fh, b); if (wood) J.box(from, to, f, .26, fh, .26, a, y, b, STUD, 1); else if (steel) J.box(from, to, f, .5, fh, .5, a, y, b, IRON, .9); else { J.box(from, to, f, .62, fh, .62, a, y, b, POST, .9); for (const s of [-.17, .17]) J.box(from, t(a, y + fh, b) + .01, f, .09, 1.2, .09, a + s, y + fh, b + s, REBAR); } }
      if (wood) for (const [len, dist, turn] of [[W, D / 2, 0], [W, D / 2, PI], [D, W / 2, PI / 2], [D, W / 2, -PI / 2]]) { const g_ = frameOf(m, turn), c = Math.round(len / 1.4); for (let i = 0; i < c; i++) { const a = -len / 2 + (i + .5) * len / c, [x, z] = at(g_, a, dist), from = F(u(x, y, z)) + .008, to = gone(g_, a, y + fh, dist); J.box(from, to, g_, .16, fh, .16, a, y, dist, STUD, 1).box(from, to, g_, len / c + .02, .18, .22, a, y + fh - .2, dist, STUD).box(from, to, g_, len / c + .02, .14, .2, a, y + fh * .48, dist, STUD); } }
      if (steel) for (const [len, dist, turn] of [[W, D / 2, 0], [W, D / 2, PI], [D, W / 2, PI / 2], [D, W / 2, -PI / 2]]) { const g_ = frameOf(m, turn), c = Math.max(1, Math.round(len / 5)); for (let i = 0; i < c; i += 1) { const a = -len / 2 + (i + .5) * len / c, [x, z] = at(g_, a, dist), from = F(u(x, y, z)) + .012, to = gone(g_, a, y + fh, dist); J.box(from, to, g_, len / c, .4, .35, a, y + fh - .45, dist, IRON); if (i % 2 === 0) J.bar(from, to, g_, [a - len / c / 2, y + .3, dist], [a + len / c / 2, y + fh - .3, dist], .22, IRON); } } }
    // rafters under a roof that slopes
    const y1 = m.y + m.h; let r = 0; parts.forEach(([v, b], i) => { if (kind[i] === 'building' && v.attributes.position.count < 130 && b[1] > y1 - 1.6 && b[4] > y1 + 1.6 && over(m, (b[0] + b[3]) / 2, (b[2] + b[5]) / 2, 0) && (b[3] - b[0]) * (b[5] - b[2]) > m.w * m.d * .5 && slopes(flat(v))) r = Math.max(r, b[4] - y1); });
    if (r > 1.3 && r < 16) { const lengthways = m.w >= m.d, g_ = frameOf(m, lengthways ? 0 : PI / 2), L = lengthways ? m.w : m.d, K = (lengthways ? m.d : m.w) / 2, c = Math.max(2, Math.round(L / 2.6)); for (let i = 0; i <= c; i++) { const a = -L / 2 + .3 + i * (L - .6) / c, [x, z] = at(g_, a, 0), from = clamp(F(u(x, y1, z)) + .05, 0, .64), to = S(u(x, y1 + r * .7, z)) + .03; for (const s of [-1, 1]) J.bar(from, to, g_, [a, y1 - .2, s * K], [a, y1 + r - .5, 0], .26, wood || !steel ? STUD : IRON); J.box(from, to, g_, .22, .22, K * 2, a, y1 - .1, 0, wood || !steel ? STUD : IRON); if (i) J.box(from, to, g_, L / c, .24, .24, a - L / c / 2, y1 + r - .6, 0, STUD); } }
  }
  if (high && !o.add) { const [x, z] = [high.x, high.z], y = high.y + high.h; for (let i = 0; i < 3; i++) for (const q of [Z, frameOf({ x: 0, z: 0, ry: PI / 4 })]) { const [a, b] = q === Z ? [x, z] : [(x - z) * Math.SQRT1_2, (x + z) * Math.SQRT1_2]; J.box(FRAME[1], FRAME[1] + .09, q, 2.4 - i * .75, 1.1, 2.4 - i * .75, a, y + .6 + i * 1.05, b, i % 2 ? '#2f7350' : '#286546'); } } // the little tree that goes on top the week the frame is done
  // bare walls first, then a scaffold in front of them. A tower gets screens that climb with it
  bays(mass, b => { const { f, a, y, bw, fh, dist, i, h } = b, [X, Y] = at(f, a, dist), q = u(X, y + fh / 2, Y), raw = Math.max(S(q) - .1, F(u(X, y + fh, Y)) + .03), real = S(q) + .02;
    if (steel) { if (h > .25) J.box(raw + .03, real, f, bw - .3, fh - .5, .2, a, y + .45, dist - .25, PANEL); } else { const w = wood ? PLY : BLOCK; J.box(raw, real, f, bw, fh * .34, .3, a, y, dist - .2, w).box(raw + .015, real, f, bw * .3, fh * .46, .3, a - bw * .35, y + fh * .34, dist - .2, w).box(raw + .015, real, f, bw * .3, fh * .46, .3, a + bw * .35, y + fh * .34, dist - .2, w).box(raw + .025, real, f, bw, fh * .22, .3, a, y + fh * .78, dist - .2, w); }
    if (o.add) return; const up = clamp(F(q) + .06, 0, .7); if (tower) { const from = up - .035; screen(J, from, Math.min(S(q) + .03, from + .085), b); } else { const down = mix(...DOWN, y / top); scaffold(J, up, down, b); if (h < .38) net(J, up + .06, Math.min(down, S(q) + .16), b); } });
  const x = { mass, solid: hull ? [...mass, hull] : mass, H, top, box, body: J.done(), glass: glass.b.size ? glass.done() : null, signs: k.s, base, wood, steel, tower, done: (m, y, p) => F(u(m.x, y, m.z)) <= p, u }; kept.set(key, x); if (kept.size > 6) kept.delete(kept.keys().next().value); return x;
}
const mesh = (g, m, name) => { const o = new T.Mesh(g, m); o.name = name; o.castShadow = name === 'body'; o.receiveShadow = true; o.userData.own = 1; return o; };
// the building as it stands when the job is p done, with nothing around it yet
function standing(x, p) { const G = new T.Group(); const b = pickOut(x.body, p), g = x.glass && pickOut(x.glass, p); if (b) G.add(mesh(b, mats.body, 'body')); if (g) G.add(mesh(g, mats.glass, 'glass')); return G; }


// ---------- the people and machines ----------
const bolt = (k, a, b, t, c) => { const A = new T.Vector3(...a), B = new T.Vector3(...b), L = B.clone().sub(A), g = new T.BoxGeometry(t, t, L.length()); g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0, 0, 1), L.clone().normalize())); A.add(B).multiplyScalar(.5); g.translate(A.x, A.y, A.z); return k.raw(g, c); };
const tire = (k, x, z, r = .5) => k.add(new T.CylinderGeometry(r, r, .42, 10).rotateX(PI / 2), x, r, z, '#22272c'), wheels = (k, xs, z, r) => { for (const x of xs) for (const q of [-z, z]) tire(k, x, q, r); };
const hand = (k, x, z, ry = 0, y = .15, c = POLE) => k.at(x, y, z, ry, q => q.box(.5, .95, .34, 0, 0, 0, '#2c4a66').box(.62, .85, .42, 0, .95, 0, c).box(.64, .14, .44, 0, 1.25, 0, '#f7f3c8').box(.2, .2, .7, .4, 1.3, .25, c).ball(.27, 0, 2.05, 0, '#c68a5e', 0).dome(.34, 0, 2.08, 0, hash(x, z) > .3 ? '#ffd34d' : WHITE)); // a builder, a bit larger than life like everybody in town
const digger = (k, x, z, ry, dig = 0) => k.at(x, .15, z, ry, q => { for (const a of [-1.05, 1.05]) q.box(4, .9, .7, 0, 0, a, INK); q.box(3.2, 1.3, 2.4, -.5, 1, 0, YEL).box(1.5, 1.7, 1.2, .5, 1.6, .75, YEL).box(1.3, 1, 1.24, .62, 2.1, .77, '#2b3f4c').box(1.1, .7, 2.3, -1.9, 1.3, 0, INK); bolt(q, [.9, 1.8, -.4], [3.6, 4.4, -.4], .5, YEL); bolt(q, [3.5, 4.5, -.4], [5.4, 2 - dig, -.4], .4, YEL); q.box(1.1, 1, 1.3, 5.3, 1 - dig, -.4, GREY); });
const tipper = (k, x, z, ry, load) => k.at(x, .15, z, ry, q => { q.box(7, .4, 2, 0, .7, 0, INK).box(1.9, 2.1, 2.3, 2.7, .9, 0, YEL).box(.1, .9, 2, 3.68, 1.9, 0, '#2b3f4c').box(4.4, 1.5, 2.4, -.9, 1.2, 0, '#c9541f').box(4, .3, 2, -.9, 2.5, 0, load || '#8a3d1a'); if (load) q.box(2.8, .5, 1.4, -.9, 2.75, 0, load); wheels(q, [-2.4, -1.2, 2.6], 1, .55); });
const mixer = (k, x, z, ry) => k.at(x, .15, z, ry, q => { q.box(7, .4, 2, 0, .7, 0, INK).box(1.8, 2.1, 2.3, 2.8, .9, 0, WHITE).box(.1, .9, 2, 3.72, 1.9, 0, '#2b3f4c'); const g = new T.CylinderGeometry(.8, 1.35, 3.6, 12).rotateZ(PI / 2 + .22); q.add(g, -.6, 2.5, 0, '#e8ecea').add(new T.CylinderGeometry(1.4, 1.4, .5, 12).rotateZ(PI / 2 + .22), .1, 2.35, 0, POLE).box(.6, .9, .9, -2.9, 1.9, 0, GREY); wheels(q, [-2.4, -1.2, 2.7], 1, .55); });
const flatbed = (k, x, z, ry, c, n = 3) => k.at(x, .15, z, ry, q => { q.box(8, .35, 2.3, 0, .9, 0, '#55606a').box(1.8, 2.1, 2.3, 3.6, .9, 0, '#2c5d8f').box(.1, .9, 2, 4.52, 1.9, 0, '#2b3f4c'); for (let i = 0; i < n; i++) q.box(6, .4, 1.9 - i * .4, -.8, 1.25 + i * .42, 0, i % 2 ? WHITE : c); wheels(q, [-3, -1.8, 3.4], 1, .55); });
const roller = (k, x, z, ry) => k.at(x, .15, z, ry, q => { q.add(new T.CylinderGeometry(.9, .9, 2.1, 14).rotateX(PI / 2), 2, .9, 0, GREY).add(new T.CylinderGeometry(.9, .9, 2.1, 14).rotateX(PI / 2), -1.6, .9, 0, GREY).box(3.6, .9, 1.7, .2, 1.1, 0, YEL).box(1.5, .15, 1.8, -.2, 3.2, 0, YEL); for (const a of [-.8, .4]) for (const b of [-.75, .75]) q.box(.12, 1.2, .12, a, 2, b, INK); });
const cabins = (k, x, z, c) => { for (const [y, dx] of [[.15, 0], [2.85, .5]]) k.box(6.4, 2.6, 2.7, x + dx, y, z, y > 1 ? WHITE : c).box(6.5, .18, 2.8, x + dx, y + 2.55, z, '#dfe4e2').win(x + dx - 1.7, y + .95, z + 1.37, 1.4, 1, { frame: WHITE }).win(x + dx + .2, y + .95, z + 1.37, 1.2, 1, { frame: WHITE }).door(x + dx + 2.2, y, z + 1.36, INK); };
const heap = (k, x, z, s, c = BANK) => k.add(new T.ConeGeometry(2.6 * s, 1.9 * s, 9), x, .15 + .95 * s, z, c, .75), pallet = (k, x, z, c, h = 1, ry = 0) => k.at(x, .15, z, ry, q => q.box(1.9, .18, 1.5, 0, 0, 0, '#8a6a48').box(1.7, h, 1.3, 0, .18, 0, c).box(1.74, .1, .3, 0, .18 + h * .6, 0, WHITE)), stackOf = (k, x, z, c, ry = 0, n = 3) => k.at(x, .15, z, ry, q => { for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) q.box(4.6 - j * .3, .3, .34, 0, i * .32, (j - 1) * .42, c); });
const skip = (k, x, z, ry = 0) => k.at(x, .15, z, ry, q => q.taper(2.6, 1.7, 1.3, 3.6, 2, 0, 0, 0, YEL).box(3.1, .1, 1.6, 0, 1.25, 0, '#7a5a42').box(1.2, .5, .4, .4, 1.3, .2, BLOCK).box(.4, .7, 1, -.8, 1.2, -.1, STUD));
// A tower crane. high: the hook block's rail, way: where the arm points, load: what hangs on it
function crane(k, x, z, high, way, load, arm = 24) {
  k.box(4.6, .8, 4.6, x, .15, z, POST); const n = Math.max(3, Math.round(high / 2.6)), h = high / n; k.at(x, .9, z, 0, q => { for (const a of [-.8, .8]) for (const b of [-.8, .8]) q.box(.2, high, .2, a, 0, b, YEL); for (let i = 0; i < n; i++) for (const [a, b, c, d] of [[-.8, .8, .8, .8], [.8, .8, .8, -.8], [.8, -.8, -.8, -.8], [-.8, -.8, -.8, .8]]) bolt(q, i % 2 ? [a, i * h, b] : [c, i * h, d], i % 2 ? [c, i * h + h, d] : [a, i * h + h, b], .13, YEL); });
  k.at(x, .9 + high, z, way, q => { q.box(2.3, .5, 2.3, 0, 0, 0, '#55606a').box(1.5, 1.9, 1.4, 1.2, .5, 1.3, WHITE).box(1.2, .9, .1, 1.2, 1.2, 2.02, '#2b3f4c'); for (const b of [-.6, .6]) q.box(arm + 2, .18, .18, arm / 2 - .5, .6, b, YEL); q.box(arm, .18, .18, arm / 2 - 1, 2.1, 0, YEL); const c = Math.round(arm / 2.4); for (let i = 0; i < c; i++) { const a = i * arm / c, m = a + arm / c / 2; bolt(q, [a, .7, .6], [m, 2.1, 0], .11, YEL); bolt(q, [m, 2.1, 0], [a + arm / c, .7, .6], .11, YEL); } q.box(.4, 5, .4, 0, .5, 0, YEL).box(7.5, .35, 1.5, -5, .5, 0, YEL).box(2.4, 2.3, 1.7, -7.4, -1.4, 0, GREY); bolt(q, [0, 5.4, 0], [arm * .8, 2.2, 0], .1, INK); bolt(q, [0, 5.4, 0], [-7.6, .9, 0], .1, INK); q.lamp(.3, 0, 5.8, 0);
    const r = arm * (.45 + .4 * hash(way, 3)), down = Math.min(high * .5, 9); q.box(.09, down, .09, r, .6 - down, 0, INK).box(.7, .5, .5, r, .3 - down, 0, RED_); if (load) { bolt(q, [r, .3 - down, 0], [r - 1.7, -1.1 - down, 0], .07, INK); bolt(q, [r, .3 - down, 0], [r + 1.7, -1.1 - down, 0], .07, INK); q.box(4, .5, .8, r, -1.6 - down, 0, load); } });
}
const RED_ = '#d63d2a';
// a crane on wheels, for low buildings
const lorryCrane = (k, x, z, ry, reach, load) => k.at(x, .15, z, ry, q => { q.box(8, .8, 2.5, 0, .7, 0, YEL).box(1.8, 1.7, 2.3, 3.4, 1.5, 0, YEL).box(.1, .8, 2, 4.32, 2.1, 0, '#2b3f4c').box(2.6, 1.5, 2.2, -1.6, 1.5, 0, WHITE); wheels(q, [-3, -1.6, 1.4, 3], 1.1, .6); for (const a of [-3.4, 2.2]) for (const b of [-2.3, 2.3]) q.box(.4, .3, 1.6, a, .8, b * .7, GREY).box(.7, .2, .7, a, 0, b, GREY); const tip = [-1.6 - reach * .55, 2.4 + reach * .8, 0]; bolt(q, [-1.6, 2.4, 0], tip, .7, YEL); bolt(q, [-1.6 - reach * .3, 2.4 + reach * .436, 0], [tip[0] - 1.6, tip[1] + 2.3, 0], .4, WHITE); q.box(.09, reach * .4, .09, tip[0] - 1.6, tip[1] + 2.3 - reach * .4, 0, INK).box(3.4, .45, .7, tip[0] - 1.6, tip[1] + 1.8 - reach * .4, 0, load || STUD); });

// ---------- a whole site ----------
// Who and what is there that week. n: the week, so no two weeks have the same truck in the same place. yard: the strip beside a hotel, where the huts and piles stand
function crew(k, x, p, n, o, color) {
  const { w, d, yard } = o, free = []; for (let z = d / 2 - 4.2; z > -d / 2 + 3; z -= 4) for (let a = w / 2 - 5.5; a > -w / 2 + 4; a -= 4.6) if (!x.solid.some(m => m.y < 4 && over(m, a, z, 4))) free.push([a, z]); const spot = i => free.length ? free[(i % free.length + free.length) % free.length] : [w / 2 - 6, d / 2 + 5], [sx, sz] = spot(n * 3), last = p >= .92, big = w > 60 ? 2 : 1;
  if (!last) { const N = Math.round(w / 4), M = Math.round(d / 4), gate = Math.round(N * .72); for (let i = 0; i < N; i++) for (const s of [-1, 1]) { if (s > 0 && (i === gate || i === gate + 1)) continue; k.box(w / N - .1, 1.9, .14, -w / 2 + (i + .5) * w / N, .15, s * (d / 2 - .4), i % 2 ? WHITE : color); } for (let i = 0; i < M; i++) for (const s of [-1, 1]) k.box(.14, 1.9, d / M - .1, s * (w / 2 - .4), .15, -d / 2 + (i + .5) * d / M, i % 2 ? WHITE : color);
    const B = Math.min(13, w * .3), bx = -w / 2 + B / 2 + 3; for (const a of [-.42, .42]) k.box(.3, 5.4, .3, bx + a * B, .15, d / 2 - .8, INK); k.box(B, 3.2, .25, bx, 2.3, d / 2 - .55, WHITE); if (o.name) k.brand('STARLITE', B - .6, 2.6, color, WHITE, bx, 3.9, d / 2 - .4); }
  if (!last) for (const [a, b] of [[-w / 2 + 1.6, -d / 2 + 1.6], [w / 2 - 1.6, d / 2 - 1.8]]) { k.box(1.4, .6, 1.4, a, .15, b, YEL).cyl(.09, .12, 7, a, .6, b, GREY, 6); for (const q of [-.55, .55]) k.lamp(.34, a + q, 7.6, b + .2); }
  // the huts, the skip and the piles
  const Y = yard ? [[27, -6], [33, -6], [39, -6], [45, -6], [31, -1], [37, -1], [43, -1]] : free.slice(-7).reverse(), put = (i, f) => { if (Y[i]) f(...Y[i]); };
  if (yard && !last) { k.box(29.4, .15, 21.4, 35.9, 0, -7.7, '#a99d88'); for (let i = 0; i < 7; i++) k.box(4.1, 1, .12, 23.4 + i * 4.2, .15, 2.8, i % 2 ? WHITE : POLE); cabins(k, 44, -14.6, '#2c5d8f'); skip(k, 35.4, -14.4); if (p < GARDEN[0]) k.box(1.3, 2.4, 1.3, 39, .15, -15.2, '#3f8a9c'); }
  if (p >= PEGS && p < POUR + .05) for (const i of [0, 1, 4]) put(i, (a, z) => heap(k, a, z, (.8 + p * 2) * (i === 1 ? 1.2 : 1)));
  if (p >= DIG && p < FRAME[1]) { put(2, (a, z) => stackOf(k, a, z, x.wood ? STUD : x.steel ? IRON : REBAR, 0, 2 + n % 3)); put(5, (a, z) => stackOf(k, a, z, x.steel ? IRON : PLY, PI / 2, 1 + (n + 1) % 3)); }
  if (p >= .3 && p < GARDEN[0]) { const left = 1 + n % 3; for (let i = 0; i < left + 1; i++) put(i === 3 ? 6 : i * 2 % 7, (a, z) => pallet(k, a + 1.4, z + 1.8, [BLOCK, '#c05f38', '#9cc7d8', PANEL][(i + n) % 4], .7 + (i + n) % 3 * .4)); }
  if (p >= GARDEN[0]) { put(1, (a, z) => { k.box(3.4, .5, 1.6, a, .15, z, '#8a6a48'); for (const i of [-1, 0, 1]) k.ball(.6, a + i, 1.3, z, '#4f9a4a', 1); }); put(3, (a, z) => stackOf(k, a, z, '#8cc66b', 0, 2)); }
  // the big machines
  const reach = clamp((p - FRAME[0]) / (FRAME[1] - FRAME[0])), load = p < .5 ? x.wood ? STUD : x.steel ? IRON : PLY : [PANEL, BLOCK, '#9cc7d8'][n % 3]; if (p >= DIG && p < GARDEN[0]) { const [cx, cz] = yard ? [24.6, -13.6] : o.back ? [-9, -17.2] : free[0] && w > 60 ? [-w / 2 + 4, d / 2 - 6] : free[free.length - 1] || [-w / 2 + 3, -d / 2 + 3]; if (x.H > 9.5) crane(k, cx, cz, Math.round((Math.min(x.top, x.top * reach + 5) + 8) / 2.6) * 2.6, n * 2.4 + 2.2, load, big > 1 ? 34 : 24); else lorryCrane(k, yard ? 28 : o.back ? sx : cx, yard ? -10 : o.back ? sz : cz, yard ? n % 3 * .35 - .3 : n * 1.3, 15, load); }
  if (p < PEGS) { flatbed(k, w / 4, d / 2 + 5.4, PI, '#55606a', 0); digger(k, sx, sz, PI * .9, 0); k.cyl(.05, .3, 1.6, sx - 6, .15, sz, INK, 5).box(.5, .4, .4, sx - 6, 1.7, sz, YEL); }
  else if (p < DIG) { const dig = (m, i) => digger(k, clamp(m.x + i * 9, 7 - w / 2, w / 2 - 7), clamp(m.z, 7 - d / 2, d / 2 - 7), n + .6 + i * 2, .7), [m = { x: 0, z: 0 }, q] = x.base; dig(m, 0); if (q || big > 1) dig(q || m, 1); tipper(k, sx, sz, .1, BANK); }
  else if (p < POUR) { mixer(k, sx, sz, .1); digger(k, ...spot(n * 3 + 5), 2.6); }
  else if (p < FRAME[1]) (n % 2 ? flatbed(k, sx, sz, .1, x.wood ? STUD : x.steel ? IRON : PLY) : x.wood ? tipper(k, sx, sz, .1, STUD) : mixer(k, sx, sz, .1));
  else if (p < GARDEN[0]) n % 2 ? flatbed(k, sx, sz, .1, ['#9cc7d8', '#c05f38', PANEL][n % 3]) : tipper(k, sx, sz, 3, '');
  else if (!last) { roller(k, sx, sz, .3); tipper(k, w / 5, d / 2 + 5.4, PI, '#5d8f46'); } else flatbed(k, -w / 5, d / 2 + 5.4, 0, '#d63d2a', 2);
  // people, on the ground and on the highest floor that is done
  for (let i = 0; i < 5 * big; i++) { const [a, z] = spot(n * 5 + i * 7 + 2); hand(k, a + 2.6 * hash(i, n) - 1, z + 1.6, i * 2.1 + n, .15, i % 3 ? POLE : '#cfe04a'); }
  if (p > POUR && p < SKIN[1]) x.mass.slice(0, 3).forEach((m, q) => { let y = 0; const c = Math.max(1, Math.round(m.h / 3.3)); for (let j = 0; j <= c; j++) if (x.done(m, m.y + j * m.h / c, p)) y = m.y + j * m.h / c + .05; if (y) for (const i of [-1, 1]) { const [X, Z] = out(m, i * m.w * .22, (i * hash(n, q) - .2) * m.d * .3); if (p < mix(...SKIN, x.u(X, y + 1.5, Z)) - .03) hand(k, X, Z, n + i, y); } }); // up on the top floor, until the roof closes over them
}
// puts the name and colors on, and lets go of the plain sign pictures it replaces
const named = (G, who) => { const was = new Map(); G.traverse(o => { if (o.name === 'sign') was.set(o, o.material); }); dress(G, who); for (const [o, m] of was) if (o.material !== m) { signMats.delete(m); m.map.dispose(); m.dispose(); } };
const FLOOD = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false });
const own = G => { G.traverse(m => { if (m.isMesh) m.userData.own = 1; }); return G; };
// A new building. what: { key, draw } or the id of a model. p: how much of the job is done. n: the week. who: whose it is, with the name that goes on the board
export function site(what, p, n, who, o = {}) {
  const lot = { ...LOT, ...o }, size = { w: lot.w, d: lot.d }, x = plan(typeof what === 'string' ? what : what.key, typeof what === 'string' ? k => sketch(what, k) : what.draw, size), G = standing(x, p), k = new Kit(); crew(k, x, p, n, { ...lot, name: who && who.name }, who && who.color || '#1d8f94');
  if (p >= .92) k.s.push(...x.signs); const c = k.done('crew'); if (who) named(c, who); G.add(c); G.name = 'site'; own(G);
  if (p < .92) { const { w, d } = lot, l = pools(G, [[-w / 2 + 6, -d / 2 + 8, 11], [w / 2 - 6, d / 2 - 7, 11], [-w * .1, d / 2 + 1, 7]].map(q => [...q, '#ffe6b0', .5]), .55); l.material = FLOOD; l.name = 'pool'; l.userData.own = 1; } // the lamps on the masts light the ground at night
  return G;
}
// An extra on its pad
export function extraSite(id, p, n) {
  const x = plan(id + 'pad', k => sketch(id, k), PAD), G = standing(x, p), k = new Kit(); if (p < .3) { heap(k, 5.4, -4, 1); heap(k, -5.6, 3.6, .8); digger(k, -1, 1, 2.6 + n, .3); } else { pallet(k, 7, 5.6, n % 2 ? '#9cc7d8' : BLOCK, .9); if (p < .7) stackOf(k, -5.4, 6.4, STUD); hand(k, 4.4, 6.2, n); }
  hand(k, 7.6, 2, 2 + n); hand(k, -7.4, 5.4, n + 1); for (let i = 0; i < 5; i++) k.box(3.3, .9, .12, -7.2 + i * 3.6, .15, 7.6, i % 2 ? WHITE : POLE); if (p > .92) k.s.push(...x.signs); G.add(k.done('crew')); return own(G);
}
// Work on a hotel that stays: q is how far the scaffold has come. all: right round it, before it makes way for a bigger one. half: one end, for more rooms. part: a stretch that moves on every week, for painters
export function wrap(id, how, q, n, who) {
  const x = outline(id), J = new Job(), k = new Kit(), [x0, z0, x1, z1] = x.box, along = b => (b.x - x0 + z1 - b.z) / (x1 - x0 + z1 - z0); // along the two sides the street sees
  if (how === 'part' && x.tower) { const c = []; bays(x.mass, b => { if (b.y < 1.5 && along(b) >= q - .25 && along(b) <= q) c.push(b); }); c.forEach((b, i) => { if (i % 2) return; const T_ = b.m.y + b.m.h, y = mix(b.m.y, T_, .2 + .6 * hash(i, n)); J.box(0, 2, b.f, b.bw * 1.6, .9, .9, b.a, y, b.dist + 1, YEL).box(0, 2, b.f, .1, T_ - y, .1, b.a - b.bw * .7, y, b.dist + 1, INK).box(0, 2, b.f, .1, T_ - y, .1, b.a + b.bw * .7, y, b.dist + 1, INK); }); }
  else bays(x.mass, b => { const v = x.u(b.x, b.y, b.z), on = how === 'part' ? along(b) >= q - .25 && along(b) <= q + .02 : (how === 'all' || b.x > (x0 + x1) / 2) && v <= mix(.1, 1, q); if (!on) return; if (x.tower && how !== 'part') { if (v > q - .3) screen(J, 0, 2, b); } else { scaffold(J, 0, 2, b); if (b.h < (how === 'all' ? .8 : .45)) net(J, 0, 2, b); } });
  const G = new T.Group(), g = J.b.size ? pickOut(J.done(), 1) : null; if (g) G.add(mesh(g, mats.body, 'body')); if (how === 'part') { tipper(k, -12, 21.6, 0, WHITE); pallet(k, 2 + n % 3 * 3, 17.4, '#9cc7d8', .7); hand(k, 6, 17.6, 1); hand(k, -3 + n, 17.8, 2.4); }
  else { crane(k, -9, -17.2, Math.round((x.H + 9) / 2.6) * 2.6, n * 2.4 + .6, [PANEL, IRON, PLY][n % 3]); (n % 2 ? flatbed : mixer)(k, -8 + n % 3 * 7, 21.6, n % 4 > 1 ? PI : 0, PLY); stackOf(k, 9, 17.4, STUD); pallet(k, 14, 17.4, BLOCK); hand(k, 3, 17.6, n); hand(k, 12, 18.2, n + 2); hand(k, -15, 17.6, n + 4); }
  G.add(k.done('crew')); return own(G);
}
// The inspector shut the doors: barriers along the front, and nobody at work
export function barred() { const k = new Kit(); for (let i = 0; i < 9; i++) k.at(-18 + i * 4.5, .14, 17.2, 0, q => q.box(3.6, .5, .16, 0, .9, 0, i % 2 ? RED_ : WHITE).box(3.6, .4, .16, 0, .3, 0, i % 2 ? WHITE : RED_).box(.16, 1.5, .9, -1.5, 0, 0, INK).box(.16, 1.5, .9, 1.5, 0, 0, INK).lamp(.18, 0, 1.6, 0)); return own(k.done('barred')); }
