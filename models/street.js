// The cities in 3D. Draws what ui.js tells it, and holds no rules. Each city is one file in models/cities, loaded the first time it is visited. "npm run street" packs it all.
import { driving } from './drive.js';
import * as T from 'three';
import { make, plot, neighbors, plate, dress, drop, repaint, weather, addHotels, setNight, setSnow, setFont, faceCamera, lightUp, onRoof, EYE, VIEW as DIR, eyeAt, Kit, PLOT, COMPANY } from './models.js';
import { COL, ROW, WEST, CITY_COL, clamp, random, bag, pools, mergeGeometries } from './tools.js';
import { gate, GATES } from './gates.js';
import { landmark, clearSite, SITES } from './landmarks.js';
import { rental, drawRental, rentLot, clearLots, isBig, SITE } from './rentals.js';
import { site, extraSite, wrap, barred } from './building.js';
import { city as avalon } from './cities/avalon.js';
export * from './tools.js'; // the city files load these from here

// City files by the city's place in the game
export const FILES = [, 'pine', 'kings', 'millbrook', 'calder', 'merrin', 'mesa', 'halden', 'frost', 'vine', 'brisa', 'carrow', 'silver', 'coral', 'aurelia'];
const defs = [avalon];
// a city drawn since #464 carries its own arch and lamps (gates) and the spot of its landmark (site)
export const own = (name, c) => { if (c.gates) GATES[name] = c.gates; if (c.site) SITES[name] = c.site; };

// ---------- where things stand ----------
// Every city has three streets from back to front, two rows each: three plots, then two plots and a city block. order says which street sits where
let at = 0, def = avalon; // the city on screen
const back = d => def.order[d % 3];
// A city with a plan of its own says where each lot is and which way it faces: lots[street][slot] = [x, z, turn]
const cell = (d, slot) => def.plan ? def.plan.lots[d % 3][slot] : slot < 3 ? [COL[slot], ROW(back(d) * 2)] : [COL.filter((_, i) => i !== CITY_COL[d % 3])[slot - 3], ROW(back(d) * 2 + 1)];
const aside = (x, z, ry = 0, n = PLOT.x) => [x - n * Math.cos(ry), z + n * Math.sin(ry)]; // the hotel stands left of the middle of its plot
const block = d => [COL[CITY_COL[d]], ROW(back(d) * 2 + 1)];
// A hotel keeps its style as it grows, whoever owns it: the one its owner picked (h.look), or the one the city gave it
const STYLE = { starter: ['motelWorn', 'inn', 'business'], old: ['gatehouse', 'manor', 'grand'], modern: ['designMotel', 'stacked', 'skybridge'], city: ['walkUp', 'corner', 'deco'], resort: ['bungalows', 'palazzo', 'resort'], alpine: ['skiInn', 'lodge', 'summitLodge'] };
const has = (o, k) => !!o && Object.hasOwn(o, k);
export const lookOf = (h, c = def) => { const p = c.styles[h.d % 3]; return has(STYLE, h.look) || has(c.hotels, h.look) ? h.look : p[(h.id - 1) % p.length]; };
export const lookIn = async (h, c) => lookOf(h, defs[c] || (await import(new URL(`./city-${FILES[c]}.js`, import.meta.url).href)).city); // for a city that may not be on screen
export const modelOf = (h, c = def) => { const k = lookOf(h, c), own = c.hotels && c.hotels[k], id = own ? own[h.t - 1].id || own[h.t - 1] : STYLE[k][h.t - 1]; return id === 'motelWorn' && h.cond >= 50 ? 'motelNew' : id === 'grand' && (c.chateau || h.id % 2) ? 'chateau' : id; };

const SIN = EYE.y, FLAT = Math.hypot(EYE.x, EYE.z);
const quiet = (o, eye = DIR) => { o.updateMatrixWorld(true); o.traverse(m => { m.matrixAutoUpdate = false; if (m.isMesh) faceCamera(m, eye); }); return o; };

