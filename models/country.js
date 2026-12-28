// The country: one big picture of the land for the map of the cities and destinations, by day and by night, and each destination cut out of its ground so it can stand on that land.
// Not part of the game: test/tools/country.mjs draws the pictures in public/img with it. The map measures 1000 by 1400, like the spots in public/js/atlas.js. The camera looks down at a slant but is not turned, so a point x, y of the map is x, y / UP on the ground, and only heights move things up the picture.
import * as T from 'three';
import { setNight, random, clamp, mix, ease, solid } from './tools.js';
import { place } from './places.js';
import { landmark, SITES } from './landmarks.js';

const UP = .581, W = 1000, H = 1400, Zs = 1 / UP;
// ---------- the shape of the land ----------
const LAND = 'M300 70Q380 20 470 52T640 96Q720 96 742 170T846 258Q912 312 886 392T930 540Q986 600 948 690T900 800Q880 870 842 902T808 1010Q770 1080 706 1096T600 1210Q560 1290 480 1280T372 1204Q300 1176 288 1100T206 1010Q100 990 92 900T122 760Q60 690 88 600T112 430Q90 330 150 270T228 160Q240 100 300 70z',
  KEY = 'M716 1262q20-54 84-58t112 40 10 74-110 34-96-90z';
const ISLETS = [[52, 1070, 15], [930, 180, 19], [44, 330, 13]];
// peaks: x, y, height, reach. Mesas the same
const PEAKS = [[158, 300, 82, 46], [205, 238, 120, 62], [262, 208, 100, 58], [328, 252, 128, 62], [372, 200, 96, 50], [300, 140, 78, 50], [388, 322, 92, 50], [120, 372, 60, 36], [570, 190, 92, 54], [628, 216, 66, 42], [420, 372, 70, 42], [760, 230, 58, 40], [600, 330, 40, 40], [420, 610, 46, 40], [392, 660, 34, 34]],
  MESAS = [[302, 986, 46, 32], [480, 1010, 58, 38], [330, 858, 36, 28], [462, 878, 30, 24], [250, 935, 30, 24]];
// smooth random bumps, the same every time
const hash = (i, j) => { const s = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return s - Math.floor(s); },
  noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v); return mix(mix(hash(i, j), hash(i + 1, j), a), mix(hash(i, j + 1), hash(i + 1, j + 1), a), b); },
  fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 9, y * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 5) * .15;
