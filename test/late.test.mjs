// The late game (#349): a head office that suits its company, hotels to buy when the independents run out, landmarks that grow with you, and a listing that is a real choice.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o));
const late = (week = 216) => { const s = ready({ seed: 11, week, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 }); Object.assign(s, { ev: null, report: null, over: null }); return s; };
// every hotel in the open cities that is not yours belongs to a rival, so there is nothing to buy
const dry = (week) => { const s = late(week); let i = 0; for (const h of s.hotels) if (h.o !== 'you' && s.cities.includes(G.cityOf(h))) { h.o = G.RIV[i++ % 2]; h.flag = null; h.work = null; h.ask = 0; } for (const o of G.RIV.slice(0, 2)) s.co[o].gone = 0; return s; };

test('a small office pays small salaries, and a move raises them without passing the fair rate', () => {
  const s = late(); s.hq.lv = 1; const small = G.execPay(5, s); s.hq.lv = 3; const big = G.execPay(5, s); assert.ok(small < big * .5); s.hq.lv = 1;
  s.hq.exec = { coo: { r: 'coo', k: 5, name: 'Ada Finch', face: 1, pay: Math.round(small / 10) * 10, mood: 68, on: {}, lim: 1, used: { w: 1, x: 0 }, log: [], since: 1 }, cfo: { r: 'cfo', k: 5, name: 'Ben Cole', face: 2, pay: Math.round(big * 1.2), mood: 68, on: {}, lim: 1, used: { w: 1, x: 0 }, log: [], since: 1 } };
  const rich = s.hq.exec.cfo.pay; s.hq.w = 1; s.hq.next = { lv: 2, how: 'rent', rent: 1, dep: 0 }; G.step(s); assert.equal(s.hq.lv, 2);
  assert.ok(Math.abs(s.hq.exec.coo.pay - G.execPay(5, s)) <= G.execPay(5, s) * .02); assert.ok(Math.abs(s.hq.exec.cfo.pay / rich - 1) < .01, 'nobody already paid more loses or gains');
});
test('when next to nothing is left to buy, a chain lets a hotel go, and no new rooms appear', () => {
  const s = dry(216), seed = s.seed, n = s.hotels.length, rooms = s.hotels.reduce((a, h) => a + h.rooms, 0), h = G.chainSells(s); assert.ok(h); assert.equal(h.o, 'ind'); assert.ok(h.ask >= 1); assert.equal(h.listed, s.week); assert.ok(s.cities.includes(G.cityOf(h)));
  assert.equal(s.hotels.length, n); assert.equal(s.hotels.reduce((a, h) => a + h.rooms, 0), rooms); assert.equal(s.seed, seed, 'its own dice'); assert.match(s.feed[0].t, /would sell it/);
  const t = dry(216); G.chainSells(t); assert.deepEqual(t.hotels, s.hotels, 'the same game does the same thing');
});
test('it never touches the first four years, a small company, a chain with few hotels, or a city that still has some for sale', () => {
  assert.equal(G.chainSells(dry(208)), null); assert.equal(G.chainSells(dry(217)), null, 'every eight weeks');
  const poor = dry(216); poor.co.you.cash = 1e5; assert.equal(G.chainSells(poor), null, 'only a buyer with money');
  const small = dry(216); G.mine(small)[0].o = G.RIV[0]; assert.equal(G.chainSells(small), null);
  const few = dry(216); for (const o of G.RIV) for (const h of G.mine(few, o).slice(G.SPARE.keep)) h.o = 'you'; assert.equal(G.chainSells(few), null);
  const left = dry(216); left.hotels.filter(h => h.o !== 'you' && left.cities.includes(G.cityOf(h))).slice(0, 2).forEach(h => { h.o = 'ind'; }); assert.equal(G.chainSells(left), null);
});
test('a landmark costs a big company more, brings in more to match, and keeps its scale once begun', () => {
  const s = late(); s.co.you.cash = 1e6; const small = G.markCost(s, 0, 0); assert.equal(G.markScale(s), 1); s.co.you.cash = 4.78e8; assert.ok(G.markCost(s, 0, 0) > small * 5); assert.ok(G.markCost(s, 0, 0) <= small * G.MARKBIG.max * 1.01);
  assert.ok(G.markStart(s, 0)); const x = s.marks[0].x, next = G.markCost(s, 0, 1), tix = G.markTix(s, 0); assert.ok(x > 5); s.co.you.cash = 1e6; assert.equal(G.markCost(s, 0, 1), next, 'a bad year does not change it'); s.co.you.cash = 9e9; assert.equal(G.markCost(s, 0, 1), next, 'nor does a good one');
  const load = G.migrate(copy(s)); assert.equal(load.marks[0].x, x); s.marks[0] = { st: 1, w: 0, ad: 0, in: 0 }; assert.equal(G.markX(s, 0), 1, 'one begun in an old save keeps its price'); assert.ok(G.markTix(s, 0) < tix);
  s.marks[0].x = 'lots'; assert.equal(G.migrate(copy(s)).marks[0].x, undefined); s.marks[0].x = 1e9; assert.equal(G.migrate(copy(s)).marks[0].x, G.MARKBIG.max);
});
test('going public costs you something on the day, however fast you have been growing', () => {
  for (const was of [.5, .8, 1, 1.3]) for (const f of [.1, .2, .6]) {
    const s = late(); s.co.you.cash = 1e8; for (const h of s.hotels.filter(h => h.o === 'ind').slice(0, 3)) h.o = 'you'; s.nw = Array(27).fill([G.stake(s) * was, 0, 0]); assert.ok(G.canList(s)); const w = G.stake(s), cash = s.co.you.cash, get = G.ipoGet(s, f);
    assert.ok(G.goPublic(s, f)); assert.ok(Math.abs(s.co.you.cash - cash - get) <= 1, 'the screen and the bank agree'); assert.ok(G.stake(s) < w, `${was} ${f}`); assert.ok(G.stake(s) > w * .7);
  }
});
