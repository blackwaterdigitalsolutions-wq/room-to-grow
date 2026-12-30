// What the cities of #464 share: the plumbing of a city, not its look. Each city file says where its land, streets and lots are and draws its own buildings;
// this file lays water, land and streets, finds room for every building, keeps the view of every hotel clear, plants trees that change with the seasons,
// and puts up lamps. It is packed into each city that uses it, so a change here never touches street3d.js.
import { T, Kit, make, mix, ease, clamp, rough, random, solid, crowd, neon, pools, network, drawRoads, strip, ground as grounds, inside, flat, matte, bridge, winding, house, EYE, eyeAt } from './tools.js';

export const PI = Math.PI, Q = PI / 2, pick = (r, a) => a[Math.floor(r() * a.length)];
const LOOK = EYE.y / Math.hypot(EYE.x, EYE.z); // how steep the camera looks: something h high hides h / LOOK of ground behind it

// ---------- small parts of a building. Fronts look to +z ----------
export const board = (k, w, h, x, y, z, c) => k.add(new T.PlaneGeometry(w, h), x, y + h / 2, z, c);
export const plane = (k, x0, x1, z0, z1, y, c) => k.add(new T.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Q), (x0 + x1) / 2, y, (z0 + z1) / 2, c);
export const disc = (k, r, x, y, z, c, n = 16) => k.add(new T.CircleGeometry(r, n).rotateX(-Q), x, y, z, c);
export const face = (k, c, a, b, d, e) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(e ? [...a, ...b, ...d, ...a, ...d, ...e] : [...a, ...b, ...d], 3)); g.computeVertexNormals(); return k.raw(g, c); };
export const east = (k, x, y, z, f) => k.at(x, y, z, Q, f); // draw on the side that looks to +x
export const both = (k, w, d, f, x = 0, z = 0) => { k.at(x, 0, z + d / 2, 0, q => f(q, w, 0)); k.at(x + w / 2, 0, z, Q, q => f(q, d, 1)); return k; }; // the two sides the camera sees
export const ball0 = (k, r, x, y, z, c) => k.ball(r, x, y, z, c, 0);
// a roof with its ridge along x (turn 0) or along z (turn 1), with boards that hang over
export const pitch = (k, w, d, h, x, y, z, c, { turn = 0, over = .7, thick = .45, wall } = {}) => k.at(x, y, z, turn ? 0 : Q, q => { const [a, l] = turn ? [w, d] : [d, w], s = over * h * 2 / a; if (wall) q.slab([[-a / 2, 0], [a / 2, 0], [0, h]], l, 0, 0, 0, wall); q.slab([[-a / 2 - over, -s], [0, h], [a / 2 + over, -s], [a / 2 + over, thick - s], [0, h + thick], [-a / 2 - over, thick - s]], l + over * 2, 0, 0, 0, c); });
// a window as two flat boards. dark: nobody home at night
export const win = (k, x, y, z, w = 1.2, h = 1.7, { trim = '#f4ead2', dark = 0, pane = '#7d9cab' } = {}) => { if (trim) board(k, w + .4, h + .44, x, y - .22, z + .03, trim); return dark ? board(k, w, h, x, y, z + .07, pane) : k.pane(x, y + h / 2, z + .07, w, h); };
// rows of windows across a wall len wide. every: meters between them
export const panes = (k, len, y, floors, fh, { every = 3, w = 1.25, h = 1.7, z = 0, r, off = 0, ...o } = {}) => { const n = Math.max(1, Math.floor((len - .8) / every)); for (let f = 0; f < floors; f++) for (let i = 0; i < n; i++) win(k, (i - (n - 1) / 2) * every + off, y + f * fh, z, w, h, { ...o, dark: r ? r() < .45 : (i * 2 + f * 3) % 5 > 2 }); return k; };
export const awning = (k, w, x, y, z, a, b = '#f4ead2', out = 1.7) => { const n = Math.max(2, Math.round(w / 1.2)), p = w / n; for (let i = 0; i < n; i++) { const u = x - w / 2 + i * p, c = i % 2 ? b : a; face(k, c, [u, y - .9, z + out], [u + p, y - .9, z + out], [u + p, y, z], [u, y, z]); face(k, c, [u, y - 1.25, z + out], [u + p, y - 1.25, z + out], [u + p, y - .9, z + out], [u, y - .9, z + out]); } return k; };
export const shopfront = (k, w, x, z, c, { trim = '#fbf7ec', lit = 1, b, y = .1 } = {}) => { board(k, w, 3.1, x, y, z + .04, trim); const g = (w - 1.9) / 2; for (const s of [-1, 1]) { const X = x + s * (g / 2 + .8); lit ? k.pane(X, y + 1.7, z + .1, g, 2) : board(k, g, 2, X, y + .7, z + .1, '#7d9cab'); } board(k, 1.1, 2.4, x, y, z + .1, c); return awning(k, w + .2, x, y + 3.7, z, c, b); };
export const bench = (k, x, z, ry = 0, y = .05, c = '#9a7048') => k.at(x, y, z, ry, q => q.box(2.6, .14, .8, 0, .5, 0, c).box(2.6, .6, .12, 0, .7, -.4, c).box(2, .5, .4, 0, 0, 0, '#3b3f45'));
export const beam = (k, a, b, t, c) => { const p = new T.Vector3(...a), y = new T.Vector3(...b).sub(p), l = y.length(); y.normalize(); const x = new T.Vector3(0, 0, 1).cross(y); if (x.lengthSq() < 1e-6) x.set(1, 0, 0); x.normalize(); return k.add(new T.BoxGeometry(t, l, t).translate(0, l / 2, 0).applyMatrix4(new T.Matrix4().makeBasis(x, y, new T.Vector3().crossVectors(x, y))), ...a, c); };
export const path = (k, x0, z0, x1, z1, w = 2.6, y = .06, c = '#e2d5b6') => { const l = Math.hypot(x1 - x0, z1 - z0), a = (z1 - z0) / l * w / 2, b = -(x1 - x0) / l * w / 2; return face(k, c, [x0 + a, y, z0 + b], [x0 - a, y, z0 - b], [x1 - a, y, z1 - b], [x1 + a, y, z1 + b]); };
export const person = (coat, hat, skin = '#d9a57e') => solid(k => { k.box(.4, .75, .28, 0, 0, 0, '#3f4a50').taper(.62, .42, .85, .44, .3, 0, .7, 0, coat).ball(.24, 0, 1.74, 0, skin, 0); if (hat) k.add(new T.ConeGeometry(.42, .34, 6), 0, 2, 0, hat); });
export const sail = (hull = '#ffffff', cloth = '#fbf7ec', stripe) => solid(k => { k.slab([[-3.4, 1.1], [3.8, 1.3], [2.8, 0], [-3, 0]], 2, 0, 0, 0, hull, .08).box(2.2, .7, 1.2, -1, 1.1, 0, '#e9dcc3').cyl(.07, .08, 8.4, .4, 1.1, 0, '#8a7258', 5); face(k, cloth, [.3, 2, .05], [-2.9, 2.1, .05], [.3, 9.2, .05]); face(k, cloth, [.3, 9.2, 0], [-2.9, 2.1, 0], [.3, 2, 0]); face(k, stripe || cloth, [.6, 2, .05], [.6, 8.6, .05], [3.4, 1.7, .05]); face(k, stripe || cloth, [3.4, 1.7, 0], [.6, 8.6, 0], [.6, 2, 0]); });
export const launch = (hull = '#ffffff', cabin = '#fbf7ec', roof = '#2f5d7a', s = 1) => solid(k => k.slab([[-4 * s, 1.4 * s], [4.4 * s, 1.7 * s], [3.2 * s, 0], [-3.8 * s, 0]], 2.8 * s, 0, 0, 0, hull, .1).box(3.4 * s, 1.5 * s, 1.9 * s, -.8 * s, 1.4 * s, 0, cabin).box(3.8 * s, .2, 2.2 * s, -.8 * s, 2.9 * s, 0, roof));

