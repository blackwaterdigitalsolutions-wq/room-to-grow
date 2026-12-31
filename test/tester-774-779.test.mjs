// The rules and models behind the Dec 30 evening fixes: streets where nothing vanishes and rooms nobody walks through the furniture of (#776), holdings by category (#778), sound after leaving the app (#779).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import vm from 'node:vm';
import { canvas, stage } from './tools/stage.mjs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
canvas(); const { FILES } = await import('../models/street.js'), { driving } = await import('../models/drive.js'), { plan, build } = await import('../models/inside.js');

test('cars in every city drive on without a jump: no car vanishes at the end of a street', async () => {
  for (const n of ['avalon', ...FILES.filter(Boolean)]) {
    const { city } = await import(`../models/cities/${n}.js`), { roads } = city.plan, way = driving(roads, city.lim); let turned = 0;
    for (let i = 0; i < 30; i++) {
      const road = roads[i % roads.length], [lo, hi] = way.reach(road), c = { road, i: i % 6, way: i % 2 ? 1 : -1, v: 9 + i % 5, x: lo + (hi - lo) * (i * .37 % 1) }; let at = way.drive(c, 0);
      for (let t = 0; t < 1500; t++) { const was = c.road, b = way.drive(c, .1), d = Math.hypot(b[0] - at[0], b[1] - at[1]), a = Math.abs(Math.atan2(Math.sin(b[2] - at[2]), Math.cos(b[2] - at[2]))); assert.ok(d < 4.5, `${n}: a car jumps ${d.toFixed(1)} m at ${b.slice(0, 2).map(Math.round)}`); assert.ok(a < 2, `${n}: a car spins ${a.toFixed(1)} at ${b.slice(0, 2).map(Math.round)}`); if (was !== c.road) turned++; at = b; }
    }
    assert.ok(turned > 5, `${n}: cars turn into other streets, ${turned}`);
  }
});
test('what sails, flies or rolls in a city leaves no shadow behind', async () => {
  for (const n of ['avalon', 'merrin', 'halden']) {
    const { city } = await import(`../models/cities/${n}.js`), x = city.build(await stage(city)), at = new Map(), pos = m => { m.updateWorldMatrix(true, false); return m.matrixWorld.elements.slice(12, 15).join(); };
    x.mood({ season: 2, night: false, snow: false, calm: false }); x.move(1, .03, 0, 0, [1, 1, 1]); x.group.traverse(m => { if (m.isMesh && m.castShadow && !m.isInstancedMesh) at.set(m, pos(m)); });
    for (const t of [20, 60, 95, 140]) { x.move(t, 5, 0, 0, [1, 1, 1]); for (const [m, was] of at) if (Math.hypot(...pos(m).split(',').map((v, i) => v - was.split(',')[i])) > 60) assert.fail(`${n}: something moved and left its shadow`); }
  }
});
test('guests walk round the table, the line and the staff, not through them', () => {
  const v = { look: 'old', occ: 1, cond: 85, staff: 2, plus: [], rooms: null, deco: '', work: '', name: 'X', color: '#2f7a80', mark: null, seed: 5, night: false, snow: false }, am = { 1: [], 2: ['roof'], 3: [] };
  for (const t of [1, 2, 3]) for (const staff of [0, 2]) { const w = { ...v, t, staff, am: am[t] }; plan(w).forEach((F, i) => {
    if (!['Front office', 'Lobby', 'Rooftop bar'].includes(F.name)) return; const g = build(w, F, i), p = g.getObjectByName('body').geometry.attributes.position, near = [], live = g.userData.live.filter(m => g.children[g.children.indexOf(m) + 1]?.geometry.type === 'CircleGeometry'); assert.ok(live.length);
    for (let j = 0; j < p.count; j++) if (p.getY(j) > .35 && p.getY(j) < 1.6) near.push([p.getX(j), p.getZ(j)]);
    for (const m of live) for (let c = 0; c < 40; c += .25) { m.userData.go(c); const { x, z } = m.position, hit = near.find(q => Math.hypot(q[0] - x, q[1] - z) < .3); assert.ok(!hit, `${F.name}, size ${t}, staff ${staff}: a guest walks into something at ${x.toFixed(1)},${z.toFixed(1)}`); }
  }); }
});
test('holdings fall under the category they belong to, each once, and the groups add up', () => {
  const s = ready({ seed: 9, week: 200, hotels: 3, cash: 5e7 }); s.me.cash = 5e7; assert.ok(G.buyThing(s, 'loft')); const y = Object.keys(G.STOCK)[0]; s.me.port[y] = { n: 1000, cost: 1000 * G.priceOf(s, y) };
  const kinds = G.FOLIOK.map(k => k[0]), a = G.folio(s, 'me'), g = G.folioGroups(a); assert.ok(g.length >= 2); assert.equal(g.flatMap(x => x.list).length, a.length); assert.ok(Math.abs(g.reduce((t, x) => t + x.value, 0) - a.reduce((t, x) => t + x.value, 0)) < 1);
  assert.equal(g.find(x => x.k === 'home').list[0].id, 'loft'); assert.equal(g[0].k, 'stock'); assert.deepEqual(g.map(x => kinds.indexOf(x.k)), g.map(x => kinds.indexOf(x.k)).sort((a, b) => a - b));
  for (const [at, k] of Object.entries({ stocks: 'stock', securities: 'bond', bonds: 'bond', vc: 'startup', firms: 'biz', labs: 'biz', lets: 'land', dest: 'land', reit: 'land', hoop: 'club', you: 'home', auction: 'art' })) assert.equal(G.folioKind({ at }), k); assert.equal(G.folioKind({ at: 'stocks', all: 1 }), 'biz'); assert.equal(G.folioKind({ at: 'stocks', sym: 'BOND' }), 'bond'); assert.equal(G.folioKind({ at: 'stocks', sym: 'TOWN' }), 'stock');
  assert.deepEqual([...readFileSync(new URL('../public/js/holdings.js', import.meta.url), 'utf8').matchAll(/add\([^;]*?, '(\w+)', /g)].map(m => m[1]).filter(k => !G.FOLIOAT[k]), []);
});

// a phone's audio: contexts whose clock may stand still, timers that fire when told to
function phone() {
  const made = [], on = {}, timers = new Map(); let id = 0; const node = () => ({ gain: { value: 0, setValueAtTime() { }, linearRampToValueAtTime() { }, exponentialRampToValueAtTime() { } }, frequency: { value: 0, setValueAtTime() { }, exponentialRampToValueAtTime() { } }, Q: {}, connect() { return this; }, start() { }, stop() { } });
  class AudioContext { constructor() { Object.assign(this, { currentTime: 0, sampleRate: 8000, state: 'running', destination: {}, closed: 0, stuck: false }); made.push(this); } createGain() { return node(); } createOscillator() { return node(); } createBufferSource() { return node(); } createBiquadFilter() { return node(); } createBuffer(c, n) { return { getChannelData: () => new Float32Array(n) }; } resume() { this.state = 'running'; return Promise.resolve(); } suspend() { this.state = 'suspended'; return Promise.resolve(); } close() { this.closed++; return Promise.resolve(); } }
  const document = { hidden: false, addEventListener: (e, f) => { (on[e] ||= []).push(f); } }, fire = e => on[e].forEach(f => f()), beats = new Set();
  const snd = vm.runInNewContext(readFileSync(new URL('../public/js/sound.js', import.meta.url), 'utf8') + '\n;SND', { AudioContext, document, setTimeout: f => { timers.set(++id, f); return id; }, clearTimeout: i => timers.delete(i), setInterval: f => { beats.add(++id); return id; }, clearInterval: i => beats.delete(i) });
  const wait = () => { for (const c of made) if (c.state === 'running' && !c.stuck) c.currentTime += .7; const l = [...timers]; timers.clear(); l.forEach(([, f]) => f()); };
  return { snd, made, beats, document, fire, wait, leave() { document.hidden = true; fire('visibilitychange'); }, back() { document.hidden = false; fire('visibilitychange'); } };
}
test('music comes back after another app, with the same audio when it still works', () => {
  const p = phone(); p.fire('click'); p.wait(); assert.equal(p.beats.size, 1); p.leave(); assert.equal(p.beats.size, 0); assert.equal(p.made[0].state, 'suspended'); p.back(); assert.equal(p.made[0].state, 'running'); assert.equal(p.beats.size, 1); p.wait(); assert.equal(p.made.length, 1);
});
test('audio that comes back dead is replaced, by itself or on the next touch', () => {
  const p = phone(); p.fire('click'); p.wait(); p.leave(); p.made[0].stuck = true; p.back(); p.wait(); assert.equal(p.made.length, 2, 'a new one without a touch'); assert.equal(p.made[0].closed, 1); assert.equal(p.beats.size, 1, 'one loop, not two');
  p.made[1].stuck = true; p.wait(); p.wait(); assert.equal(p.made.length, 2, 'it does not keep trying by itself'); p.fire('click'); assert.equal(p.made.length, 3); p.wait(); p.fire('click'); p.wait(); assert.equal(p.made.length, 3); assert.equal(p.beats.size, 1);
});
test('sound that is switched off stays off after another app', () => { const p = phone(); p.fire('click'); p.snd.setMusic(false); p.leave(); p.back(); p.wait(); assert.equal(p.beats.size, 0); });
