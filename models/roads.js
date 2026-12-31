// What a city with curved streets is built with (#448). A city says where its streets run, and this file draws them, rounds every corner,
// finds where they meet, and fills the land between them with buildings that face their own street. Nothing here follows a grid.
// Streets are written as [u, v] on a map: u is x, v is z, the same two lines the older cities stand on. So the main streets and hotels sit at the usual angle to the camera.
import { T, Kit, random } from './tools.js';
import { winding, house, flat, matte, TOWN } from './plan.js';

const Q = Math.PI / 2, E = Math.PI / 4;
export const U = (u, v) => [u, v], V = (x, z) => [x, z];
const WALK = 4.4; // how wide a pavement is
const off = ([x, z], ry, a, b) => [x + a * Math.cos(ry) + b * Math.sin(ry), z - a * Math.sin(ry) + b * Math.cos(ry)]; // a meters along the front of something and b out from it
export const inside = (p, x, z) => { let c = false; for (let i = 0, j = p.length - 1; i < p.length; j = i++) if ((p[i][1] > z) !== (p[j][1] > z) && x < (p[j][0] - p[i][0]) * (z - p[i][1]) / (p[j][1] - p[i][1]) + p[i][0]) c = !c; return c; };
// a smooth line through a few places, as points about step meters apart
export const curve = (pts, step = 6) => { const c = new T.CatmullRomCurve3(pts.map(([u, v]) => { const [x, z] = U(u, v); return new T.Vector3(x, 0, z); }), false, 'centripetal'); return c.getSpacedPoints(Math.max(2, Math.round(c.getLength() / step))).map(p => [p.x, p.z]); };

