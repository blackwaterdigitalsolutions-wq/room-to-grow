// What buildings are made of, close up (#862): the marks in the colors are ones the shader knows, they keep clear of the marks other files use, and they change nothing else about a model.
import test from 'node:test';
import assert from 'node:assert/strict';
const ink = new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true }); globalThis.document = { createElement: () => ({ width: 0, height: 0, getContext: () => ink }) };
const { Box3, Vector3, Color } = await import('three'), { Kit, make, size, addHotels, mats, repaint, weather } = await import('../models/models.js'), { alphaOf, markOf, guess, FRAG, KIND } = await import('../models/surface.js'), { FILES } = await import('../models/street.js'), { rental, KINDS } = await import('../models/rentals.js');
const ALL = ['tile', 'slate', 'seam', 'brick', 'log', 'deck', 'slab', 'tar', 'felt', 'lawn', 'sand', 'thatch', 'stone', 'plaster', 'panel', 'gravel'], body = g => g.getObjectByName('body').geometry.attributes.color, marks = c => { const n = {}; for (let i = 0; i < c.count; i++) { const a = Math.round(c.getW(i) * 255); n[a] = (n[a] || 0) + 1; } return n; };
const cities = []; for (const f of FILES.filter(Boolean)) for (const l of Object.values((await import(`../models/cities/${f}.js`)).city.hotels || {})) { addHotels(l); cities.push(...l.filter(h => typeof h !== 'string')); }

test('every kind has a mark of its own, clear of lit rooms, floors indoors and the marks of Old Carrow, and the shader draws it', () => {
  const m = ALL.map(markOf); assert.equal(new Set(m).size, ALL.length); for (const a of m) { assert.ok(a > 230 && a < 255, `${a}`); assert.ok(![240, 244, 245].includes(a), `${a} is taken`); const rows = ['PIECE', 'EDGE', 'SHADE'].map(n => FRAG.match(new RegExp(`const vec4 ${n}.*`))[0].match(/vec4\([-\d., ]+\)/g)[255 - a]); assert.ok(rows.every(Boolean) && rows.join() !== Array(3).fill('vec4(1.000, 1.000, 1.000, 1.000)').join(), `${a} has no row of numbers`); } assert.throws(() => alphaOf('#ffffff|marble'), /no surface called marble/);
  for (const l of KIND.split('\n').slice(1)) assert.match(l, /^if \(kind > 0 && kind != 10 && kind != 11/, 'people, cars, trees and rooms have no kind, and keep their colors');
  assert.deepEqual(alphaOf('#ffffff'), ['#ffffff', 255]); assert.deepEqual(alphaOf('#a9573d|brick'), ['#a9573d', markOf('brick')]); assert.deepEqual(alphaOf('#123456', { '#123456': 'tile' }), ['#123456', markOf('tile')]); assert.deepEqual(alphaOf(255), [255, 255]);
});
test('every hotel, in every city, and every rental is made of something', () => {
  const known = new Set(ALL.map(markOf)); for (const id of Object.keys(size)) { const n = marks(body(make(id))), kinds = Object.keys(n).map(Number).filter(a => known.has(a)); assert.ok(kinds.length >= 2, `${id}: ${JSON.stringify(n)}`); for (const a of Object.keys(n).map(Number)) assert.ok(a === 255 || a <= 230 || known.has(a), `${id} has mark ${a}`); }
  for (const k of KINDS) assert.ok(Object.keys(marks(body(rental({ k })))).some(a => known.has(+a)), k); assert.ok(cities.length >= 15);
});
test('a mark never reaches the paint: colors stay the color before the bar, and signs too', () => {
  const k = new Kit(); k.box(4, 1, 4, 0, 0, 0, '#a9573d|brick').sign('HI', 2, 1, '#2f5d46|slate', '#ffffff|tile', 0, 2, 0); const c = body(k.done('x')), q = new Color('#a9573d'); assert.ok(Math.abs(c.getX(0) - q.r) < .01 && Math.abs(c.getY(0) - q.g) < .01 && Math.abs(c.getZ(0) - q.b) < .01); assert.deepEqual([k.s[0][3], k.s[0][4]], ['#2f5d46', '#ffffff']);
  for (const f of [g => repaint(g, 'inn', '#2f6f9f'), weather]) { const g = make('inn'), was = marks(body(g)); f(g); assert.deepEqual(marks(body(g)), was, 'a new coat of paint keeps the bricks'); }
});
test('windows know where their curtains hang, and glass drawn by hand still joins in', () => {
  const g = make('inn'), a = g.getObjectByName('glass').geometry.attributes.color, own = new Set(); assert.equal(a.count, g.getObjectByName('glass').geometry.attributes.position.count); for (let i = 0; i < a.count; i++) { assert.ok(a.getW(i) < .9); own.add(a.getZ(i)); } assert.ok(own.size > 20, `${own.size} kinds of window`);
  const arcade = rental({ k: 'arcade' }).getObjectByName('glass').geometry.attributes.color; let plain = 0; for (let i = 0; i < arcade.count; i++) if (arcade.getW(i) === 1) plain++; assert.ok(plain > 0 && plain < arcade.count); assert.ok(!mats.glass.vertexColors && !mats.lit.vertexColors);
});
test('town buildings are read by their shape: walls, roofs and yards, and never glass, white sails or small things', () => {
  const box = (w, h, d, y = 0) => new Box3(new Vector3(-w / 2, y, -d / 2), new Vector3(w / 2, y + h, d / 2)), see = (type, b, c, up = 0) => { const x = new Color(c).getHex(); return guess(type, b, up, [x >> 16, x >> 8 & 255, x & 255]); };
  assert.equal(see('BoxGeometry', box(9, 6, 8), '#a9573d'), 'brick'); assert.equal(see('BoxGeometry', box(9, 6, 8), '#e8dcc4'), 'plaster'); assert.equal(see('BoxGeometry', box(9, 6, 8), '#4d7486'), ''); assert.equal(see('BoxGeometry', box(9, .1, 8, 9), '#9a9d99'), 'felt'); assert.equal(see('BoxGeometry', box(30, .1, 30), '#79bd58'), 'lawn'); assert.equal(see('BoxGeometry', box(1, 6, 1), '#a9573d'), '');
  assert.equal(see('ExtrudeGeometry', box(9, 3, 8), '#8c4a3a', 6), 'tile'); assert.equal(see('Taper', box(9, 3, 8), '#5a6068', 6), 'slate'); assert.equal(see('ExtrudeGeometry', box(9, 3, 8), '#8c4a3a'), '', 'a red boat'); assert.equal(see('ExtrudeGeometry', box(9, 9, .3), '#c4452f', 6), '', 'a red sail');
});
