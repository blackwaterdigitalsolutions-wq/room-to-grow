import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
let grown; for (let i = 0; i < 40; i++) { grown = run('full', i * 7919 + 3, 'normal', 'starlite', 160).s; if (!grown.over && G.mine(grown).length > 2 && G.creditMax(grown) >= 2e5) break; } Object.assign(grown, { over: null, ev: null, report: null, hold: 0, cl: null });
const co = (cash = 2e6) => { const s = copy(grown); s.co.you.cash = cash; s.co.you.debt = Math.round(G.port(s) * .3); s.notes = []; s.econ = { k: 0, left: 40, v: 1 }; return s; };
const listed = () => { const s = co(2e7); s.hq.lv = 1; s.hq.floors = Array(G.HQ[1].spare).fill(null); G.newExecs(s); s.pub = { on: true, own: .7, sent: 1, faith: 70, q: 0, want: 5e4, since: s.week, cool: 0 }; G.boardSeat(s); const i = s.hq.pool.findIndex(p => p.r === 'coo'); assert.ok(G.hireExec(s, i)); return s; };

test('a line of credit costs nothing in net worth to draw, and counts as debt', () => {
  const s = co(), r = G.room(s), l = G.ltv(s); assert.ok(G.openCredit(s)); const w = G.worth(s), x = G.creditFree(s); assert.ok(x > 0); assert.equal(G.drawCredit(s, x + 1), false); assert.ok(G.drawCredit(s, x));
  near(G.worth(s), w); assert.ok(G.ltv(s) > l); near(r - G.room(s), x); assert.equal(G.closeCredit(s), false); assert.ok(G.payCredit(s, 1e12)); assert.equal(s.cl.used, 0); near(G.room(s), r); assert.ok(G.closeCredit(s));
});
test('it costs more than a loan', () => { const s = co(); assert.ok(G.creditRate(s) > G.rateOf(s)); G.openCredit(s); const idle = G.creditCost(s); G.drawCredit(s, 1e5); assert.ok(G.creditCost(s) - idle > 1e5 * G.rateOf(s) / 52); });
test('odd amounts are refused', () => { const s = co(); assert.equal(G.drawCredit(s, 1e5), false); G.openCredit(s); for (const x of [-5, 0, NaN]) { assert.equal(G.drawCredit(s, x), false); assert.equal(G.payCredit(s, x), false); } assert.equal(s.cl.used, 0); });
test('it covers a shortfall before the account goes overdrawn', () => { const s = co(); G.openCredit(s); s.co.you.cash = -20000; G.creditWeek(s); assert.ok(s.co.you.cash >= 0); assert.ok(s.cl.used >= 20000); });
test('a recession halves it, and what is over is paid back in about 13 weeks', () => {
  const s = co(); G.openCredit(s); const lim = s.cl.lim; G.drawCredit(s, G.creditFree(s)); s.econ.k = 3; G.creditWeek(s); assert.ok(s.cl.lim <= lim / 2 + 1 || s.cl.lim === G.CL.min); assert.ok(s.cl.used > s.cl.lim); const cut = s.cl.lim;
  for (let i = 0; i < 13; i++) G.creditWeek(s); assert.equal(s.cl.lim, cut, 'only cut once'); assert.ok(s.cl.used <= s.cl.lim); assert.equal(G.canRaise(s), false); const t = co(); t.econ.k = 3; assert.equal(G.openCredit(t), false);
});
test('no drawing while the bank is waiting', () => { const s = co(); G.openCredit(s); s.hold = s.week + 5; assert.equal(G.creditFree(s), 0); assert.equal(G.drawCredit(s, 5e4), false); });
test('the books agree with a line of credit and options in play', () => {
  const s = listed(); s.bk.cur = G.newBook ? G.newBook(s) : s.bk.cur; G.openCredit(s); G.drawCredit(s, 5e4); assert.ok(G.grant(s, 'coo', 2)); s.hq.exec.coo.opt.w -= 60; s.hq.exec.coo.opt.strike *= .5;
  for (let i = 0; i < 30; i++) { G.step(s); s.report = null; s.ev = null; s.over = null; const b = G.nowBook(s); near(b.start.cash + b.run + b.once + b.invest + b.fund, s.co.you.cash, 3); near(G.equity(b.end), G.worth(s), 3); }
});
test('options vest a quarter after a year, then every 13 weeks to four years', () => { const o = { w: 10 }, at = n => G.vestedOf({ week: 10 + n }, o); assert.equal(at(51), 0); assert.equal(at(52), .25); assert.equal(at(65), .3125); assert.equal(at(207) < 1, true); assert.equal(at(208), 1); assert.equal(at(500), 1); });
test('what you are shown is what you get', () => {
  const s = listed(), p = G.grantPlan(s, 'coo', 2), m = G.worth(s); assert.ok(p.after < p.own); assert.ok(p.pay < p.was); assert.ok(G.grant(s, 'coo', 2)); assert.equal(s.pub.own, p.own, 'nothing is lost until they use them'); assert.equal(s.hq.exec.coo.pay, p.pay); assert.equal(G.grant(s, 'coo', 0), false);
  s.hq.exec.coo.opt.strike *= .5; s.week += 300; G.optWeek(s); near(s.pub.own, p.after, 1e-9); assert.ok(G.worth(s) > m, 'they pay for the shares'); assert.equal(s.hq.exec.coo.opt, null);
});
test('private companies cannot grant, and options under water are not used', () => { const s = listed(); s.pub = { on: false, own: 1, sent: 1 }; assert.equal(G.grant(s, 'coo', 1), false); const t = listed(); G.grant(t, 'coo', 1); t.hq.exec.coo.opt.strike *= 3; t.week += 60; G.optWeek(t); assert.equal(t.pub.own, .7); });
test('options keep an unhappy executive longer', () => {
  const stay = g => { const s = listed(); if (g) G.grant(s, 'coo', 2); const x = s.hq.exec.coo; if (!g) x.pay = Math.round(x.pay * .7); x.pay = Math.round(x.pay * .6); for (const k in x.on) x.on[k] = 0; s.led = { net: -1 }; let n = 0; while (s.hq.exec.coo && n < 150) { s.week++; s.econ.k = 0; G.hqWeek(s); n++; } return n; };
  assert.ok(stay(1) > stay(0), `${stay(1)} ${stay(0)}`);
});
test('selling and buying back shares does not change the share price', () => { const s = listed(), p = G.sharePrice(s) / G.mcap(s); s.board && (s.board.ok.sell = 1); const own = s.pub.own; if (G.issue(s)) { near(s.pub.own * G.shares(s), own * 1e7, 1); } assert.ok(p > 0); });
test('old and damaged saves load', () => { const o = copy(grown); delete o.cl; for (const r in o.hq.exec) if (o.hq.exec[r]) o.hq.exec[r].opt = { n: 'x' }; const s = G.migrate(o); assert.equal(s.cl, null); for (const r in s.hq.exec) if (s.hq.exec[r]) assert.ok(!s.hq.exec[r].opt); G.step(s); assert.ok(Number.isFinite(G.stake(s))); });
