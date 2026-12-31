// What every city file in models/cities is built with. Packed into street3d.js, which the city files load it from, so three.js ships once.
import { Group, Mesh, InstancedMesh, Points, PointsMaterial, LineSegments, LineBasicMaterial, Object3D, Color, Vector2, Vector3, Matrix4, BufferGeometry, BufferAttribute, Float32BufferAttribute, MeshStandardMaterial, MeshBasicMaterial, Shape, Path, ShapeGeometry, ExtrudeGeometry, BoxGeometry, CylinderGeometry, ConeGeometry, SphereGeometry, IcosahedronGeometry, PlaneGeometry, CircleGeometry, RingGeometry, TorusGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, DoubleSide, AdditiveBlending, WebGLRenderer, Scene, OrthographicCamera, HemisphereLight, DirectionalLight, NeutralToneMapping, PCFSoftShadowMap } from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
import { Kit, make, mats, front, wholeShadow, faceCamera, dress, drop, setNight, nightNow, setFont, EYE, VIEW, eyeAt, markOf } from './models.js';

export const T = { Group, Mesh, InstancedMesh, Points, PointsMaterial, LineSegments, LineBasicMaterial, Object3D, Color, Vector2, Vector3, Matrix4, BufferGeometry, BufferAttribute, Float32BufferAttribute, MeshStandardMaterial, MeshBasicMaterial, Shape, Path, ShapeGeometry, ExtrudeGeometry, BoxGeometry, CylinderGeometry, ConeGeometry, SphereGeometry, IcosahedronGeometry, PlaneGeometry, CircleGeometry, RingGeometry, TorusGeometry, LatheGeometry, TubeGeometry, CatmullRomCurve3, DoubleSide, AdditiveBlending, WebGLRenderer, Scene, OrthographicCamera, HemisphereLight, DirectionalLight, NeutralToneMapping, PCFSoftShadowMap };
export { Kit, make, mats, mergeGeometries, faceCamera, dress, drop, setNight, nightNow, setFont, EYE, VIEW, eyeAt, markOf };

