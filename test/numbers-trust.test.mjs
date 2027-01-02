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

test('scenario forecasts include their base estimate and leave the save unchanged', () => {
  const s = ready({week:52, hotels:1}), h = G.mine(s)[0], other = s.hotels.find(h => h.o === 'ind' && !h.work);
  const before = JSON.stringify(s), check = (x, a) => { assert.ok(Number.isFinite(x.low) && Number.isFinite(x.high)); assert.ok(x.low <= a && a <= x.high); };
  for (const [k,a] of [['refresh'],['upgrade'],['wing',10]]) if (G.fits(h,k,a)) check(G.workBand(s,h,k,a),G.workGain(s,h,k,a));
  const slot = Array.from({length:G.lotsOn(h.d)},(_,i)=>i).find(i=>!G.lotTaken(s,h.d,i));
  if (slot !== undefined) check(G.lotBand(s,h.d,slot,1),G.lotForecast(s,h.d,slot,1).net);
  check(G.buyerBand(s,other),G.buyerForecast(s,other));
  assert.equal(JSON.stringify(s),before);
});

test('first expansion quote requires a proven first hotel, remains within collateral, and commits exact financing', () => {
  const s = ready({seed:3,week:12,hotels:1,cond:90,rep:70,cash:400000,debt:250000,doneAll:false});
  const h = G.mine(s)[0], other = s.hotels.find(x=>x.o==='ind' && G.cityOf(x)===0 && !x.work);
  h.hist=[8500,8500,8500,8500]; h.am=['bfast']; s.led={net:3500}; s.opsHistory=[3500,3500,3500,3500]; s.grew=0;
  const price=Math.round(G.value(other)*G.lowest(s,other)), q=G.loanTerms(s,[other],price,0,0,G.downOf(s,other));
  assert.equal(q.by,'firstunit');
  assert.equal(q.least,price-q.most);
  assert.ok(s.co.you.debt+q.most <= .8*(G.value(h)+G.value(other)));
  const before=JSON.stringify(s);
  assert.equal(G.loanTerms(s,[other],price,0,0,G.downOf(s,other)).most,q.most);
  assert.equal(JSON.stringify(s),before);
  for (const change of [x=>x.grew=1,x=>x.opsHistory=[-1],x=>G.mine(x)[0].am=[],x=>G.mine(x)[0].hist=[8500,-1,8500,8500]]) {
    const x=JSON.parse(before); change(x); assert.notEqual(G.loanTerms(x,[x.hotels.find(t=>t.id===other.id)],price,0,0,G.downOf(x,other)).by,'firstunit');
  }
  assert.notEqual(G.loanTerms(s,[other],price,20000,0,G.downOf(s,other)).by,'firstunit');
  const p=G.plan(s,other,G.lowest(s,other),{},1), cash=s.co.you.cash, debt=s.co.you.debt;
  assert.ok(G.offer(s,other,G.lowest(s,other),1).ok);
  assert.equal(s.co.you.cash,cash-p.cash);
  assert.equal(s.co.you.debt,debt+p.loan);
  assert.ok(!G.firstDeal(s));
});
