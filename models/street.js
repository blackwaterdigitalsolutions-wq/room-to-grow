// The cities in 3D: Port Avalon and Pine Summit. Draws what ui.js tells it, and holds no rules. Built into public/js/street3d.js by "npm run street".
import * as T from 'three';
import { make, plot, plate, dress, drop, repaint, weather, setNight, setSnow, setFont, Kit, PLOT, COMPANY } from './models.js';
import { pine } from './pine.js';

// ---------- where things stand ----------
// Every city has three districts from back to front, two rows each: three plots, then two plots and a city block.
// Pine Summit runs the other way, so Slopeside sits under the mountain and Highway Exit by the road
const COL = [-86, 0, 86], ROW = r => -128 + 51 * r, CITY_COL = [2, 0, 1], WEST = -184;
let at = 0; // the city on screen
const back = d => at === 1 ? 2 - d % 3 : d % 3;
const cell = (d, slot) => slot < 3 ? [COL[slot], ROW(back(d) * 2)] : [COL.filter((_, i) => i !== CITY_COL[d % 3])[slot - 3], ROW(back(d) * 2 + 1)];
const block = d => [COL[CITY_COL[d]], ROW(back(d) * 2 + 1)];
// A hotel keeps its style for life, whoever owns it. The first motel is always the roadside one
const STYLE = { starter: ['motelWorn', 'inn', 'business'], old: ['gatehouse', 'manor', 'grand'], modern: ['designMotel', 'stacked', 'skybridge'], city: ['walkUp', 'corner', 'deco'], resort: ['bungalows', 'palazzo', 'resort'], alpine: ['skiInn', 'lodge', 'summitLodge'] };
const POOL = [['starter', 'modern', 'city'], ['city', 'modern', 'old', 'starter'], ['resort', 'old', 'resort', 'modern'], ['starter', 'alpine', 'starter'], ['alpine', 'old', 'city', 'alpine'], ['alpine', 'old', 'alpine', 'modern']];
export const modelOf = h => { const p = POOL[h.d], id = STYLE[p[(h.id - 1) % p.length]][h.t - 1]; return id === 'motelWorn' && h.cond >= 50 ? 'motelNew' : id === 'grand' && (h.d > 2 || h.id % 2) ? 'chateau' : id; };

const DIR = new T.Vector3(.575, .581, .575).normalize(), SIN = DIR.y, HALF = Math.SQRT1_2, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const quiet = o => { o.updateMatrixWorld(true); o.traverse(m => { m.matrixAutoUpdate = false; }); return o; };

