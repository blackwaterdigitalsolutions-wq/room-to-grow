import test from 'node:test';
import assert from 'node:assert/strict';
import {game as G} from './load.mjs';
import {ready} from './tools/ready.mjs';
import {run} from './tools/bots.mjs';
const player=()=>{const s=ready({week:20,hotels:1,cash:118000,debt:250000,doneAll:false});s.mode='story';s.done=[0,1,2,...G.STEPGOALS];s.led={net:11000};return s;};
test('second-hotel guidance uses actual asking terms, accounts for loan limits, and shows cash gap and weeks',()=>{
  const s=player(), before=JSON.stringify(s), f=G.secondHotelPlan(s);
  assert.ok(f && s.cities.includes(G.cityOf(f.h)));
  assert.deepEqual({price:f.price,carry:f.carry,loan:f.loan,cash:f.cash},G.plan(s,f.h,G.openingAsk(s,f.h),{},1));
  assert.equal(f.short,Math.max(0,Math.ceil(f.cash-s.co.you.cash)));
  assert.ok(f.weeks===null||f.weeks<=Math.ceil(f.short/s.led.net),'the bank lending more can only shorten the wait');
  assert.match(G.goalHint(s,3),new RegExp(f.h.name));assert.match(G.goalHint(s,3),/company cash/);
  assert.equal(JSON.stringify(s),before,'reading guidance must not change a saved game');
});
test('cash gap does not promise a date when the company is not making money',()=>{
  const s=player();
  s.opsHistory=[];assert.deepEqual(G.purchaseWait(s,200000),{short:82000,weeks:8,then:200000,far:false});
  s.led.net=-300;assert.deepEqual(G.purchaseWait(s,200000),{short:82000,weeks:null,then:null,far:false});
  assert.match(G.purchaseHint(s,200000),/positive/);
  s.led=null;assert.equal(G.purchaseWait(s,200000).weeks,null);
  assert.deepEqual(G.purchaseWait(s,100000),{short:0,weeks:0,then:100000,far:false});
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
// #526: a motel worth more every week. Its value climbs up to 3% a week, and the bank lends against it.
const rising=()=>{const s=player(),h=G.mine(s)[0];h.val=9e5;h.hist=Array(13).fill(9500);s.co.you.cash=9e4;s.co.you.debt=794000;s.opsHistory=[5000,5000,5000,5000];s.led={net:1500};return s;};
test('the wait counts the bank lending more as the hotel gains value, not one weak week of profit',()=>{
  const s=rising(),before=JSON.stringify(s),f=G.secondHotelPlan(s),flat=Math.ceil(f.short/s.led.net);
  assert.ok(flat>150,'the old sum said years: '+flat);
  assert.ok(f.weeks>0&&f.weeks<=52,'weeks '+f.weeks);assert.ok(f.then<f.cash);
  assert.match(G.goalHint(s,3),/should fall to about/);assert.match(G.waitShort(f),/ short, ~\d+ wk$/);
  assert.equal(JSON.stringify(s),before,'looking ahead must not change the game');
  // play the same thing out for real: the motel's value and the loan move by the game's own rules
  let w=0;while(w<60&&s.co.you.cash<G.plan(s,f.h,f.ask,{},1).cash){w++;const h=G.mine(s)[0];h.val+=G.appraisal(s,h);s.co.you.debt*=.9995;s.co.you.cash+=5000;}
  assert.ok(Math.abs(w-f.weeks)<=1,`${w} against ${f.weeks}`);
});
test('no date is given when the cash is not in sight within a year',()=>{
  const s=rising();s.opsHistory=[50,50,50,50];const x=G.purchaseWait(s,5e6);
  assert.deepEqual(x,{short:4910000,weeks:null,then:null,far:true});
  assert.match(G.purchaseHint(s,5e6),/too early to put a date/);assert.doesNotMatch(G.purchaseHint(s,5e6),/week\b.*away/);
});
test('in played games the date is close, and never the hundreds of weeks it used to be',()=>{
  // a bot's game on purpose: the estimate is only as good as real weeks say it is
  const miss=[];
  for(const seed of [303,304,307]){const seen=[];let hit=0;
    run('reader',seed,'normal','starlite',70,s=>{if(hit||G.mine(s).length!==1){hit=hit||s.week;return;}const f=G.secondHotelPlan(s);if(!f)return;if(!f.short)hit=s.week;else if(s.week>=20)seen.push([s.week,f.weeks]);},2,'story');
    assert.ok(hit);for(const [w,n] of seen)if(n!==null){assert.ok(n<=52);miss.push(Math.abs(n-(hit-w)));}}
  miss.sort((a,b)=>a-b);assert.ok(miss.length>30);assert.ok(miss[miss.length>>1]<=8,'middle miss '+miss[miss.length>>1]);
});
