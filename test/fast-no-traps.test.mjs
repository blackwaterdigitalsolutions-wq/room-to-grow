// Speed and no-trap fixes (#849, #827, #836, #850, #854). State is built with ready(); nothing here comes from a bot's game.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const clone = s => G.migrate(JSON.parse(JSON.stringify(s)));

test('profit worked out once for many rates is the same to the cent as worked out each time (#849)', () => {
  const s = ready({ seed: 31004, hotels: 4, week: 120 });
  for (const h of G.mine(s)) { const pre = G.preFor(s, h), fix = G.profitFix(s, h);
    for (const r of [.6, .8, 1, 1.2].map(x => Math.round(G.fair(h) * x))) { assert.equal(G.profitAt(s, h, r, pre, fix), G.profitAt(s, h, r)); assert.equal(G.profitAt(s, h, r, pre), G.profitAt(s, h, r)); } }
});
test('a room change tried against a base worked out once gives the same answer (#849)', () => {
  const s = ready({ seed: 31004, hotels: 3, week: 120 }), h = G.mine(s).find(h => h.t > 1) || G.mine(s)[0], keep = JSON.stringify(h);
  const plain = G.floorGain(s, h, 'double', 'king'), base = G.roomBase(s, h); assert.equal(JSON.stringify(h), keep); assert.deepEqual(G.floorGain(s, h, 'double', 'king', base), plain); assert.equal(JSON.stringify(h), keep);
});
test('the street weighed once while one hotel changes gives the same worth of a point of reputation (#849)', () => {
  const s = ready({ seed: 31004, hotels: 6, week: 120 }), hs = G.mine(s); hs.forEach(h => { h.d = hs[0].d; }); // every hotel on one street, where a street kept from another hotel would go wrong
  const plain = G.mine(s).reduce((a, h) => { if (G.shut(h)) return a; const was = h.rep, at = x => { h.rep = Math.max(0, Math.min(100, was + x)); return G.yearly(s, () => G.bestRate(s, h)); }, x = (at(1) - at(-1)) / 2; h.rep = was; return a + x; }, 0);
  assert.equal(G.repWorth(s), plain);
});
test('after a big rate raise the marketing cards price the new rate, not last week\'s full house (#827)', () => {
  const s = ready({ seed: 31001, hotels: 1, week: 13, rep: 60 }), h = G.mine(s)[0]; h.rate = Math.round(G.fair(h) * .8);
  for (let i = 0; i < 3; i++) { G.step(s); s.ev = null; s.report = null; } h.occ = 1; h.rate = Math.round(G.fair(h) * .8); G.step(s); s.ev = null; s.report = null; h.occ = 1;
  const low = G.promoPlan(s, h, 'board', 1); h.rate = Math.round(G.fair(h) * 1.9); const high = G.promoPlan(s, h, 'board', 1);
  assert.ok(G.forecast(s, h, h.rate) < .9); assert.ok(high.gross > Math.abs(low.gross), `gross at the high rate ${high.gross}, at the low ${low.gross}`);
  const old = clone(s); for (const x of G.mine(old)) if (x.bill) delete x.bill.at.ask; assert.ok(Number.isFinite(G.promoPlan(old, G.mine(old)[0], 'board', 1).net)); // a save from before keeps working
});
test('the dividend page knows the most the board will vote for today, and the vote agrees (#836)', () => {
  const s = ready({ seed: 31067, hotels: 5, cash: 6e6, week: 150 }); G.goPublic(s, .2); for (let i = 0; i < 3; i++) { G.step(s); s.ev = null; s.report = null; if (s.over === 'win' || s.over === 'time') s.over = null; }
  const room = G.divMax(s), top = G.boardTop(s, 'special', room); assert.ok(top > 0 && top < room);
  assert.ok(G.specialDividend(clone(s), top)); assert.equal(G.specialDividend(clone(s), top + 1e4), false); assert.match(G.boardWhy(s), /last quarter|no profit/);
  const r = G.boardTop(s, 'regular', room); assert.ok(G.setDividend(clone(s), r)); if (r + 1e4 <= room) assert.equal(G.setDividend(clone(s), r + 1e4), false);
  const w = clone(s); G.specialDividend(w, room); assert.equal(G.boardTop(w, 'special', room), 0); // while the 13-week wait runs there is nothing to offer
});
test('a one-hotel company deep in debt hears that nobody will help before the account runs dry (#850)', () => {
  const s = ready({ seed: 31114, hotels: 1, week: 136, cash: 3e4 }), c = s.co.you; c.debt = G.port(s) * 1.02; s.me.cash = 0; s.opsHistory = [-2000, -2000, -2000, -2000];
  const d = G.deadEnd(s); assert.ok(d, 'in the trap'); assert.ok(d.weeks > 0 && d.weeks <= 26); assert.equal(d.time, true);
  const t = clone(s); t.week = 20; assert.equal(G.deadEnd(t), null, 'not in the first half year');
  const u = clone(s); u.opsHistory = [5e3, 5e3, 5e3, 5e3]; assert.equal(G.deadEnd(u), null, 'not while it earns');
  const v = clone(s); v.me.cash = 1e6; assert.equal(G.deadEnd(v), null, 'not with money of your own');
  assert.equal(clone({ ...s, deadWarn: 'x' }).deadWarn, 0); // a broken or missing value loads as never warned
});