export async function create({ calm, onReady, onSlow }) {
  setFont('Figtree, sans-serif'); await document.fonts.load('800 40px Figtree').catch(() => { });
  const el = document.createElement('div'); el.className = 'street3'; el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';
  const [canvas, tags, zoomBox] = el.children, R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1700), hemi = new T.HemisphereLight(), sun = new T.DirectionalLight(); scene.background = new T.Color();
  sun.castShadow = true; sun.shadow.mapSize.setScalar(Math.min(4096, R.capabilities.maxTextureSize)); sun.shadow.bias = -.0005; sun.shadow.normalBias = .3; sun.position.set(-160, 240, 176); sun.target.position.set(-40, 0, 0); Object.assign(sun.shadow.camera, { left: -230, right: 230, top: 230, bottom: -230, near: 20, far: 620 }); scene.add(hemi, sun, sun.target);

  // ---------- the city that is always there ----------
  let town; const seeded = (() => { let s = 9; return () => (s = s * 16807 % 2147483647) / 2147483647; })();
  const slab = (w, d, x, z, c, y = 0, h = .4) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color: c, roughness: .95 })); m.position.set(x, y - h / 2, z); m.receiveShadow = true; town.add(m); return m; };
  const put = (id, x, z, ry = 0, to = town, y = .2) => { const g = make(id); g.position.set(x, y, z); g.rotation.y = ry; to.add(g); return g; }, kept = {}, again = (id, x, z, ry = 0, to = town, y = .2) => { const g = (kept[id] = kept[id] || make(id)).clone(); g.position.set(x, y, z); g.rotation.y = ry; to.add(g); return g; };
  const O = new T.Object3D(), crew = (id, n) => { const b = make(id).getObjectByName('body'), m = new T.InstancedMesh(b.geometry, b.material, n); m.frustumCulled = false; scene.add(m); return m; };
  function streets() { const curb = []; slab(394, 326, -52, 3, '#5a6068');
    for (let r = 0; r < 6; r++) for (const x of COL) curb.push(slab(74, 39, x, ROW(r), '#d8d0c1', .13));
    for (let r = 0; r < 4; r++) curb.push(slab(74, 39, WEST, ROW(r), '#d8d0c1', .13));
  { const n = new T.InstancedMesh(new T.BoxGeometry(3, .05, .25), new T.MeshStandardMaterial({ color: '#f3e9c8' }), 900), o = new T.Object3D(); let i = 0; const cut = [-135, -43, 43]; const dash = (x, z, ry, sx = 1, sz = 1) => { o.position.set(x, .04, z); o.rotation.y = ry; o.scale.set(sx, 1, sz); o.updateMatrix(); n.setMatrixAt(i++, o.matrix); };
    for (let r = -1; r < 6; r++) { const z = ROW(r) + 25.5; for (let x = -244; x < 144; x += 8) if (!cut.some(c => Math.abs(x - c) < 10)) dash(x, z, 0); for (const c of cut) for (let k = -2; k < 3; k++) dash(c - 8.5, z + k * 2, 0, .8, 4); }
    for (const x of cut) for (let r = 0; r < 6; r++) for (let z = -15; z < 16; z += 7.5) dash(x, ROW(r) + z, Math.PI / 2); n.count = i; n.receiveShadow = true; town.add(n); }
    return curb; }
  function avalon() {
  slab(1400, 900, 0, -284, '#86b566', -.1); streets();
  slab(1400, 8, 0, 170, '#d8d0c1', .25, .8); slab(1400, 34, 0, 190, '#efdfb4', .05, .8); slab(1400, 6, 0, 208, '#dfcf9f', -.3, .8);
  const sea = slab(1400, 700, 0, 556, '#2f93b5', -.9, .4), foam = slab(1400, 1.2, 0, 211.4, '#e8f6f8', -.6, .4);
  again('office', WEST - 20, ROW(0)); put('auction', WEST + 14, ROW(0)); again('townhouses', WEST - 20, ROW(1) - 8); again('shops', WEST + 13, ROW(1) - 8); again('townhouses', WEST - 20, ROW(1) + 9); again('cafe', WEST + 6, ROW(1) + 9); again('bench', WEST + 20, ROW(1) + 9);
  put('cityHall', WEST - 13, ROW(2)); again('fountain', WEST + 23, ROW(2)); put('ballpark', WEST - 11, ROW(4) + 25); put('gas', block(0)[0] - 21, block(0)[1] + 6); again('flats', block(0)[0] - 20, block(0)[1] - 9); put('bank', block(1)[0] - 14, block(1)[1]); again('shops', block(2)[0] + 21, block(2)[1] - 6);
  for (let i = 0; i < 90; i++) { const x = seeded() * 560 - 320, z = -170 - seeded() * 90; again(i % 4 ? 'tree' : 'pine', x, z, 0, town, 0); } for (let i = 0; i < 46; i++) again(i % 5 ? 'tree' : 'pine', 156 + seeded() * 110, -150 + seeded() * 300, 0, town, 0);
  for (const x of [12, 21, 30]) again('tree', block(2)[0] + x, block(2)[1] + 12); for (let i = 0; i < 17; i++) again('palm', -232 + i * 24, 170, i, town, .3);
  for (let r = 0; r < 6; r++) for (const x of COL) again('lamp', x + 36, ROW(r) + 18.4); again('busstop', 4, ROW(1) + 33, Math.PI); again('busstop', 60, ROW(3) + 33, Math.PI);
  // beach, pier, lighthouse
  const shore = new Kit(); { const C = ['#d63d2a', '#1d8f94', '#e9a820', '#2c5d8f']; for (let i = 0; i < 26; i++) { const x = -225 + i * 14 + seeded() * 6, z = 184 + seeded() * 14; if (Math.abs(x + 60) > 9) shore.parasol(x, z, C[i % 4], .05).lounger(x + 1.7, z + .6, .05).lounger(x - 1.7, z + .6, .05); }
    shore.box(11, .7, 74, -60, .2, 212, '#b48a5e'); for (let i = 0; i < 9; i++) shore.box(.6, 5, .6, -65, -4, 182 + i * 8.4, '#7a5a3a').box(.6, 5, .6, -55, -4, 182 + i * 8.4, '#7a5a3a'); shore.box(9, 4, 9, -60, .9, 242, '#fbf0da').hip(11, 11.01, 3, .2, -60, 4.9, 242, '#1d8f94').lamp(.4, -60, 4.3, 247.6);
    for (let i = 0; i < 18; i++) shore.ball(2 + seeded() * 2.4, 112 + seeded() * 26, -.4, 212 + seeded() * 18, i % 2 ? '#8b918d' : '#a3a8a2', 0); shore.cyl(4.4, 4.8, 1.4, 125, .6, 220, '#c9c1b0', 20).cyl(3.1, 3.9, 8, 125, 2, 220, '#ffffff', 20).cyl(2.7, 3.1, 5, 125, 10, 220, '#d63d2a', 20).cyl(2.3, 2.7, 5, 125, 15, 220, '#ffffff', 20).cyl(3.1, 3.1, .5, 125, 20, 220, '#2c363d', 20).cyl(1.6, 1.6, 2.6, 125, 20.5, 220, '#dff0f5', 14).lamp(1.1, 125, 21.8, 220).cone(2.2, 2, 125, 23.1, 220, '#d63d2a', 16); } town.add(shore.done('shore'));
  const group = new T.Group(); scene.add(group); const boats = [[-150, 262, 2], [30, 246, -1.5], [70, 300, 1.8]].map(([x, z, v], i) => { const k = new Kit(); k.slab([[-6, 1.6], [6.4, 1.9], [4.6, 0], [-5.4, 0]], 3.4, 0, 0, 0, i === 2 ? '#24415c' : '#ffffff', .1).box(4, 1.2, 2.2, -2, 1.7, 0, i === 2 ? '#ffffff' : '#c4452f'); if (i < 2) k.cyl(.12, .12, 11, .6, 1.6, 0, '#7a5a3a', 6).slab([[1, 0], [5.4, 0], [1, 9]], .1, 0, 3, 0, '#fff8e8').slab([[.2, 0], [-4.4, 0], [.2, 8]].reverse(), .1, 0, 3, 0, '#f3ead6'); else k.box(6, 1.1, 2, -1, 2.9, 0, '#ffffff').cyl(.6, .7, 1.8, -2, 4, 0, '#d63d2a', 10); const g = k.done('boat'); g.position.set(x, -1.6, z); if (v < 0) g.rotation.y = Math.PI; g.userData.v = v; group.add(g); return g; });
  return { group, move(clock, dt) { for (const b of boats) { b.position.x += b.userData.v * dt; if (b.position.x > 260) b.position.x = -260; if (b.position.x < -260) b.position.x = 260; b.position.y = -1.6 + Math.sin(clock + b.position.z) * .2; } }, mood(snow, night) { sea.material.color.set(night ? '#1d4a72' : '#2f93b5'); foam.material.color.set(night ? '#6d8fb0' : '#e8f6f8'); } };
  }
  // each city is built the first time it is shown
  const cities = [], walkers = {};
  function enter(c) {
    if (cities[at]) { cities[at].town.visible = cities[at].group.visible = false; } at = c; if (!cities[c]) { town = new T.Group(); scene.add(town); let curb = []; const x = c === 1 ? (curb = streets(), pine({ town, scene, slab, put, again, crew, seeded, COL, ROW, WEST, block })) : avalon(); cities[c] = { ...x, town, curb }; quiet(town); }
    town = cities[c].town; town.visible = cities[c].group.visible = true; const far = c === 1; for (const r of rides) { const main = far && r.r === 5; r.lo = main ? -520 : -244; r.hi = main ? 420 : 142; r.d = clamp(back(clamp(Math.floor(r.r / 2), 0, 2)), 0, 2); } for (const p of walk) p.d = back(Math.floor(p.r / 2)); folk.geometry = far ? walkers.cold : walkers.warm; move(0);
  }

  // ---------- cars and people ----------
  const cars = ['sedan', 'taxi', 'sedan', 'truck', 'shuttle'].map((id, k) => ({ m: crew(id, 6), k })), rides = cars.flatMap(({ m, k }) => Array.from({ length: 6 }, (_, i) => { const r = (i * 3 + k) % 7 - 1, way = (i + k) % 2 ? 1 : -1; return { m, i, z: ROW(r) + 25.5 + way * 2.6, r, way, lo: -244, hi: 142, x: -244 + seeded() * 386, v: 9 + seeded() * 5, on: seeded() }; }));
  { const c = cars[2].m, a = c.geometry.attributes.color.clone(), g = c.geometry.clone(); for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); if (x > .4 && y < .08) a.setXYZ(i, .05 * x, .24 * x, .42 * x); } g.setAttribute('color', a); c.geometry = g; }
  const folk = crew('guest', 34), walk = Array.from({ length: 34 }, (_, i) => { const r = i % 6; return { x: -220 + seeded() * 340, z: ROW(r) + 18.2 + seeded() * 1.6, r, v: (1 + seeded()) * (i % 2 ? 1 : -1), on: seeded() }; });
  walkers.warm = folk.geometry; { const k = new Kit(); k.box(.44, .8, .3, 0, 0, 0, '#24303a').cyl(.26, .34, .75, 0, .7, 0, '#c4452f', 8).ball(.24, 0, 1.66, 0, '#f0c9a4', 1).ball(.27, 0, 1.8, -.03, '#f3ead6', 1).ball(.1, 0, 2.08, 0, '#c4452f', 0); walkers.cold = k.done('x').getObjectByName('body').geometry; }
  let busy = [1, 1, 1], clock = 0;
  function move(dt) {
    clock += dt;
    for (const c of rides) { c.x += c.v * c.way * dt; const wide = c.hi - c.lo; if (c.x > c.hi) c.x -= wide; if (c.x < c.lo) c.x += wide; const s = c.on < .62 * busy[c.d] ? clamp(Math.min(c.hi - c.x, c.x - c.lo) / 6, .01, 1) : 0; O.position.set(c.x, .05, c.z); O.rotation.set(0, c.way > 0 ? 0 : Math.PI, 0); O.scale.setScalar(s * 1.15); O.updateMatrix(); c.m.setMatrixAt(c.i, O.matrix); }
    walk.forEach((p, i) => { p.x += p.v * dt; if (p.x > 122) p.x -= 344; if (p.x < -222) p.x += 344; O.position.set(p.x, .15 + Math.abs(Math.sin(clock * 6 + i)) * .1, p.z); O.rotation.set(0, p.v > 0 ? Math.PI / 2 : -Math.PI / 2, 0); O.scale.setScalar(p.on < .7 * busy[p.d] ? 1.25 : 0); O.updateMatrix(); folk.setMatrixAt(i, O.matrix); });
    for (const c of cars) c.m.instanceMatrix.needsUpdate = true; folk.instanceMatrix.needsUpdate = true;
    if (cities[at]) cities[at].move(clock, dt, tx, tz);
  }

  // ---------- hotels, lots and your own buildings ----------
  // things: key -> what stands there now. look: a string that changes only when the model has to be rebuilt
  let things = new Map(); const sets = []; let queue = [], ready = false, night = null, mood = '', dirty = true, shade = true, mounted = false, running = false;
  const ring = (() => { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: '#ffd34d' }); for (const [w, d, x, z] of [[74, 1.4, 0, 19.2], [74, 1.4, 0, -19.2], [1.4, 39.8, 36.6, 0], [1.4, 39.8, -36.6, 0]]) { const b = new T.Mesh(new T.BoxGeometry(w, .5, d), m); b.position.set(x, .3, z); g.add(b); } g.visible = false; scene.add(g); return g; })();
  const ownLit = o => o.traverse(m => { if (m.name !== 'lit') return; const g = new T.BufferGeometry(); g.index = m.geometry.index; g.attributes = m.geometry.attributes; g.boundingSphere = m.geometry.boundingSphere; m.geometry = g; }); // same data, its own count of lit windows
  const fill = (o, occ) => o.traverse(m => { if (m.name === 'lit') m.geometry.setDrawRange(0, Math.round(m.geometry.index.count / 6 * occ) * 6); });
  function lotModel() { const k = new Kit(); k.box(71, .12, 36, 0, 0, 0, '#a3b56f'); for (const z of [-17.6, 17.6]) for (let i = 0; i < 18; i++) k.box(3.6, .5, .16, -33.6 + i * 3.95, 1, z, '#ffffff').box(.2, 1.7, .2, -35.4 + i * 3.95, 0, z, '#ffffff'); for (const x of [-35.4, 35.4]) for (let i = 0; i < 9; i++) k.box(.16, .5, 3.6, x, 1, -15.6 + i * 3.9, '#ffffff'); for (let i = 0; i < 12; i++) k.bush(-30 + seeded() * 60, -13 + seeded() * 22, .5 + seeded() * .6, .1); return k.done('lot'); }
  function schoolModel() { const k = new Kit(), B = '#a9573d', L = '#f7efdd'; k.box(30, .15, 26, 0, 0, 0, '#79bd58').box(20, 7, 10, 0, .15, -3, B).box(20.6, .5, 10.6, 0, 7, -3, L).hip(21, 11, 3.6, 12, 0, 7.5, -3, '#4d5a66').grid(20, 10, 0, 2, 3.3, { gap: 3.2, on: 'enw' }); k.box(5, 11, 5, 0, .15, 2.4, B).box(5.6, .4, 5.6, 0, 11, 2.4, L).hip(6, 6.01, 3, .2, 0, 11.4, 2.4, '#4d5a66').finial(0, 14.2, 2.4).door(0, .3, 4.95, '#2f5d46').win(0, 7.4, 4.93, 1.6, 2).sign('YOUR NAME SCHOLARS', 9, 1, '#2f4a3c', '#f3d58c', 0, 4.6, 5.02).box(9.2, 1.2, .1, 0, 4, 4.9, L); for (const x of [-7.5, -4.2, 4.2, 7.5]) k.win(x, 1.2, 2.03, 1.4, 1.7).win(x, 4.4, 2.03, 1.4, 1.7); k.tree(-11, 8, 1, .15).tree(11, 8, 1, .15); return k.done('school'); }
  const makers = {
    hotel(h, G) {
      if (h.work === 'build') { G.add(again('site', 0, 0, 0, G, 0)); const c = again('crane', -14, -11, 0, G, 0); c.scale.setScalar(.9); const p = plate(h.who); p.position.set(-19.2, .14, 17); G.add(p); return; }
      const id = modelOf(h), p = plot(id, h.am, h.plus, { ...h.who, name: h.name, flag: h.flag }), base = p.getObjectByName('hotel'); if (h.paint) repaint(base, id, h.paint); if (h.cond < 45 && id !== 'motelWorn') weather(base); G.add(p);
      if (h.work === 'shut') { const c = again('crane', 24, -13, 0, G, 0); c.scale.setScalar(.95); } else if (h.work) again('truck', -12, 21.6, 0, G, 0);
    },
    lot(h, G) { const g = (kept.lot = kept.lot || lotModel()).clone(); g.position.x = PLOT.x; G.add(g); },
    hq(h, G) { const g = make(['', 'officeShop', 'officeFloor', h.own ? 'towerOwn' : 'towerRent'][h.lv]); dress(g, h.who); G.add(g); },
    gift(h, G) { const g = h.k === 'school' ? schoolModel() : make(h.k === 'wing' ? 'hospital' : 'library'); dress(g, h.who); G.add(g); },
    green(h, G) { const k = new Kit(); k.box(34, .1, 32, 0, 0, 0, '#79bd58').box(34, .06, 2.4, 0, .1, 4, '#e4d6b5').box(2.4, .06, 32, 0, .1, 0, '#e4d6b5').cyl(4, 4, .08, 0, .1, 4, '#e4d6b5', 20); G.add(k.done('green')); for (const [x, z] of [[-12, -9], [-7, -4], [9, -10], [13, -3], [-13, 11], [12, 11]]) again(x === 9 ? 'pine' : 'tree', x, z, 0, G, .1); again('bench', -6, 7.4, Math.PI, G, .1); again('bench', 6, 7.4, Math.PI, G, .1); },
    park(h, G) { again('fountain', 0, 0, 0, G, 0); for (const [x, z] of [[-14, -8], [14, -8], [-14, 9], [14, 9], [0, -13]]) again('tree', x, z, 0, G, 0); again('bench', -6, 9, 0, G, 0); again('bench', 8, 9, 0, G, 0); }
  };
  const box = new T.Box3(), wideOf = { exchange: 12, auction: 17, deals: 15, home: 15 }; // half the width of each building that is not a full block
  function build(t) { // one at a time, so the game never freezes
    const G = new T.Group(); makers[t.kind](t.want, G); G.position.set(t.x, .14, t.z); if (t.kind === 'hotel') ownLit(G); quiet(G);
    if (t.G) { scene.remove(t.G); drop(t.G); t.G.traverse(m => { if (m.userData.own) m.geometry.dispose(); }); } t.G = G; t.built = t.look; t.occ = -1; scene.add(G);
    const b = G.getObjectByName('hotel') || G; box.setFromObject(b); t.top = Math.min(box.max.y, 110); t.tall = box.clone(); box.setFromObject(G); t.all = box.clone(); t.all.max.y = Math.min(t.all.max.y, 7); lamps(G); dirty = shade = true;
  }
  const lamps = G => G.traverse(m => { if (m.name === 'lit') m.visible = !!night; });
  function data(d) {
    const moved = d.city !== at || !cities[at]; if (moved) { for (const t of things.values()) { if (t.G) t.G.visible = false; if (t.btn) { t.btn.remove(); t.btn = null; } } queue = []; things = sets[d.city] = sets[d.city] || new Map(); enter(d.city); mood = ''; for (const t of things.values()) if (t.G) t.G.visible = true; fly = null; vel = [0, 0]; shade = true; }
    const live = new Set(), add = (key, kind, x, z, want, look, tag) => { live.add(key); let t = things.get(key); if (!t) things.set(key, t = { key, kind }); if (t.kind !== kind) { t.kind = kind; t.built = null; } Object.assign(t, { x, z, want, look, tag }); if (t.built !== look && !queue.includes(t)) queue.push(t); return t; };
    const off = new Set(d.hide || []); for (const h of d.hotels) { const [x, z] = cell(h.d, h.slot), who = [h.who.color, h.who.mark.d, h.who.plate, h.flag && h.flag.color + h.flag.mark.d]; add(`${h.d},${h.slot}`, 'hotel', x - PLOT.x, z, h, JSON.stringify([h.id, h.name, h.t, h.am, h.plus, h.work, h.paint, h.work === 'build' ? 0 : modelOf(h), h.cond < 45, who]), !h.on && off.has(h.mine ? 'you' : h.sale ? 'sale' : 'foe') ? null : { a: 'sel', v: '' + h.id, name: h.tag || h.name, say: h.say, icon: h.icon, color: h.who.color, cls: h.mine ? 'mine' : h.sale ? 'sale' : '', on: h.on, pop: h.pop, rank: h.on ? 0 : h.mine ? 1 : 2 }); }
    for (const l of d.lots) { const [x, z] = cell(...l); add(l.join(), 'lot', x - PLOT.x, z, l, 'lot', off.has('sale') && d.lotOn !== l.join() ? null : { a: 'lot', v: l.join(), name: 'Lot', say: d.lotSay[l[0] % 3], cls: 'lot', on: d.lotOn === l.join(), rank: 4 }); }
    if (d.hq) add('hq', d.hq.lv ? 'hq' : 'park', WEST + (d.hq.lv ? 0 : 2), ROW(3), d.hq, JSON.stringify([d.hq.lv, d.hq.own, d.hq.who.color, d.hq.who.company, d.hq.who.mark.d]), d.hq.lv && !off.has('you') ? { a: 'go', v: 'money', name: d.hq.name, say: d.hq.name + ', your office', cls: 'place', rank: 3 } : null);
    const spots = at === 1 ? { school: [block(0)[0] + 18, block(0)[1]], library: [block(1)[0] + 15, block(1)[1]], wing: [block(2)[0] + 15, block(2)[1]] } : { school: [block(0)[0] + 18, block(0)[1]], library: [block(2)[0] - 16, block(2)[1]], wing: [block(1)[0] + 15, block(1)[1]] }; for (const k in spots) if (!d.gifts.some(g => g.k === k)) add('gift' + k, 'green', ...spots[k], 0, 'green', null); for (const g of d.gifts) add('gift' + g.k, 'gift', ...spots[g.k], g, JSON.stringify([g.k, g.who.company]), { name: g.name, cls: 'plain', rank: 5 });
    for (const p of d.places) { const spot = (at === 1 ? { bank: [block(1)[0] - 14, block(1)[1], 27], hall: [WEST - 21, ROW(2), 30], deals: [WEST + 14, ROW(1) - 8, 17], chalet: [WEST, ROW(0), 21] } : { bank: [block(1)[0] - 14, block(1)[1], 27], club: [WEST - 11, ROW(4) + 25, 22], hall: [WEST - 13, ROW(2), 44], exchange: [WEST - 20, ROW(0), 53], auction: [WEST + 14, ROW(0), 24], deals: [WEST + 13, ROW(1) - 8, 17], home: [WEST - 20, ROW(1) - 8, 19] })[p.k]; live.add(p.k); if (!things.has(p.k)) things.set(p.k, {}); Object.assign(things.get(p.k), { key: p.k, kind: 'place', built: 1, look: 1, x: spot[0], z: spot[1], top: spot[2], tag: off.has('place') ? null : { a: p.a, v: p.v, name: p.name, say: p.say, cls: 'place', rank: 3 }, all: new T.Box3(new T.Vector3(spot[0] - (wideOf[p.k] || 20), 0, spot[1] - 13), new T.Vector3(spot[0] + (wideOf[p.k] || 20), 14, spot[1] + 13)) }); }
    for (const [key, t] of things) if (!live.has(key)) { if (t.G) { scene.remove(t.G); drop(t.G); shade = true; } if (t.btn) t.btn.remove(); things.delete(key); }
    queue = queue.filter(t => things.get(t.key) === t);
    for (const t of things.values()) if (t.kind === 'hotel' && t.want.on) { ring.position.set(t.x + PLOT.x, 0, t.z); } ring.visible = d.hotels.some(h => h.on) || !!d.lotOn; if (d.lotOn) { const [x, z] = cell(...d.lotOn.split(',').map(Number)); ring.position.set(x, 0, z); }
    if (pad !== d.pad) { pad = d.pad; if (W) aim(); }
    busy = d.busy.map(b => clamp(b, .5, 1.7));
    const look2 = [at, d.night, !!d.snow].join(); if (mood !== look2) {
      mood = look2; night = d.night; const snow = !!d.snow, c = cities[at]; setSnow(snow ? 1 : 0); setNight(night ? 1 : 0); c.mood(snow, night, calm); for (const m of c.curb) m.material.color.set(snow ? '#d5dde2' : '#d8d0c1');
      scene.background.set(snow ? night ? '#5b7fa0' : '#dbe6ee' : night ? '#1f4d4a' : '#86b566'); hemi.color.set(night ? '#6d8fd0' : '#d8efff'); hemi.groundColor.set(night ? '#4a5378' : '#b9a98c'); hemi.intensity = night ? snow ? 1.3 : 1.9 : snow ? 2 : 2.3; sun.color.set(night ? '#8fb0ff' : '#fff1d6'); sun.intensity = night ? .8 : snow ? 2.9 : 3.2;
      town.traverse(m => { if (m.name === 'lit') { m.visible = night; m.geometry.setDrawRange(0, Math.round(m.geometry.index.count / 6 * .55) * 6); } }); for (const t of things.values()) if (t.G) lamps(t.G); shade = true; }
    if (moved && ready && mounted) { const h = d.hotels.find(h => h.mine); calmly(() => h ? look(h.id) : dist(at === 1 ? 2 : 0)); }
    label(); wake();
  }
  // ---------- name tags are real buttons, so taps, keys and screen readers use the same code as the drawn street ----------
  function label() { for (const t of things.values()) { const g = t.tag; if (!g) { if (t.btn) { t.btn.remove(); t.btn = null; } continue; } if (!t.btn || (t.btn.tagName === 'BUTTON') !== !!g.a) { if (t.btn) t.btn.remove(); t.btn = document.createElement(g.a ? 'button' : 'span'); tags.append(t.btn); t.sig = ''; } const sig = JSON.stringify(g); if (t.sig === sig) continue; t.sig = sig; const b = t.btn; b.style.background = g.cls === 'mine' ? g.color : ''; b.className = 'tag ' + (g.cls || '') + (g.on ? ' on' : ''); if (g.a) { b.dataset.a = g.a; b.dataset.v = g.v; b.setAttribute('aria-label', g.say); } b.replaceChildren(); if (g.icon) { b.insertAdjacentHTML('beforeend', g.icon); b.firstElementChild.style.background = g.color; } const n = document.createElement('b'); n.textContent = g.name; b.append(n); if (g.pop && !calm) { const p = document.createElement('i'); p.className = 'pop3 ' + (g.pop[0] === '-' ? 'dn' : 'up'); p.textContent = g.pop; b.append(p); } b.w = 0; } dirty = true; }
  const v = new T.Vector3();
  function pins() {
    const L = [...things.values()].filter(t => t.btn).sort((a, b) => a.tag.rank - b.tag.rank || b.x + b.z - a.x - a.z), used = [];
    for (const t of L) if (!t.btn.w) { t.btn.classList.remove('small'); t.btn.w = t.btn.offsetWidth; }
    for (const t of L) { v.set(t.x, (t.top || 8) + 2, t.z).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh; let w = t.btn.w; const hits = w => used.some(u => Math.abs(u[0] - x) < (u[2] + w) / 2 + 3 && Math.abs(u[1] - y) < 27), small = t.tag.rank && (s < 1.9 && t.tag.rank > 1 || hits(w)); if (small) w = 30; const off = !t.tag.a && small; t.btn.classList.toggle('small', !!small); t.btn.style.display = off ? 'none' : ''; if (!off) used.push([x, y, w]); t.btn.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }
  }

  // ---------- camera: slides and zooms, never turns ----------
  let W = 0, Hh = 0, s = 2.4, tx = 0, tz = 0, fly = null, vel = [0, 0], home = 0, pad = 0; // pad: how much of the top the goal card covers
  const lim = () => [Math.max(W / 360, Hh / 330, .9), Math.max(W, 380) / 42], across = (dx, dy) => { const a = dx / s, b = dy / s / SIN; return [(a + b) * HALF, (b - a) * HALF]; };
  function aim() { const [lo, hi] = lim(); s = clamp(s, lo, hi); tx = clamp(tx, -200, 118); tz = clamp(tz, at === 1 ? -230 : -138, 190); Object.assign(cam, { left: -W / 2 / s, right: W / 2 / s, top: (Hh + pad) / 2 / s, bottom: -(Hh - pad) / 2 / s }); cam.position.set(tx, 0, tz).addScaledVector(DIR, 700); cam.lookAt(tx, 0, tz); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); dirty = true; }
  const slide = (dx, dy) => { const [x, z] = across(dx, dy); tx -= x; tz -= z; aim(); };
  function zoom(k, px = W / 2, py = (Hh + pad) / 2) { fly = null; const [lo, hi] = lim(), n = clamp(s * k, lo, hi), [x, z] = across(px - W / 2, py - (Hh + pad) / 2), f = 1 - s / n; tx += x * f; tz += z * f; s = n; home = s; aim(); wake(); }
  function go(x, z, n = s) { const [lo, hi] = lim(); n = clamp(n, lo, hi); if (calm || !mounted) { tx = x; tz = z; s = n; aim(); return wake(); } fly = { x, z, n, x0: tx, z0: tz, n0: s, k: 0 }; wake(); }
  function look(id, fit) { const t = [...things.values()].find(t => t.kind === 'hotel' && t.want.id === id); if (!t) return; const h = (t.top || 14) * .82, lift = h / 2 / SIN * HALF, need = Math.min(W / 88, (Hh - pad) / (h + 52)); go(t.x + PLOT.x * .7 - lift, t.z - lift, fit ? Math.min(home || s, need) : Math.max(home || s, Math.min(need, 3))); }
  const calmly = f => { const was = mounted; mounted = false; f(); mounted = was; }; // jump, do not slide
  const dist = i => { const n = Math.min(W / 270, (Hh - pad) / 150); go(COL[1], ROW(back(i) * 2) + (at === 1 && i === 2 ? 0 : 18), Math.max(n, 1.2)); };
  function size() { const p = el.parentElement; if (!p) return; const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return; const first = !W; W = w; Hh = h; R.setPixelRatio(Math.min(devicePixelRatio, 2)); R.setSize(W, Hh, false); if (first) s = home = Math.max(W / 190, 2); aim(); if (mounted) paint(0); wake(); }

  const fingers = new Map(); let moved = 0, gap = 0, last2 = 0;
  const mid = () => { const a = [...fingers.values()]; return [a.reduce((n, p) => n + p[0], 0) / a.length, a.reduce((n, p) => n + p[1], 0) / a.length]; }, spread = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  el.addEventListener('pointerdown', e => { if (!fingers.size) moved = 0; if (e.target.closest('.zoom') || e.button) return; fingers.set(e.pointerId, [e.clientX, e.clientY]); fly = null; vel = [0, 0]; if (fingers.size === 2) { gap = spread(); moved = 99; } });
  el.addEventListener('pointermove', e => { const p = fingers.get(e.pointerId); if (!p) return; const a = mid(); fingers.set(e.pointerId, [e.clientX, e.clientY]); const b = mid(), dx = b[0] - a[0], dy = b[1] - a[1]; moved += Math.abs(dx) + Math.abs(dy); if (moved < 8) return; if (!el.hasPointerCapture(e.pointerId)) try { el.setPointerCapture(e.pointerId); } catch (x) { } if (fingers.size === 2) { const g = spread(), r = el.getBoundingClientRect(); zoom(g / gap, b[0] - r.left, b[1] - r.top); gap = g; } slide(dx, dy); vel = [dx, dy]; last2 = e.timeStamp; wake(); });
  const up = e => { if (!fingers.delete(e.pointerId)) return; if (e.type === 'pointerup' && !fingers.size && moved < 8 && !e.target.closest('.tag')) tap(e); if (calm || e.timeStamp - last2 > 60) vel = [0, 0]; wake(); };
  el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up); el.addEventListener('click', e => { if (moved >= 8 && e.detail) { e.stopPropagation(); e.preventDefault(); } }, true);
  el.addEventListener('wheel', e => { e.preventDefault(); const r = el.getBoundingClientRect(); fly = null; if (e.ctrlKey || !e.deltaX) zoom(Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0015)), e.clientX - r.left, e.clientY - r.top); else slide(-e.deltaX, -e.deltaY); wake(); }, { passive: false });
  zoomBox.children[0].onclick = () => { zoom(1.4); }; zoomBox.children[1].onclick = () => { zoom(.71); };
  const keys = { ArrowLeft: [60, 0], ArrowRight: [-60, 0], ArrowUp: [0, 60], ArrowDown: [0, -60] };
  const key = e => { if (keys[e.key]) slide(...keys[e.key]); else if (e.key === '+' || e.key === '=') zoom(1.25); else if (e.key === '-') zoom(.8); else return; e.preventDefault(); wake(); };
  const ray = new T.Raycaster(), hit = new T.Vector3();
  function tap(e) { const r = el.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / Hh * 2), cam); let best = null, far = 1e9; for (const t of things.values()) if (t.tag && t.tag.a) for (const b of [t.all, t.kind === 'hotel' && t.tall]) if (b && ray.ray.intersectBox(b, hit)) { const n = hit.distanceTo(ray.ray.origin); if (n < far) { far = n; best = t; } } if (best) best.btn.click(); }

  // ---------- drawing ----------
  let then = 0, slow = 0, frames = 0, still = false, guard = true;
  function paint(dt) { if (fly) { fly.k = Math.min(1, fly.k + dt / .6); const u = 1 - (1 - fly.k) ** 3; tx = fly.x0 + (fly.x - fly.x0) * u; tz = fly.z0 + (fly.z - fly.z0) * u; s = fly.n0 * (fly.n / fly.n0) ** u; aim(); if (fly.k === 1) fly = null; } for (const t of things.values()) if (t.kind === 'hotel' && t.G && t.occ !== t.want.occ) { t.occ = t.want.occ; fill(t.G, t.occ); } if (shade) { R.shadowMap.needsUpdate = true; shade = false; } R.render(scene, cam); pins(); dirty = false; }
  function tick(now) {
    if (!running) return; if (queue.length) { build(queue.shift()); if (ready && mounted) { shade = !queue.length; paint(Math.min(.1, (now - then) / 1000)); shade = !!queue.length; } if (!queue.length && !ready) { ready = true; onReady(); } then = now; } else if (mounted) {
      const dt = Math.min(.1, (now - then) / 1000), live = !calm && !still; if (live && !fly && !fingers.size && now - then < 30) return requestAnimationFrame(tick);
      if (live) { move(dt); if (guard && ++frames > 20) { slow += now - then > 90 ? 1 : 0; if (slow > 40 && slow > (frames - 20) * .6) { guard = false; onSlow(); } } }
      if (!fingers.size && (Math.abs(vel[0]) > .3 || Math.abs(vel[1]) > .3)) { slide(...vel); vel = vel.map(x => x * .92); } if (live || dirty || fly) paint(dt); then = now;
    }
    if (document.hidden || !queue.length && (!mounted || (calm || still) && !dirty && !fly)) { running = false; return; } requestAnimationFrame(tick);
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }
  document.addEventListener('visibilitychange', wake); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); onSlow(); });
  el.info = () => ({ ...R.info.render, x: tx, z: tz, s, left: queue.length + (fly ? 1 : 0), at: id => { const t = [...things.values()].find(t => t.kind === 'hotel' && t.want.id === id); v.set(t.x, 3, t.z + 10).project(cam); const r = el.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * W, r.top + (1 - v.y) / 2 * Hh]; } }); // for the browser test
  return { el, data, look, dist, size, key, ready: () => ready, mount(on) { mounted = on; if (on) { size(); wake(); } }, still(on) { if (still !== on) { still = on; if (on) home = home || s; wake(); } }, patient() { guard = false; } };
}