// a building whose front looks to the side that has its street: f(k, wide, deep, seen, eyes) draws the front to +z. seen: does the camera see the front? eyes: the two sides it does see
const TURN = { s: [0, 'se'], e: [Q, 'sw'], n: [PI, 'nw'], w: [-Q, 'en'], back: [0, 'se'] };
export const turned = (k, w, d, side, f) => { const [t, eyes] = TURN[side]; return k.at(0, 0, 0, t, q => f(q, t % PI ? d : w, t % PI ? w : d, side !== 'n' && side !== 'w', eyes)); };

// ---------- shapes of land ----------
export const loop = (pts, step = 7) => { const c = new T.CatmullRomCurve3(pts.map(([x, z]) => new T.Vector3(x, 0, z)), true, 'centripetal'); c.arcLengthDivisions = 1200; return c.getSpacedPoints(Math.max(8, Math.round(c.getLength() / step))).slice(0, -1).map(p => [p.x, p.z]); };
export const blob = (x, z, a, b, seed = 3, rag = .2, n = 16) => { const r = random(seed * 77 + 5); return loop(Array.from({ length: n }, (_, i) => { const t = i / n * PI * 2, w = 1 - rag / 2 + r() * rag; return [x + Math.cos(t) * a * w, z + Math.sin(t) * b * w]; }), 5); };
// a line moved sideways by d, for the banks of a river. d may be a number or a function of the meters along the line
export const beside = (lane, d, from = 0, to = lane.len, step = 7) => { const n = Math.max(2, Math.round((to - from) / step)); return Array.from({ length: n + 1 }, (_, i) => { const u = from + (to - from) * i / n; return lane.at(u, typeof d === 'function' ? d(u) : d).slice(0, 2); }); };
export const nearLine = (P, x, z) => { let d = 1e9; for (let i = 0; i < P.length; i++) { const a = P[i][0] - x, b = P[i][1] - z, q = a * a + b * b; if (q < d) d = q; } return Math.sqrt(d); };
// streets on two lines, for the part of a town that a surveyor laid out. xs and zs: where they run. turn: the angle of the whole part around its first corner
export const grid = (name, d, xs, zs, w = 9, { turn = 0, at = [xs[0], zs[0]], skip = [] } = {}) => { const C = Math.cos(turn), S = Math.sin(turn), P = (x, z) => [at[0] + (x - at[0]) * C + (z - at[1]) * S, at[1] - (x - at[0]) * S + (z - at[1]) * C], W = i => Array.isArray(w) ? w[i] : w, line = (a, b) => [a, [(a[0] * 2 + b[0]) / 3, (a[1] * 2 + b[1]) / 3], [(a[0] + b[0] * 2) / 3, (a[1] + b[1] * 2) / 3], b];
  return [...zs.map((z, i) => [name + 'z' + i, d, W(0), line(P(xs[0], z), P(xs.at(-1), z))]), ...xs.map((x, i) => [name + 'x' + i, d, W(1), line(P(x, zs[0]), P(x, zs.at(-1)))])].filter(s => !skip.includes(s[0].slice(name.length))); };

