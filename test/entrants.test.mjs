import { test } from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const wait = (s, n) => { for (let i = 0; i < n; i++) { G.entrantsWeek(s); s.week++; } };
const buyOut = (s, o) => { s.co[o].gone = 'bought'; s.co[o].cash = s.co[o].debt = 0; for (const h of G.mine(s, o)) h.o = 'you'; };

test('a rival you buy out is replaced by a new group, and the Herald says so', () => {
  const s = ready({ rivals: 2 }); assert.equal(G.rivalsNow(s), 2); wait(s, 5); buyOut(s, 'mer'); s.feed = [];
  wait(s, G.ENTRY.wait); assert.equal(G.rivalsNow(s), 1, 'not straight away');
  wait(s, G.ENTRY.vary + 3); assert.equal(G.rivalsNow(s), 2);
  const o = G.RIV.find(o => s.co[o].gone !== 'none' && o !== 'mer' && o !== 'cro'), hs = G.mine(s, o);
  assert.ok(hs.length >= G.ENTRY.least); assert.ok(s.co[o].cash > 0 && s.co[o].debt > 0 && G.worth(s, o) > 0);
  assert.ok(hs.some(h => s.cities.includes(G.cityOf(h))), 'one is where you are');
  assert.ok(s.feed.some(f => f.t.startsWith(`${G.CO[o]} is a new rival with`)));
  assert.equal(s.co.mer.gone, 'bought'); assert.ok(G.boughtOut(s, 'mer'));
});
test('more cities bring more rivals, up to four', () => {
  const s = ready({ rivals: 1 }); wait(s, 80); assert.equal(G.rivalsNow(s), 1, 'one office, one rival');
  s.cities = [0, 1]; wait(s, 80); assert.equal(G.rivalsNow(s), 2); s.cities = [0, 1, 2, 3, 4, 5, 6]; wait(s, 200); assert.equal(G.rivalsNow(s), 4); wait(s, 100); assert.equal(G.rivalsNow(s), 4);
});
test('nobody comes when there is nothing to buy or build on, and lots are used when hotels run out', () => {
  const s = ready({ rivals: 2 }); buyOut(s, 'mer'); for (const h of s.hotels) if (h.o === 'ind') h.flag = 'x'; wait(s, 70);
  assert.equal(G.rivalsNow(s), 2); const o = G.RIV.find(o => !['mer', 'cro'].includes(o) && !s.co[o].gone); assert.ok(G.mine(s, o).every(h => h.work && h.work.k === 'build'));
  const t = ready({ rivals: 2 }); buyOut(t, 'mer'); t.cities = []; for (const h of t.hotels) if (h.o === 'ind') h.flag = 'x'; wait(t, 100); assert.equal(G.rivalsNow(t), 1);
});
test('names run out one day, and an old one comes back without losing your trophy', () => {
  const s = ready({ rivals: 2 }); for (const o of G.RIV) { s.co[o].gone = 'bought'; s.co[o].left = 50 + G.RIV.indexOf(o); for (const h of G.mine(s, o)) h.o = 'ind'; }
  assert.ok(G.rivalEnters(s)); assert.ok(!s.co.mer.gone); assert.ok(G.boughtOut(s, 'mer')); assert.equal(G.runs_(s, 'MRDN'), false); assert.ok(s.feed[0].t.startsWith('Meridian is back under new owners'));
  for (let i = 0; i < 10; i++) { s.ev = null; G.step(s); } assert.ok(!bad(s));
});
test('listed hotels and the one you are bidding on are left alone', () => {
  const s = ready({ rivals: 2 }), ind = s.hotels.filter(h => h.o === 'ind'), ids = ind.slice(0, 6).map(h => (h.ask = 1, h.id)); s.talk = { id: ind[7].id }; G.rivalEnters(s);
  for (const id of [...ids, ind[7].id]) assert.equal(s.hotels.find(h => h.id === id).o, 'ind');
});
test('an older or damaged save loads, and the same seed gives the same rivals', () => {
  const s = ready({ rivals: 2 }); buyOut(s, 'cro'); const old = copy(s); delete old.entry; for (const o of G.RIV.slice(4)) delete old.co[o];
  const play = () => { const a = G.migrate(copy(old)); a.told = 1; for (let i = 0; i < 90; i++) { a.ev = null; G.step(a); a.over = null; } return a; }, a = play(), b = play();
  assert.ok(!bad(a)); assert.deepEqual(a.co, b.co); assert.ok(G.foes(a).length > 2);
  for (const e of [null, 'x', [], { at: 1e9, most: 99, seed: 'q' }]) { const x = G.migrate({ ...copy(old), entry: e }); assert.ok(x.entry.at === 0 && x.entry.most <= 4 && Number.isInteger(x.entry.seed)); }
});
