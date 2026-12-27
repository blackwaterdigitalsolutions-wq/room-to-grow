// Company income tax tests (#218).
// Covers Trevor's Dec 27 decisions: 21% rate, $250k cumulative allowance (no free first year),
// quarterly pay-as-you-go set-aside, side income taxed, non-bank interest deducted,
// weekly challenge exempt, Why net worth moved match, CFO job, and damaged-save bounds.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x));
const near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);

test('first $250k of taxable profit is tax-free, then 21% applies even in year 1', () => {
  const s = ready({ seed: 5, week: 13, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  // (13 + 1 - 1) % 13 === 0 -> first quarter close
  s.bk.cur.rev = 2e5;
  s.led = { op: 2e5, int: 0, hq: 0, fee: 0, inv: 0, net: 2e5 };
  G.taxWeek(s);
  assert.equal(s.tax.paid, 0);
  assert.equal(s.tax.free, 5e4, '$200k used, $50k allowance left');

  // Second quarter close in year 1 (week 26): $100k profit uses remaining $50k allowance, $50k taxed at 21% = $10,500
  s.week = 26;
  s.bk.cur.rev = 1e5;
  const cash0 = s.co.you.cash;
  G.taxWeek(s);
  assert.equal(s.tax.free, 0);
  assert.equal(s.tax.last, 10500);
  assert.equal(s.tax.paid, 10500);
  assert.equal(s.co.you.cash, cash0 - 10500);
  assert.equal(s.bk.cur.tax, 10500);
});

test('side income is taxed, and non-bank interest and building work are deducted', () => {
  const s = ready({ seed: 5, week: 26, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.free = 0;
  s.bk.cur.rev = 1e5;
  s.bk.cur.rent = 4e4; // side income: rent
  s.bk.cur.firm = 3e4; // side income: companies / landmarks / destinations
  s.bk.cur.int = 2e4;  // bank + non-bank interest deducted
  s.bk.cur.work = -5e4; // building work deducted
  s.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(s);
  // taxable = 100k + 40k + 30k - 20k - 50k = 100k -> 21% = 21,000
  assert.equal(s.tax.last, 21000);
  assert.equal(s.tax.paid, 21000);
});

test('losses carry forward across quarters and offset future profit before tax', () => {
  const s = ready({ seed: 5, week: 26, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.free = 0;
  s.bk.cur.rev = 0;
  s.bk.cur.hq = 5e4;
  s.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(s);
  assert.equal(s.tax.loss, 5e4);
  assert.equal(s.tax.paid, 0);

  s.week = 39;
  s.bk.cur.hq = 0;
  s.bk.cur.rev = 8e4;
  G.taxWeek(s);
  assert.equal(s.tax.loss, 0);
  // taxable = 80k - 50k = 30k -> 21% = 6,300
  assert.equal(s.tax.last, 6300);
});

test('weekly set-aside estimate updates before quarter close', () => {
  const s = ready({ seed: 5, week: 20, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.free = 0;
  s.bk.cur.rev = 1e5;
  s.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(s);
  assert.equal(s.tax.acc, 21000);
  assert.equal(s.tax.paid, 0, 'not billed until quarter close');
});

test('weekly challenge is never taxed, including in its last week', () => {
  const spec = G.weeklySpec(Date.UTC(2026, 11, 21));
  const s = G.weeklyGame(spec);
  assert.equal(s.tax.off, 1);
  s.week = 52;
  s.tax.free = 0;
  s.bk.cur.rev = 3e5;
  s.led = { op: 5e4, int: 0, hq: 0, fee: 0, inv: 0, net: 5e4 };
  const cash0 = s.co.you.cash;
  G.taxWeek(s);
  assert.equal(s.tax.paid, 0);
  assert.equal(s.tax.acc, 0);
  assert.equal(s.co.you.cash, cash0);
});

test('old save loaded mid-quarter starts with $250k allowance and skips prior quarter profit', () => {
  const s = ready({ seed: 5, week: 60, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.bk.cur.rev = 4e5;
  delete s.tax;
  const m = G.migrate(copy(s));
  assert.equal(m.tax.free, G.TAX_ALLOW);
  assert.equal(m.tax.skip, 4e5);
  assert.equal(m.tax.paid, 0);
  m.week = 65;
  m.led = { op: 0, int: 0, hq: 0, fee: 0, inv: 0, net: 0 };
  G.taxWeek(m);
  assert.equal(m.tax.paid, 0, 'prior profit in current quarter is skipped');
  assert.equal(m.tax.skip, 0, 'skip resets after quarter close');
});

test('Why net worth moved matches real cash change in a tax week', () => {
  const s = ready({ seed: 7, week: 65, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax.free = 0;
  s.bk.cur.rev = 3e5;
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

test('damaged saves are clamped to safe field bounds', () => {
  const s = ready({ seed: 3, week: 80, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax = { loss: 1e20, free: 1e9, acc: -500, paid: 'bad', last: Infinity, skip: -1e20 };
  const f = G.migrate(copy(s));
  assert.equal(f.tax.loss, G.TAX_LOSS_MAX);
  assert.equal(f.tax.free, G.TAX_ALLOW);
  assert.equal(f.tax.acc, 0);
  assert.equal(f.tax.paid, 0);
  assert.equal(f.tax.last, 0);
  assert.equal(f.tax.skip, -G.TAX_SKIP_MAX);
});

test('a new game is taxed from week 1, with no silent skip', () => {
  const s = G.newGame(5);
  assert.equal(s.tax.free, G.TAX_ALLOW);
  assert.equal(s.tax.skip, 0);
  assert.equal(s.tax.off, 0);
  s.week = 13;
  s.bk.cur.rev = 3e5;
  s.led = { op: 3e5, int: 0, hq: 0, fee: 0, inv: 0, net: 3e5 };
  G.taxWeek(s);
  assert.equal(s.tax.last, 10500, '($300k - $250k allowance) at 21%');
});

test('damaged tax fields never grant a fresh allowance or a permanent exemption', () => {
  const s = ready({ seed: 3, week: 80, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 });
  s.tax = { loss: 0, free: 'bad', acc: 0, paid: 0, last: 0, skip: 0, off: 'yes' };
  const f = G.migrate(copy(s));
  assert.equal(f.tax.free, 0);
  assert.equal(f.tax.off, 0);
  s.tax = 'junk';
  const g = G.migrate(copy(s));
  assert.equal(g.tax.free, 0);
  assert.equal(g.tax.off, 0);
  assert.equal(g.tax.skip, 0);
});

test('a quarterly tax bill does not inflate the rescue loan or poison opsHistory (#423)', () => {
  const s = ready({ seed: 3, week: 118, hotels: 12, cash: 2e6 });
  G.step(s);
  s.tax.free = 0;
  while (s.week < 131) { G.step(s); s.ev = null; }
  assert.ok(s.led.tax > 0, 'expected a tax bill in quarter-close week');
  assert.equal(s.opsHistory.at(-1), s.led.net + s.led.tax, 'opsHistory excludes the quarterly tax bill');
  s.co.you.cash = -50e3;
  const withTax = G.rescues(s)[0];
  const noTax = copy(s);
  noTax.led.net += noTax.led.tax;
  noTax.led.tax = 0;
  const withoutTax = G.rescues(noTax)[0];
  assert.equal(withTax.x, withoutTax.x, 'rescue loan sized the same with or without the tax bill');
  assert.equal(withTax.owe, withoutTax.owe);
});
test('Quarter in review Cash earned equals the sum of its 13 weekly figures in a tax quarter (#424)', () => {
  const s = ready({ seed: 3, week: 118, hotels: 12, cash: 2e6 });
  let sum = 0;
  G.step(s);
  sum += s.led.net;
  s.tax.free = 0;
  s.ev = null;
  while (s.week < 131) {
    G.step(s);
    s.ev = null;
    sum += s.led.net;
  }
  assert.ok(s.tax.last > 0, 'expected a tax bill at quarter close');
  assert.equal(s.report.net, sum, 'report.net must match sum of 13 weekly s.led.net values');
});