// ---------- the plan: lots, places and what may be how high ----------
export function survey(N, LAND, turn = 0) { // turn: the same as in the city, see eyeAt in models.js
  const ex = eyeAt(turn).x / Math.hypot(EYE.x, EYE.z), ez = eyeAt(turn).z / Math.hypot(EYE.x, EYE.z);
  const G = grounds(N, LAND), P = { G }; let homes = [], turned = new Map();
  P.box = (x, z, w, d, ry = 0) => { if (globalThis.LOOSE && !G.free(x, z, w, d, ry)) console.log('NOT FREE', [x, z, w, d].map(Math.round).join()); return G.take(x, z, w, d, ry); };
  P.lots = list => { const l = list.map(s => s.map(a => G.lot(...a))); homes = l.flat().map(([x, z, ry = 0]) => [x - 14.8 * Math.cos(ry), z + 14.8 * Math.sin(ry), ry]); return l; };
  P.rent = (list, o = {}) => list.map(([n, p, q]) => G.on(n, p, 46, 34, { reach: 120, ...o, ...q }));
  P.on = (n, p, w, d, o = {}) => G.on(n, p, w, d, { reach: 120, ...o });
  P.wet = (x, z) => !LAND.some(l => inside(l, x, z));
  // how high something may be here before it hides more than the first floors of a hotel
  P.sight = (x, z, at = homes, low = 16.4) => { let l = turned.get(at); if (!l || l.length !== at.length) turned.set(at, l = at.map(([a, b, ry]) => [a, b, Math.cos(ry), Math.sin(ry)])); for (let s = 0; s <= 150; s += 5) { const X = x - s * ex, Z = z - s * ez; for (const [a, b, c, t] of l) { const u = X - a, v = Z - b; if (Math.abs(u * c - v * t) < 22.5 && Math.abs(u * t + v * c) < 17.5) return low + Math.max(0, s - 5) * LOOK; } } return 200; };
  // the same for rental lots, P.high(x, z, w, d, ry, RENT, 4): they lie flat until something is built, so little may stand before them
  P.high = (x, z, w, d, ry = 0, at, low) => { let m = 200; const C = Math.cos(ry), S = Math.sin(ry); for (const i of [-1, 0, 1]) for (const j of [-1, 0, 1]) m = Math.min(m, P.sight(x + i * w / 2 * C + j * d / 2 * S, z - i * w / 2 * S + j * d / 2 * C, at, low)); return m; };
  // what the street view asks of a plan. far: roads that run on out of the city, whose traffic turns back at these x or z
  P.plan = (lots, rentals, big, view, { far = {}, small = 110 } = {}) => { const lane = (r, o = 0) => { const [a, b] = far[r.name] || [0, r.len]; return { d: r.d, len: b - a, at: (u, v) => r.at(a + u, v + o) }; }, big_ = N.all.filter(r => r.len > small && r.w > 7.5 && !r.o.quiet); return { lots, hq: [0, 0, 0], view, roads: big_.map(r => lane(r)), walks: big_.flatMap(r => [lane(r, r.w / 2 + 2.4), lane(r, -r.w / 2 - 2.4)]), rentals, big }; };
  return P;
}
export const tag = (p, h) => [p[0], p[1], h];
export const tags = (RENT, BIG, built, rest) => ({ ...rest, big: tag(BIG, 8), ...Object.fromEntries(RENT.map((p, i) => ['rent' + i, tag(p, i < built ? 16 : 6)])) });