// ---------- the ground plan every city shares ----------
export const COL = [-86, 0, 86], ROW = r => -128 + 51 * r, WEST = -184, CITY_COL = [2, 0, 1];
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x)), mix = (a, b, k) => a + (b - a) * k, ease = (a, b, x) => { const k = clamp((x - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
export const rough = (x, z) => Math.sin(x * .051 + z * .023) * Math.cos(z * .047 - x * .019) + .5 * Math.sin(x * .13 + 1.7) * Math.cos(z * .117);
export const random = (s = 9) => () => (s = s * 16807 % 2147483647) / 2147483647;

// ---------- shapes ----------
export const draw = (f, name = 'x') => { const k = new Kit(); f(k); return k.done(name); };
export const solid = f => draw(f).getObjectByName('body').geometry; // only the painted part, for spread() and crowd()
// Land in one mesh. tint(season, x, z, height, steep) gives a color for each triangle. parts splits it, so land off screen is skipped
// The defaults reach past the edge of the widest view
export function terrain({ x0 = -588, x1 = 504, z0 = -602, z1 = 546, step = 14, parts = 3, height, tint, skip }) {
  const g = new T.Group(), c = new T.Color(), meshes = [], nx = Math.round((x1 - x0) / step), nz = Math.round((z1 - z0) / step), P = (i, j) => { const x = x0 + i * step, z = z0 + j * step; return [x, height(x, z) - .12, z]; };
  for (let a = 0; a < parts; a++) for (let b = 0; b < parts; b++) {
    const pos = [], looks = [[], [], [], []]; const tri = (p, q, r) => { const x = (p[0] + q[0] + r[0]) / 3, z = (p[2] + q[2] + r[2]) / 3; if (skip && skip(x, z)) return; const h = (p[1] + q[1] + r[1]) / 3, steep = (Math.max(p[1], q[1], r[1]) - Math.min(p[1], q[1], r[1])) / step, k = .95 + .05 * rough(x * 3, z * 3); pos.push(...p, ...q, ...r); looks.forEach((l, s) => { c.set(tint(s, x, z, h, steep)); for (let i = 0; i < 3; i++) l.push(c.r * k, c.g * k, c.b * k); }); };
    for (let i = Math.floor(nx * a / parts); i < Math.floor(nx * (a + 1) / parts); i++) for (let j = Math.floor(nz * b / parts); j < Math.floor(nz * (b + 1) / parts); j++) { const p = P(i, j), q = P(i, j + 1), r = P(i + 1, j + 1), s = P(i + 1, j); tri(p, q, r); tri(p, r, s); }
    if (!pos.length) continue; const geo = new T.BufferGeometry(); geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); geo.computeVertexNormals(); const dress = looks.map(l => new T.Float32BufferAttribute(l, 3)); geo.setAttribute('color', dress[0]);
    const m = new T.Mesh(geo, new T.MeshStandardMaterial({ vertexColors: true, roughness: .96 })); m.receiveShadow = true; m.userData.dress = dress; g.add(m); meshes.push(m);
  }
  g.look = s => { for (const m of meshes) m.geometry.setAttribute('color', m.userData.dress[s]); }; return g;
}
// Collects models that stand still and merges them by area, so forty buildings cost a few draws. add() anything from make() or draw(), then call done() once
export function bag(town, cell = 190) {
  const lots = new Map(), O = new T.Object3D(), mid = new T.Vector3();
  return {
    add(model, x = 0, z = 0, ry = 0, y = .2, s = 1) { if (typeof model === 'string') model = make(model); O.position.set(x, y, z); O.rotation.set(0, ry, 0); O.scale.setScalar(s); O.updateMatrix();
      for (const m of model.children) { if (m.name === 'sign') { const c = new T.Mesh(m.geometry, m.material); c.name = 'sign'; c.applyMatrix4(O.matrix); c.receiveShadow = true; town.add(c); continue; } const g = m.geometry.clone().applyMatrix4(O.matrix); g.computeBoundingSphere(); mid.copy(g.boundingSphere.center); const k = [m.name, Math.floor(mid.x / cell), Math.floor(mid.z / cell)].join(); if (!lots.has(k)) lots.set(k, []); lots.get(k).push(g); } return this; },
    kit(f, x, z, ry, y, s) { return this.add(draw(k => { k.auto = 1; f(k); }), x, z, ry, y, s); },
    done() { for (const [k, list] of lots) { const name = k.split(',')[0], g = list.length > 1 ? mergeGeometries(list) : list[0]; if (name === 'lit') { const old = g.index.array.slice(), n = old.length / 6, r = random(n + 3), order = Array.from({ length: n }, (_, i) => i); for (let i = n - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } order.forEach((j, i) => g.index.array.set(old.subarray(j * 6, j * 6 + 6), i * 6)); } /* windows light up here and there, not house by house */ const m = new T.Mesh(g, mats[name]); m.name = name; m.castShadow = name === 'body' || name === 'lamps'; m.receiveShadow = name !== 'lit'; town.add(m); if (list.length > 1) for (const o of list) o.dispose(); } lots.clear(); }
  };
}
// Many copies of one shape that stand still: trees, vines, boats. list: [x, y, z, scale, turn, color]. shape: one geometry, or four, one for each season
export function spread(town, shape, list, { cell = 220, material = mats.body, shadow = true } = {}) {
  const turns = [...new Set(list.map(a => a[4] || 0))], flat = material.side === 0 && !material.transparent && !list.some(a => Array.isArray(a[3])), shapes = (Array.isArray(shape) ? shape : [shape]).map(g => flat && list.length ? front(g, turns.length > 6 ? null : turns.map(y => new T.Vector3(VIEW.x * Math.cos(y) - VIEW.z * Math.sin(y), VIEW.y, VIEW.x * Math.sin(y) + VIEW.z * Math.cos(y)))) : g), parts = new Map(), O = new T.Object3D(), c = new T.Color(), meshes = [];
  for (const a of list) { const k = Math.floor(a[0] / cell) + ',' + Math.floor(a[2] / cell); if (!parts.has(k)) parts.set(k, []); parts.get(k).push(a); }
  for (const p of parts.values()) { const m = new T.InstancedMesh(shapes[0], material, p.length); p.forEach(([x, y, z, s = 1, ry = 0, color], i) => { O.position.set(x, y, z); O.rotation.set(0, ry, 0); if (Array.isArray(s)) O.scale.set(...s); else O.scale.setScalar(s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); if (color) m.setColorAt(i, c.set(color)); }); m.castShadow = shadow; if (flat && shadow) wholeShadow(m); m.receiveShadow = true; m.computeBoundingSphere(); town.add(m); meshes.push(m); }
  return { meshes, look(s) { if (shapes.length > 1) for (const m of meshes) m.geometry = shapes[s]; }, show(on) { for (const m of meshes) m.visible = on; } };
}
// Copies that move. set(i, x, y, z, turn, scale, lean) every frame, then call flush()
export function crowd(group, shape, n, { material = mats.body, colors } = {}) {
  const m = new T.InstancedMesh(shape, material, n), O = new T.Object3D(); m.frustumCulled = false; O.rotation.order = 'YXZ'; group.add(m); if (colors) { const c = new T.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, c.set(colors[i % colors.length])); }
  m.set = (i, x, y, z, ry = 0, s = 1, rz = 0, rx = 0) => { const to = group.userData.move; if (to && y > -400) { const d = to(x, z); if (d) { x += d[0]; z += d[1]; } else y = -900; } O.position.set(x, y, z); O.rotation.set(rx, ry, rz); if (Array.isArray(s)) O.scale.set(...s); else O.scale.setScalar(s); O.updateMatrix(); m.setMatrixAt(i, O.matrix); }; m.flush = () => { m.instanceMatrix.needsUpdate = true; }; for (let i = 0; i < n; i++) m.set(i, 0, -500, 0, 0, 0); return m;
}
// Rain, petals, leaves or snow around the spot the camera looks at. fall(dt, x, z) every frame
export function drift(group, { n = 220, color = '#ffffff', size = 3, speed = 8, wind = 0, opacity = .9, high = 130 } = {}) {
  const r = random(5), g = new T.BufferGeometry(), a = new Float32Array(n * 3); for (let i = 0; i < n; i++) a.set([(r() - .5) * 300, r() * high, (r() - .5) * 300], i * 3); g.setAttribute('position', new T.BufferAttribute(a, 3)); const p = new T.Points(g, new T.PointsMaterial({ color, size, sizeAttenuation: false, transparent: true, opacity, depthWrite: false })); p.frustumCulled = false; group.add(p);
  p.fall = (dt, x, z) => { if (!p.visible) return; p.position.set(x, 0, z); const q = g.attributes.position; for (let i = 0; i < n; i++) { let y = q.getY(i) - dt * speed * (.8 + i % 5 * .1), X = q.getX(i) + dt * wind; if (y < 0) y += high; if (X > 150) X -= 300; q.setXYZ(i, X, y, q.getZ(i)); } q.needsUpdate = true; }; return p;
}
// Person for a crowd, about 100 triangles. rings: how round
export const figure = (coat, legs = '#24303a', skin = '#f0c9a4', extra) => solid(k => { k.box(.42, .8, .3, 0, 0, 0, legs).cyl(.24, .33, .75, 0, .75, 0, coat, 6).ball(.24, 0, 1.68, 0, skin, 0).ball(.25, 0, 1.8, -.04, '#4a3427', 0); if (extra) extra(k); });

// ---------- light versions for the distance ----------
// about 100 triangles. crowns: one to three leaf colors. bare: a winter tree with no leaves
export const tree = (crown, { trunk = '#7a5636', bare = false, tall = 1 } = {}) => solid(k => { const c = Array.isArray(crown) ? crown : [crown]; k.cyl(.16, .3, 2.4 * tall, 0, 0, 0, trunk, 5); if (bare) { for (let i = 0; i < 5; i++) k.at(0, 2 * tall, 0, i * 1.26, q => q.slab([[0, 0], [.16, 0], [1.3, 2.3], [1.2, 2.35]], .12, 0, 0, 0, trunk)); return; } k.ball(1.6, 0, 3.4 * tall, 0, c[0], 0).ball(1.2, .8, 4.2 * tall, -.3, c[1] || c[0], 0).ball(1.1, -.7, 4.3 * tall, .4, c[2] || c[0], 0); });
export const fir = (a = '#2f7350', b = '#286546') => solid(k => { k.cyl(.2, .26, 1.4, 0, 0, 0, '#6b4a30', 5); for (let i = 0; i < 3; i++) k.cone(2.1 - i * .55, 2.7, 0, 1 + i * 1.6, 0, i % 2 ? a : b, 7); });
export const palm = (a = '#3f9a56', b = '#58b566', high = 7) => solid(k => { k.cyl(.17, .3, high, 0, 0, 0, '#a98560', 5); for (let i = 0; i < 9; i++) { const g = new T.BufferGeometry(), t = i % 3 * .12, P = [[0, .1, 0], [1.6, .75 - t, .5], [1.6, .75 - t, -.5], [3.5, -.75 - t * 3, 0], [1.6, 1 - t, 0]], q = [0, 1, 4, 0, 4, 2, 1, 3, 4, 4, 3, 2]; g.setAttribute('position', new T.Float32BufferAttribute(q.flatMap(n => P[n]), 3)); g.computeVertexNormals(); g.rotateY(i * .698 + .2); k.add(g, 0, high, 0, i % 2 ? a : b); } });

// ---------- light at night ----------
// Shapes that shine in their own colors: neon, lanterns, screens. power(0) is off, about .8 by day, 1.4 at night
export function neon(to, shape, power = .85) { const m = new T.Mesh(typeof shape === 'function' ? solid(shape) : shape, new T.MeshBasicMaterial({ vertexColors: true })); m.power = k => { m.material.color.setScalar(k); m.visible = k > 0; }; m.power(power); to.add(m); return m; }
// Soft pools of light on the ground. list: [x, z, radius, color, y]. One draw. Show it at night only: pools.visible = night
export function pools(to, list, strength = .5) {
  const pos = [], col = [], c = new T.Color(), RING = [[0, 1], [.3, .62], [.6, .22], [1, 0]], put = (x, z, y, r, a, [k, v]) => { pos.push(x + Math.cos(a) * r * k, y, z + Math.sin(a) * r * k); v *= strength; col.push(c.r * v, c.g * v, c.b * v); };
  for (const [x, z, r, color, y = .35] of list) { c.set(color); for (let i = 0; i < 18; i++) for (let j = 0; j < 3; j++) { const a = i * Math.PI / 9, b = a + Math.PI / 9, p = RING[j], q = RING[j + 1]; for (const [w, k] of [[b, p], [b, q], [a, q], ...j ? [[b, p], [a, q], [a, p]] : []]) put(x, z, y, r, w, k); } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); const m = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, blending: T.AdditiveBlending, depthWrite: false })); m.visible = false; to.add(m); return m;
}

// a city's own street plan
export * from './plan.js';
// streets that curve, and what stands along them
export * from './roads.js';
