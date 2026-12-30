// Debt in a recession (#746). Rules only, no bots.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), at = (cash, o = {}, k = 3) => { const s = ready({ week: 100, hotels: 2, ...o }); s.econ = { k, left: 30, v: .85, n: 1 }; s.co.you.debt = 2e6; s.co.you.cash = cash; return s; };
test('low cash raises the rate in a recession only, and climbs as cash runs out', () => {
  const none = G.thinRate(at(0)), half = G.thinRate(at(G.thinCash(at(0)) / 2)); assert.ok(Math.abs(none - G.THIN.rate) < 1e-9); assert.ok(Math.abs(half - none / 2) < 1e-6); assert.equal(G.thinRate(at(-5e5)), none, 'an overdraft adds no more');
  assert.equal(G.thinRate(at(G.thinCash(at(0)) + 1)), 0); for (const k of [0, 1, 2]) assert.equal(G.thinRate(at(0, {}, k)), 0);
  const s = at(0), r = G.rateOf(s); s.econ.k = 0; assert.ok(Math.abs(r - G.rateOf(s) - none) < 1e-9, 'it is part of the rate you pay');
});
test('one hotel, a first year, no loan and a big company never pay it', () => {
  assert.equal(G.thinRate(at(0, { hotels: 1 })), 0); assert.equal(G.thinRate(at(0, { week: 40 })), 0); const s = at(0); s.co.you.debt = 0; assert.equal(G.thinRate(s), 0);
  const b = at(0); G.mine(b).forEach(h => { h.val = 4e7; }); if (G.port(b) >= G.THIN.big) assert.equal(G.thinRate(b), 0); else assert.fail(`only ${G.port(b)}`);
});
const start = notes => { const s = at(0, {}, 2); s.econ.left = 1; s.notes = notes; G.economy(s); assert.equal(s.econ.k, 3); return s; }, note = o => ({ to: 'a seller', h: 'The Elm', amt: 1e5, due: 190, call: 1, ...o });
test('a recession brings seller notes forward, but never later, and says so', () => {
  const s = start([note(), note({ due: 110 })]); assert.deepEqual(s.notes.map(n => n.due), [s.week + G.NOTE.call, 110]); assert.ok(s.feed.some(n => /Sellers want their money sooner/.test(JSON.stringify(n))));
  assert.ok(s.feed.some(n => /company cash is low/.test(JSON.stringify(n))));
});
test('notes signed before this rule, and rescue loans, keep their dates', () => {
  const s = G.migrate(copy(start([note({ call: undefined }), note({ call: undefined, shark: 1 })]))); assert.deepEqual(s.notes.map(n => n.due), [190, 190]); assert.ok(!s.feed.some(n => /Sellers want/.test(JSON.stringify(n))));
});
test('the offer says when the money is due', () => assert.match(G.TERM.carry.d, /44 weeks after a recession starts/));