// ---------- water that moves ----------
const NOISE = 'float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }\nfloat soft(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }\n';
export function waterMat({ color = '#2f93b5', pale = '#ffffff', glint = .3, stretch = [.34, .09] } = {}) {
  const u = { time: { value: 0 }, ice: { value: 0 }, pale: { value: new T.Color(pale) }, glint: { value: glint } }, m = new T.MeshStandardMaterial({ color, roughness: .4 }); m.customProgramCacheKey = () => 'parts-water';
  m.onBeforeCompile = s => { Object.assign(s.uniforms, u); s.uniforms.stretch = { value: new T.Vector2(...stretch) }; s.vertexShader = 'varying vec2 vAt;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvAt = (modelMatrix * vec4(position, 1.)).xz;');
    s.fragmentShader = 'varying vec2 vAt; uniform float time, ice, glint; uniform vec3 pale; uniform vec2 stretch;\n' + NOISE + s.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nvec2 q = vec2(vAt.x + vAt.y, vAt.y - vAt.x) * .7071; float a = soft(q * vec2(.03, .011) + time * .02), b = soft(q * stretch + vec2(a * 3., time * .1));\ndiffuseColor.rgb *= .9 + .2 * a; diffuseColor.rgb = mix(diffuseColor.rgb, pale, step(.8, b) * step(.46, a) * glint);\nif (ice > 0.) { float f = soft(q * .03 + 5.) * .7 + soft(q * .11) * .3, g = smoothstep(1. - ice, 1.08 - ice, f); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(.8, .88, .93) * (.93 + .1 * soft(q * .4)), g); }'); };
  m.userData.u = u; return m;
}

