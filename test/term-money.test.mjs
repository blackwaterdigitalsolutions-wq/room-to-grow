import test from 'node:test';
import assert from 'node:assert/strict';
import {game as G} from './load.mjs';
import {ready} from './tools/ready.mjs';
const fixture=()=>ready({week:80,hotels:4,cash:5e6,debt:0,cond:85,rep:75});
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-5,`${a} vs ${b}`);
test('fixed term quote, borrowing limit, weeks, interest and automatic amortization',()=>{
 const s=fixture(),w=G.worth(s),cash=s.co.you.cash,room=G.room(s),p=G.termQuote(s,123456,5),long=G.termQuote(s,123456,20);
 assert.equal(p.why,''); assert.equal(p.w,260); assert.ok(p.pay>long.pay); assert.equal(G.takeTerm(s,room+10,5),false); assert.equal(G.takeTerm(s,10000,4),false);
 assert.equal(G.takeTerm(s,123456,5),true); near(G.worth(s),w); near(s.co.you.cash,cash+123456); assert.equal(G.owed(s),123456); assert.ok(G.room(s)<room); assert.ok(G.coverage(s)<99);
 const interest=p.amt*p.r/52; s.notePaid=0;near(G.termWeek(s),p.pay);near(s.notePaid,p.pay-interest);near(G.termDebt(s),p.amt-p.pay+interest);assert.equal(s.termLoans[0].w,259);
 for(let i=0;i<259;i++){s.notePaid=0;G.termWeek(s);} assert.equal(G.termDebt(s),0);assert.equal(s.termLoans.length,0);
});
test('term loans survive reload, early payment reduces term, hold capitalizes without charging cash',()=>{
 const s=fixture();assert.ok(G.takeTerm(s,253007,10));let l=s.termLoans[0],n=l.w,c=s.co.you.cash; assert.ok(G.payTerm(s,0,23456)); near(s.co.you.cash,c-23456); assert.ok(l.w<n); let before=l.amt; n=l.w;s.hold=s.week+4;s.notePaid=0;assert.equal(G.termWeek(s),0);assert.ok(l.amt>before);assert.equal(l.w,n);assert.equal(s.notePaid,0);
 const t=JSON.parse(JSON.stringify(s));G.hydrate(t);assert.deepEqual(t.termLoans,s.termLoans); t.hold=0;assert.ok(G.payTerm(t,0,Math.ceil(t.termLoans[0].amt)));assert.equal(G.termDebt(t),0);
 const old=fixture(); old.co.you.debt=123456;delete old.termLoans; G.hydrate(old);assert.equal(old.co.you.debt,123456);assert.equal(G.termDebt(old),0);
});
test('term payment actually enters a real week and books without double-counting principal',()=>{
 const s=fixture(); assert.ok(G.takeTerm(s,123456,10));const amt=G.termDebt(s);s.ev=null;G.step(s);assert.ok(G.termDebt(s)<amt);assert.ok(s.led.cashFlow.notes<0); assert.ok(Number.isFinite(G.worth(s)));assert.ok(G.termDebt(s)>0);
});
test('custom startup budget uses whole shares, cash, and the existing per-payer cap',()=>{
 const s=fixture();s.me.cash=1e9;const c=G.startupNew(s),p=G.startupPlan(s,c,'me',123456);assert.ok(p.n>0);const cash=s.me.cash;assert.ok(G.startupInvestAmount(s,c.id,'me',123456));near(cash-s.me.cash,p.cost);assert.equal(c.me.n,p.n);assert.equal(G.startupInvestAmount(s,c.id,'me',1e15),false);
});
test('fractional giving percentage persists without reinterpreting the legacy index',()=>{
 const s=fixture();assert.ok(G.setGive(s,3));near(G.giveRateOf(s),.05);assert.ok(G.setGivePct(s,3.27));near(G.giveRateOf(s),.0327);assert.equal(s.give.rate,3);G.hydrate(s);near(G.giveRateOf(s),.0327);G.setGive(s,1);near(G.giveRateOf(s),.01);assert.equal(G.setGivePct(s,11),false);
});
