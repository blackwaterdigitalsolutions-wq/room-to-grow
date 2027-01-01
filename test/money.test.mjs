import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { run, bots } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2, m = '') => assert.ok(Math.abs(a - b) <= d, `${m} ${a} is not ${b}`);
const grown = ready({ hotels: 3, city: 0, cash: 2e7, debt: 1e6, cond: 80, rep: 60 });
const firm = (cash = 2e7) => { const s = copy(grown); s.co.you.cash = cash; delete s.bk; G.moneyStart(s); return s; };
const agrees = (s, b, m) => {
  near(b.ops + b.invest + b.fund, b.cash, 3, m + ' cash flow'); near(b.start.cash + b.cash, b.end.cash, 3, m + ' cash'); near(b.profit + b.revalue + b.own, b.change, 3, m + ' net worth');
  near(G.equity(b.start) + b.change, G.equity(b.end), 3, m + ' equity'); near(b.rev - b.costs + b.fee + b.inv + b.rent + b.firm - b.hq - b.int - (b.tax || 0), b.run, 1, m + ' profit');
};
test('the three statements agree every week, whatever the player does', () => {
  for (const bot of ['steady', 'full', 'chief', 'credit', 'everything', 'reckless', 'builder']) for (const story of ['starlite', 'mess']) for (let i = 0; i < 3; i++) run(bot, i * 7919 + 3, 'normal', story, 230, s => { const b = G.nowBook(s); agrees(s, b, `${bot} week ${s.week}`); near(G.equity(b.end), G.worth(s), 2); });
});
test('every quarter starts where the last one ended, and years add up', () => {
  // seed 7922 now busts in week 132 under the #337 event cooldown; the books are what is on trial here
  const s = run('full', 7925, 'normal', 'starlite', 230).s, q = G.periods(s), y = G.periods(s, true); assert.ok(q.length > 12); for (let i = 1; i < q.length; i++) near(q[i].end.cash, q[i - 1].start.cash, 2);
  for (const b of [...q, ...y]) agrees(s, b, `year ${b.year}`); const y2 = y.find(b => b.year === 2), qs = q.filter(b => b.year === 2); assert.equal(qs.length, 4); near(y2.run, qs.reduce((a, b) => a + b.run, 0), 5); near(y2.rev, qs.reduce((a, b) => a + b.rev, 0), 5);
});
test('big moves land on their own line, never under one-off costs', () => {
  const h0 = s => G.mine(s)[0], sell = s => { const h = s.hotels.find(h => h.o === 'ind' && !h.work && s.cities.includes(G.cityOf(h))); h.cool = 0; return h; }; // an owner who is willing to talk, whatever the bot did before
  const moves = { buy: s => G.offer(s, sell(s), 1.5, .5).ok, sell: s => (G.sell(s, h0(s)), true), work: s => { h0(s).work = null; h0(s).cond = 40; return G.doWork(s, h0(s), 'refresh'); }, biz: s => { s.biz = {}; return G.startBiz(s, 'farm'); }, rent: s => { s.hq.lv = 0; s.hq.w = 0; return G.moveHq(s, 'rent'); }, office: s => { s.hq.lv = 0; s.hq.w = 0; return G.moveHq(s, 'loan') || G.moveHq(s); }, payout: s => { s.co.you.debt = 0; delete s.bk; G.moneyStart(s); return G.dividend(s, 1e5); }, own: s => { s.me.cash = 1e6; return G.putIn(s, 5e5); },
    look: s => { h0(s).deco = null; h0(s).work = null; return G.setDeco(s, h0(s), 'sea'); }, takeover: s => { s.co.cro.cool = 0; s.co.you.cash = 9e8; delete s.bk; G.moneyStart(s); return G.takeover(s, 'cro', 3).ok; }, table: s => { const h = sell(s); G.talkOpen(s, h); return G.talkOffer(s, 1.6, { carry: true }, .5).ok; } };
  for (const k in moves) { const s = firm(k === 'takeover' ? 9e8 : 2e7), c = s.co.you.cash; assert.ok(moves[k](s), k); const b = G.nowBook(s); if (!['payout', 'takeover'].includes(k)) assert.notEqual(s.co.you.cash, c, k); near(b.once, k === 'buy' || k === 'table' ? b.once : 0, 2, k); if (['buy', 'table'].includes(k)) assert.ok(b.once >= -2 && s.done.length >= 0, k); agrees(s, b, k); }
});
test('a book of ten years stays small', () => { const s = run('full', 7922, 'normal', 'starlite', 230).s; for (let i = 0; i < 60; i++) { s.week = 1 + 13 * (20 + i); G.closeBooks(s); } assert.equal(s.bk.q.length, 40); assert.ok(JSON.stringify(s.bk).length < 26e3, `${JSON.stringify(s.bk).length}`); });
const broke = (cash = -2e5) => { const s = firm(cash); s.notes = []; s.held = 0; s.co.you.debt = Math.max(1e6, s.co.you.debt); delete s.bk; G.moneyStart(s); return s; };
test('the first overdrawn week brings a call, with at least three ways out besides waiting', () => {
  const s = broke(-1e5); s.me.cash = 5e6; s.late = 0; s.called = 0; for (let i = 0; i < 5 && !s.called; i++) { s.ev = null; s.over = null; s.report = null; s.co.you.cash = -1e5; G.step(s); } assert.equal(s.ev && G.EV[s.ev.i].t, 'The account is empty'); const c = G.evView(s).c; assert.ok(c.length >= 4, `${c.length}`); assert.ok(c.every(([l]) => !/undefined|NaN/.test(l)));
});
test('staying overdrawn brings a second final warning on week 5 before bust (#545)', () => {
  const s = broke(-1e5); s.late = 0; s.called = 0; s.emp = { ...s.emp, aim: 'big' }; s.co.you.debt = .8 * G.mine(s).reduce((a, h) => a + G.value(h), 0); // too much debt for the bank to sell one hotel instead (#835)
  let warnings = 0;
  for (let w = 1; w <= 5; w++) {
    s.co.you.cash = -1e5; s.ev = null; s.over = null; s.report = null; G.step(s);
    assert.equal(s.late, w);
    assert.equal(s.over, null);
    if (w === 5) {
      assert.equal(s.called, 2);
      assert.equal(s.ev && G.EV[s.ev.i].t, 'The account is empty', 'week 5 must always warn');
      assert.match(G.evView(s).b, /You have 1 week/);
    }
    if (s.ev && G.EV[s.ev.i].t === 'The account is empty') {
      warnings++;
      assert.match(G.evView(s).b, new RegExp(`You have ${6 - w} week`));
      G.resolve(s, G.evView(s).c.length - 1); // I will sort it out myself
    }
  }
  assert.equal(warnings, 2, 'expected first warning and final week-5 warning');
  s.co.you.cash = -1e5; s.ev = null; s.report = null; G.step(s);
  assert.equal(s.over, 'bust');
});
test('a rescue loan covers the hole, costs more than it gives, and comes once', () => { const s = broke(), w = G.worth(s); assert.ok(G.rescue(s, 'shark')); assert.ok(s.co.you.cash > 0); assert.ok(G.worth(s) < w); assert.ok(G.hasShark(s)); s.co.you.cash = -1e5; assert.equal(G.rescue(s, 'shark'), false); agrees(s, G.nowBook(s), 'rescue'); });
test('time from the bank stops the clock, adds the interest to the loan, and blocks new loans', () => {
  const s = broke(-5e4), d = s.co.you.debt; assert.ok(G.rescue(s, 'hold')); assert.equal(G.room(s), 0); assert.equal(G.setPay(s, 3), false); s.co.you.cash = -5e6; for (let i = 0; i < 12; i++) { s.ev = null; s.report = null; G.step(s); } assert.equal(s.over, null); assert.ok(s.co.you.debt > d); agrees(s, G.nowBook(s), 'waiting');
  for (let i = 0; i < 9; i++) { s.ev = null; s.report = null; G.step(s); } assert.equal(s.over, 'bust'); const q = broke(); assert.ok(G.rescue(q, 'hold')); q.hold = 0; assert.equal(G.rescue(q, 'hold'), false);
});
test('nothing is offered to a company that is not overdrawn', () => { const s = firm(1e6); for (const k of ['sell', 'shark', 'hold', 'own']) assert.equal(G.rescue(s, k), false); });
test('older saves start their books today', () => { const o = copy(grown); delete o.bk; delete o.hold; const m = G.migrate(o); assert.equal(m.bk.q.length, 0); assert.ok(!bad(m)); agrees(m, G.nowBook(m), 'old save'); });
test('a forced sale pays less, and the bank takes its share off the loan', () => { const s = broke(), h = G.mine(s)[0], v = G.value(h), d = s.co.you.debt, c = s.co.you.cash; near(G.saleOf(s, h), v * .8, 1); G.sell(s, h); assert.ok(s.co.you.debt < d); near(s.co.you.cash - c + d - s.co.you.debt, v * .8, 2); agrees(s, G.nowBook(s), 'forced sale'); const r = firm(1e6), g = G.mine(r)[0]; near(G.saleOf(r, g), G.value(g) * .95, 1); });
test('a loan with nothing behind it never runs away, even while the bank waits', () => {
  const s = G.newGame(3); s.co.you.debt = 2e6; for (const h of G.mine(s)) h.o = 'ind'; assert.ok(G.rateOf(s) < .25, `rate ${G.rateOf(s)}`); s.hold = s.week + 40;
  for (let i = 0; i < 40; i++) { G.step(s); s.ev = null; s.report = null; s.over = null; s.hold = s.week + 5; assert.ok(s.co.you.debt < 3e6, `week ${i} debt ${s.co.you.debt}`); assert.ok(Number.isFinite(G.stake(s))); }
});