// ---------- the city itself ----------
export function works({ town, scene, bag, calm }, { N, LAND, P, seed = 41, cell = 150, height = () => 0 }) {
  const { G } = P, taken = G.taken.length, B = bag(cell), r = random(seed), kept = {}, group = new T.Group(), W = { B, r, G, group, town, at: height }, tints = [], waters = [], lit = [], glows = [], steps = [], onlys = [], hills = [], woods = []; scene.add(group);
  const still = m => { m.receiveShadow = true; town.add(m); return m; }, four = c => Array.isArray(c) ? c : [c, c, c, c];
  W.still = still; W.put = (id, x, z, ry = 0, y = .02, s = 1) => B.add(kept[id] = kept[id] || (typeof id === 'string' ? make(id) : id), x, z, ry, y, s); W.kit = (f, x = 0, z = 0, ry = 0, y = 0) => B.kit(f, x, z, ry, y);
  W.on = (p, f, y = .02) => B.kit(f, p[0], p[1], p[2] || 0, y); // draw at a place the survey found
  W.tint = (m, c) => { tints.push([m, four(c)]); return m; };
  W.step = f => steps.push(f);

  // ---------- land and water ----------
  W.water = (y = -2.6, colors = '#2f93b5', o = {}) => { const m = still(new T.Mesh(new T.PlaneGeometry(4200, 4200).rotateX(-Q).translate(0, y, 0), waterMat(o))); waters.push([m.material, four(colors), o]); return m; };
  W.lay = (pts, y, c) => { const m = still(new T.Mesh(flat(pts, y), matte(four(c)[2]))); return Array.isArray(c) ? W.tint(m, c) : m; };
  // bands along a shore. prof: [meters out from the edge, height, color]. Closed shapes go outward by themselves; for a line, out is on its left
  W.shore = (pts, prof, { open = 0, fade = 0, dry } = {}) => { let area = 0; if (!open) pts.forEach((p, i) => { const q = pts[(i + 1) % pts.length]; area += p[0] * q[1] - q[0] * p[1]; }); const w = area < 0 ? -1 : 1, n = pts.length, nrm = pts.map((p, i) => { const a = open ? pts[Math.max(0, i - 1)] : pts[(i + n - 1) % n], b = open ? pts[Math.min(n - 1, i + 1)] : pts[(i + 1) % n], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[1] - a[1]) / l * w, -(b[0] - a[0]) / l * w]; });
    const pos = [], col = [], c = new T.Color(); for (let i = 0; i < (open ? n - 1 : n); i++) { const j = (i + 1) % n; if (dry && (dry(...pts[i]) || dry(...pts[j]))) continue; for (let m = 0; m < prof.length - 1; m++) { const V = (k, e) => { const [d, y] = prof[e]; return [pts[k][0] + nrm[k][0] * d, y, pts[k][1] + nrm[k][1] * d]; }, q = [V(i, m), V(i, m + 1), V(j, m + 1), V(j, m)], order = w < 0 || open ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]; for (const o of order) { pos.push(...q[o]); const e = o === 1 || o === 2 ? m + 1 : m; c.set(prof[fade ? e : m][2]); col.push(c.r, c.g, c.b, ...fade ? [prof[e][3] ?? 1] : []); } } }
    if (!pos.length) return null; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, fade ? 4 : 3)); g.computeVertexNormals(); return still(new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .95, side: T.DoubleSide, transparent: !!fade, depthWrite: !fade }))); };
  // hills: only drawn where the land rises. f(x, z) is its height, tint(season, x, z, height, steep) its color
  W.hills = (f, tint, { x0 = -900, x1 = 900, z0 = -800, z1 = 760, step = 16, parts = 6 } = {}) => { const nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step), H = new Float32Array((nx + 1) * (nz + 1)); for (let i = 0; i <= nx; i++) for (let j = 0; j <= nz; j++) H[i * (nz + 1) + j] = f(x0 + i * step, z0 + j * step); const V = (i, j) => [x0 + i * step, H[i * (nz + 1) + j] - .14, z0 + j * step], c = new T.Color();
    for (let a = 0; a < parts; a++) for (let b = 0; b < parts; b++) { const pos = [], looks = [[], [], [], []], tri = (p, q, s) => { if (Math.max(p[1], q[1], s[1]) < -.1 || Math.min(p[1], q[1], s[1]) < -50) return; const x = (p[0] + q[0] + s[0]) / 3, z = (p[2] + q[2] + s[2]) / 3, h = (p[1] + q[1] + s[1]) / 3, steep = (Math.max(p[1], q[1], s[1]) - Math.min(p[1], q[1], s[1])) / step, k = .95 + .05 * rough(x * 3, z * 3); pos.push(...p, ...q, ...s); looks.forEach((l, n) => { c.set(tint(n, x, z, h, steep)); for (let i = 0; i < 3; i++) l.push(c.r * k, c.g * k, c.b * k); }); };
      for (let i = Math.floor(nx * a / parts); i < Math.floor(nx * (a + 1) / parts); i++) for (let j = Math.floor(nz * b / parts); j < Math.floor(nz * (b + 1) / parts); j++) { const p = V(i, j), q = V(i, j + 1), s = V(i + 1, j + 1), t = V(i + 1, j); tri(p, q, s); tri(p, s, t); }
      if (!pos.length) continue; const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.computeVertexNormals(); const dress = looks.map(l => new T.Float32BufferAttribute(l, 3)); g.setAttribute('color', dress[0]); const m = still(new T.Mesh(g, new T.MeshStandardMaterial({ vertexColors: true, roughness: .96 }))); m.castShadow = true; m.userData.dress = dress; hills.push(m); }
    const h = (i, j) => H[clamp(i, 0, nx) * (nz + 1) + clamp(j, 0, nz)]; W.at = (x, z) => { const a = (x - x0) / step, b = (z - z0) / step, i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, p = h(i, j), s = h(i + 1, j + 1), y = v >= u ? p + v * (h(i, j + 1) - p) + u * (s - h(i, j + 1)) : p + u * (h(i + 1, j) - p) + v * (s - h(i + 1, j)); return Math.max(0, y - .14); }; };

  // ---------- streets, and a bridge wherever one crosses water ----------
  W.roads = ({ over, deck = -.3, extra = 6, far = 640, ...look } = {}) => { const drawn = drawRoads(town, N, look); W.curb = drawn.curb; W.bridges = [];
    for (const s of N.all) { let a = null; for (let u = 0; u <= s.len; u += 1.5) { const p = s.at(u, 0), wet = P.wet(p[0], p[1]); if (wet && a === null) a = u; if ((!wet || u + 1.5 > s.len) && a !== null) { const [x, z, t] = s.at((a + u) / 2, 0), n = u - a; if (n > 3 && Math.abs(x) < far && Math.abs(z) < far) { W.bridges.push([x, z, t, n, s]); B.kit((over || ((l, w) => bridge(l, w, { road: look.road })))(n + extra, s.w + 8.4, s, n), x, z, t, deck); } a = null; } } } return drawn; };
  W.ribbon = (lane, a, b, y, c, from = 0, to = lane.len) => { const p = [], K = { tri: (u, v, w) => { const up = (v[1] - u[1]) * (w[0] - u[0]) - (v[0] - u[0]) * (w[1] - u[1]) > 0; for (const q of up ? [u, v, w] : [u, w, v]) p.push(q[0], q[2], q[1]); } }; strip(K, { ...lane, w: 0 }, a, b, y, from, to); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.computeVertexNormals(); const m = still(new T.Mesh(g, matte(four(c)[2]))); return Array.isArray(c) ? W.tint(m, c) : m; };

  // ---------- buildings along the streets ----------
  // zone(x, z, street, side) gives { make, wide, deep, tall, look, rows, yard, space, set, gap } or null. make(k, random, wide, deep, floors, look, street) draws one; street is the
  // side of it that looks at its street: 's' and 'e' are the two the camera sees
  W.rows = (zone, rows = 1) => { for (let row = 0; row < rows; row++) for (const s of N.all) for (const e of [-1, 1]) for (let u = 3; u < s.len - 3;) {
    const [px, pz] = s.at(u, 0), o = zone(px, pz, s, e); if (!o || row >= (o.rows || 1)) { u += 6; continue; } const w = (o.wide || 12) * (o.even ? 1 : .8 + r() * .45), d = (o.deep || 11) * (o.even ? 1 : .88 + r() * .22), set = s.w / 2 + 4.4 + (o.set ?? .5) + row * (o.deep * 1.08 + (o.yard ?? 7)) + d / 2, [x, z, t] = s.at(Math.min(s.len - .1, u + w / 2), e * set);
    if (!G.free(x, z, w, d, t, { gap: o.gap ?? .3, dry: o.dry ?? 2 })) { u += 2.5; continue; } G.take(x, z, w, d, t); u += w + (o.space ?? .6); W.stand(o, x, z, w, d, t, e, row); } };
  W.stand = (o, x, z, w, d, t, e = 1, row = 0) => { const n = Math.round(t / Q), ry = t - n * Q; if (n % 2) [w, d] = [d, w]; const nx = -e * Math.sin(t), nz = -e * Math.cos(t), zz = nx * Math.sin(ry) + nz * Math.cos(ry), xx = nx * Math.cos(ry) - nz * Math.sin(ry), way = Math.abs(zz) > Math.abs(xx) ? zz > 0 ? 's' : 'n' : xx > 0 ? 'e' : 'w', top = P.high(x, z, w, d, ry), tall = Math.min(o.tall || 3, Math.max(1, (top - 2.5) / (o.floor || 3.2))), sd = 1 + Math.floor(r() * 99999); B.kit(k => (o.make || house)(k, random(sd), w, d, tall, o.look, row ? 'back' : way), x, z, ry, .02 + Math.max(0, W.at(x, z))); };
  // one building of a kind at the nearest free place on a street, or none if it is full
  W.one = (o, name, uv, w, d, q = {}) => { const p = G.maybe(name, uv, w, d, { reach: 60, ...q }); if (p) { const n = Math.round(p[2] / Q); W.stand(o, p[0], p[1], w, d, p[2], -1); } return p; };
  // fills yards and corners: tries places at random inside a box, and draws f where there is room
  W.fill = (n, [x0, z0, x1, z1], w, d, f, { gap = .6, road = 5.4, when, dry = 2, turn } = {}) => { let got = 0; for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), ry = turn === undefined ? 0 : typeof turn === 'function' ? turn(x, z) : turn; if (when && !when(x, z) || !G.free(x, z, w, d, ry, { gap, road, dry })) continue; G.take(x, z, w, d, ry); f(x, z, ry, i); got++; } return got; };

  // ---------- lots that wait: rentals, and the one big site ----------
  W.lot = (p, w, d, name, { ground = '#d3b98a', post = '#5b7f96', bg = '#24568a' } = {}) => B.kit(k => { k.box(w, .12, d, 0, 0, 0, ground); for (const z of [-d / 2 + .4, d / 2 - .4]) { k.box(w, .14, .14, 0, .9, z, post); for (let i = 0; i <= Math.round(w / 5); i++) k.box(.3, 1.2, .3, -w / 2 + .3 + i * (w - .6) / Math.round(w / 5), 0, z, post); } for (const x of [-w / 2 + .4, w / 2 - .4]) { k.box(.14, .14, d, x, .9, 0, post); for (let i = 0; i <= Math.round(d / 5); i++) k.box(.3, 1.2, .3, x, 0, -d / 2 + .3 + i * (d - .6) / Math.round(d / 5), post); } for (let i = 0; i < w * d / 130; i++) k.bush((r() - .5) * (w - 6), (r() - .5) * (d - 6), .4 + r() * .5, .1); k.box(.4, 4, .4, -4, 0, d / 2 - 3, '#5b3a24').box(.4, 4, .4, 4, 0, d / 2 - 3, '#5b3a24').box(11, 3.4, .3, 0, 2.4, d / 2 - 3, '#ffffff').sign(name, 10.4, 2.8, bg, '#ffffff', 0, 4.1, d / 2 - 2.8); }, ...p, .03);
  W.lots = (RENT, built, BIG, look) => { RENT.slice(built).forEach(p => W.lot(p, 46, 34, 'TO BUILD', look)); W.lot(BIG, 100, 84, 'BIG SITE', look); };

  // ---------- trees: every kind has a shape and colors for each season ----------
  // white parts of a shape take the color of the copy, all others keep their own
  const dye = new T.MeshStandardMaterial({ vertexColors: true, roughness: .85 }); dye.onBeforeCompile = s => { s.vertexShader = s.vertexShader.replace('#include <color_vertex>', '#include <color_vertex>\n#ifdef USE_INSTANCING_COLOR\nvColor.rgb = mix(color.rgb, color.rgb * instanceColor.rgb, step(.2, color.r) * step(abs(color.r - color.b), .004));\n#endif'); }; dye.customProgramCacheKey = () => 'parts-dye'; W.dye = dye;
  const kinds = {}; W.kind = (name, shapes, tones, size = 4) => { kinds[name] = { shapes: four(shapes), tones: Array.isArray(tones[0]) ? tones : [tones, tones, tones, tones], list: [], size }; };
  W.tree = (name, x, z, s = 1, tone) => { kinds[name].list.push([x, W.at(x, z), z, s, r() * 6, tone ?? Math.floor(r() * 97)]); };
  // along the pavements: name may be a function of (x, z, street) that gives a kind or nothing
  W.avenue = (name, { step = 11, s = .85, off = 1.5, start = 9, when, from = 0 } = {}) => { for (const q of N.all) for (const e of [-1, 1]) for (let u = start + (e > 0 ? step / 2 : 0); u < q.len - 6; u += step) { const [x, z] = q.at(u, e * (q.w / 2 + off)), k = typeof name === 'function' ? name(x, z, q, e) : name; if (!k || when && !when(x, z, q, e) || N.clear(x, z) < 1.3 || P.wet(x, z) || N.joints.some(j => Math.hypot(j.at[0] - x, j.at[1] - z) < q.w / 2 + 8)) continue; if (lampAt.some(([a, b]) => Math.abs(a - x) + Math.abs(b - z) < 3)) continue; W.tree(k, x, z, s * (.9 + r() * .2)); } };
  // here and there. pick(x, z) gives a kind, a size, or nothing
  W.scatter = (n, [x0, z0, x1, z1], pick, { room = 4, road = 6.5, dry = 3, take = 1 } = {}) => { for (let i = 0; i < n; i++) { const x = x0 + r() * (x1 - x0), z = z0 + r() * (z1 - z0), k = pick(x, z); if (!k) continue; const [name, s = 1] = Array.isArray(k) ? k : [k]; if (!G.free(x, z, room, room, 0, { road, dry })) continue; W.tree(name, x, z, s * (.8 + r() * .45)); if (take) G.take(x, z, room, room); } };
  W.dyed = (shape, list, colors) => { const m = new T.InstancedMesh(shape, dye, list.length), O = new T.Object3D(), c = new T.Color(); list.forEach(([x, y, z, s = 1, a = 0], i) => { O.position.set(x, y, z); O.rotation.set(0, a, 0); O.scale.setScalar(s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); m.setColorAt(i, c.set(colors[i % colors.length])); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); town.add(m); return m; };
  const plant = () => { const O = new T.Object3D(), c = new T.Color(); for (const k in kinds) { const { shapes, tones, list } = kinds[k], cells = new Map(); for (const a of list) { const q = Math.floor(a[0] / 180) + ',' + Math.floor(a[2] / 180); if (!cells.has(q)) cells.set(q, []); cells.get(q).push(a); }
    for (const l of cells.values()) { const m = new T.InstancedMesh(shapes[2], dye, l.length); l.forEach(([x, y, z, s, a], i) => { O.position.set(x, y, z); O.rotation.set(0, a, 0); O.scale.set(s, s * (.93 + i % 5 * .05), s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); m.setColorAt(i, c.set('#fff')); }); const A = m.instanceColor.constructor, dress = tones.map(t => { const v = new Float32Array(l.length * 3); l.forEach((a, i) => c.set(t[a[5] % t.length]).toArray(v, i * 3)); return new A(v, 3); }); m.castShadow = m.receiveShadow = true; m.computeBoundingSphere(); town.add(m); woods.push([m, shapes, dress]); } } };

  // ---------- lamps and light ----------
  const lampAt = []; W.lampAt = lampAt;
  W.lamps = (f, { step = 24, color = '#ffc98a', reach = 9, off = 1.5, when, turn } = {}) => { const k = new Kit(); f(k); const model = k.done('post'); for (const q of N.all) for (const e of [-1, 1]) for (let u = 10 + (e > 0 ? step / 2 : 0); u < q.len - 6; u += step) { const [x, z, t] = q.at(u, e * (q.w / 2 + off)); if (N.clear(x, z) < 1.1 || P.wet(x, z) || Math.abs(x) > 640 || Math.abs(z) > 560 || when && !when(x, z, q, e)) continue; const n = Math.round(t / Q), ry = turn ? t + (e > 0 ? PI : 0) : 0; B.add(model, x, z, ry, .02); lampAt.push([x, z]); lit.push([x, z, reach, color]); } };
  W.light = (...list) => lit.push(...list); // [x, z, how far, color, height]
  W.glow = (shape, night = 1.2, day = 0) => { const m = neon(town, shape, day); glows.push([m, night, day]); return m; };
  // something that stands there in one season only
  W.only = (season, f) => { const m = new T.Mesh(solid(f), dye); m.castShadow = m.receiveShadow = true; town.add(m); onlys.push([m, [].concat(season)]); return m; };

  // ---------- what moves ----------
  // copies of a shape that follow a line and turn back at its ends, or go round for ever. bob: how much they rock
  W.fleet = (shape, lane, n, { speed = 5, y = 0, off = 0, colors, ring = 0, bob = 0, size = 1, when, lead = 0 } = {}) => { const m = crowd(group, shape, n, { material: dye, colors }), L = lane.len; steps.push((t, look) => { const on = !when || when(look); for (let i = 0; i < n; i++) { let d = (i * L * (ring ? 1 : 2) / n + lead + t * speed * (1 + (i * 7 % 5) * .03)) % (L * (ring ? 1 : 2)), back = !ring && d > L; if (back) d = L * 2 - d; const [x, z, a] = lane.at(clamp(d, .1, L - .1), back ? -off : off), s = ring === 2 ? 1 : Math.min(1, d / 8, (L - d) / 8); m.set(i, x, y + (bob && t ? Math.sin(t * 1.3 + i * 2) * bob : 0), z, a + (back ? PI : 0), on ? size * Math.max(.01, s) : 0, bob && t ? Math.sin(t * 1.1 + i) * bob * .3 : 0); } m.flush(); }); return m; };
  W.smoke = (list, { color = '#eef0f2', opacity = .6, rise = 17, size = 1.4, when } = {}) => { const n = list.length * 8, m = crowd(group, solid(k => k.ball(1, 0, 0, 0, '#ffffff', 1)), n, { material: new T.MeshStandardMaterial({ color, transparent: true, opacity, depthWrite: false }) }); steps.push((t, look) => { const on = !when || when(look); for (let i = 0; i < n; i++) { const p = list[i % list.length], w = (Math.floor(i / list.length) / 8 + t * .05) % 1; m.set(i, p[0] + w * 7 + Math.sin(w * 6 + i) * .7, p[1] + w * rise, p[2] - w * 2, i, on ? size * (p[3] || 1) * (.6 + w * 1.8) * Math.min(1, (1 - w) * 3, w * 12) : 0); } m.flush(); }); return m; };

  // ---------- the end: everything the street view asks for ----------
  W.done = ({ rides, walker, mood, move, curb } = {}) => { plant(); B.done(); G.taken.length = taken; const wash = pools(town, lit, .36), look = { season: 2, night: false, snow: false, calm };
    const step = (t, dt, x, z, busy) => { for (const [m] of waters) m.userData.u.time.value = t % 4000; for (const f of steps) f(t, look, dt, x, z, busy); if (move) move(t, dt, x, z, busy, look); };
    return { group, curb: curb || W.curb, rides, walker, move: step, mood(m) { Object.assign(look, m); const q = m.season, on = m.night; for (const h of hills) h.geometry.setAttribute('color', h.userData.dress[q]); for (const [g, c] of tints) g.material.color.set(c[q]); for (const [m_, shapes, dress] of woods) { m_.geometry = shapes[q]; m_.instanceColor = dress[q]; m_.instanceColor.needsUpdate = true; } for (const [m_, on_] of onlys) m_.visible = on_.includes(q); for (const [w, c, o] of waters) { w.color.set(c[q]); if (on) w.color.multiplyScalar(o.night ?? .8); w.userData.u.ice.value = o.ice ? o.ice[q] : 0; w.userData.u.glint.value = (o.glint ?? .3) * (on ? .5 : 1); } for (const [g, n, d] of glows) g.power(on ? n : d); wash.visible = on; if (mood) mood(look); step(0, 0, 0, 0, [1, 1, 1]); } }; };
  return W;
}
// shapes of trees whose crown takes the season's color. Few triangles, because there are many
export const LEAF = {
  round: solid(k => { k.add(new T.CylinderGeometry(.22, .44, 3, 4, 1, true), 0, 1.5, 0, '#8d7566'); for (const [r, x, y, z, c] of [[2.1, 0, 4.6, -.2, '#e9e9e9'], [1.7, 1.4, 4.1, .7, '#f4f4f4'], [1.6, -1.3, 4.2, .6, '#ffffff'], [1.4, .2, 6.1, -.3, '#ffffff']]) k.ball(r, x, y, z, c, 0); }),
  small: solid(k => { k.add(new T.CylinderGeometry(.16, .3, 2.6, 4, 1, true), 0, 1.3, 0, '#7f6a55'); k.ball(1.7, 0, 3.7, 0, '#f0f0f0', 0).ball(1.15, .5, 4.9, -.2, '#ffffff', 0); }),
  tall: solid(k => { k.add(new T.CylinderGeometry(.16, .34, 3, 4, 1, true), 0, 1.5, 0, '#8d7566'); k.add(new T.IcosahedronGeometry(1, 1).scale(1.35, 4.2, 1.35), 0, 6.2, 0, '#ffffff', .72); }),
  bare: solid(k => { k.cyl(.2, .4, 3.4, 0, 0, 0, '#7f6a5c', 4); for (let i = 0; i < 7; i++) k.at(0, 2.4 + i % 3 * .6, 0, i * .95, q => q.add(new T.ConeGeometry(.17, 3.6, 3, 1, true).translate(0, 1.7, 0).rotateZ(-.42 - i % 3 * .24), 0, 0, 0, '#7f6a5c')); }),
  fir: solid(k => { k.add(new T.CylinderGeometry(.2, .3, 1.4, 4, 1, true), 0, .7, 0, '#6b4a30'); for (let i = 0; i < 3; i++) k.add(new T.ConeGeometry(2.2 - i * .55, 3, 7, 1, true), 0, 2.6 + i * 1.75, 0, i % 2 ? '#ffffff' : '#ededed', .72); }),
  spire: solid(k => { k.add(new T.CylinderGeometry(.16, .24, 1.2, 4, 1, true), 0, .6, 0, '#5d4431'); for (let i = 0; i < 4; i++) k.add(new T.ConeGeometry(1.5 - i * .3, 3, 6, 1, true), 0, 2.4 + i * 1.9, 0, i % 2 ? '#ffffff' : '#ececec', .72); }),
  cypress: solid(k => { k.cyl(.14, .18, .7, 0, 0, 0, '#6b4a30', 4).add(new T.IcosahedronGeometry(1, 1).scale(.78, 3.5, .78), 0, 3.8, 0, '#ffffff', .66); })
};
