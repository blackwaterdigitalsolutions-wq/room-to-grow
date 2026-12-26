import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { run } from './tools/bots.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
let grown; for (let i = 0; i < 60; i++) { grown = run('full', i * 7919 + 3, 'normal', 'starlite', 170).s; if (G.mine(grown).length > 3 && !G.mine(grown).some(h => h.work || h.war)) break; } Object.assign(grown, { over: null, ev: null, report: null });
const firm = () => { const s = copy(grown); s.co.you.cash = 5e6; G.mine(s).forEach((h, i) => { h.mgr = false; h.rate = Math.round(G.fair(h) * (.8 + i * .05)); h.am = ['bfast', 'pool']; }); return s; }, week = s => { s.ev = null; s.report = null; G.step(s); };

test('with nothing on the menu a game plays exactly as before', () => { const a = firm(), b = copy(a); assert.ok(G.setStd(b, 'surge', 20)); assert.ok(G.setStd(b, 'surge', undefined)); assert.equal(b.std, null); for (let i = 0; i < 6; i++) { week(a); week(b); } assert.deepEqual(a, b); });
test('it opens with the second hotel, and only takes steps', () => {
  const s = G.newGame(4); assert.equal(G.stdOpen(s), false); assert.equal(G.setStd(s, 'rate', 100), false); const m = firm(); for (const [k, v] of [['rate', 97], ['rate', 200], ['rate', '100'], ['surge', 30], ['deal', [0, 0]], ['deal', [0, 0, 7]], ['bfast', 4], ['nope', 1], ['constructor', 1], ['rate', undefined]]) assert.equal(G.setStd(m, k, v), false, `${k} ${v}`); assert.equal(m.std, null);
});
test('setting something the first time moves nobody. Each hotel keeps its own price as an exception', () => {
  const s = firm(), was = G.mine(s).map(h => [h.rate, h.mgr]); assert.ok(G.setStd(s, 'rate', 100)); assert.ok(G.setStd(s, 'bfast', 2)); assert.deepEqual(G.mine(s).map(h => [h.rate, h.mgr]), was); assert.ok(G.mine(s).every(h => !h.xt)); assert.equal(G.stdView(s, 'rate').off.length, was.length); G.stdWeek(s); assert.deepEqual(G.mine(s).map(h => [h.rate, h.mgr]), was);
});
test('one tap brings a hotel in, and then it moves with the menu', () => {
  const s = firm(), [a, b] = G.mine(s); G.setStd(s, 'rate', 100); const own = b.rate; assert.ok(G.stdBack(s, a, 'rate')); assert.equal(a.rate, Math.round(G.fair(a))); assert.equal(G.stdBack(s, a, 'rate'), false, 'already in'); G.setStd(s, 'rate', 90); assert.equal(a.rate, Math.round(G.fair(a) * .9)); assert.equal(b.rate, own, 'an exception stays'); a.rep = 20; G.stdWeek(s); assert.equal(a.rate, Math.round(G.fair(a) * .9), 'follows the fair price'); assert.ok(G.stdAll(s, 'rate') >= 1); assert.equal(G.stdView(s, 'rate').off.length, 0);
});
test('a change made at the hotel makes an exception, and changing the menu never overwrites it', () => {
  const s = firm(); for (const [k, v] of [['rate', 100], ['surge', 20], ['deal', [5, 0, -5]], ['bfast', 1], ['pool', 0]]) { G.setStd(s, k, v); G.stdAll(s, k); } const [a, b] = G.mine(s); assert.equal(a.surge, 20); assert.deepEqual(a.deal, [5, 0, -5]); assert.deepEqual(a.xt, { bfast: 1, pool: 0 }); assert.deepEqual(G.stdOff(s, a), []);
  a.rate += 7; assert.deepEqual(G.stdOff(s, a), ['rate'], 'shown at once'); a.surge = 40; G.setDeal(a, 1, 1); G.setExtra(s, a, 'bfast', 3); G.setExtra(s, a, 'pool', -1); const mine = [a.rate, a.surge, [...a.deal], { ...a.xt }]; for (const [k, v] of [['rate', 80], ['surge', 0], ['deal', [0, 0, 5]], ['bfast', 2], ['pool', 1]]) G.setStd(s, k, v); assert.deepEqual([a.rate, a.surge, a.deal, a.xt], mine); assert.equal(G.stdOff(s, a).length, 5); assert.equal(b.surge, 0); assert.deepEqual(b.xt, { bfast: 2, pool: 1 }); assert.ok(G.stdBack(s, a)); assert.equal(G.stdOff(s, a).length, 0); assert.deepEqual(a.xt, b.xt);
});
test('a hotel bought later follows from the start, and one that is sold forgets the menu', () => {
  const s = firm(); G.setStd(s, 'rate', 95); G.setStd(s, 'bfast', 1); const h = s.hotels.find(h => h.o === 'ind'); h.o = 'you'; h.mgr = false; h.work = null; h.am = ['bfast']; h.hist = [1, 2]; G.stdWeek(s); assert.equal(h.rate, Math.round(G.fair(h) * .95)); assert.equal(h.xt.bfast, 1); h.o = 'ind'; G.stdWeek(s); assert.equal(h.std, undefined);
});
test('a price war, an upgrade and a new manager are not the player breaking away', () => {
  const s = firm(); G.setStd(s, 'rate', 100); G.stdAll(s, 'rate'); const [a, b, c] = G.mine(s); a.war = 1; a.rate = 40; G.stdWeek(s); assert.equal(a.rate, 40); a.war = 0; a.rate = 41; G.stdWeek(s); assert.equal(a.rate, Math.round(G.fair(a))); b.hist = []; b.rate = 30; G.stdWeek(s); assert.equal(b.rate, Math.round(G.fair(b))); c.gm = null; s.gms = [G.gmPerson(s)]; assert.ok(G.hireGm(s, c, 0)); assert.ok(c.mgr); G.stdWeek(s); assert.equal(c.mgr, false); assert.deepEqual(G.stdOff(s, a).concat(G.stdOff(s, b), G.stdOff(s, c)), []);
});
test('a hotel without the amenity waits, and joins when it has one. A motel lot keeps to its two prices', () => {
  const s = firm(), h = G.mine(s).find(h => h.t === 1) || G.mine(s)[0]; h.t = 1; h.am = []; G.setStd(s, 'pool', 2); G.setStd(s, 'park', 3); G.stdAll(s, 'park'); assert.ok(G.stdView(s, 'pool').cant.includes(h)); assert.equal(h.xt.park, 2); G.setStd(s, 'park', 0); assert.equal((h.xt || {}).park, undefined); h.am = ['pool']; G.stdWeek(s); assert.equal(h.xt.pool, 2);
});
test('taking something off the menu leaves every price where it is', () => { const s = firm(); G.setStd(s, 'rate', 110); G.stdAll(s, 'rate'); const was = G.mine(s).map(h => h.rate); G.setStd(s, 'rate', undefined); assert.equal(s.std, null); assert.deepEqual(G.mine(s).map(h => h.rate), was); assert.ok(G.mine(s).every(h => !h.std)); });
test('older saves have no menu, broken ones load, and a saved game plays on the same', () => {
  const s = firm(); assert.equal(G.migrate(copy(s)).std, null); const x = firm(); x.std = { on: { rate: 101, surge: 20, deal: 'x', bfast: 9 } }; G.mine(x)[0].std = 'no'; const m = G.migrate(x); assert.deepEqual(m.std, { on: { surge: 20 } }); assert.equal(G.mine(m)[0].std, undefined);
  const a = firm(); for (const [k, v] of [['rate', 100], ['surge', 40], ['bfast', 1]]) { G.setStd(a, k, v); G.stdAll(a, k); } G.mine(a)[0].rate -= 9; const b = G.migrate(copy(a)); for (let i = 0; i < 8; i++) { week(a); week(b); } a.saved = b.saved; assert.equal(JSON.stringify(a.hotels), JSON.stringify(b.hotels)); assert.equal(bad(a), false); assert.equal(G.stdOff(a, G.mine(a)[0]).includes('rate'), true);
});