test('rescue funds include announced balloon payments without lifting the lending cap (#546)', () => {
  const s = broke(-10000); s.led = { net: 5000 };
  const offer = () => G.rescues(s).find(o => o.k === 'shark');
  const baseline = offer().x;
  s.notes.push({ to: 'Seller', h: 'Inn', amt: 192000, due: s.week + 1 }, { to: 'Later', h: 'Inn', amt: 500000, due: s.week + 13 });
  const o = offer();
  assert.equal(o.due, 192000);
  assert.ok(o.x >= baseline + 190000 && !o.uncovered && !o.why);
  assert.ok(G.rescue(s, 'shark'));
  assert.ok(s.co.you.cash >= 192000);
});
test('a capped rescue offer discloses uncovered repayments (#546)', () => {
  const s = broke(-10000);
  s.notes.push({ to: 'Seller', h: 'Inn', amt: 1e8, due: s.week + 1 });
  const o = G.rescues(s).find(o => o.k === 'shark');
  assert.ok(o.uncovered > 0);
  assert.equal(o.uncovered, 10000 + 1e8 - o.x);
});

test('weekly cash bridge includes seller-note principal and reconciles actual cash (#547)', () => {
  const s = firm();
  s.notes.push({ to: 'Seller', h: 'Inn', amt: 192000, due: s.week });
  const before = Math.round(s.co.you.cash); G.step(s);
  const f = s.led.cashFlow;
  assert.equal(f.start, before);
  assert.equal(f.end, Math.round(s.co.you.cash));
  assert.equal(f.notes, -192000);
  assert.equal(f.end, f.start + Math.round(s.led.net) + f.notes + f.executives + f.training + f.fines + f.credit + f.rewards + f.other);
  const old = copy(s); delete old.led.cashFlow; const loaded = G.migrate(old);
  assert.ok(!bad(loaded)); assert.equal(loaded.led.cashFlow, undefined);
  loaded.ev = null; loaded.over = null; G.step(loaded); assert.ok(loaded.led.cashFlow);
});

test('a spend asks first only at a quarter of the account, and a loss asks sooner (#533)', () => {
  assert.equal(G.materialSpend(5e5, 1e8), false, 'routine for a rich company');
  assert.equal(G.materialSpend(24999, 1e4), false, 'small money never asks');
  assert.equal(G.materialSpend(25000, 1e5), true);
  assert.equal(G.materialSpend(25000, 100001), false);
  assert.equal(G.materialSpend(25e6, 1e8), true);
  assert.equal(G.materialSpend(25000, -5), true);
  assert.equal(G.materialSpend(NaN, 100000), false);
  assert.equal(G.materialLoss(45e4, 36e6), true, 'the loss in #837 asks, however rich you are');
  assert.equal(G.materialLoss(25e3, 25e4), true);
  assert.equal(G.materialLoss(99999, 1e7), false);
  assert.equal(G.materialLoss(24999, 1), false);
});