// ---------- the streets ----------
// list: [name, which street it counts for, width, [[u, v], ...], { end: 1 for a turning circle }]. An end that comes close to an earlier street joins it
export function network(list) {
  const R = {}, all = [], cells = new Map(), C = 24;
  const snap = ([u, v]) => { const [x, z] = U(u, v); let best = [18, null]; for (const r of all) for (const p of r.lane.P) { const d = Math.hypot(p[0] - x, p[1] - z); if (d < best[0]) best = [d, p, r]; } return best; };
  const nodes = [];
  for (const [name, d, w, pts, o = {}] of list) { const q = pts.map(p => [...p]); for (const i of [0, q.length - 1]) { const [, p] = snap(q[i]); if (p && !o.loose) { q[i] = V(...p); nodes.push(p); } } const lane = winding(d, q.map(p => U(...p))), r = { name, d, w, lane, o, len: lane.len }; r.at = lane.at; all.push(R[name] = r); }
  for (const r of all) for (let i = 0; i < r.lane.P.length; i++) { const [x, z] = r.lane.P[i], k = Math.floor(x / C) * 4096 + Math.floor(z / C); if (!cells.has(k)) cells.set(k, []); cells.get(k).push([x, z, r]); }
  const near = (r, x, z) => { const P = r.lane.P; let d = 1e18, at = 0; for (let i = 0; i < P.length; i++) { const p = P[i], a = p[0] - x, b = p[1] - z, q = a * a + b * b; if (q < d) { d = q; at = i; } } return [Math.hypot(P[at][0] - x, P[at][1] - z), at / (P.length - 1) * r.len]; };
  // where two streets cross without either ending there
  all.forEach((a, i) => all.slice(i + 1).forEach(b => { const A = a.lane.P, B = b.lane.P; for (let m = 1; m < A.length; m++) for (let n = 1; n < B.length; n++) { const [p, q] = [A[m - 1], A[m]], [s, t] = [B[n - 1], B[n]]; if (Math.abs(p[0] - s[0]) + Math.abs(p[1] - s[1]) > 20) continue; const rx = q[0] - p[0], rz = q[1] - p[1], sx = t[0] - s[0], sz = t[1] - s[1], k = rx * sz - rz * sx; if (Math.abs(k) < 1e-6) continue; const e = ((s[0] - p[0]) * sz - (s[1] - p[1]) * sx) / k, f = ((s[0] - p[0]) * rz - (s[1] - p[1]) * rx) / k; if (e >= 0 && e <= 1 && f >= 0 && f <= 1) { const x = [p[0] + rx * e, p[1] + rz * e]; if (!nodes.some(n => Math.hypot(n[0] - x[0], n[1] - x[1]) < 9)) nodes.push(x); } } }));
  // the arms of each junction, in order around it
  const joints = nodes.filter((n, i) => !nodes.slice(0, i).some(m => Math.hypot(n[0] - m[0], n[1] - m[1]) < 3)).map(n => { const arms = []; for (const r of all) { const [d, u] = near(r, ...n); if (d > 4.5) continue; for (const e of [-1, 1]) { const far = u + e * 13; if (far < 0 || far > r.len) continue; const p = r.at(far, 0), l = Math.hypot(p[0] - n[0], p[1] - n[1]); arms.push({ r, u, e, x: (p[0] - n[0]) / l, z: (p[1] - n[1]) / l, h: r.w / 2 }); } } return { at: n, arms: arms.sort((a, b) => Math.atan2(a.z, a.x) - Math.atan2(b.z, b.x)) }; });
  // how far a spot is from the nearest edge of a street
  const clear = (x, z) => { let m = 30; const a = Math.floor(x / C), b = Math.floor(z / C); for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (const [X, Z, r] of cells.get((a + i) * 4096 + b + j) || []) m = Math.min(m, Math.hypot(X - x, Z - z) - (r.o.end && X === r.lane.P.at(-1)[0] ? 12 : r.w / 2)); return m; };
  // the side of a street from which a building looks at both the street and the camera
  const face = (r, u, back) => { const t = r.at(u, 0)[2], s = Math.cos(t - E) >= 0 ? -1 : 1, p = r.at(u, s * (r.w / 2 + back)); return [p[0], p[1], s < 0 ? t : t + Math.PI]; };
  return { roads: R, all, joints, near, clear, face };
}
const quad = () => { const p = []; const tri = (a, b, c) => { const up = (b[1] - a[1]) * (c[0] - a[0]) - (b[0] - a[0]) * (c[1] - a[1]) > 0; for (const q of up ? [a, b, c] : [a, c, b]) p.push(q[0], q[2], q[1]); }; return { p, tri, mesh(town, c) { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = new T.Mesh(g, c.isMaterial ? c : matte(c)); m.receiveShadow = true; town.add(m); return m; } }; };
// one strip along a street, from a to b meters off its middle, with no gaps at the bends
export function strip(K, r, a, b, y, from = 0, to = r.len) { const n = Math.max(1, Math.round((to - from) / 4)), rows = []; for (let i = 0; i <= n; i++) { const u = from + (to - from) * i / n, p = r.at(Math.max(0, u - .5), 0), q = r.at(Math.min(r.len, u + .5), 0), l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1, nx = -(q[1] - p[1]) / l, nz = (q[0] - p[0]) / l, m = r.at(u, 0); rows.push([a, b].map(o => [m[0] + nx * o, m[1] + nz * o, y])); } for (let i = 0; i < n; i++) { K.tri(rows[i][0], rows[i][1], rows[i + 1][1]); K.tri(rows[i][0], rows[i + 1][1], rows[i + 1][0]); } }
export function drawRoads(town, N, { road = '#5a6068', walk = '#d8d0c1', line = '#f3e9c8' } = {}) {
  const A = quad(), W = quad(), P = quad(), disc = (K, [x, z], q, y) => { for (let i = 0; i < 20; i++) { const a = i * .31416, b = a + .31416; K.tri([x, z, y], [x + Math.cos(a) * q, z + Math.sin(a) * q, y], [x + Math.cos(b) * q, z + Math.sin(b) * q, y]); } };
  for (const r of N.all) { strip(W, r, -r.w / 2 - WALK, r.w / 2 + WALK, 0); strip(A, r, -r.w / 2, r.w / 2, .04); if (r.o.end) { disc(W, r.lane.P.at(-1), 16, 0); disc(A, r.lane.P.at(-1), 11.6, .04); } }
  const corner = (K, n, a, b, more, R, y) => { const s = Math.atan2(a.x * b.z - a.z * b.x, a.x * b.x + a.z * b.z); if (s < .3 || s > 2.9) return; const ha = a.h + more, hb = b.h + more, d = Math.sin(s), px = (hb * a.x + ha * b.x) / d, pz = (hb * a.z + ha * b.z) / d, t = Math.min(16, R / Math.tan(s / 2)), X = n[0] + px, Z = n[1] + pz, at = k => { const i = (1 - k) ** 2, j = k * k; return [X + a.x * t * i + b.x * t * j, Z + a.z * t * i + b.z * t * j, y]; }, m = [n[0] + px * .7, n[1] + pz * .7, y]; K.tri(m, [X + a.x * t, Z + a.z * t, y], [X, Z, y]); K.tri(m, [X, Z, y], [X + b.x * t, Z + b.z * t, y]); for (let i = 0; i < 6; i++) K.tri([X, Z, y], at(i / 6), at((i + 1) / 6)); };
  for (const { at, arms } of N.joints) arms.forEach((a, i) => { const b = arms[(i + 1) % arms.length]; if (arms.length < 2 || a === b) return; corner(A, at, a, b, 0, 6.5, .04); corner(W, at, a, b, WALK, 4, 0); });
  // paint: broken lines down the middle of the wider streets, and a crossing on every arm of a junction
  const bar = (x, z, dx, dz, l, w) => { const a = [dx * l / 2, dz * l / 2], b = [-dz * w / 2, dx * w / 2], c = [[1, 1], [1, -1], [-1, -1], [-1, 1]].map(([i, j]) => [x + a[0] * i + b[0] * j, z + a[1] * i + b[1] * j, .09]); P.tri(c[0], c[1], c[2]); P.tri(c[0], c[2], c[3]); };
  for (const r of N.all) if (r.w >= 11 && !r.o.plain) for (let u = 5; u < r.len - 3; u += 8) { const [x, z, t] = r.at(u, 0); if (N.joints.some(j => Math.hypot(j.at[0] - x, j.at[1] - z) < 20)) continue; for (const o of r.w > 18 ? [-r.w / 4, r.w / 4] : [0]) { const q = r.at(u, o); bar(q[0], q[1], Math.cos(t), -Math.sin(t), 3, .28); } }
  for (const { arms, at } of N.joints) if (arms.length > 2) for (const a of arms) { if (a.r.w < 9 || a.r.o.plain) continue; const wide = Math.max(...arms.filter(b => Math.abs(b.x * a.x + b.z * a.z) < .8).map(b => b.h / Math.max(.5, Math.abs(b.x * a.z - b.z * a.x))), 0) + 6; const u = a.u + a.e * wide; if (u < 4 || u > a.r.len - 4) continue; const [x, z, t] = a.r.at(u, 0), dx = Math.cos(t), dz = -Math.sin(t); for (let o = -a.h + 1.2; o < a.h - .6; o += 1.9) bar(x - dz * o, z + dx * o, dx, dz, 3.2, .9); }
  return { road: A.mesh(town, road), curb: W.mesh(town, walk), paint: P.mesh(town, line) };
}

