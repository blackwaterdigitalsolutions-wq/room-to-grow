import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const firm = () => { const s = ready({hotels: 6, cash: 8e7, week: 100}); s.hq.lv = 1; G.newExecs(s); return s; };
test('all eight roles are available from the first office; option offers are cheaper and vest', () => {
  const s = firm();
  const p = s.hq.pool[0], mix = G.hireMix(s,p,2);
  assert.ok(mix.pay < p.pay); assert.ok(mix.opt.strike > 0); assert.ok(mix.own < s.pub.own);
  assert.ok(G.hireExec(s,0,2)); assert.equal(s.hq.exec[p.r].opt.n,mix.opt.n);
  assert.equal(G.vestedOf(s,mix.opt),0);
  s.week += 52; assert.equal(G.vestedOf(s,mix.opt),.25);
  for (const r of Object.keys(G.EXEC).filter(r=>r!==p.r)) assert.ok(G.hireExec(s,s.hq.pool.findIndex(x=>x.r===r)));
  assert.equal(G.execs(s).length,8);
});
test('training costs cash, completes in four turns, has a cooldown and caps expertise', () => {
  const s=firm(); const p=s.hq.pool[0]; p.k=9.8; assert.ok(G.hireExec(s,0));
  const x=s.hq.exec[p.r], q=G.execTraining(s,p.r), cash=s.co.you.cash, w=s.week;
  assert.ok(G.trainExec(s,p.r)); assert.equal(s.co.you.cash,cash-q.cost); assert.equal(G.trainExec(s,p.r),false);
  for (let i=0;i<3;i++) { s.week=w+i; G.execTrainingWeek(s,x); }
  assert.equal(x.k,9.8); s.week=w+3; G.execTrainingWeek(s,x); assert.equal(x.k,10); assert.equal(G.trainExec(s,p.r),false);
});
test('split and reverse split keep market cap, ownership, option value and treasury cost', () => {
  const s=firm(); assert.ok(G.goPublic(s,.3)); const p=s.hq.pool[0]; assert.ok(G.hireExec(s,0,2)); const x=s.hq.exec[p.r];
  s.tre={n:12345,cost:25000};const n=G.shares(s),price=G.sharePrice(s),cap=G.mcap(s),own=s.pub.own,opt=x.opt.n,strike=x.opt.strike;
  assert.ok(G.splitCompany(s,3)); assert.equal(G.shares(s),n*3); assert.ok(Math.abs(G.sharePrice(s)*3-price)<1e-8); assert.equal(G.mcap(s),cap); assert.equal(s.pub.own,own); assert.equal(x.opt.n,opt*3); assert.equal(x.opt.strike,strike/3); assert.equal(s.tre.cost,25000);assert.equal(s.tre.n,12345*3);
  assert.ok(G.splitCompany(s,.1)); assert.equal(G.shares(s),n*.3);assert.equal(s.pub.own,own);
  s.pub.own=.2; s.board.seats.forEach(x=>x.t=0);assert.equal(G.splitCompany(s,2),false);
});
test('quarter notice appears two weeks out, estimates shortfall, is absent outside warning window', () => {
  const s=firm(); assert.ok(G.goPublic(s,.3)); s.divPolicy.regular=5e5; s.co.you.cash=1e5; s.week=12; s.led={net:-1e4};
  const q=G.quarterWarning(s); assert.equal(q.weeks,2); assert.equal(q.dividend,5e5); assert.ok(q.short>=420000);
  s.week=11; assert.equal(G.quarterWarning(s),null);
  s.week=13; assert.equal(G.quarterWarning(s).weeks,1);
});
test('destination stage uses the selected lender and charges only the cash portion', () => {
  const s=ready({hotels:18,cash:8e7,week:160,openCities:[0,1,2,3,4],mgrs:true}); s.dest.on=1; s.led={net:1e6};
  const fin={part:.5,years:10,bank:'vale'}, cost=G.destCost('ski',0,0), q=G.finPlan(s,cost,fin);
  assert.ok(q.amt>0); const cash=s.co.you.cash;
  assert.ok(G.destStart_(s,'ski',0,fin)); assert.equal(s.co.you.cash,cash-q.cash); assert.equal(s.termLoans.at(-1).amt,q.amt); assert.equal(s.dest.p.ski.paid,cost);
  const n=s.termLoans.length; assert.equal(G.destStart_(s,'ski',0,fin),false);assert.equal(s.termLoans.length,n);
});
