import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const fixture = () => ready({week:160,hotels:4,cash:15e6,debt:0,cond:85,rep:75});
const copy = s => JSON.parse(JSON.stringify(s));
const seller = s => s.hotels.find(h=>h.o==='ind'&&!h.work&&s.cities.includes(G.cityOf(h)));
test('inspection lowers the price; buyer can keep the liability or negotiate a completed repair',()=>{
 const s=fixture(),h=seller(s);h.cool=0;h.flaw={k:'roof',known:false};h.seen=false;
 assert.ok(G.talkOpen(s,h));const initial=G.counterPct(s,h,{}),cash=s.co.you.cash;
 assert.ok(G.inspect(s,h));const asis=G.counterPct(s,h,{}),repair=G.counterPct(s,h,{repair:true}),cost=G.flawCost(h);
 assert.ok(asis<initial);assert.ok(repair>asis);assert.ok(Math.abs((repair-asis)*G.value(h)-cost)<1);
 assert.equal(G.inspect(s,h),false);assert.ok(s.co.you.cash<cash);
 const a=copy(s),b=copy(s),ha=a.hotels.find(x=>x.id===h.id),hb=b.hotels.find(x=>x.id===h.id);
 assert.equal(G.talkOffer(a,asis,{},0).ok,1);assert.equal(ha.o,'you');assert.equal(ha.flaw.known,true);assert.ok(ha.flaw.due>a.week);
 assert.equal(G.talkOffer(b,repair,{repair:true},0).ok,1);assert.equal(hb.o,'you');assert.equal(hb.flaw,null);
 assert.ok(Math.abs((a.co.you.cash-b.co.you.cash)-cost)<=1);
});
test('repair request does not change price or fix an undiscovered issue',()=>{
 const s=fixture(),h=seller(s);h.flaw={k:'wire',known:false};h.seen=false;h.cool=0;assert.ok(G.talkOpen(s,h));
 assert.equal(G.counterPct(s,h,{repair:true}),G.counterPct(s,h,{}));
 assert.equal(G.talkOffer(s,G.counterPct(s,h,{}),{repair:true},0).ok,1);assert.ok(h.flaw);
});
test('two simultaneous lenders share collateral, but keep their own balances and fixed rates',()=>{
 const s=fixture();s.co.you.debt=50000;const cash=s.co.you.cash,worth=G.worth(s),before=G.termMax(s,10,'moss'),q=G.termQuote(s,100000,10,'moss');
 assert.ok(before>200000);assert.equal(q.why,'');assert.notEqual(q.r,G.termQuote(s,100000,10,'vale').r);
 assert.ok(G.takeTerm(s,100000,10,'vale'));assert.ok(G.termMax(s,10,'moss')<before);
 const q2=G.termQuote(s,100000,10,'moss');assert.ok(G.takeTerm(s,100000,10,'moss'));
 assert.deepEqual(s.termLoans.map(l=>l.bank),['vale','moss']);assert.equal(s.bank.k,'vale');assert.equal(G.bankBalance(s,'vale'),150000);assert.equal(G.bankBalance(s,'moss'),100000);assert.equal(s.co.you.cash,cash+200000);assert.equal(G.worth(s),worth);
 assert.equal(s.termLoans[1].r,q2.r);assert.equal(G.takeTerm(s,G.termMax(s,10,'moss')+1,10,'moss'),false);assert.equal(G.takeTerm(s,1000,10,'constructor'),false);
 const t=copy(s);G.hydrate(t);assert.deepEqual(t.termLoans,s.termLoans);assert.ok(G.payTerm(t,1,12345));assert.equal(G.bankBalance(t,'moss'),87655);assert.equal(G.bankBalance(t,'vale'),150000);
 t.bank.since=1;assert.ok(G.moveBank(t,'moss'));assert.equal(G.bankBalance(t,'vale'),100000);assert.equal(G.bankBalance(t,'moss'),137655);assert.equal(t.termLoans[1].r,q2.r);
});
test('legacy term contract gains lender label without changing balance, rate or schedule',()=>{
 const s=fixture();assert.ok(G.takeTerm(s,50000,5));delete s.termLoans[0].bank;const l=copy(s.termLoans[0]);G.hydrate(s);
 assert.deepEqual(s.termLoans[0],{...l,bank:s.bank.k});
 const early=G.newGame(3);assert.equal(G.termMax(early,10,'moss'),0);assert.equal(G.takeTerm(early,10000,10,'moss'),false);
});
