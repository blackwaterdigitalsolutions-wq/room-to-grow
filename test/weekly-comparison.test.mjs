import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('week report uses the displayed hotel forecast and reconciles with the actual bills', () => {
  const s = ready({ week: 21, hotels: 2, cash: 200000, debt: 800000 });
  const expected = G.mine(s).reduce((a, h) => a + G.profitAt(s, h, h.rate), 0);
  G.step(s);
  const c = s.led.compare;
  assert.equal(c.w, 21);
  assert.ok(Math.abs(c.forecast - expected) < 0.01);
  assert.equal(c.actual, s.led.op);
  assert.ok(Math.abs(c.actual - c.forecast - c.revenueChange - c.costChange) < 0.01);
  assert.equal(c.rows.length, 2);
  for (const r of c.rows) {
    const h = s.hotels.find(h => h.id === r.id);
    assert.equal(r.actual.profit, h.last);
    assert.equal(r.actual.n, h.bill.nights);
    assert.equal(r.actual.rate, h.bill.at.rate);
  }
  const saved = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(saved.led.compare, c);
});
test('older and malformed report saves still load, and next week generates a report', () => {
  const s = ready({ week: 30, hotels: 1 });
  G.step(s); delete s.led.compare;
  const t = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(t.led.compare, null);
  t.ev = null; t.over = null; G.step(t);
  assert.equal(t.led.compare.w, 31);
  t.led.compare.rows = [{ id: 1 }];
  assert.equal(G.migrate(JSON.parse(JSON.stringify(t))).led.compare, null);
});

test('event surge uses the actual posted rate in the Run forecast and booked comparison', () => {
  const s = ready({week:30, hotels:1}), h = G.mine(s)[0];
  h.rate = 80; h.surge = 20; h.mgr = false;
  s.cal = [{w:s.week,d:h.d,len:1,n:'Test Fair',up:1.8}];
  s.boost[h.d] = 1.8;
  const price = h.rate * 1.2;
  const shown = G.profitAt(s,h,price);
  G.step(s);
  assert.ok(Math.abs(s.led.compare.forecast-shown)<0.01);
});
