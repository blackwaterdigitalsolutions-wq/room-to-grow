import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const near = (a, b, eps = .001) => assert.ok(Math.abs(a - b) <= eps, `${a} != ${b}`);
const firm = () => { const s = ready({ week: 100, hotels: 5, cash: 2e7 }); s.base = .025; assert.ok(G.goPublic(s, .2)); return s; };
const last = (s, good = true) => { s.comp.askAt = s.week; s.comp.last = { w: s.week, profit: good ? 1e8 : -1e5, price: G.sharePrice(s), hit: good, bonus: 0, exec: 0, reviewed: true }; };
const trust = (s, n) => s.board.seats.forEach(x => x.t = n);

test('private salary picker and cash are unchanged; IPO uses board package and full payroll charge', () => {
  const s = ready({ week: 100, hotels: 5, cash: 2e7 }); s.base = .025; assert.ok(G.setPay(s, 2)); assert.equal(G.compSalary(s), 3000); assert.equal(s.comp, null);
  assert.ok(G.goPublic(s, .2)); assert.ok(s.comp); assert.ok(s.comp.salary <= G.compPeer(s)); assert.equal(G.setPay(s, 5), false);
  s.comp.salary = 4000; const office = G.office(s); s.comp.salary = 5000; near(G.office(s) - office, 1000);
  const cash = s.me.cash; G.meWeek(s); near(s.me.cash - cash, 3500); near(s.personalTax.paid.salary, 1500);
  s.hold = s.week + 4; assert.equal(G.compSalary(s), 0); const c = s.me.cash; G.meWeek(s); near(s.me.cash, c);
});
test('annual request: majority does not bypass votes, bad year costs trust, and only one request per year', () => {
  const s = firm(); last(s, false); trust(s, 50); const salary = s.comp.salary;
  assert.ok(G.requestRaise(s)); assert.equal(s.comp.salary, salary); assert.equal(s.comp.result, 'refused'); assert.ok(s.board.seats.every(x => x.t === 47));
  assert.equal(G.compRaiseAt(s), 52); assert.equal(G.requestRaise(s), false);
  last(s); s.comp.salary = Math.floor(G.compPeer(s) * .5 / 100) * 100; trust(s, 100);
  const requested = G.compRaiseAmount(s); assert.ok(G.requestRaise(s)); assert.equal(s.comp.result, 'approved'); assert.equal(s.comp.salary, requested);
});
test('the board can make a smaller offer, which expires or must be accepted', () => {
  const s = firm(); last(s); const peer = G.compPeer(s); s.comp.salary = Math.round(peer * .9 / 100) * 100; trust(s, 20);
  const old = s.comp.salary, wanted = G.compRaiseAmount(s);
  assert.ok(G.requestRaise(s)); assert.equal(s.comp.result, 'counter'); assert.ok(s.comp.offer.amount > old && s.comp.offer.amount < wanted); assert.equal(s.comp.salary, old);
  const saved = G.migrate(JSON.parse(JSON.stringify(s))); assert.ok(G.acceptRaise(saved)); assert.ok(saved.comp.salary > old); assert.equal(G.acceptRaise(saved), false);
  s.week += 13; assert.equal(G.acceptRaise(s), false);
});
test('shares vest over four years, use treasury when present, increase founder ownership and do not mint company value', () => {
  const s = firm(), g = s.comp.grant, n = g.n, initial = G.shares(s), cap = G.mcap(s), own = s.pub.own;
  s.tre = { n: n, cost: 20000 }; s.week = g.w + 51; assert.equal(G.compVest(s), 0);
  s.week++; assert.equal(G.compVest(s), Math.floor(n / 4)); assert.equal(G.compVest(s), 0);
  near(G.shares(s), initial + g.earned); near(s.pub.own, (initial * own + g.earned) / (initial + g.earned)); near(G.mcap(s), cap); near(s.tre.n, n - g.earned);
  s.week = g.w + 65; G.compVest(s); assert.equal(g.earned, Math.floor(n * 5 / 16));
  s.week = g.w + 208; G.compVest(s); assert.equal(g.earned, n); assert.equal(G.compRemaining(s), 0); assert.equal(s.tre.n, 0);
});
function bonusFixture(good = true) {
  const s = firm(); s.comp.salary = 4000; s.comp.next = s.week + 1; s.comp.target = 200000; s.comp.priceGoal = G.sharePrice(s) * (good ? .9 : 2); s.comp.profit = 1e6; s.comp.salaryPaid = 51 * 4000;
  s.hq.lv = 2; s.hq.exec.chro = { r: 'chro', name: 'Ada Reed', k: 5, pay: 2000, since: s.week - 51, mood: 50, log: [], on: { bonuses: 1 } };
  s.led = { net: 10000, hq: 6000 }; return s;
}
test('yearly CEO and executive bonuses meet both targets, reconcile cash/books and withhold salary tax', () => {
  const s = bonusFixture(), cash = s.co.you.cash, me = s.me.cash, book = s.bk.cur.hq, profit = s.qtr.net;
  G.compensationWeek(s, 4000); const ceo = 41600, executive = 15600, scale = 50500 / (ceo + executive);
  const boss = Math.floor(ceo * scale), other = Math.floor(executive * scale), total = boss + other;
  assert.equal(s.comp.last.bonus, boss); assert.equal(s.hq.exec.chro.yearBonus, other); assert.equal(s.comp.last.exec, other);
  near(cash - s.co.you.cash, total); near(s.me.cash - me, boss * .7); near(s.personalTax.paid.salary, boss * .3); near(s.bk.cur.hq - book, total); near(profit - s.qtr.net, total); assert.match(s.hq.exec.chro.log[0].t, /executive bonuses/);
  G.compensationWeek(s, 4000); near(cash - s.co.you.cash, total);
});
test('missed target or debt-payment hold gives no bonus; a private company never pays one', () => {
  for (const mode of ['price', 'hold', 'private']) {
    const s = bonusFixture(mode !== 'price'), c = s.co.you.cash; if (mode === 'hold') s.hold = s.week + 2; if (mode === 'private') s.pub.on = false;
    G.compensationWeek(s, 4000); near(s.co.you.cash, c); if (mode !== 'private') assert.equal(s.comp.last.bonus, 0);
  }
});
test('going private quotes and settles unvested shares, pays salary tax and removes the package', () => {
  const s = firm(); s.pub.own = 1; s.pub.sent = 1; const amount = G.compCashOut(s), me = s.me.cash, cash = s.co.you.cash;
  assert.ok(amount > 0); assert.equal(G.privatePlan(s).ceo, amount); assert.equal(G.privatePlan(s).owed, amount);
  s.co.you.cash = 0; assert.equal(G.goPrivate(s), false); s.co.you.cash = cash;
  assert.ok(G.goPrivate(s)); assert.equal(s.comp, null); near(cash - s.co.you.cash, amount); near(s.me.cash - me, amount * .7); near(s.personalTax.paid.salary, amount * .3);
});
test('old public and private saves hydrate; a package persists without a second grant', () => {
  let s = firm(); delete s.comp; s.me.pay = 2; s = G.migrate(s); assert.equal(s.comp.salary, 3000); const grant = { ...s.comp.grant };
  s = G.migrate(JSON.parse(JSON.stringify(s))); assert.deepEqual(s.comp.grant, grant);
  const p = ready(); delete p.comp; assert.equal(G.migrate(p).comp, null);
});
test('a public step charges the same salary that it credits, including the 30% withholding', () => {
  const a = firm(), b = G.migrate(JSON.parse(JSON.stringify(a))); a.comp.salary = 0; b.comp.salary = 4000;
  const ac = a.co.you.cash, bc = b.co.you.cash, am = a.me.cash, bm = b.me.cash;
  G.step(a); G.step(b);
  near((ac - a.co.you.cash) - (bc - b.co.you.cash), -4000, 5);
  near((b.me.cash - bm) - (a.me.cash - am), 2800, 5); near(b.personalTax.paid.salary - a.personalTax.paid.salary, 1200);
});
test('a sale of the whole company settles the remaining grant once, separately from the exit price', () => {
  const s = firm(), gross = G.compCashOut(s), price = G.exitPrice(s), cash = s.me.cash;
  G.sellOut(s); near(s.me.cash - cash, price + gross * .7); assert.equal(s.comp, null); assert.equal(s.over, 'sold');
});

test('private salary follows inflation while a public contract remains nominal (#552)', () => {
  const s = G.newGame(5); s.infl.p = 1.642; G.econ(s); G.setPay(s, 5);
  assert.equal(G.compSalary(s), 82100); const before = G.office(s);
  G.setPay(s, 0); near(before - G.office(s), 82100);
  G.setPay(s, 5); G.meWeek(s); near(s.personalTax.paid.salary, 24630);
  const pub = firm(); pub.infl.p = 2; pub.comp.salary = 5000;
  assert.equal(G.compSalary(pub), 5000);
});
