// The company museum is only for looks: it changes no numbers and no luck, it keeps a save small however long the game runs, and an old save starts with what it can still tell.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), kinds = s => s.mus.a.map(p => p.k), of = (s, k) => s.mus.a.filter(p => p.k === k), old = s => { const c = copy(s); delete c.mus; return G.migrate(c); };
const sorted = s => s.mus.a.every((p, i, a) => !i || a[i - 1].w <= p.w);

test('a game with a museum plays out exactly like one without, luck and all', () => {
  const a = ready({ seed: 9, hotels: 6, mgrs: true, cond: 92, rep: 85 }), b = copy(a); delete b.mus;
  for (let w = 0; w < 160; w++) { for (const s of [a, b]) { if (s.ev) G.resolve(s, 0); s.over = null; G.step(s); } const { mus, ...rest } = a; assert.deepEqual(b, rest, `week ${w}`); }
  assert.ok(of(a, 'award').length > 0, 'and the cups went up');
});
test('every story starts with the name of its own first motel', () => {
  for (const scen of Object.keys(G.SCEN)) { const s = G.newGame(5, 'normal', scen), p = s.mus.a[0]; assert.deepEqual([s.mus.a.length, p.k, p.w], [1, 'sign', 1]); assert.ok(G.mine(s).some(h => h.name === p.n), scen); }
  const s = G.newGame(5, 'normal', 'starlite', 2, 'tycoon', 3); assert.equal(s.mus.a[0].n, G.mine(s)[0].name);
});
test('things hang themselves as they happen', () => {
  const s = ready({ hotels: 5, cash: 9e8 }), w = s.week, was = s.mus.a.length, h = s.hotels.find(h => h.o === 'ind' && !h.work && s.cities.includes(G.cityOf(h)));
  h.ask = 1; assert.ok(G.offer(s, h, 3, 0).ok); assert.deepEqual(s.mus.a[was], { k: 'buy', w, n: h.name, c: G.cityOf(h), h: h.id, t: h.t, x: s.mus.a[was].x }); assert.ok(s.mus.a[was].x > 1e5);
  assert.ok(G.goPublic(s, .2)); assert.equal(of(s, 'ipo')[0].w, w); s.hq.lv = 0; s.hq.w = 1; s.hq.next = { lv: 1, how: 'rent', rent: 1, dep: 0 }; s.ev = null; G.step(s); assert.deepEqual(of(s, 'office').map(p => p.lv), [1]);
  s.marks = { 0: { st: 2, w: 1, ad: 0, in: 0 } }; s.ev = null; G.step(s); assert.deepEqual(of(s, 'mark').map(p => p.c), [0]); assert.ok(sorted(s));
});
test('only the first deal and then much bigger ones hang, and a year has one cup', () => {
  const s = ready(); s.mus = { a: s.mus.a.slice(0, 1), out: 0 }; for (const x of [1e6, 19e5, 2e6, 3e6, 4e6]) { s.week++; G.hang(s, 'buy', { n: 'A', x }); } assert.deepEqual(of(s, 'buy').map(p => p.x), [1e6, 2e6, 4e6]);
  G.hang(s, 'award', { n: 'A', m: 1 }); G.hang(s, 'award', { n: 'B', m: 1 }); assert.deepEqual(of(s, 'award').map(p => p.m), [2]); assert.match(G.musSay(s, of(s, 'award')[0]).d, /2 cities/);
  for (let i = 0; i < 3; i++) { G.hang(s, 'ipo'); G.hang(s, 'rival', { o: 'mer' }); G.hang(s, 'office', { lv: 2 }); } for (const k of ['ipo', 'rival', 'office']) assert.equal(of(s, k).length, 1);
});
test('four hundred years fill no more than the hallway holds, and every stretch of them is still on the wall', () => {
  const s = ready(); s.mus = { a: s.mus.a.slice(0, 1), out: 0 }; let all = 1; for (let c = 0; c < G.CITY.length; c++) { s.week += 40; G.hang(s, 'mark', { c }); all++; } for (const o of G.RIV) { G.hang(s, 'rival', { o }); all++; } const start = s.week;
  for (let y = 0; y < 400; y++) { s.week += 52; G.hang(s, 'award', { n: 'A hotel with a very long name indeed yes', c: 3, h: 9, t: 3, m: 1 }); all++; if (y % 7 === 0) { G.hang(s, 'cover', { q: y % 2 }); all++; } }
  assert.equal(s.mus.a.length, G.MUSMAX); assert.equal(s.mus.out, all - G.MUSMAX); assert.equal(of(s, 'mark').length, G.CITY.length); assert.equal(of(s, 'rival').length, G.RIV.length); assert.equal(kinds(s)[0], 'sign'); assert.ok(sorted(s));
  const w = of(s, 'award').map(p => p.w); assert.equal(w[0], start + 52); assert.equal(w[w.length - 1], s.week); const loose = s.mus.a.filter(p => p.w > start).map(p => p.w), gap = Math.max(...loose.slice(1).map((x, i) => x - loose[i])); assert.ok(gap < 52 * 80, `widest gap ${gap / 52} years`);
  assert.ok(JSON.stringify(s.mus).length < 6000, `${JSON.stringify(s.mus).length} letters`); assert.deepEqual(G.migrate(copy(s)).mus, s.mus, 'and it loads as it was saved'); assert.ok(G.musRoom(s).has.length <= 6 && G.musRoom(s).cups === 3);
});
test('an old save starts with what it can still tell', () => {
  const s = ready({ week: 215, hotels: 4 }), h = G.mine(s)[1]; s.awards = 5; s.brand = { n: 'Harbor Star', str: 40, avg: 0, camp: 0 }; s.co.mer.gone = 'bought'; s.hq.lv = 2; s.pub = { ...s.pub, on: true, own: .8, sent: 1, faith: 70, q: 0, want: 5e4, since: 150, cool: 0 };
  s.feed = [{ w: 210, t: `You bought ${h.name} for $1.20M.`, k: 'good' }, { w: 209, t: `${h.name} won hotel of the year in ${G.CITY[0].n}.`, k: 'good' }, { w: 209, t: 'Crown Pier won hotel of the year in Pine Summit.', k: 'rival' }];
  const o = old(s); assert.deepEqual(o.mus.a.map(p => [p.k, p.w, !!p.by]), [['sign', 1, false], ['ipo', 150, false], ['award', 209, false], ['buy', 210, false], ['award', 215, true], ['brand', 215, true], ['office', 215, true], ['rival', 215, true]]);
  assert.equal(of(o, 'buy')[0].x, 12e5); assert.equal(of(o, 'award')[1].m, 4); assert.equal(G.musSay(o, of(o, 'rival')[0]).when, 'By year 5'); assert.equal(G.musSay(o, of(o, 'award')[0]).when, 'Year 5, week 1'); assert.deepEqual(G.migrate(copy(o)).mus, o.mus);
});
test('every piece says what it is and when', () => {
  const s = ready(), p = { n: 'The Alder', c: 1, h: 6, t: 2, x: 2e6, o: 'cro', lv: 3, m: 1, q: 1 }; for (const k of Object.keys(G.MUS)) { const one = { k, w: 60, ...p }; s.mus.a.push(one); const x = G.musSay(s, one); assert.ok(x.t.length > 5, k); assert.equal(x.when, 'Year 2, week 8'); assert.doesNotMatch(x.t + x.d, /undefined|NaN|\[object/, k); }
});
test('a broken or tampered museum is mended', () => {
  const s = ready(), load = mus => G.migrate({ ...copy(s), mus }).mus; for (const bad of [null, 7, [], {}, { a: 5 }]) assert.equal(load(bad).a[0].k, 'sign');
  const m = load({ a: [null, 3, { k: '__proto__', w: 2 }, { k: 'buy', w: 2 }, { k: 'rival', w: 3, o: 'you' }, { k: 'mark', w: 3, c: 99 }, { k: 'award', w: 9e9 }, { k: 'brand', w: 4, n: '<img src=x onerror=alert(1)>' }, { k: 'office', w: 5, lv: 1 }, { k: 'office', w: 6, lv: 1 }], out: -4 });
  assert.deepEqual(m.a.map(p => p.k), ['sign', 'brand', 'office']); assert.doesNotMatch(m.a[1].n, /[<>"]/); assert.equal(m.out, 0); assert.ok(load({ a: Array.from({ length: 9e3 }, (_, i) => ({ k: 'cover', w: 1 + i % 90, q: 1 })), out: 0 }).a.length <= G.MUSMAX);
});
