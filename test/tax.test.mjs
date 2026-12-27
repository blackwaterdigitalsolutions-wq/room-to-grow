// Company income tax tests (#218).
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x));
const near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);

test('no tax bill is charged before week 52 or without cumulative profit', () => {
  const s = ready({ seed: 5, week: 40, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.yr = 1e6;
  s.led = { op: 5e4, int: 0, hq: 0, fee: 0, inv: 0, net: 5e4 };
  G.taxWeek(s);
  assert.equal(s.tax.paid, 0);
  assert.equal(s.tax.acc, 0);
});

test('quarterly tax charges 21% after interest and building work, and carries losses forward', () => {
  const s = ready({ seed: 5, week: 65, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  // taxWeek runs before s.week++, so week 65 -> nextWeek 66, (66 - 1) % 13 === 0
  s.tax.from = 1;
  s.tax.yr = 5e5;
  s.tax.q = 1e5;
  s.bk.cur.work = -4e4; // building work deducted
  s.led = { op: 1e4, int: 1e4, hq: 0, fee: 0, inv: 0, net: 0 };
  const cash0 = s.co.you.cash;
  G.taxWeek(s);
  // taxable = 100k - 40k = 60k -> 21% = 12,600
  assert.equal(s.tax.last, 12600);
  assert.equal(s.tax.paid, 12600);
  assert.equal(s.co.you.cash, cash0 - 12600);
  assert.equal(s.bk.cur.tax, 12600);
  assert.equal(s.tax.q, 0);

  // Now simulate a loss quarter that creates carryforward
  s.tax.q = -5e4;
  s.bk.cur.work = 0;
  s.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(s);
  assert.equal(s.tax.loss, 5e4);
  assert.equal(s.tax.paid, 12600);

  // Next profit quarter absorbs loss carryforward first
  s.tax.q = 6e4;
  s.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(s);
  assert.equal(s.tax.loss, 0);
  // taxable = 60k - 50k = 10k -> 21% = 2,100
  assert.equal(s.tax.last, 2100);
  assert.equal(s.tax.paid, 14700);
});

test('weekly challenge is never taxed, including in its last week', () => {
  const s = ready({ seed: 5, week: 52, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.from = 1;
  s.tax.off = 1;
  s.tax.yr = 1e6;
  s.tax.q = 2e5;
  s.led = { op: 5e4, int: 0, hq: 0, fee: 0, inv: 0, net: 5e4 };
  const cash0 = s.co.you.cash;
  G.taxWeek(s);
  assert.equal(s.tax.paid, 0);
  assert.equal(s.tax.acc, 0);
  assert.equal(s.co.you.cash, cash0);
});

test('old save loaded at week 60 waits 52 weeks before its first tax bill', () => {
  const s = ready({ seed: 5, week: 60, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  delete s.tax;
  const m = G.migrate(copy(s));
  assert.equal(m.tax.from, 60);
  m.week = 65; // first quarter end after load (nextWeek = 66 < 112)
  m.tax.yr = 1e6;
  m.tax.q = 1e5;
  m.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(m);
  assert.equal(m.tax.paid, 0, 'must not bill in week 66');
  m.week = 117; // nextWeek = 118 >= 112
  m.tax.q = 1e5;
  G.taxWeek(m);
  assert.equal(m.tax.paid, 21000, 'bills once a full year has passed since load');
});

test('Why net worth moved matches real cash change in a tax week', () => {
  const s = ready({ seed: 7, week: 65, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.from = 1;
  s.tax.yr = 5e5;
  s.tax.q = 3e5;
  const cash0 = s.co.you.cash;
  G.step(s);
  assert.ok(s.tax.last > 0, 'expected a tax bill in quarter-close week');
  near(s.led.why.cash, Math.round(s.co.you.cash - cash0), 1);
});

test('CFO tax planning job lowers the effective company tax rate by up to 3 points', () => {
  const s = ready({ seed: 5, week: 80, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  assert.equal(G.taxRate(s), G.TAX_RATE);
  s.hq.exec.cfo = { r: 'cfo', k: 10, on: { tax: 1 } };
  near(G.taxCfoCut(s), 0.03, 1e-9);
  near(G.taxRate(s), 0.18, 1e-9);
  s.hq.exec.cfo.on.tax = 0;
  assert.equal(G.taxRate(s), G.TAX_RATE);
});

test('the books stay in exact agreement after quarters with company tax', () => {
  const s = ready({ seed: 7, week: 50, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  for (let i = 0; i < 30; i++) {
    s.ev = null;
    s.over = null;
    s.report = null;
    G.step(s);
    const b = G.nowBook(s);
    near(b.start.cash + b.run + b.once + b.invest + b.fund, s.co.you.cash, 3);
    near(G.equity(b.end), G.worth(s), 3);
  }
  assert.ok(!bad(s));
});

test('old and damaged saves load with nothing owed', () => {
  const s = ready({ seed: 3, week: 80, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  delete s.tax;
  for (const b of [s.bk.cur, ...s.bk.q]) delete b.tax;
  const m = G.migrate(copy(s));
  assert.equal(m.tax.paid, 0);
  assert.equal(m.tax.loss, 0);
  assert.equal(m.tax.from, 80);
  assert.equal(m.bk.cur.tax, 0);
  const junk = copy(s);
  junk.tax = { loss: -99, q: NaN, paid: 'bad', yr: Infinity };
  const f = G.migrate(junk);
  assert.equal(f.tax.loss, 0);
  assert.equal(f.tax.q, 0);
  assert.equal(f.tax.paid, 0);
  assert.equal(f.tax.yr, 0);
});
