import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
const near = (a, b) => assert.ok(Math.abs(a - b) < .001, `${a} != ${b}`);
const ready = () => { const s = G.newGame(4); s.co.you.cash = 1e7; s.co.you.debt = 0; s.me.cash = 1e6; s.base = .025; return s; };
const paid = s => G.personalTaxView(s).paid;

test('salary, home rent and savings interest are withheld at 30%', () => {
  const s = ready(); s.me.pay = 3; s.base = .077;
  const cash = s.me.cash; G.meWeek(s);
  const interest = (cash + 5600) * .052 / 52;
  near(paid(s).salary, 2400); near(paid(s).interest, interest * .3);
  near(s.me.cash, cash + 5600 + interest * .7);
  s.me.pay = 0; s.base = .025; s.me.things.house = { w: s.week, let: 1 };
  const c = s.me.cash, rent = G.homeRent(s, 'house'); G.meWeek(s);
  near(paid(s).rent, rent * .3); near(s.me.cash, c - G.THING.house.up + rent * .7);
});
test('founder payouts and outside share dividends retain the existing 15% withholding', () => {
  const s = ready(), cash = s.me.cash;
  assert.ok(G.dividend(s, 100000)); near(s.me.cash - cash, 85000); near(paid(s).dividends, 15000);
  s.week = 13; s.me.port.TOWN = { n: 10000, cost: 500000 };
  const c = s.me.cash; G.marketWeek(s);
  const gross = 10000 * G.priceOf(s, 'TOWN') * G.STOCK.TOWN.d / 4;
  near(s.me.cash - c, gross * .85); near(paid(s).dividends, 15000 + gross * .15);
});
test('share loss, fees and partial basis reduce later gains across a save and tax year', () => {
  let s = ready(); s.mkt.q.TOWN.p = 50;
  assert.ok(G.trade(s, 'TOWN', 10000)); const h = { ...s.me.port.TOWN };
  s.mkt.q.TOWN.p = 40; const c = s.me.cash;
  assert.ok(G.tradeGo(s, 'me', 'TOWN', -.5));
  const proceeds = h.n * .5 * 40 * .996, loss = h.cost * .5 - proceeds;
  near(s.me.cash - c, proceeds); near(s.me.port.TOWN.cost, h.cost * .5); near(s.personalTax.loss, loss); near(paid(s).gains, 0);
  s.week = 53; s = G.migrate(JSON.parse(JSON.stringify(s))); near(s.personalTax.loss, loss);
  s.mkt.q.TOWN.p = 80; const quote = G.tradeSum(s, 'me', 'TOWN', -1), before = s.me.cash;
  const gross = h.n * .5 * 80 * .996, tax = (gross - h.cost * .5 - loss) * .15;
  near(quote.tax, tax); assert.ok(G.tradeGo(s, 'me', 'TOWN', -1)); near(s.me.cash - before, gross - tax); near(paid(s).gains, tax); near(s.personalTax.loss, 0);
  assert.equal(s.personalTax.year, 2); assert.equal(s.me.port.TOWN, undefined);
});
test('art sales tax profit after sale fees, and loss offsets later art gains', () => {
  const s = ready(), c = s.me.cash;
  s.me.art = [{ n: 'A', val: 1000, paid: 1000 }, { n: 'B', val: 2000, paid: 1000 }];
  assert.ok(G.sellArt(s, 0)); near(s.personalTax.loss, 80);
  assert.ok(G.sellArt(s, 0)); near(paid(s).gains, 760 * .15); near(s.me.cash - c, 920 + 1840 - 114);
});
test('startups only tax realized gains and failures carry losses', () => {
  let won = 0, lost = 0;
  for (let seed = 1; seed <= 40; seed++) {
    const s = G.newGame(seed); s.me.cash = 0; s.vc.offers = [{ until: 999 }, { until: 999 }]; s.vc.held = [{ n: 'Test', in: 100000, q: .5, due: 0 }];
    G.vcWeek(s); const tax = paid(s).gains, gross = s.me.cash + tax;
    near(tax, Math.max(0, gross - 100000) * .15); near(s.personalTax.loss, Math.max(0, 100000 - gross));
    if (gross > 100000) won++; if (!gross) lost++;
  }
  assert.ok(won && lost);
});
test('year rolls without back taxes, keeps losses, and leaves company tax independent', () => {
  let s = ready(); delete s.personalTax; s.week = 104; s = G.migrate(s);
  assert.equal(G.personalTaxView(s).total, 0); assert.equal(s.personalTax.year, 2);
  G.personalIncome(s, 'salary', 1000); G.personalSale(s, 10, 100);
  assert.ok(G.fundTrade(s, 'TOWN', 10000)); s.mkt.q.TOWN.p *= 2; assert.ok(G.fundTrade(s, 'TOWN', -1e9));
  near(paid(s).gains, 0); near(s.personalTax.loss, 90); near(paid(s).salary, 300);
  s.week = 105; const old = JSON.stringify(s.personalTax); assert.equal(G.personalTaxView(s).total, 0); assert.equal(JSON.stringify(s.personalTax), old);
  G.meWeek(s); near(s.personalTax.loss, 90); near(G.personalTaxView(s).total, 0); assert.equal(s.personalTax.year, 3);
  s.personalTax = { year: 3, loss: -10, paid: { gains: -10, rent: '100' } }; s = G.migrate(s);
  assert.equal(G.personalTaxView(s).total, 0); assert.equal(s.personalTax.loss, 0);
});