export async function create({ calm, onReady, onMiss = () => { } }) {
  setFont('Figtree, sans-serif'); await document.fonts.load('800 40px Figtree').catch(() => { });
  const el = document.createElement('div'); el.className = 'street3'; el.innerHTML = '<canvas aria-hidden="true"></canvas><div class="tags"></div><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div>';
  const [canvas, tags, zoomBox] = el.children, R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' });
  R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 1700), hemi = new T.HemisphereLight(), sun = new T.DirectionalLight(); scene.background = new T.Color();
  sun.castShadow = true; sun.shadow.mapSize.setScalar(Math.min(4096, R.capabilities.maxTextureSize)); sun.shadow.bias = -.0005; sun.shadow.normalBias = .3; sun.position.set(-160, 240, 176); sun.target.position.set(-40, 0, 0); Object.assign(sun.shadow.camera, { left: -230, right: 230, top: 230, bottom: -230, near: 20, far: 620 }); scene.add(hemi, sun, sun.target);

  // ---------- the city that is always there ----------
  let town; const seeded = random();
  const slab = (w, d, x, z, c, y = 0, h = .4) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), new T.MeshStandardMaterial({ color: c, roughness: .95 })); m.position.set(x, y - h / 2, z); m.receiveShadow = true; town.add(m); return m; };
  const put = (id, x, z, ry = 0, to = town, y = .2) => { const g = make(id); g.position.set(x, y, z); g.rotation.y = ry; to.add(g); return g; }, kept = {}, again = (id, x, z, ry = 0, to = town, y = .2) => { const g = (kept[id] = kept[id] || make(id)).clone(); g.position.set(x, y, z); g.rotation.y = ry; to.add(g); return g; };
  const O = new T.Object3D(), crew = (id, n) => { const b = make(id).getObjectByName('body'), m = new T.InstancedMesh(b.geometry, b.material, n); m.frustumCulled = false; scene.add(m); return m; };
  function streets() { const pads = [], pad = (x, z) => pads.push(new T.BoxGeometry(74, .4, 39).translate(x, -.07, z)); slab(394, 326, -52, 3, def.road || '#5a6068');
    for (let r = 0; r < 6; r++) for (const x of COL) pad(x, ROW(r));
    for (let r = 0; r < 4; r++) pad(WEST, ROW(r));
    const curb = new T.Mesh(mergeGeometries(pads), new T.MeshStandardMaterial({ color: '#d8d0c1', roughness: .95 })); curb.receiveShadow = true; town.add(curb);
    if (def.dash !== null) { const n = new T.InstancedMesh(new T.PlaneGeometry(3, .25).rotateX(-Math.PI / 2).translate(0, .03, 0), new T.MeshStandardMaterial({ color: def.dash || '#f3e9c8' }), 900), o = new T.Object3D(); let i = 0; const cut = [-135, -43, 43]; const dash = (x, z, ry, sx = 1, sz = 1) => { o.position.set(x, .04, z); o.rotation.y = ry; o.scale.set(sx, 1, sz); o.updateMatrix(); n.setMatrixAt(i++, o.matrix); };
    for (let r = -1; r < 6; r++) { const z = ROW(r) + 25.5; for (let x = -244; x < 144; x += 8) if (!cut.some(c => Math.abs(x - c) < 10)) dash(x, z, 0); for (const c of cut) for (let k = -2; k < 3; k++) dash(c - 8.5, z + k * 2, 0, .8, 4); }
    for (const x of cut) for (let r = 0; r < 6; r++) for (let z = -15; z < 16; z += 7.5) dash(x, ROW(r) + z, Math.PI / 2); n.count = i; n.receiveShadow = true; town.add(n); }
    return curb; }
  // each city is built the first time it is shown, and the ones not seen for a while are let go
  const cities = [], sets = [], walkers = {}, loading = {}; let recent = [];
  const load = c => loading[c] = loading[c] || import(new URL(`./city-${FILES[c]}.js`, import.meta.url).href).then(m => { defs[c] = m.city; own(FILES[c], m.city); for (const k in m.city.hotels) addHotels(m.city.hotels[k]); onReady(); }).catch(() => { delete loading[c]; onMiss(c); });
  const free = o => { scene.remove(o); drop(o); o.traverse(m => { if (m.geometry) m.geometry.dispose(); if (m.isInstancedMesh) m.dispose(); }); };
  function enter(c, lets) {
    if (cities[at]) cities[at].town.visible = cities[at].group.visible = false; at = c; def = defs[c]; eyeAt(def.turn, DIR);
    if (!cities[c]) { town = new T.Group(); scene.add(town); const x = def.build({ town, scene, slab, streets, put, again, bag: cell => bag(town, cell), seeded: c > 1 ? random(9 + c) : seeded, block, calm }); cities[c] = { ...x, town }; clearSite(FILES[c] || 'avalon', town); if (lets && def.plan && def.plan.rentals && lets.some(l => l.at === 'big')) clearLots(town, [...def.plan.rentals.map(p => [...p, 23.4, 17.4]), ...def.plan.big ? [[...def.plan.big, SITE[0] / 2 + .4, SITE[1] / 2 + .4]] : []]); quiet(town); }
    sunAt = null;
    recent = [c, ...recent.filter(x => x !== c)]; for (const x of recent.splice(4)) if (x) { free(cities[x].town); free(cities[x].group); for (const t of sets[x].values()) if (t.G) free(t.G); delete cities[x]; delete sets[x]; } else recent.push(x);
    const now = cities[c]; town = now.town; town.visible = now.group.visible = true;
    if (def.plan) { const { roads, walks } = def.plan; rides.forEach((r, i) => { const q = r.road = roads[i % roads.length], w = q.len; r.lo = 0; r.hi = w; r.x = ((r.x % w) + w) % w; r.d = def.order.indexOf(q.d); }); walk.forEach((p, i) => { const q = p.road = walks[i % walks.length]; p.d = def.order.indexOf(q.d); p.x = ((p.x % q.len) + q.len) % q.len; }); } else { for (const r of rides) { r.road = null;[r.lo, r.hi] = def.main && def.main[r.r] || [r.r === 4 ? -138 : -244, 142]; /* the big block in the southwest has no road through it */ r.d = def.order.indexOf(clamp(Math.floor(r.r / 2), 0, 2)); } for (const p of walk) { p.road = null; p.d = def.order.indexOf(Math.floor(p.r / 2)); } }
    for (const c of [...rides, ...walk]) { c.turn = null; if (c.road) [c.lo, c.hi] = waysOf().reach(c.road); if (c.road && (c.x < c.lo || c.x > c.hi)) c.x = c.lo + (c.x - c.lo) % (c.hi - c.lo + .001); if (c.x < c.lo) c.x += c.hi - c.lo; }
    cars.forEach((c, i) => { c.own = c.own || c.m.geometry; c.m.geometry = now.rides && now.rides[i] || c.own; }); folk.geometry = now.walker || (def.cold ? walkers.cold : walkers.warm); move(0);
  }

  // ---------- cars and people ----------
  const cars = ['sedan', 'taxi', 'sedan', 'truck', 'shuttle'].map((id, k) => ({ m: crew(id, 6), k })), rides = cars.flatMap(({ m, k }) => Array.from({ length: 6 }, (_, i) => { const r = (i * 3 + k) % 7 - 1, way = (i + k) % 2 ? 1 : -1; return { m, i, z: ROW(r) + 25.5 + way * 2.6, r, way, lo: -244, hi: 142, x: -244 + seeded() * 386, v: 9 + seeded() * 5, on: seeded() }; }));
  { const c = cars[2].m, a = c.geometry.attributes.color.clone(), g = c.geometry.clone(); for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = a.getY(i); if (x > .4 && y < .08) a.setXYZ(i, .05 * x, .24 * x, .42 * x); } g.setAttribute('color', a); c.geometry = g; }
  const folk = crew('guest', 34), walk = Array.from({ length: 34 }, (_, i) => { const r = i % 6; return { x: -220 + seeded() * 340, z: ROW(r) + 18.2 + seeded() * 1.6, r, v: (1 + seeded()) * (i % 2 ? 1 : -1), on: seeded() }; });
  walkers.warm = folk.geometry; { const k = new Kit(); k.box(.44, .8, .3, 0, 0, 0, '#24303a').cyl(.26, .34, .75, 0, .7, 0, '#c4452f', 8).ball(.24, 0, 1.66, 0, '#f0c9a4', 1).ball(.27, 0, 1.8, -.03, '#f3ead6', 1).ball(.1, 0, 2.08, 0, '#c4452f', 0); walkers.cold = k.done('x').getObjectByName('body').geometry; }
  // Nothing on a street may appear or vanish while you look at it (#776). A car that comes to the end of a street turns into the one it meets there, or turns round where there is none,
  // and people turn back at the end of a pavement. How many are out changes with the week, so the extra ones come and go only outside the picture.
  let busy = [1, 1, 1], clock = 0; const spot = new T.Vector3(), ways = new Map(), waysOf = () => { if (!ways.has(def)) ways.set(def, driving(def.plan.roads, def.lim)); return ways.get(def); };
  const away = (x, z) => { spot.set(x, 1, z).project(cam); return Math.abs(spot.x) > 1.08 || Math.abs(spot.y) > 1.08; };
  const out = (c, want, x, z, dt) => { if (c.out !== want && (!dt || away(x, z))) c.out = want; return c.out; };
  function move(dt) {
    clock += dt;
    for (const c of rides) if (c.road) { const [x, z, a] = waysOf().drive(c, dt); c.at = [x, z]; c.d = def.order.indexOf(c.road.d); O.position.set(x, .05, z); O.rotation.set(0, a, 0); O.scale.setScalar(out(c, c.on < .62 * busy[c.d] * (def.cars ?? 1), x, z, dt) ? 1.15 : 0); O.updateMatrix(); c.m.setMatrixAt(c.i, O.matrix); } else { c.x += c.v * c.way * dt; const wide = c.hi - c.lo; if (c.x > c.hi) c.x -= wide; if (c.x < c.lo) c.x += wide; const s = c.on < .62 * busy[c.d] * (def.cars ?? 1) ? clamp(Math.min(c.hi - c.x, c.x - c.lo) / 6, .01, 1) : 0; O.position.set(c.x, .05, c.z); O.rotation.set(0, c.way > 0 ? 0 : Math.PI, 0); O.scale.setScalar(s * 1.15); O.updateMatrix(); c.m.setMatrixAt(c.i, O.matrix); }
    walk.forEach((p, i) => { p.x += p.v * dt; const hi = p.road ? p.hi : 122, lo = p.road ? p.lo : p.r === 4 ? -138 : -222; if (p.x > hi) { p.x = hi; p.v = -Math.abs(p.v); } if (p.x < lo) { p.x = lo; p.v = Math.abs(p.v); } const [px, pz, pr] = p.road ? p.road.at(p.x, i % 3 * .7 - .7) : [p.x, p.z, 0]; p.at = [px, pz]; O.position.set(px, .15 + Math.abs(Math.sin(clock * 6 + i)) * .1, pz); const face = pr + (p.v > 0 ? Math.PI / 2 : -Math.PI / 2), by = dt ? Math.atan2(Math.sin(face - p.face), Math.cos(face - p.face)) : 0; p.face = dt ? p.face + by * Math.min(1, dt * 5) : face; O.rotation.set(0, p.face, 0); O.scale.setScalar(out(p, p.on < .7 * busy[p.d] * (def.folk ?? 1), px, pz, dt) ? 1.25 : 0); O.updateMatrix(); folk.setMatrixAt(i, O.matrix); });
    for (const c of cars) c.m.instanceMatrix.needsUpdate = true; folk.instanceMatrix.needsUpdate = true;
    if (cities[at]) cities[at].move(clock, dt, tx, tz, busy);
  }

  // ---------- hotels, lots and your own buildings ----------
  // things: key -> what stands there now. look: a string that changes only when the model has to be rebuilt
  let things = new Map(); let here = 0, queue = [], ready = false, night = null, cover = 0, mood = '', shownLet = '', dirty = true, shade = true, mounted = false, running = false;
  const ring = (() => { const g = new T.Group(), m = new T.MeshBasicMaterial({ color: '#ffd34d' }); for (const [w, d, x, z] of [[74, 1.4, 0, 19.2], [74, 1.4, 0, -19.2], [1.4, 39.8, 36.6, 0], [1.4, 39.8, -36.6, 0]]) { const b = new T.Mesh(new T.BoxGeometry(w, .5, d), m); b.position.set(x, .3, z); g.add(b); } g.visible = false; scene.add(g); return g; })();
  const ownLit = o => o.traverse(m => { if (m.name !== 'lit') return; const g = new T.BufferGeometry(); g.index = m.geometry.index; g.attributes = m.geometry.attributes; g.boundingSphere = m.geometry.boundingSphere; m.geometry = g; }); // same data, its own count of lit windows
  const fill = (o, occ) => o.traverse(m => { if (m.name === 'lit') lightUp(m.geometry, occ); });
  function lotModel(c = '#a3b56f') { const k = new Kit(); k.box(71, .12, 36, 0, 0, 0, c); for (const z of [-17.6, 17.6]) for (let i = 0; i < 18; i++) k.box(3.6, .5, .16, -33.6 + i * 3.95, 1, z, '#ffffff').box(.2, 1.7, .2, -35.4 + i * 3.95, 0, z, '#ffffff'); for (const x of [-35.4, 35.4]) for (let i = 0; i < 9; i++) k.box(.16, .5, 3.6, x, 1, -15.6 + i * 3.9, '#ffffff'); for (let i = 0; i < 12; i++) k.bush(-30 + seeded() * 60, -13 + seeded() * 22, .5 + seeded() * .6, .1); return k.done('lot'); }
  function schoolModel() { const k = new Kit(), B = '#a9573d', L = '#f7efdd'; k.box(30, .15, 26, 0, 0, 0, '#79bd58').box(20, 7, 10, 0, .15, -3, B).box(20.6, .5, 10.6, 0, 7, -3, L).hip(21, 11, 3.6, 12, 0, 7.5, -3, '#4d5a66').grid(20, 10, 0, 2, 3.3, { gap: 3.2, on: 'enw' }); k.box(5, 11, 5, 0, .15, 2.4, B).box(5.6, .4, 5.6, 0, 11, 2.4, L).hip(6, 6.01, 3, .2, 0, 11.4, 2.4, '#4d5a66').finial(0, 14.2, 2.4).door(0, .3, 4.95, '#2f5d46').win(0, 7.4, 4.93, 1.6, 2).sign('YOUR NAME SCHOLARS', 9, 1, '#2f4a3c', '#f3d58c', 0, 4.6, 5.02).box(9.2, 1.2, .1, 0, 4, 4.9, L); for (const x of [-7.5, -4.2, 4.2, 7.5]) k.win(x, 1.2, 2.03, 1.4, 1.7).win(x, 4.4, 2.03, 1.4, 1.7); k.tree(-11, 8, 1, .15).tree(11, 8, 1, .15); return k.done('school'); }
  const moment = (h, G, x, z, n = 1) => { const g = make(h.show); dress(g, h.who); g.position.set(x, 0, z); g.scale.setScalar(n); G.add(g); }; // a ribbon cutting, your sign going up, or moving day
  // the board an owner puts out front. Big enough to read from the usual height
  kept.forsale = (() => { const k = new Kit(), W = '#ffffff', D = '#5b3a24'; for (const x of [-6.2, 6.2]) k.box(.9, 10.2, .9, x, 0, 0, D).box(1.3, .5, 1.3, x, 10.2, 0, W); k.box(13.6, .8, .8, 0, 8.9, 0, D).box(11.2, 5.6, .5, 0, 2.7, 0, W); for (const x of [-4.4, 4.4]) k.box(.22, .9, .22, x, 8.2, 0, '#2c363d'); k.sign('FOR SALE', 10.6, 5, '#c93a26', '#ffffff', 0, 5.5, .28); return k.done('forsale'); })();
  const makers = {
    hotel(h, G) {
      // the job, week by week (#861): n weeks done of all of them. See building.js
      const { k: job = '', a, w = 1, of = w } = h.job || {}, n = Math.max(0, of - w), who = { ...h.who, name: h.name, flag: h.flag };
      if (job === 'build') { G.add(site(modelOf({ ...h, cond: 80 }), n / of, n, who, { yard: 1 })); if (h.next) neighbors(G, h.next); const p = plate(h.who); p.position.set(-19.2, .14, 17); G.add(p); return; }
      // a bigger hotel: a scaffold goes up round the old one for the first third, and then the new one takes its place
      const up = job === 'upgrade' && h.t < 3 && n >= of / 3, extra = (job === 'amen' || job === 'better') && a, id = modelOf(up ? { ...h, t: h.t + 1, cond: 80 } : h), was = up ? modelOf(h) : id, am = extra && !h.am.includes(a) ? [...h.am, a] : up ? h.am.filter(a => a !== 'roof' || !onRoof(was)) : h.am;
      const p = plot(id, am, h.plus, who, h.next, { ...up && { base: site(id, .3 + .66 * (n - of / 3) / (of * 2 / 3 - 1 || 1), n, who, { back: 1 }) }, ...extra && { a, pad: extraSite(job === 'better' ? a + '2' : a, (n + .5) / of, n) } }), base = p.getObjectByName('hotel'); if (h.paint && !up) repaint(base, id, h.paint); if (h.cond < 45 && id !== 'motelWorn' && !up) weather(base); G.add(p);
      if (job === 'upgrade' && !up) G.add(wrap(id, 'all', (n + 1) / (of / 3), n, who)); if (job === 'wing') G.add(wrap(id, 'half', (n + 1) / of, n, who)); if (job === 'refresh') G.add(wrap(id, 'part', (n + 1) / of, n, who)); if (job === 'shut') G.add(barred());
      if (h.sale) { const g = again('forsale', 12.5, 19, Math.PI / 4, G, .1); g.name = 'forsale'; }
      if (h.show) h.show === 'ribbon' ? moment(h, G, 0, 17.4, 1.2) : moment(h, G, -1, 20.6);
    },
    lot(h, G) { const g = (kept['lot' + def.lot] = kept['lot' + def.lot] || lotModel(def.lot)).clone(); g.position.x = PLOT.x; G.add(g); if (h.next) neighbors(G, h.next); },
    // a rental building (#468): the owner's plate, a board out front while it is for sale, or a crane until it is done
    let(h, G) {
      const big = isBig(h.k), n = big ? 1.7 : 1, z = big ? 38 : 14; if (h.work) { const left = h.left || 1, of = h.of || 2; G.add(site({ key: 'let' + h.k + !!h.wide, draw: k => drawRental(h, k) }, clamp(1 - left / of, 0, .99), of - left, h.who, h.wide ? { w: 71, d: 36 } : big ? { w: SITE[0], d: SITE[1] } : { w: 46, d: 34 })); }
      else { const id = 'let' + h.k + (h.wide ? 'w' : ''), g = (kept[id] = kept[id] || rental(h)).clone(); g.name = 'rental'; if (h.worn) weather(g); G.add(g); }
      if (h.who) { const p = plate(h.who, n); p.position.set(big ? -40 : -19.2, .14, z + 1); G.add(p); } if (h.sale) { const g = again('forsale', big ? 34 : 13, z + 1, Math.PI / 4, G, .1); g.scale.setScalar(n * .8); }
    },
    letlot(h, G) { const id = 'letlot' + !!h.big; G.add((kept[id] = kept[id] || rentLot(h.big)).clone()); },
    hq(h, G) { const g = make(['', 'officeShop', 'officeFloor', h.own ? 'towerOwn' : 'towerRent'][h.lv]); dress(g, h.who); G.add(g); if (h.show) moment(h, G, 20, 20.6, 1.15); },
    gift(h, G) { const g = h.k === 'school' ? schoolModel() : make(h.k === 'wing' ? 'hospital' : 'library'); dress(g, h.who); G.add(g); },
    gate(h, G) { const { group, lit } = gate(FILES[at] || 'avalon', def.plan.lots, h); G.add(group); const p = pools(G, lit, .5); p.name = 'pool'; p.userData.own = 1; },
    mark(h, G) { const { y = 0 } = SITES[FILES[at] || 'avalon'], { model, lit } = landmark(FILES[at] || 'avalon', h.stage); G.add(model); if (lit.length) { const p = pools(G, lit, .6); p.name = 'pool'; p.userData.own = 1; } if (h.busy) again('crane', -12, -26, 0, G, 0); for (const c of G.children) c.position.y += y; },
    dest(h, G) { const { draw, down = 0, size = 1, lit = [] } = def.dest, g = draw({ night: !!night, color: h.who && h.who.color, mark: h.who && h.who.mark }, { ...h, bare: [def.dest.land || 1].flat()[h.season] || [def.dest.land || 1].flat()[0] }); g.scale.setScalar(size); g.position.y = -down * size; g.traverse(m => { if (m.isMesh) m.userData.own = 1; }); G.add(g); if (h.st > 2 && !h.shut) { const p = pools(G, lit, .6); p.name = 'pool'; p.userData.own = 1; } },
    green(h, G) { if (def.green) { const k = new Kit(); def.green(k); G.add(k.done('green')); return; } const k = new Kit(); k.box(34, .1, 32, 0, 0, 0, '#79bd58').box(34, .06, 2.4, 0, .1, 4, '#e4d6b5').box(2.4, .06, 32, 0, .1, 0, '#e4d6b5').cyl(4, 4, .08, 0, .1, 4, '#e4d6b5', 20); G.add(k.done('green')); for (const [x, z] of [[-12, -9], [-7, -4], [9, -10], [13, -3], [-13, 11], [12, 11]]) again(x === 9 ? 'pine' : 'tree', x, z, 0, G, .1); again('bench', -6, 7.4, Math.PI, G, .1); again('bench', 6, 7.4, Math.PI, G, .1); },
    park(h, G) { again('fountain', 0, 0, 0, G, 0); for (const [x, z] of [[-14, -8], [14, -8], [-14, 9], [14, 9], [0, -13]]) again('tree', x, z, 0, G, 0); again('bench', -6, 9, 0, G, 0); again('bench', 8, 9, 0, G, 0); }
  };
  const box = new T.Box3(), wideOf = { exchange: 12, auction: 17, deals: 15, home: 15 }; // half the width of each building that is not a full block
  function build(t) { // one at a time, so the game never freezes
    const G = new T.Group(); makers[t.kind](t.want, G); G.position.set(t.x, .14, t.z); G.rotation.y = t.ry || 0; if (t.kind === 'hotel' || t.kind === 'let') ownLit(G); quiet(G);
    if (t.G) { scene.remove(t.G); drop(t.G); t.G.traverse(m => { if (m.userData.own) m.geometry.dispose(); }); } t.G = G; t.built = t.look; t.occ = -1; scene.add(G);
    const b = G.getObjectByName('hotel') || G; box.setFromObject(b); t.top = Math.min(box.max.y, 110) + (t.kind === 'dest' ? 7 : 0); t.tall = box.clone(); box.setFromObject(G); t.all = box.clone(); t.all.max.y = Math.min(t.all.max.y, 7); lamps(G); dirty = shade = true;
  }
  const lamps = (G, on = !!night) => G.traverse(m => { if (m.name === 'lit' || m.name === 'pool') m.visible = on; });
  function data(d) {
    here = d.city; if (!defs[here]) { load(here); return; }
    const moved = d.city !== at || !cities[at]; if (moved) { for (const t of things.values()) { if (t.G) t.G.visible = false; if (t.btn) { t.btn.remove(); t.btn = null; } } queue = []; things = sets[d.city] = sets[d.city] || new Map(); enter(d.city, d.lets); mood = ''; for (const t of things.values()) if (t.G) t.G.visible = true; fly = null; vel = [0, 0]; shade = true; }
    const live = new Set(), add = (key, kind, x, z, want, look, tag) => { live.add(key); let t = things.get(key); if (!t) things.set(key, t = { key, kind }); if (t.kind !== kind) { t.kind = kind; t.built = null; } Object.assign(t, { x, z, want, look, tag, ry: 0, cx: x + PLOT.x, cz: z }); if (t.built !== look && !queue.includes(t)) queue.push(t); return t; };
    const off = new Set(d.hide || []); const nextTo = (d_, i) => def.plan && d.doors ? d.doors[d_ + ',' + i] || [] : null, turn = (t, x, z, ry = 0) => Object.assign(t, { ry, cx: x, cz: z }); for (const g of d.hotels) { const h = { ...g, next: nextTo(g.d, g.slot) }, [cx, cz, ry] = cell(h.d, h.slot), [x, z] = aside(cx, cz, ry), who = [h.who.color, h.who.mark.d, h.who.plate, h.flag && h.flag.color + h.flag.mark.d]; turn(add(`${h.d},${h.slot}`, 'hotel', x, z, h, JSON.stringify([h.next, h.id, h.name, h.t, h.am, h.plus, h.job, h.paint, modelOf(h), h.cond < 45, who, h.show, h.sale]), !h.on && off.has(h.mine ? 'you' : h.sale ? 'sale' : 'foe') ? null : { a: 'sel', v: '' + h.id, name: h.name, sub: h.sub, say: h.say, icon: h.icon, color: h.who.color, cls: h.mine ? 'mine' : h.sale ? 'sale' : '', on: h.on, pop: h.pop, rank: h.on ? 0 : h.mine || h.sale ? 1 : 2 }), cx, cz, ry); }
    for (const l of d.lots) { const [cx, cz, ry] = cell(...l), [x, z] = aside(cx, cz, ry), next = nextTo(...l); turn(add(l.join(), 'lot', x, z, { l, next }, 'lot' + next, off.has('sale') && d.lotOn !== l.join() ? null : { a: 'lot', v: l.join(), name: 'Lot', say: d.lotSay[l[0] % 3], cls: 'lot', on: d.lotOn === l.join(), rank: 4 }), cx, cz, ry); }
    for (const l of d.lets || []) { const spot = l.at === 'big' ? def.plan.big : Array.isArray(l.at) ? cell(...l.at) : def.plan.rentals[l.at]; if (!spot) continue; const t = turn(add('let' + l.at, l.k ? 'let' : 'letlot', spot[0], spot[1], l, JSON.stringify(l.k ? [l.k, l.work, l.left, l.worn, l.sale, l.who && [l.who.color, l.who.letter, l.who.mark && l.who.mark.d]] : 'letlot'), l.tag && !l.tag.on && off.has(l.tag.pin) ? null : l.tag), ...spot); if (l.tag && l.tag.on) t.size = l.at === 'big' ? [SITE[0] / 74, SITE[1] / 39] : Array.isArray(l.at) ? [1, 1] : [48 / 74, 36 / 39]; }
    if (d.hq) { const [hx, hz, hr] = def.plan ? def.plan.hq : [WEST + (d.hq.lv ? 0 : 2), ROW(3), 0]; turn(add('hq', d.hq.lv ? 'hq' : 'park', hx, hz, d.hq, JSON.stringify([d.hq.lv, d.hq.own, d.hq.who.color, d.hq.who.company, d.hq.who.mark.d, d.hq.show]), d.hq.lv && !off.has('you') ? { a: 'go', v: 'money', name: d.hq.name, say: d.hq.name + ', your office', cls: 'place', rank: 3 } : null), hx, hz, hr); }
    const spots = def.gifts(block); for (const k in spots) if (!d.gifts.some(g => g.k === k)) turn(add('gift' + k, 'green', spots[k][0], spots[k][1], 0, 'green', null), ...spots[k]); for (const g of d.gifts) turn(add('gift' + g.k, 'gift', spots[g.k][0], spots[g.k][1], g, JSON.stringify([g.k, g.who.company]), { name: g.name, cls: 'plain', rank: 5 }), ...spots[g.k]);
    for (const g of d.own || []) add('gate' + g.d, 'gate', 0, 0, g, JSON.stringify(g), null);
    const mk = d.mark && SITES[FILES[here] || 'avalon'].at; if (mk) turn(add('mark', 'mark', mk[0], mk[1], d.mark, 'mark' + d.mark.stage + !!d.mark.busy, off.has('place') ? null : { a: 'go', v: 'mark', name: d.mark.name, say: d.mark.say, cls: 'place', rank: 3 }), ...mk);
    if (d.dest && def.dest && def.dest.k === d.dest.k) turn(add('dest', 'dest', def.dest.at[0], def.dest.at[1], { ...d.dest, season: d.season }, JSON.stringify([d.dest, !!d.night, Array.isArray(def.dest.land) && d.season]), off.has('place') || !d.dest.label ? null : { a: 'destin', v: d.dest.k, name: d.dest.label, say: d.dest.say, cls: 'place', rank: 3 }), ...def.dest.at);
    const places = def.spots(block); for (const p of d.places) { const spot = places[p.k]; if (!spot) continue; live.add(p.k); if (!things.has(p.k)) things.set(p.k, {}); Object.assign(things.get(p.k), { key: p.k, kind: 'place', built: 1, look: 1, x: spot[0], z: spot[1], top: spot[2], tag: off.has('place') ? null : { a: p.a, v: p.v, name: p.name, say: p.say, icon: p.icon, cls: p.key ? 'place key' : 'place', rank: p.key ? 1.5 : 3 }, all: new T.Box3(new T.Vector3(spot[0] - (wideOf[p.k] || 20), 0, spot[1] - 13), new T.Vector3(spot[0] + (wideOf[p.k] || 20), 14, spot[1] + 13)) }); }
    for (const [key, t] of things) if (!live.has(key)) { if (t.G) { scene.remove(t.G); drop(t.G); shade = true; } if (t.btn) t.btn.remove(); things.delete(key); }
    queue = queue.filter(t => things.get(t.key) === t);
    for (const t of things.values()) if (t.kind === 'hotel' && t.want.on) { ring.position.set(t.cx, 0, t.cz); ring.rotation.y = t.ry; } const letOn = (d.lets || []).find(l => l.tag && l.tag.on), lt = letOn && things.get('let' + letOn.at); ring.scale.set(1, 1, 1); if (lt) { ring.position.set(lt.cx, 0, lt.cz); ring.rotation.y = lt.ry; ring.scale.set(lt.size[0], 1, lt.size[1]); } ring.visible = d.hotels.some(h => h.on) || !!d.lotOn || !!lt; if (d.lotOn) { const [x, z, ry = 0] = cell(...d.lotOn.split(',').map(Number)); ring.position.set(x, 0, z); ring.rotation.y = ry; }
    if (pad !== d.pad) { pad = d.pad; if (W) aim(); }
    if ((letOn ? here + ',' + letOn.at : '') !== shownLet) { shownLet = letOn ? here + ',' + letOn.at : ''; if (lt && !moved && W) seen(lt); } // a rental building you open slides into view, from the map or from the list
    busy = d.busy.map(b => clamp(b, .5, 1.7)); if (moved) move(0);
    const look2 = [at, d.night, d.season].join(); if (mood !== look2) {
      mood = look2; night = d.night; const season = d.season; cover = def.snow ? +def.snow(season) : 0; const snow = cover > .5, c = cities[at]; setSnow(cover); setNight(night ? 1 : 0); c.mood({ season, snow, night, calm }); c.curb.material.color.set(snow ? '#d5dde2' : def.curb || '#d8d0c1');
      const sky = { bg: snow ? night ? '#5b7fa0' : '#dbe6ee' : night ? '#1f4d4a' : '#86b566', hemi: [night ? '#6d8fd0' : '#d8efff', night ? '#4a5378' : '#b9a98c', night ? snow ? 1.3 : 1.9 : snow ? 2 : 2.3], sun: [night ? '#8fb0ff' : '#fff1d6', night ? .8 : snow ? 2.9 : 3.2], ...def.sky && def.sky(season, night) };
      scene.background.set(sky.bg); hemi.color.set(sky.hemi[0]); hemi.groundColor.set(sky.hemi[1]); hemi.intensity = sky.hemi[2]; sun.color.set(sky.sun[0]); sun.intensity = sky.sun[1];
      town.traverse(m => { if (m.name === 'lit') { m.visible = !!night; lightUp(m.geometry, .55); } }); for (const t of things.values()) if (t.G) lamps(t.G); shade = true; }
    if (moved && ready && mounted) { const h = d.hotels.find(h => h.mine); calmly(() => h ? look(h.id) : open()); }
    label(); wake();
  }
  // ---------- name tags are real buttons, so taps, keys and screen readers all use the same code ----------
  function label() { for (const t of things.values()) { const g = t.tag; if (!g) { if (t.btn) { t.btn.remove(); t.btn = null; } continue; } if (!t.btn || (t.btn.tagName === 'BUTTON') !== !!g.a) { if (t.btn) t.btn.remove(); t.btn = document.createElement(g.a ? 'button' : 'span'); tags.append(t.btn); t.sig = ''; } const sig = JSON.stringify(g); if (t.sig === sig) continue; t.sig = sig; const b = t.btn; b.style.background = g.cls === 'mine' ? g.color : ''; b.className = 'tag ' + (g.cls || '') + (g.on ? ' on' : ''); if (g.a) { b.dataset.a = g.a; b.dataset.v = g.v; b.setAttribute('aria-label', g.say); } b.replaceChildren(); if (g.icon) { b.insertAdjacentHTML('beforeend', g.icon); b.firstElementChild.style.background = g.color || ''; } const n = document.createElement('b'); n.textContent = g.name; b.append(n); if (g.sub) { const s = document.createElement('small'); s.textContent = g.sub; b.append(s); } if (g.pop && !calm) { const p = document.createElement('i'); p.className = 'pop3 ' + (g.pop[0] === '-' ? 'dn' : 'up'); p.textContent = g.pop; b.append(p); } b.w = 0; } dirty = true; }
  const v = new T.Vector3();
  function pins() {
    const L = [...things.values()].filter(t => t.btn).sort((a, b) => a.tag.rank - b.tag.rank || b.x + b.z - a.x - a.z), used = [];
    for (const t of L) if (!t.btn.w) { t.btn.classList.remove('small'); t.btn.w = t.btn.offsetWidth; t.btn.h = t.btn.offsetHeight; }
    for (const t of L) { v.set(t.x, (t.top || 8) + 2, t.z).project(cam); const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * Hh; let w = t.btn.w, h = t.btn.h; const hits = w => used.some(u => Math.abs(u[0] - x) < (u[2] + w) / 2 + 3 && y - h < u[1] + 3 && u[1] - u[3] < y + 3), small = t.tag.rank && (s < 1.9 / FAR && t.tag.rank > 1.5 || hits(w)); if (small) w = h = t.tag.rank === 1.5 ? 40 : 30; const off = !t.tag.a && small; t.btn.classList.toggle('small', !!small); t.btn.style.display = off ? 'none' : ''; if (!off) used.push([x, y, w, h]); t.btn.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }
  }

  // ---------- camera: slides and zooms, never turns ----------
  let W = 0, Hh = 0, s = 2.4, tx = 0, tz = 0, fly = null, vel = [0, 0], home = 0, pad = 0; // pad: how much of the top the goal card covers
  const FAR = 1.2; // how much further out a player can zoom than the city plans were drawn for, and than the game goes by itself. rim() keeps the extra from showing past the edges
  const lim = (far = FAR) => [Math.max(W / 360 / far, Hh / 330 / far, .9), Math.max(W, 380) / 42], across = (dx, dy) => { const a = dx / s, b = dy / s / SIN; return [(a * DIR.z + b * DIR.x) / FLAT, (b * DIR.z - a * DIR.x) / FLAT]; };
  // Zoomed out past what the plans were drawn for, the view stops sooner at the sides, by as much as it got wider. So it never shows ground that the old widest view could not
  const rim = () => { const more = Math.max(0, 1 / s - 1 / lim(1)[0]) / 2; return (W + (Hh + pad) / SIN) * more * Math.max(DIR.x, DIR.z) / FLAT; };
  // the sun follows the view in steps, so shadows are as sharp in a big town as in a small one
  let sunAt = null; const chase = () => { const q = def.plan ? s < lim(1)[0] * .99 ? 400 : 262 : 230, x = def.plan ? Math.round(tx / 50) * 50 : -40, z = def.plan ? Math.round(tz / 50) * 50 : 0, k = [x, z, q].join(); if (k === sunAt) return; sunAt = k; const a = (def.turn || 0) * Math.PI / 180; sun.position.set(x - 120 * Math.cos(a) + 176 * Math.sin(a), 240, z + 176 * Math.cos(a) + 120 * Math.sin(a)); /* the light comes from the same side of the picture everywhere */ sun.target.position.set(x, 0, z); sun.target.updateMatrixWorld(); Object.assign(sun.shadow.camera, { left: -q, right: q, top: q, bottom: -q }); sun.shadow.camera.updateProjectionMatrix(); shade = true; };
  function aim() { const [lo, hi] = lim(), lims = { x: [-200, 118], z: [-138, 190], ...def.lim }; s = clamp(s, lo, hi); const m = rim(); tx = clamp(tx, lims.x[0] + m, lims.x[1] - m); tz = clamp(tz, lims.z[0] + m, lims.z[1] - m); Object.assign(cam, { left: -W / 2 / s, right: W / 2 / s, top: (Hh + pad) / 2 / s, bottom: -(Hh - pad) / 2 / s }); cam.position.set(tx, 0, tz).addScaledVector(DIR, 700); cam.lookAt(tx, 0, tz); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); chase(); dirty = true; }
  const slide = (dx, dy) => { const [x, z] = across(dx, dy); tx -= x; tz -= z; aim(); };
  function zoom(k, px = W / 2, py = (Hh + pad) / 2) { fly = null; const [lo, hi] = lim(), n = clamp(s * k, lo, hi), [x, z] = across(px - W / 2, py - (Hh + pad) / 2), f = 1 - s / n; tx += x * f; tz += z * f; s = n; home = s; aim(); wake(); }
  function go(x, z, n = s) { const [lo, hi] = lim(); n = clamp(n, lo, hi); if (calm || !mounted) { fly = null; vel = [0, 0]; /* a jump ends a slide that is still going, or the slide would carry the map off again (#809) */ tx = x; tz = z; s = n; aim(); return wake(); } fly = { x, z, n, x0: tx, z0: tz, n0: s, k: 0 }; wake(); }
  function look(id, fit) { const t = [...things.values()].find(t => t.kind === 'hotel' && t.want.id === id); if (t) seen(t, fit); }
  function seen(t, fit) { const h = (t.top || 14) * .82, lift = h / 2 / SIN / FLAT, need = Math.min(W / 88, (Hh - pad) / (h + 52)); const [mx, mz] = aside(t.cx, t.cz, t.ry, PLOT.x * .3); go(mx - lift * DIR.x, mz - lift * DIR.z, fit ? Math.min(home || std(), need) : home || std()); }
  const calmly = f => { const was = mounted; mounted = false; f(); mounted = was; }; // jump, do not slide
  const dist = i => { const n = std(); if (def.plan) return go(...def.plan.view[i], n); go(COL[1], ROW(back(i) * 2) + (def.dist && def.dist[i] !== undefined ? def.dist[i] : 18), n); };
  // where to start when you own nothing here: a street, or a spot and how many meters wide the view is
  const open = () => { const o = def.open || 0; if (!Array.isArray(o)) return dist(o); const n = std(), k = pad && W < 700 ? (def.rise || 0) / n / SIN / FLAT : 0; go(o[0] - k * DIR.x, o[1] - k * DIR.z, n); }; // rise: on a phone, how many pixels to lower the picture so the landmark clears the cards.
  // One size for a first look, however a player comes to a city: over a hotel of theirs, over a street, or over the city as a whole, and the same in every city (#785).
  // wide: how many meters from left to right. A short screen never opens so far out that the names are hidden (see arrange)
  const std = () => { const wide = W > 700 ? 420 : 235, [lo, hi] = lim(W > 700 ? FAR : 1); /* a phone further out than lim(1) could not bring the hotels near the rim onto the screen */ return clamp(Math.min(W / wide, Math.max((Hh - pad) / wide / 1.25, 2)), lo, hi); };
  function size() { const p = el.parentElement; if (!p) return; const w = p.clientWidth, h = p.clientHeight; if (!w || !h) return; const first = !W; W = w; Hh = h; R.setPixelRatio(lean ? 1 : Math.min(devicePixelRatio, 2)); R.setSize(W, Hh, false); if (first) s = std(); aim(); if (mounted) paint(0); wake(); }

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
  function tap(e) { const r = el.getBoundingClientRect(); ray.setFromCamera(new T.Vector2((e.clientX - r.left) / W * 2 - 1, 1 - (e.clientY - r.top) / Hh * 2), cam); let best = null, far = 1e9; for (const t of things.values()) if (t.tag && t.tag.a) for (const b of [t.all, (t.kind === 'hotel' || t.kind === 'let') && t.tall]) if (b && ray.ray.intersectBox(b, hit)) { const n = hit.distanceTo(ray.ray.origin); if (n < far) { far = n; best = t; } } if (best) best.btn.click(); }

  // ---------- pictures of one hotel in other styles, for the style picker ----------
  const booth = new T.Scene(), eye = new T.OrthographicCamera(-1, 1, 1, -1, 1, 900), shots = new Map(), PW = 300, PH = 220; let film = [];
  { const a = new T.HemisphereLight('#d8efff', '#b9a98c', 2.3), b = new T.DirectionalLight('#fff1d6', 3.2); b.position.set(-80, 120, 88); b.castShadow = true; b.shadow.mapSize.setScalar(1024); b.shadow.bias = -.0005; b.shadow.normalBias = .3; Object.assign(b.shadow.camera, { left: -60, right: 60, top: 90, bottom: -60, near: 10, far: 330 }); booth.add(a, b, b.target); }
  const view = (h, k) => { const w = { ...h, look: k, cond: 80 }; return { id: modelOf(w), who: { ...h.who, name: h.name }, paint: h.paint }; }, keyOf = x => JSON.stringify([x.id, x.paint, x.who.name, x.who.color, x.who.mark.d]);
  function shoot(x) { // drawn in a corner of the street's own canvas and copied out before the street is painted again
    const G = make(x.id); dress(G, x.who); if (x.paint) repaint(G, x.id, x.paint); quiet(G, EYE); lamps(G, false); booth.add(G); const b = new T.Box3().setFromObject(G), mid = b.getCenter(new T.Vector3()), p = new T.Vector3();
    eye.position.copy(mid).addScaledVector(EYE, 400); eye.lookAt(mid); eye.updateMatrixWorld(true); let l = 1e9, r = -1e9, u = -1e9, d = 1e9; for (let i = 0; i < 8; i++) { p.set(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z).applyMatrix4(eye.matrixWorldInverse); l = Math.min(l, p.x); r = Math.max(r, p.x); d = Math.min(d, p.y); u = Math.max(u, p.y); }
    const n = Math.max((r - l) / PW, (u - d) / PH) * 1.03 / 2, cx = (l + r) / 2, cy = (u + d) / 2; Object.assign(eye, { left: cx - PW * n, right: cx + PW * n, top: cy + PH * n, bottom: cy - PH * n }); eye.updateProjectionMatrix();
    const px = R.getPixelRatio(), old = R.shadowMap.needsUpdate; setNight(0); setSnow(0); R.shadowMap.needsUpdate = true; R.setViewport(0, 0, PW / px, PH / px); R.setScissor(0, 0, PW / px, PH / px); R.setScissorTest(true); booth.background = scene.background.clone().set('#dfe9ec'); R.render(booth, eye); R.setScissorTest(false); R.setViewport(0, 0, W, Hh); R.shadowMap.needsUpdate = old;
    const c = document.createElement('canvas'); c.width = PW; c.height = PH; c.getContext('2d').drawImage(canvas, 0, canvas.height - PH, PW, PH, 0, 0, PW, PH); setNight(night ? 1 : 0); setSnow(cover); booth.remove(G); drop(G); G.traverse(m => { if (m.geometry) m.geometry.dispose(); }); dirty = true; return c.toDataURL('image/jpeg', .85);
  }
  // show(k, url, on) is called for each style, at once for pictures already taken. A new list replaces the one before
  function pics(id, keys, show) {
    film = []; const t = [...things.values()].find(t => t.kind === 'hotel' && t.want.id === id); if (!t || !mounted || !W) return false; const now = modelOf({ ...t.want, cond: 80 });
    for (const k of keys) { const x = view(t.want, k), key = keyOf(x), on = x.id === now, url = shots.get(key); show(k, url || '', on); if (!url) film.push(() => { const url = shoot(x); shots.set(key, url); if (shots.size > 40) shots.delete(shots.keys().next().value); show(k, url, on); }); } wake(); return true;
  }

  // ---------- a clean picture of the view, for the postcard: the same camera on a bigger canvas, with no ring around anything ----------
  function shot(w, h) {
    if (!ready || here !== at || !W) return null; const was = ring.visible, c = document.createElement('canvas'); c.width = w; c.height = h; fly = null; vel = [0, 0];
    while (queue.length) build(queue.shift()); ring.visible = false; R.setPixelRatio(1); R.setSize(w, h, false); aim(); paint(0); c.getContext('2d').drawImage(canvas, 0, 0, w, h);
    ring.visible = was; R.setPixelRatio(lean ? 1 : Math.min(devicePixelRatio, 2)); R.setSize(W, Hh, false); paint(0); return c;
  }

  // ---------- drawing ----------
  let then = 0, shown = 0, slow = 0, frames = 0, still = false, guard = true, lean = false; // lean: a device that cannot keep up gets a softer picture, not a slower one
  function paint(dt) { if (fly) { fly.k = Math.min(1, fly.k + dt / .6); const u = 1 - (1 - fly.k) ** 3; tx = fly.x0 + (fly.x - fly.x0) * u; tz = fly.z0 + (fly.z - fly.z0) * u; s = fly.n0 * (fly.n / fly.n0) ** u; aim(); if (fly.k === 1) fly = null; } for (const t of things.values()) if ((t.kind === 'hotel' || t.kind === 'let') && t.G && t.occ !== t.want.occ) { t.occ = t.want.occ; fill(t.G, t.occ); } if (shade) { R.shadowMap.needsUpdate = true; shade = false; } R.render(scene, cam); pins(); dirty = false; }
  function tick(now) {
    if (!running) return; if (queue.length) { const t0 = performance.now(); do build(queue.shift()); while (queue.length && performance.now() - t0 < 12); /* a few at a time, and a look at them four times a second: painting the whole city after every hotel was most of the wait on a slow phone (#750) */ if (ready && mounted && (!queue.length || now - shown > 250)) { shown = now; shade = !queue.length; paint(Math.min(.1, (now - then) / 1000)); shade = !!queue.length; } if (!queue.length && !ready) { ready = true; onReady(); } then = now; } else if (mounted && film.length) { film.shift()(); paint(0); then = now; } else if (mounted) {
      const dt = Math.min(.1, (now - then) / 1000), live = !calm && !still; if (live && !fly && !fingers.size && now - then < 30) return requestAnimationFrame(tick);
      if (live) { move(dt); if (guard && ++frames > 20) { slow += now - then > 90 ? 1 : 0; if (slow > 40 && slow > (frames - 20) * .6) { guard = false; lean = true; size(); } } }
      if (!fingers.size && (Math.abs(vel[0]) > .3 || Math.abs(vel[1]) > .3)) { slide(...vel); vel = vel.map(x => x * .92); } if (live || dirty || fly) paint(dt); then = now;
    }
    if (document.hidden || !queue.length && (!mounted || !film.length) && (!mounted || (calm || still) && !dirty && !fly)) { running = false; return; } requestAnimationFrame(tick);
  }
  function wake() { if (!running) { running = true; requestAnimationFrame(tick); } }
  document.addEventListener('visibilitychange', wake); canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); });
  el.info = () => ({ ...R.info.render, traffic: () => [...rides, ...walk].map(c => [...c.at, !!c.out, !away(...c.at)]), x: tx, z: tz, s, left: queue.length + (fly ? 1 : 0), at: id => { const t = things.get(id) || [...things.values()].find(t => t.kind === 'hotel' && t.want.id === id); v.set(t.x, 3, t.z + 10).project(cam); const r = el.getBoundingClientRect(); return [r.left + (v.x + 1) / 2 * W, r.top + (1 - v.y) / 2 * Hh]; } }); // for the browser test
  return { el, data, look, pics, shot, dist, open, at: (x, z, wide) => go(x, z, W / wide), size, key, ready: () => ready && here === at && !!cities[at], mount(on) { mounted = on; if (on) { size(); wake(); } }, still(on) { if (still !== on) { still = on; if (on) home = home || s; wake(); } }, patient() { guard = false; } };
}