// how far inland (above 0) or out at sea (below 0) a point is
const STEP = 4, NX = 330, NY = 430, OX = -160, OY = -160; let D;
function field() {
  const c = document.createElement('canvas'); c.width = NX; c.height = NY; const q = c.getContext('2d'); q.scale(1 / STEP, 1 / STEP); q.translate(-OX, -OY); q.fillStyle = '#fff'; q.fill(new Path2D(LAND)); q.fill(new Path2D(KEY)); q.beginPath(); for (const [x, y, r] of ISLETS) { q.moveTo(x + r, y); q.ellipse(x, y, r, r * .6, 0, 0, 7); } q.fill();
  const a = q.getImageData(0, 0, NX, NY).data, dist = inv => { const d = new Float32Array(NX * NY).map((_, i) => (a[i * 4 + 3] > 127) !== inv ? 1e6 : 0), at = (i, j) => i < 0 || j < 0 || i >= NX || j >= NY ? 1e6 : d[j * NX + i]; for (let j = 0; j < NY; j++) for (let i = 0; i < NX; i++) d[j * NX + i] = Math.min(at(i, j), at(i - 1, j) + 1, at(i, j - 1) + 1, at(i - 1, j - 1) + 1.414, at(i + 1, j - 1) + 1.414); for (let j = NY - 1; j >= 0; j--) for (let i = NX - 1; i >= 0; i--) d[j * NX + i] = Math.min(at(i, j), at(i + 1, j) + 1, at(i, j + 1) + 1, at(i + 1, j + 1) + 1.414, at(i - 1, j + 1) + 1.414); return d; };
  const A = dist(false), B = dist(true); D = A.map((v, i) => (v - B[i]) * STEP);
}
const off = (x, y) => { const u = clamp((x - OX) / STEP, 0, NX - 1.01), v = clamp((y - OY) / STEP, 0, NY - 1.01), i = u | 0, j = v | 0, a = u - i, b = v - j, g = (i, j) => D[j * NX + i]; return mix(mix(g(i, j), g(i + 1, j), a), mix(g(i, j + 1), g(i + 1, j + 1), a), b) + (fbm(x / 26, y / 26) - .5) * 20; };
const away = (x, y, l) => { let b = 1e9; for (let i = 0; i + 1 < l.length; i++) { const [a, c] = l[i], [e, f] = l[i + 1], t = clamp(((x - a) * (e - a) + (y - c) * (f - c)) / ((e - a) ** 2 + (f - c) ** 2), 0, 1); b = Math.min(b, Math.hypot(x - a - (e - a) * t, y - c - (f - c) * t)); } return b; };
const smooth = pts => new T.CatmullRomCurve3(pts.map(([x, y]) => new T.Vector3(x, y, 0))).getPoints(pts.length * 9).map(p => [p.x, p.y]);
const RIVERS = [[[700, 385], [650, 430], [604, 480], [612, 545], [650, 600], [690, 650], [688, 720], [660, 770], [700, 815], [770, 820], [836, 800], [905, 795]], [[330, 280], [355, 350], [330, 420], [360, 480], [340, 560], [240, 625], [150, 650], [80, 660]]].map(smooth);
let TOWN = [], SPOTS = [], ROADS = []; // cities, places to keep level, and the roads between the cities, by number
const JOIN = [[5, 7], [5, 11], [3, 2], [12, 6], [6, 14, -.16], [6, 10], [0, 10, -.2], [9, 3, -.2], [1, 9, -.1], [8, 7], [7, 2], [2, 14], [14, 0], [7, 9], [7, 11], [2, 4, -.1], [12, 3]];
const road = (a, b, k = .1) => { const [x, y] = TOWN[a], [u, v] = TOWN[b], c = [(x + u) / 2 + (v - y) * k, (y + v) / 2 - (u - x) * k]; return Array.from({ length: 15 }, (_, i) => { const t = i / 14; return [(1 - t) ** 2 * x + 2 * t * (1 - t) * c[0] + t * t * u, (1 - t) ** 2 * y + 2 * t * (1 - t) * c[1] + t * t * v]; }); };
const near = (list, x, y) => { let b = 1e9; for (const l of list) b = Math.min(b, away(x, y, l)); return b; };
const lake = (x, y) => Math.hypot((x - 694) / 104, (y - 348) / 56) + (fbm(x / 30, y / 30) - .5) * .4;
const flat = (x, y) => { let b = 1; for (const [a, c, q = 30] of SPOTS) b = Math.min(b, ease(q, q * 1.75, Math.hypot(x - a, (y - c) * 1.25))); return b; };
const cold = (x, y) => ease(300, 215, y + (fbm(x / 60, y / 60) - .5) * 130 + Math.abs(x - 330) * .1), dry = (x, y) => ease(1.12, .9, Math.hypot((x - 378) / 185, (y - 975) / 130) + (fbm(x / 50, y / 50) - .5) * .5);
function height(x, y) {
  const d = off(x, y); if (d <= -14) return -7; let h = 6 + ease(0, 70, d) * 5 + (fbm(x / 70, y / 70) - .45) * 24 * ease(10, 60, d), m = 0; const f = flat(x, y);
  for (const [a, b, u, r] of PEAKS) { const w = Math.atan2(y - b, x - a), k = 1 - Math.hypot(x - a, (y - b) * 1.15) * (1 + .16 * Math.sin(w * 5 + a) + .08 * Math.sin(w * 11)) / r; if (k > 0) m = Math.max(m, u * k ** 1.2 * (.82 + .36 * noise(x / 9, y / 9))); } h += m * f;
  for (const [a, b, u, r] of MESAS) { const k = Math.hypot(x - a, (y - b) * 1.2) / r + (noise(x / 9, y / 9) - .5) * .3; h = Math.max(h, 9 + u * f * (ease(1, .86, k) * .55 + ease(.72, .6, k) * .45)); }
  h = mix(7, h, .3 + .7 * f); h = Math.min(h, d * .5); const l = (lake(x, y) - 1) * 70; h = Math.min(h, l < 0 ? l * .3 : mix(l * .35, h, ease(4, 34, l))); const rv = near(RIVERS, x, y) - 5.4; return rv < 18 ? Math.min(h, rv < 0 ? rv * 1.1 : mix(rv * .9, h, ease(2, 18, rv))) : h;
}
const BASE = ['#6fae4e', '#7ab955', '#84c25c', '#93c763'], FIELD = ['#a9c95a', '#d9c766', '#8dbb52', '#c7b557', '#79ab4b', '#e3d27c'];
function tint(x, y, h, n) {
  const d = off(x, y); if (d < 11 && h < 13) return cold(x, y) > .6 ? '#dfe6e4' : '#f3dfae';
  const c = cold(x, y), q = dry(x, y);
  if (q > .5) return n < .62 ? ['#b5572f', '#c46a3b', '#a54e2c'][Math.floor(h / 6) % 3] : h > 26 ? '#e0a06a' : fbm(x / 14, y / 14) > .55 ? '#e9b577' : '#efc48a';
  if (h > 64 + noise(x / 8, y / 8) * 16 || c > .5) return n < .55 ? '#9aa9b6' : n < .72 ? '#cfdbe4' : '#f7fbfd'; if (h > 8 && n < .58 || h > 48) return n < .45 ? '#77808a' : '#8f9791';
  if (Math.hypot((x - 172) / 98, (y - 560) / 120) < 1 && h < 24) return Math.floor((x * .8 + y * .55) / 7) % 2 ? '#5c9440' : '#a7bf5e';
  const u = x / 34 + noise(x / 90, y / 90) * 2, v = y / 26 + noise(y / 90, x / 90) * 2, i = Math.floor(u), j = Math.floor(v); if (y > 420 && y < 860 && hash(i, j) < .5 && fbm(x / 120 + 3, y / 120) > .44 && h < 20) { if (u - i < .09 || v - j < .1) return '#5f9a45'; return FIELD[Math.floor(hash(j, i) * 6)]; }
  return BASE[clamp(Math.floor(fbm(x / 40, y / 40) * 6 - 1), 0, 3)];
}

