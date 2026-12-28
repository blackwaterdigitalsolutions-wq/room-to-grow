import test from 'node:test';
import assert from 'node:assert/strict';
import {game as G} from './load.mjs';
import {ready} from './tools/ready.mjs';
const player=()=>{const s=ready({week:20,hotels:1,cash:118000,debt:250000,doneAll:false});s.mode='story';s.done=[0,1,2,...G.STEPGOALS];s.led={net:11000};return s;};
test('second-hotel guidance uses actual asking terms, accounts for loan limits, and shows cash gap and weeks',()=>{
  const s=player(), before=JSON.stringify(s), f=G.secondHotelPlan(s);
  assert.ok(f && s.cities.includes(G.cityOf(f.h)));
  assert.deepEqual({price:f.price,carry:f.carry,loan:f.loan,cash:f.cash},G.plan(s,f.h,G.openingAsk(s,f.h),{},1));
  assert.equal(f.short,Math.max(0,Math.ceil(f.cash-s.co.you.cash)));
  assert.equal(f.weeks,Math.ceil(f.short/s.led.net));
  assert.match(G.goalHint(s,3),new RegExp(f.h.name));assert.match(G.goalHint(s,3),/company cash/);
  assert.equal(JSON.stringify(s),before,'reading guidance must not change a saved game');
});
test('cash gap does not promise a date when the company is not making money',()=>{
  const s=player();
  assert.deepEqual(G.purchaseWait(s,200000),{short:82000,weeks:8});
  s.led.net=-300;assert.deepEqual(G.purchaseWait(s,200000),{short:82000,weeks:null});
  assert.match(G.purchaseHint(s,200000),/positive/);
  s.led=null;assert.equal(G.purchaseWait(s,200000).weeks,null);
  assert.deepEqual(G.purchaseWait(s,100000),{short:0,weeks:0});
  assert.match(G.purchaseHint(s,100000),/have the cash/);
});
test('reading the new estimate every week neither consumes dice nor changes the economy',()=>{
  const a=player(),b=G.migrate(JSON.parse(JSON.stringify(a)));
  // The synthetic ledger is not a complete save; use the normalized state for both.
  const c=G.migrate(JSON.parse(JSON.stringify(b)));
  for(let i=0;i<8;i++){
    G.secondHotelPlan(b);G.goalHint(b,3);
    for(const s of [b,c]){if(s.ev)G.resolve(s,0);s.report=null;s.page=null;G.step(s);}
    assert.deepEqual(b,c);
  }
});