// ---------- what stands on the land ----------
// Keeps a list of what is taken, so nothing overlaps, stands in a street or hangs over the water. land: shapes of [x, z]
export function ground(N, land) {
  const taken = [], pts = (x, z, w, d, ry, g = 0) => { const o = []; for (let i = -1; i <= 1; i += w > 30 ? .25 : .5) for (const j of [-1, 0, 1]) o.push(off([x, z], ry, i * (w / 2 + g), j * (d / 2 + g))); return o; };
  const hits = (a, b) => { const dx = b.x - a.x, dz = b.z - a.z; if (dx * dx + dz * dz > (a.r + b.r) ** 2) return false; for (const ry of [a.ry, a.ry + Q, b.ry, b.ry + Q]) { const cx = Math.cos(ry), cz = -Math.sin(ry), half = q => Math.abs(Math.cos(q.ry) * cx - Math.sin(q.ry) * cz) * q.w / 2 + Math.abs(Math.sin(q.ry) * cx + Math.cos(q.ry) * cz) * q.d / 2; if (Math.abs(dx * cx + dz * cz) >= half(a) + half(b)) return false; } return true; };
  // what is taken, by squares of 60 m, so a look at one place does not go through the whole city. A list that was cut short again (works, parts.js) leaves old entries behind: i tells them apart
  const CELL = 60, cells = new Map(), each = (s, f) => { for (let i = Math.floor((s.x - s.r) / CELL); i <= Math.floor((s.x + s.r) / CELL); i++) for (let j = Math.floor((s.z - s.r) / CELL); j <= Math.floor((s.z + s.r) / CELL); j++) if (f(i * 4096 + j)) return true; return false; };
  const spot = (x, z, w, d, ry) => ({ x, z, w, d, ry, r: Math.hypot(w, d) / 2 });
  const free = (x, z, w, d, ry = 0, { gap = 0, road = WALK + .3, dry = 2 } = {}) => { const s = spot(x, z, w + gap * 2, d + gap * 2, ry); if (each(s, k => { const l = cells.get(k); return !!l && l.some(t => taken[t.i] === t && hits(s, t)); })) return false; for (const [a, b] of pts(x, z, w, d, ry)) if (N.clear(a, b) < road) return false; return pts(x, z, w, d, ry, dry).every(([a, b]) => land.some(l => inside(l, a, b))); };
  const take = (x, z, w, d, ry = 0) => { const s = spot(x, z, w, d, ry); s.i = taken.length; taken.push(s); each(s, k => { const l = cells.get(k); if (l) l.push(s); else cells.set(k, [s]); }); return [x, z, ry]; };
  // the free place on a street nearest to [u, v], for something w wide and d deep that looks at the street
  const on = (name, uv, w, d, { gap = .5, reach = 60, set = WALK + .6, dry } = {}) => { const r = N.roads[name], [, u0] = N.near(r, ...U(...uv)); for (let k = 0; k <= reach; k++) for (const e of k ? [1, -1] : [1]) for (let more = 0; more < 12; more += 1.5) { const u = u0 + e * k; if (u < 2 || u > r.len - 2) continue; const [x, z, ry] = N.face(r, u, set + d / 2 + more); if (free(x, z, w, d, ry, { gap, dry })) return take(x, z, w, d, ry); } if (globalThis.LOOSE) { console.log('NO ROOM', name, uv.join(), w, d); const [x, z, ry] = N.face(r, u0, set + d / 2); return [x, z, ry, 1]; } throw Error(`no room on ${name} at ${uv} for ${w} x ${d}`); };
  const maybe = (...a) => { try { return on(...a); } catch { return null; } }; // the same, or nothing when it is full
  // a lot for a hotel and the shops beside it. The hotel stands left of the middle, the way cell() in street.js wants it
  const lot = (name, uv, o) => { const [x, z, ry] = on(name, uv, 88.4, 37.6, { gap: .8, reach: 40, ...o }), [a, b] = off([x, z], ry, -8, 0); return [a, b, ry]; };
  return { taken, free, take, on, maybe, lot };
}
// Rows of ordinary buildings along every street, each facing its own street. zone(u, v) says what kind belongs there, or null for none
export function fronts(B, r, N, G, zone, rows = 1) {
  const put = (x, z, w, d, turn, o) => { let n = Math.round((turn) / Q), ry = turn - n * Q; if (n % 2) [w, d] = [d, w]; const seed = 1 + Math.floor(r() * 99999); B.kit(k => (o.make || house)(k, random(seed), w, d, o.tall, o.look || TOWN), x, z, ry, .02); }; // make: a city's own kind of building
  for (let row = 0; row < rows; row++) for (const s of N.all) for (const e of [-1, 1]) for (let u = 3; u < s.len - 3;) {
    const [px, pz] = s.at(u, 0), o = zone(...V(px, pz), s, e); if (!o || row >= (o.rows || 1)) { u += 8; continue; } const w = (o.wide || 12) * (.78 + r() * .5), d = (o.deep || 11) * (.85 + r() * .25), set = s.w / 2 + WALK + (o.set ?? .5) + row * (o.deep * 1.1 + (o.yard ?? 7)) + d / 2, [x, z, t] = s.at(Math.min(s.len - .1, u + w / 2), e * set);
    if (G.free(x, z, w, d, t, { gap: o.gap ?? .3 })) { G.take(x, z, w, d, t); put(x, z, w, d, t, o); u += w + (o.space || .7); } else u += 2.5; }
}
export const lay2 = (town, pts, y, c) => { const m = new T.Mesh(flat(pts, y), matte(c)); m.receiveShadow = true; town.add(m); return m; };