// ---------- drawing it ----------
let R;
const renderer = (w, h) => { if (!R) { R = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.setPixelRatio(1); } R.setSize(w, h, false); return R; };
const lights = (scene, night, sky, sun, at, to, size, reach) => { const hemi = new T.HemisphereLight(night ? '#8fa9d6' : '#eef5ff', night ? '#5d6f96' : '#cfdcf0', sky), s = new T.DirectionalLight(night ? '#a9bfe6' : '#fff4df', sun); s.position.copy(at); s.target.position.copy(to); s.castShadow = true; s.shadow.mapSize.set(size, size); Object.assign(s.shadow.camera, { left: -reach, right: reach, top: reach, bottom: -reach, near: 1, far: 4000 }); scene.add(hemi, s, s.target); return s; };
const shape = (pos, col) => { const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('color', new T.Float32BufferAttribute(col, 3)); g.computeVertexNormals(); return g; };
const paint = (o = {}) => new T.MeshStandardMaterial({ vertexColors: true, roughness: .92, ...o });
const c = new T.Color();

function ground(scene, r) {
  const pos = [], col = [], a = new T.Vector3(), b = new T.Vector3(), n = new T.Vector3(), sx = 4, sy = 3, X0 = -40, Y0 = -30, nx = Math.ceil(1080 / sx), ny = Math.ceil(1520 / sy), P = [];
  for (let i = 0; i <= nx; i++) { P.push([]); for (let j = 0; j <= ny; j++) { const x = X0 + i * sx + (r() - .5) * 2, y = Y0 + j * sy + (r() - .5) * 2.4; P[i].push([x, height(x, y), y]); } }
  const tri = (p, q, s) => { if (p[1] < -5 && q[1] < -5 && s[1] < -5) return; a.set(q[0] - p[0], q[1] - p[1], (q[2] - p[2]) * Zs); b.set(s[0] - p[0], s[1] - p[1], (s[2] - p[2]) * Zs); n.crossVectors(a, b).normalize(); const X = (p[0] + q[0] + s[0]) / 3, Y = (p[2] + q[2] + s[2]) / 3, h = (p[1] + q[1] + s[1]) / 3; c.set(tint(X, Y, h, n.y)).multiplyScalar(.96 + r() * .07); for (const v of [p, q, s]) { pos.push(v[0], v[1], v[2] * Zs); col.push(c.r, c.g, c.b); } };
  for (let i = 0; i < nx; i++) for (let j = 0; j < ny; j++) { const p = P[i][j], q = P[i][j + 1], s = P[i + 1][j + 1], t = P[i + 1][j]; if ((i + j) % 2) { tri(p, q, s); tri(p, s, t); } else { tri(p, q, t); tri(q, s, t); } }
  const land = new T.Mesh(shape(pos, col), paint()); land.castShadow = land.receiveShadow = true; scene.add(land);
}
// the sea, the lake and the rivers are one flat sheet that shows wherever the land dips below it
function water(scene) {
  const W2 = 1100, H2 = 1500, cv = document.createElement('canvas'); cv.width = W2; cv.height = H2; const q = cv.getContext('2d'), im = q.createImageData(W2, H2), hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), C = ['#fbfdf6', '#a5ebe0', '#74dad5', '#45c0cd', '#29a7c2', '#1d8bb0', '#2496ba', '#177ea3', '#3fb3d0', '#2c9cc2'].map(hex);
    for (let j = 0; j < H2; j++) for (let i = 0; i < W2; i++) { const x = i - 50, y = j - 50, d = -off(x, y); let k; if (d < -16 || d < 5 && near(RIVERS, x, y) < 8) k = lake(x, y) < .72 ? 9 : 8; else { const e = d + (noise(x / 40, y / 34) - .5) * 26, w = noise(x / 34 + 3, y / 11), deep = fbm(x / 130, y / 130); k = d < 2.6 ? 0 : d < 5.5 ? 1 : d > 7.5 && d < 9.3 && noise(x / 18, y / 18) > .42 ? 0 : e < 15 ? 1 : e < 30 ? 2 : e < 52 ? 3 : e < 84 ? 4 : w > .74 ? 6 : deep > .56 ? 7 : 5; } const o = (j * W2 + i) * 4; im.data[o] = C[k][0]; im.data[o + 1] = C[k][1]; im.data[o + 2] = C[k][2]; im.data[o + 3] = 255; }
    q.putImageData(im, 0, 0); const tx = new T.CanvasTexture(cv); tx.colorSpace = T.SRGBColorSpace; tx.anisotropy = 8; const m = new T.Mesh(new T.PlaneGeometry(W2, H2 * Zs), new T.MeshStandardMaterial({ map: tx, roughness: .7 })); m.rotation.x = -Math.PI / 2; m.position.set(W2 / 2 - 50, 0, (H2 / 2 - 50) * Zs); m.receiveShadow = true; scene.add(m);
}
// roads, and a bridge where one meets a river
function roads(scene) {
  const pp = [], cc = []; for (const l0 of ROADS) { const l = smooth(l0.filter((_, i) => i % 2 === 0)), e = l.map(([x, y], i) => { const a = l[Math.max(0, i - 1)], b = l[Math.min(l.length - 1, i + 1)], u = b[0] - a[0], v = (b[1] - a[1]) * Zs, n = Math.hypot(u, v) || 1, wet = near(RIVERS, x, y) < 13, h = wet ? 6.5 : Math.max(height(x, y), height(x + 3, y), height(x - 3, y)) + 1; return [x, h, y * Zs, -v / n * 2.5, u / n * 2.5, wet, y]; }); for (let i = 0; i + 1 < e.length; i++) { const [a, b] = [e[i], e[i + 1]], A = [a[0] + a[3], a[1], a[2] + a[4]], B = [a[0] - a[3], a[1], a[2] - a[4]], C = [b[0] + b[3], b[1], b[2] + b[4]], E = [b[0] - b[3], b[1], b[2] - b[4]]; c.set(a[5] ? '#b98a5c' : dry(a[0], a[6]) > .5 ? '#f8e6c4' : cold(a[0], a[6]) > .5 ? '#cfc6b8' : '#f1e4c2'); for (const v of [A, B, C, B, E, C]) { pp.push(...v); cc.push(c.r, c.g, c.b); } } }
  const m = new T.Mesh(shape(pp, cc), paint({ side: T.DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })); m.receiveShadow = true; scene.add(m);
}
function scenery(scene, r, night) {
  const many = (shape, list, mat = paint()) => { if (!list.length) return; const m = new T.InstancedMesh(shape, mat, list.length), o = new T.Object3D(); list.forEach(([x, y, s, k, ry = 0], i) => { o.position.set(x, height(x, y) - .6, y * Zs); o.scale.setScalar(s); o.rotation.y = ry; o.updateMatrix(); m.setMatrixAt(i, o.matrix); m.setColorAt(i, c.set(k)); }); m.castShadow = m.receiveShadow = true; m.frustumCulled = false; scene.add(m); };
  const pine = solid(k => k.cyl(.5, .6, 2, 0, 0, 0, '#6b4a30', 5).cone(3, 6, 0, 1.4, 0, '#ffffff', 6).cone(2.2, 5, 0, 5, 0, '#ffffff', 6)), leaf = solid(k => k.cyl(.4, .5, 2.4, 0, 0, 0, '#7a5636', 5).ball(3, 0, 4.4, 0, '#ffffff', 0)), palm = solid(k => k.palm(0, 0, 1.2, 0)), cactus = solid(k => k.cyl(.8, .8, 7, 0, 0, 0, '#3f7a4c', 6).box(3.6, 1, 1, 0, 3, 0, '#3f7a4c').box(1, 3, 1, 1.8, 3, 0, '#3f7a4c').box(1, 2.4, 1, -1.8, 3, 0, '#3f7a4c'));
  const house = solid(k => k.box(6, 4, 5, 0, 0, 0, '#ffffff').hip(7, 6, 3, .4, 0, 4, 0, '#d9d2c4')), tall = solid(k => k.box(6, 15, 6, 0, 0, 0, '#ffffff').box(4, 3, 4, 0, 15, 0, '#d8d8d8'));
  const L = { pine: [], leaf: [], palm: [], cactus: [], house: [], tall: [] }, lamps = [], close = (x, y) => Math.min(...SPOTS.map(([a, b, q = 30]) => Math.hypot(x - a, (y - b) * 1.25) - q));
  for (let i = 0; i < 26000; i++) { const x = r() * 1000, y = r() * 1400, d = off(x, y); if (d < 13 || lake(x, y) < 1.14 || near(RIVERS, x, y) < 8 || near(ROADS, x, y) < 6.5 || close(x, y) < 0) continue; const h = height(x, y), q = dry(x, y), k = cold(x, y), f = fbm(x / 46 + 7, y / 46); if (h > 62) continue;
    if (q > .4) { if (r() < .05) L.cactus.push([x, y, .8 + r() * .5, '#ffffff', r() * 6]); continue; } if (d < 34 && y > 800) { if (r() < .3) L.palm.push([x, y, .8 + r() * .5, '#ffffff', r() * 6]); continue; }
    if (f < (k > .4 ? .5 : .54) && r() > .03) continue; const s = .95 + r() * .65; if (k > .45) L.pine.push([x, y, s, ['#4d7f6d', '#dfe9ec', '#5d8f7b', '#c9d9dc'][r() * 4 | 0]]); else if (y < 520 || r() < .3) L.pine.push([x, y, s, ['#2f7350', '#2a6647', '#3b8558'][r() * 3 | 0]]); else L.leaf.push([x, y, s, ['#3f8a4d', '#4f9a4a', '#5fae52', '#35784a'][r() * 4 | 0]]); }
  TOWN.forEach(([x, y], t) => { const roofs = t === 6 ? ['#e8c39a', '#d9a77c', '#f0dcb8'] : t === 8 ? ['#c4452f', '#e0a02e', '#f3ead6'] : ['#f3ead6', '#e9d3b0', '#d98a6a', '#f7f2e6', '#c9d6da']; const put = []; for (let i = 0; i < 320 && put.length < (t === 2 || t === 14 ? 46 : 30); i++) { const A = r() * 6.28, q = 27 + r() * 27, u = x + Math.cos(A) * q * 1.1, v = y + Math.sin(A) * q * .7; if (off(u, v) < 12 || height(u, v) > 26 || lake(u, v) < 1.15 || near(RIVERS, u, v) < 13 || near(ROADS, u, v) < 7 || SPOTS.slice(TOWN.length).some(([a, b, q]) => Math.hypot(u - a, (v - b) * 1.25) < q * .9) || put.some(([a, b]) => Math.hypot(a - u, (b - v) * 1.7) < 8.5)) continue; put.push([u, v]); const big_ = [2, 12, 14, 0].includes(t) && r() < (q < 38 ? .7 : .2); L[big_ ? 'tall' : 'house'].push([u, v, .8 + r() * .5, roofs[r() * roofs.length | 0], .78 + (r() < .5 ? 0 : 1.57)]); if (r() < .6) lamps.push([u + 4, v + 3, height(u, v) + 6]); } });
  many(pine, L.pine); many(leaf, L.leaf); many(palm, L.palm); many(cactus, L.cactus); many(house, L.house); many(tall, L.tall);
  if (night) { const m = new T.InstancedMesh(new T.SphereGeometry(1.7, 6, 5), new T.MeshBasicMaterial({ color: '#ffd98a' }), lamps.length), o = new T.Object3D(); lamps.forEach(([x, y, h], i) => { o.position.set(x, h, y * Zs); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; scene.add(m); }
  const sail = solid(k => k.slab([[-6, 0], [6, 0], [8, 3], [-7, 3]], 5, 0, 0, 0, '#ffffff').cyl(.3, .3, 18, 0, 3, 0, '#7a5636', 5).slab([[0, 0], [-7, 0], [0, 14]], .3, -.4, 5, 0, '#ffffff').slab([[0, 0], [6, 0], [0, 12]], .3, .6, 5, 0, '#cf3f2b')); const m = new T.InstancedMesh(sail, new T.MeshStandardMaterial({ vertexColors: true }), 7), o = new T.Object3D(); [[60, 160, .5], [930, 420, 2], [40, 760, .3], [958, 940, 2.6], [600, 1350, .4], [270, 1290, .2], [860, 70, .8]].forEach(([x, y, a], i) => { o.position.set(x, 0, y * Zs); o.rotation.y = a; o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.castShadow = true; m.frustumCulled = false; scene.add(m);
  // the grand old building of each city, restored
  Object.keys(SITES).forEach((k, i) => { const [x, y] = TOWN[i], m = landmark(k, 3).model; m.scale.setScalar(.85); m.rotation.y = -Math.PI / 4; m.position.set(x, Math.max(1, height(x, y)), y * Zs); scene.add(m); });
}
// the whole country without a destination on it. towns, spots: [x, y] of every city and [x, y, reach] of every destination, w: how many dots wide
export function land({ night, towns, spots, w }) {
  if (!D) field(); TOWN = towns; SPOTS = [...towns, ...spots]; ROADS = JOIN.map(a => road(...a)); setNight(night ? 1 : 0);
  const R = renderer(w, w * H / W), scene = new T.Scene(), r = random(41), mid = new T.Vector3(W / 2, 0, H / 2 * Zs), sun = lights(scene, night, night ? 1.5 : 1.75, night ? .9 : 2.9, mid.clone().add(new T.Vector3(-900, 1150, 420)), mid, 8192, 1500); sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2;
  const cam = new T.OrthographicCamera(-W / 2, W / 2, H / 2, -H / 2, 1, 6000); cam.position.copy(mid).add(new T.Vector3(0, UP, Math.sqrt(1 - UP * UP)).multiplyScalar(2500)); cam.lookAt(mid);
  ground(scene, r); water(scene); roads(scene); scenery(scene, r, night); R.render(scene, cam); return R.domElement.toDataURL('image/webp', .76);
}
// ---------- one destination on a round patch of its own ground, which fades out so the land shows through ----------
const TALL = ['hall', 'splash', 'space', 'tower', 'crate', 'aqua', 'ship', 'ski', 'river'], AREA = { l: -50, r: 50, t: 110, b: -39.65 }; // tall ones keep their outer buildings whole
export function cutout(k, { night, name, w }) {
  setNight(night ? 1 : 0); const scene = new T.Scene(), g = place({ night: !!night, color: '#11747c', mark: null }, { dest: k, st: 3, busy: 0, pick: [0, 0, 0], shut: 0, name }), sun = lights(scene, night, night ? 1.4 : 1.8, night ? .8 : 2.35, new T.Vector3(-80, 126, 74), new T.Vector3(), 2048, 80); sun.shadow.normalBias = .12; g.rotation.y = -Math.PI / 4; scene.add(g);
  const patch = `float w=atan(vCut.z,vCut.x),e=length(vCut.xz)+1.6*sin(w*5.+1.)+1.2*sin(w*9.),R=35.+${TALL.includes(k) ? 'clamp((vCut.y-3.4)*4.,0.,14.)' : '0.'},a=1.-smoothstep(R,R+6.5,e);if(a<.3||vCut.y<-6.)discard;gl_FragColor=KEEP;}`;
  g.traverse(o => { for (const m of [o.material || []].flat()) { const { compile, key } = m.userData.plain ||= { compile: m.onBeforeCompile, key: m.customProgramCacheKey }; m.onBeforeCompile = (h, r) => { compile.call(m, h, r); h.vertexShader = h.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut;').replace('#include <project_vertex>', '#include <project_vertex>\n{vec4 q=vec4(transformed,1.);\n#ifdef USE_INSTANCING\nq=instanceMatrix*q;\n#endif\nvCut=(modelMatrix*q).xyz;}'); h.fragmentShader = h.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vCut;').replace(/}\s*$/, patch.replace('KEEP', m.transparent ? 'vec4(gl_FragColor.rgb,gl_FragColor.a*a)' : 'vec4(gl_FragColor.rgb*a,a)')); }; m.customProgramCacheKey = () => key.call(m) + 'cut' + k; if (!m.transparent) m.blending = T.NoBlending; m.needsUpdate = true; } });
  const R = renderer(w, Math.round(w * (AREA.t - AREA.b) / (AREA.r - AREA.l))), cam = new T.OrthographicCamera(AREA.l, AREA.r, AREA.t, AREA.b, 1, 900); cam.position.set(0, UP * 400, 400 * Math.sqrt(1 - UP * UP)); cam.lookAt(0, 0, 0); R.setClearColor(0, 0); R.render(scene, cam); sun.shadow.map.dispose(); return R.domElement.toDataURL('image/webp', .76);
}
