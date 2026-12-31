// Building work on the city map changes every week (#861), for every style, size and kind of work, and stays on its own land.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
const ink = new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true }); globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ink }) };
const { Vector3 } = await import('three'), { make, size, addHotels, signMats, drop } = await import('../models/models.js'), { site, extraSite, wrap, barred } = await import('../models/building.js'), { KINDS, drawRental, isBig, SITE } = await import('../models/rentals.js'), { FILES } = await import('../models/street.js');
for (const f of FILES.slice(1)) for (const l of Object.values((await import(`../models/cities/${f}.js`)).city.hotels || {})) addHotels(l);
const who = { name: 'The Long Example', color: '#23568c', mark: { d: 'M0-5L5 0 0 5-5 0z' } }, v = new Vector3();
// what a picture is made of: how many triangles of each kind, and where they are
const see = g => { let n = 0, sum = 0; const box = [1e9, 1e9, 1e9, -1e9, -1e9, -1e9], low = [1e9, 1e9, -1e9, -1e9]; g.updateMatrixWorld(true); g.traverse(o => { if (!o.isMesh || ['sign', 'lamps', 'pool'].includes(o.name)) return; const p = o.geometry.attributes.position, ix = o.geometry.index.array; n += ix.length / 3; for (let i = 0; i < ix.length; i += 3) { v.fromBufferAttribute(p, ix[i]); sum += v.x * 3 + v.y * 7 + v.z * 11; for (const [a, x] of [[0, v.x], [1, v.y], [2, v.z]]) { if (x < box[a]) box[a] = x; if (x > box[a + 3]) box[a + 3] = x; } if (v.y < 4.5) { low[0] = Math.min(low[0], v.x); low[1] = Math.min(low[1], v.z); low[2] = Math.max(low[2], v.x); low[3] = Math.max(low[3], v.z); } } }); assert.ok(Number.isFinite(sum) && box.every(Number.isFinite), 'every corner is a number'); return { n, sum: Math.round(sum), box, low }; };
const building = g => g.children[0]; // the part that is going up, without the crew

test('a hotel of every style and size looks different in each of its fourteen weeks, with and without the people around it', () => {
  const weeks = G.workWeeks('build'); assert.equal(weeks, 14); assert.ok(Object.keys(size).length > 34);
  for (const id in size) { let was = null, all = new Set(); for (let n = 0; n < weeks; n++) { const g = site(id, n / weeks, n, who, { yard: 1 }), a = see(g), b = see(building(g)); all.add(b.n + ':' + b.sum); if (was !== null) assert.notEqual(a.sum, was, `${id} week ${n}`); was = a.sum; assert.ok(a.n < 85e3, `${id} week ${n} has ${a.n} triangles`); assert.ok(a.low[0] > -23.5 && a.low[2] < 51.5 && a.low[1] > -20.6 && a.low[3] < 24, `${id} week ${n} leaves its land: ${a.low.map(Math.round)}`); drop(g); } assert.equal(all.size, weeks, `${id} has only ${all.size} pictures of the building itself`); }
});
test('it grows into the hotel that opens: as high, as wide, and with nothing of the builders left', () => {
  for (const id of ['motelNew', 'inn', 'corner', 'grand', 'resort', 'skybridge', 'bungalows', 'nordicHall', 'villaManor']) { const done = see(make(id)), last = see(building(site(id, .9999, 14, who))); assert.ok(Math.abs(done.box[4] - last.box[4]) < .6, `${id}: ${last.box[4]} high, and the hotel is ${done.box[4]}`); for (const i of [0, 2, 3, 5]) assert.ok(Math.abs(done.box[i] - last.box[i]) < .6, `${id} side ${i}`);
    let top = 0; for (let n = 0; n < 14; n++) { const h = see(building(site(id, n / 14, n, who))).box[4]; assert.ok(h < done.box[4] + 7, `${id} week ${n} stands ${h} high`); if (n < 9) assert.ok(h > top - 4, `${id} shrinks in week ${n}`); top = Math.max(top, h); } assert.ok(see(building(site(id, 2 / 14, 2, who))).box[4] < 3, `${id} starts in the ground`); }
});
test('every other kind of work changes each week too', () => {
  for (const k of ['upgrade', 'wing', 'refresh']) for (const a of k === 'wing' ? [10, 20, 40] : [0]) for (const id of ['motelWorn', 'manor', 'deco', 'adobeSteps']) { const of = G.workWeeks(k, a), seen = new Set(); for (let n = 0; n < of; n++) seen.add(see(wrap(id, k === 'upgrade' ? 'all' : k === 'wing' ? 'half' : 'part', (n + 1) / of, n, who)).sum); assert.equal(seen.size, of, `${k} ${a} at ${id}`); }
  for (const k of ['amen', 'better']) for (const a of Object.keys(G.AM)) { const of = G.workWeeks(k, a), seen = new Set(); for (let n = 0; n < of; n++) { const x = see(extraSite(k === 'better' ? a + '2' : a, (n + .5) / of, n)); seen.add(x.sum); assert.ok(x.low[0] > -10.6 && x.low[2] < 10.6 && x.low[1] > -9 && x.low[3] < 9, `${a} stays on its pad: ${x.low.map(Math.round)}`); } assert.equal(seen.size, of, `${k} ${a}`); }
  assert.ok(see(barred()).n > 50);
});
test('a rental grows for as long as the rules say, on its own lot', () => {
  for (const k of KINDS) for (const wide of isBig(k) ? [0] : [0, 1]) { const of = G.LETWORK[k], w = wide ? 71 : isBig(k) ? SITE[0] : 46, d = wide ? 36 : isBig(k) ? SITE[1] : 34; let was = 0; for (let n = 0; n < of; n += of > 30 && n > 2 ? 7 : 1) { const a = see(site({ key: k + wide, draw: q => drawRental({ k, wide }, q) }, n / of, n, null, { w, d })); assert.notEqual(a.sum, was, `${k} week ${n}`); was = a.sum; assert.ok(a.low[0] > -w / 2 - 3 && a.low[2] < w / 2 + 3 && a.low[1] > -d / 2 - 3 && a.low[3] < d / 2 + 9, `${k} week ${n} leaves its lot: ${a.low.map(Math.round)}`); } }
});
test('the pictures come from what is already saved, and leave no sign pictures behind', () => {
  const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8'), lets = readFileSync(new URL('../public/js/tab-rentals.js', import.meta.url), 'utf8'); assert.ok(ui.includes('job: h.work ? { k: h.work.k, a: h.work.a, w: h.work.w, of: workWeeks(h.work.k, h.work.a) } : null')); assert.ok(lets.includes('left: b && b.work || 0, of: b ? LETWORK[b.k] : 0'));
  const n = signMats.size; for (let i = 0; i < 14; i++) drop(site('inn', i / 14, i, who)); assert.equal(signMats.size, n);
});
