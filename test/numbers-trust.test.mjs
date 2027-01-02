import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('negative opening net worth is graded on improvement, not forced to D', () => {
  const s = ready({week:13, hotels:1, cash:1e6, debt:0, scen:'mess'});
  s.qtr.nw = -294000;
  G.step(s);
  assert.equal(s.report.was,-294000);
  assert.ok(s.report.now > 0);
  assert.equal(s.report.grade,'A');
});

test('buyer quote is deterministic, leaves seller unchanged, and keeps the current-rate forecast read-only', () => {
  const s = ready({week:52, hotels:1});
  const h = s.hotels.find(h => h.o === 'ind' && !h.work && G.cityOf(h) === 0);
  const before = JSON.stringify(s);
  const q = G.buyerForecast(s,h);
  assert.ok(Number.isFinite(q));
  assert.equal(G.buyerForecast(s,h),q);
  assert.equal(JSON.stringify(s),before);
});

test('opening forecast uses the same unrounded profit source as week report', () => {
  for (const seed of [3,31001,31316]) {
    const s = G.newGame(seed,'normal','starlite');
    const h = G.mine(s)[0];
    assert.equal(Math.round(G.profitAt(s,h,h.rate)),h.last);
  }
});

test('quoted minimum cash is the price minus the maximum approved loan and seller note', () => {
  const s = ready({week:7, hotels:1, cash:85000, debt:500000, doneAll:false});
  const h = s.hotels.find(h => h.o === 'ind' && !h.work && G.cityOf(h) === 0);
  const price = 1400000, carry = 200000;
  const quote = G.loanTerms(s,[h],price,carry);
  assert.equal(quote.least,price-carry-quote.most);
});
