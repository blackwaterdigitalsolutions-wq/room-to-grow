import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const rich = () => ready({ seed: 42, week: 1, cash: 4e6, debt: 0 });
const pub = (own = .8) => { const s = rich(); s.pub = { on: true, own, sent: 1, faith: 70, q: 0, want: 1e5, since: s.week, cool: 0 }; G.boardSeat(s); s.divPolicy.last = s.week; s.divPolicy.profit = 1e6; return s; };
const trust = (s, n) => s.board.seats.forEach(x => x.t = n);
test('private allowance is fixed at the first withdrawal, survives reload and resets every 13 weeks', () => {
  let s = rich(); assert.equal(G.divMax(s), 1e6); assert.ok(G.dividend(s, 333333.5)); s = G.migrate(JSON.parse(JSON.stringify(s))); assert.equal(G.divMax(s), 666666.5); assert.ok(G.dividend(s, 666666.5)); assert.equal(G.dividend(s, 1), false);
  s.week += 13; assert.equal(G.divMax(s), 750000); assert.ok(G.dividend(s, 750000)); assert.equal(G.divMax(s), 0);
});
test('even majority owners need a fresh vote for every dividend or salary change; legacy approvals do not work', () => {
  const s = pub(); trust(s, 0); s.board.ok = { out: s.week + 13, pay: s.week + 13 };
  assert.equal(G.setDividend(s, 1e5), false); assert.equal(G.dividend(s, 1e5), false); assert.equal(G.setPay(s, 2), false); assert.equal(s.divPolicy.regular, 0); assert.match(s.board.log, /refused.*(?:1 for, 4 against|2 for, 3 against)/);
  assert.ok(G.boardOk(s, 'buy')); s.week += 13; trust(s, 100); assert.ok(G.setDividend(s, 1e5)); assert.ok(G.setDividend(s, 2e5)); assert.equal(G.setPay(s, 2), false); const p = s.pub.sent; assert.ok(G.setDividend(s, 1e5)); assert.ok(s.pub.sent < p); assert.ok(G.setDividend(s, 0)); assert.equal(s.divPolicy.regular, 0);
});
test('quarterly payout is gross from cash, taxed founder share only, and idempotent; special payout is separate', () => {
  const s = pub(.7); trust(s, 100); assert.ok(G.setDividend(s, 1e5)); const c = s.co.you.cash, m = s.me.cash; s.week += 13;
  G.dividendQuarter(s, 1e6); assert.equal(s.co.you.cash, c - 1e5); assert.equal(s.me.cash, m + 59500); G.dividendQuarter(s, 1e6); assert.equal(s.co.you.cash, c - 1e5);
  assert.ok(G.specialDividend(s, 2e5)); assert.equal(s.co.you.cash, c - 3e5); assert.equal(s.divPolicy.regular, 1e5);
});
test('broken promises block special and scheduled payouts; saved policy remains', () => {
  const s = pub(); trust(s, 100); assert.ok(G.setDividend(s, 1e5)); s.bond.list = [{ bad: 1 }]; const c = s.co.you.cash; s.week += 13;
  G.dividendQuarter(s, 1e6); assert.equal(s.co.you.cash, c); assert.equal(G.specialDividend(s, 1e4), false); assert.equal(s.divPolicy.regular, 1e5);
  s.bond.list = []; s.week += 13; G.dividendQuarter(s, 1e6); assert.equal(s.co.you.cash, c - 1e5);
});
test('old saves default to no policy or private withdrawals', () => {
  const s = pub(); delete s.divPolicy; const r = G.migrate(s); assert.equal(r.divPolicy.regular, 0); assert.equal(r.divPolicy.taken, 0);
});

test('step pays only at the public reporting quarter, and the finance chief prepares a proposal without paying', () => {
  const s = pub(.7); trust(s, 100); assert.ok(G.setDividend(s, 1e5)); s.me.pay = 0;
  const chief = { name: 'Anna Reed', on: { dividend: 1 }, log: [] };
  s.hq.now = []; s.hq.sum = 0; const cash = s.co.you.cash;
  G.DO.cfo.dividend(s, chief); assert.equal(s.divPolicy.advice, G.dividendAdvice(s)); assert.equal(s.co.you.cash, cash); assert.equal(s.divPolicy.regular, 1e5);
  const got = s.me.divs;
  for (let i = 0; i < 12; i++) { s.ev = null; s.over = null; G.step(s); }
  assert.equal(s.me.divs, got);
  s.ev = null; s.over = null; G.step(s); assert.equal(s.me.divs, got + 59500);
});
test('a director special dividend is also subject to majority votes rather than the founder share count', () => {
  const s = pub(.9), i = s.board.seats.findIndex(q => q.v === 'cash'); trust(s, 100); const cash = s.co.you.cash;
  G.boardVote(s, i, true); assert.ok(s.co.you.cash < cash); assert.match(s.board.log, /for, .*against/);
  // 90% of the shares does not carry it alone, and does not stop it alone: three votes do (#805)
  for (const yours of [true, false]) { const t = pub(.9); trust(t, 0); const j = t.board.seats.findIndex(q => q.v === 'cash'), before = t.co.you.cash; G.boardVote(t, j, yours); const n = +/(\d) for,/.exec(t.board.log)[1]; assert.equal(t.co.you.cash < before, n > 2, t.board.log); }
});
test('sliced special dividends in the same quarter count cumulatively in the board vote (#575)', () => {
  const s = pub(.9); trust(s, 75); s.co.you.cash = 1e8; s.divPolicy.last = s.week; s.divPolicy.profit = 1e7;
  let paid = 0, blocked = false;
  for (let i = 0; i < 12; i++) {
    if (G.specialDividend(s, 2e6)) paid += 2e6;
    else { blocked = true; break; }
  }
  assert.ok(blocked, 'board must refuse once cumulative quarterly special payouts exceed its comfort threshold');
  assert.ok(paid > 0 && paid < 24e6, `expected partial payout before refusal, got ${paid}`);
  assert.equal(s.divPolicy.specPaid, paid);
  // Old saves without specQ/specPaid still hydrate cleanly
  const old = JSON.parse(JSON.stringify(s)); delete old.divPolicy.specQ; delete old.divPolicy.specPaid;
  const restored = G.migrate(old); assert.equal(restored.divPolicy.specPaid, 0);
});
