// Owning a whole street (#208): when it counts, what it gives, how it ends, and what a name may hold.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
const all = (d = 1, seed = 5) => { const s = G.newGame(seed); s.ev = null; for (const h of s.hotels) if (h.d === d) { h.o = 'you'; h.work = null; } return s; }, copy = s => JSON.parse(JSON.stringify(s));

test('a street is yours only with every open hotel on it, and at least three', () => {
  const s = all(1), hs = s.hotels.filter(h => h.d === 1); assert.ok(hs.length >= 3); assert.ok(G.isYours(s, 1)); assert.equal(G.yoursDem(s, 1), 1 + G.YOURS_DEM); assert.equal(G.yoursDem(s, 0), 1);
  hs[0].o = 'mer'; assert.ok(!G.isYours(s, 1)); assert.equal(G.yoursDem(s, 1), 1); hs[0].o = 'you';
  s.hotels = s.hotels.filter(h => h.d !== 1 || hs.indexOf(h) < 2); assert.ok(!G.isYours(s, 1), 'two hotels are not a street'); assert.equal(G.yoursView(s, 1).build, 1);
});
test('no street is yours at the start of any game', () => { for (const scen of ['starlite', 'mess', 'snow']) { const s = G.newGame(2, 'normal', scen); for (let d = 0; d < s.towns * 3; d++) assert.ok(!G.isYours(s, d), `${scen} ${d}`); assert.deepEqual(s.own, { n: {}, on: [] }); } });
test('a rival ends it when it opens, not when it starts to build', () => {
  const s = all(1), h = { ...copy(s.hotels.find(h => h.d === 1)), id: 9999, slot: 4, o: 'cro', work: { k: 'build', w: 5 } }; s.hotels.push(h);
  assert.ok(G.isYours(s, 1)); assert.ok(G.yoursView(s, 1).rival); h.work = null; assert.ok(!G.isYours(s, 1));
});
test('it brings a few more guests, and not many', () => {
  const s = all(1), h = s.hotels.find(h => h.d === 1), hs = s.hotels.filter(x => x.d === 1); for (const x of hs) x.rate = Math.round(G.fair(x) * 1.2); s.week = 30;
  const nights = () => hs.reduce((a, x) => a + G.forecast(s, x, x.rate) * G.full(x), 0), on = nights(), extra = { ...copy(h), id: 9999, slot: 4, o: 'cro', work: { k: 'refit', w: 5 } }; s.hotels.push(extra); const off = nights(); // a closed rival hotel takes no guests, so the bonus is the only change
  assert.ok(!G.isYours(s, 1)); assert.ok(on > off * 1.005 && on < off * 1.04, `${on} against ${off}`);
});
test('the news says it once each way, and the name comes back with the street', () => {
  const s = all(1), h = s.hotels.find(h => h.d === 1); s.feed = []; G.yoursWeek(s); G.yoursWeek(s); assert.equal(s.feed.length, 1); assert.match(s.feed[0].t, /is yours/); assert.ok(G.nameStreet(s, 1, 'Lantern Row')); assert.equal(G.streetName(s, 1), 'Lantern Row');
  h.o = 'ind'; G.yoursWeek(s); G.yoursWeek(s); assert.equal(s.feed.length, 2); assert.match(s.feed[0].t, /no longer/); assert.ok(!G.nameStreet(s, 1, 'Nope')); h.o = 'you'; G.yoursWeek(s); assert.match(s.feed[0].t, /Lantern Row/);
});
test('a name holds no markup, stays short, and an empty one gives the old name back', () => {
  const s = all(1); G.nameStreet(s, 1, '<img src=x onerror=alert(1)>'); assert.doesNotMatch(G.streetName(s, 1), /[<>=()&"]/); G.nameStreet(s, 1, 'A very very very long street name'); assert.ok(G.streetName(s, 1).length <= G.YOURS_NAME); G.nameStreet(s, 1, '  <>  '); assert.equal(G.streetName(s, 1), G.D[1].name); assert.deepEqual(s.own.n, {});
});
test('old saves load, and a broken one is put right', () => {
  const s = G.newGame(4); delete s.own; assert.deepEqual(G.migrate(copy(s)).own, { n: {}, on: [] });
  for (const own of [7, [], { n: 'x', on: 'y' }, { n: { 1: '<b>Row</b>', 2: 5, 999: 'Far', __proto__: { 3: 'x' } }, on: [1, 1, -4, 'a', 9999] }]) { const x = copy(s); x.own = own; const g = G.migrate(x); assert.ok(g.own.on.every(d => Number.isInteger(d) && d >= 0 && d < g.towns * 3)); for (const n of Object.values(g.own.n)) assert.match(n, /^[A-Za-z0-9 '.-]+$/); assert.equal(g.own.n[999], undefined); G.step(g); assert.ok(!bad(g)); }
});
test('the screen warns when the last hotels would pass the city limit', () => {
  const s = all(1), v = G.yoursView(s, 1); assert.equal(v.over, v.share > 50); for (const h of s.hotels) if (G.cityOf(h) === 0) h.o = 'you'; assert.ok(G.yoursView(s, 1).over); s.law[0] = { warn: 0, calm: 0, till: 0, n: 0, free: 1 }; assert.ok(!G.yoursView(s, 1).over, 'a deal with the city lifts it');
});
