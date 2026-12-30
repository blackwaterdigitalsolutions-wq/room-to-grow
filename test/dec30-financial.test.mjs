import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('merged company cannot be traded or valued twice, including a loaded old save (#762)', () => {
  const s=ready({cash:1e9}); s.me.cash=1e8;
  s.raid.own.SNAX={w:s.week};
  const worth=G.worth(s), personal=G.meWorth(s);
  s.me.port.SNAX={n:1000,cost:50000}; s.fund.port.SNAX={n:2000,cost:100000};
  assert.equal(G.worth(s),worth); assert.equal(G.meWorth(s),personal);
  assert.equal(G.order(s,'SNAX',1e6),null);
  for(const x of [1e6,-1e6]) { assert.equal(G.trade(s,'SNAX',x),false); assert.equal(G.fundTrade(s,'SNAX',x),false); }
  const r=G.migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(r.me.port.SNAX,undefined); assert.equal(r.fund.port.SNAX,undefined);
  assert.ok(r.raid.own.SNAX);
});
test('startup limits combine both purses; IPO excess is sold without losing the basis (#761)', () => {
  const s=ready({cash:1e9}); s.me.cash=1e9;
  const c=G.startupNew(s);
  for(let i=1;i<=5;i++){s.week=c.next;c.round=i;G.startupRound(s,c);}
  const p=G.startupRoundPrice(c), half=Math.floor(c.total*.5);
  c.me={n:half-10,cost:(half-10)*p}; c.co={n:0,cost:0};
  assert.ok(G.startupInvestAmount(s,c.id,'co',10*p));
  assert.equal(G.startupMax(s,c,'me'),0); assert.equal(G.startupInvestAmount(s,c.id,'co',p),false);
  const y=G.startupTicker(c.id), me=s.me.cash, co=s.co.you.cash;
  assert.ok(G.startupFinish(s,c,'ipo',p));
  const n=(s.me.port[y]?.n||0)+(s.fund.port[y]?.n||0);
  assert.equal(n,Math.floor(c.total*.25));
  assert.ok(Math.abs(s.me.cash-me+s.co.you.cash-co-(half-n)*p)<.01);
  assert.equal(G.order(s,y,1e6),null);
  // An old save with a duplicate over-limit listing is reconciled once.
  s.me.port[y]={n:half,cost:half*p};
  const r=G.migrate(JSON.parse(JSON.stringify(s))), r2=G.migrate(JSON.parse(JSON.stringify(r)));
  assert.ok(G.stakeOf(r,y)<=.25); assert.equal(r2.me.cash,r.me.cash); assert.equal(r2.co.you.cash,r.co.you.cash);
});
test('negative company worth cannot trigger or accept an exit (#760)', () => {
  const s=ready({cash:1e5});s.co.you.debt=1e10;
  const me=s.me.cash;
  assert.equal(G.exitPrice(s),0);assert.equal(G.sellOut(s),false);
  assert.equal(s.me.cash,me);assert.notEqual(s.over,'sold');
});
test('ownership labels do not round up to controlling interest (#763)', () => {
  assert.equal(G.ownershipText(.4995),'49.9%');assert.equal(G.ownershipText(.5),'50%');
  assert.equal(G.shareNumber(11111111.11),'11,111,111');
});
test('IPO opening quote reconciles with the post-listing price (#756)', () => {
  const s=ready({week:160,hotels:6,cash:5e7});
  const q=G.ipoShares(s,.2);
  assert.ok(G.goPublic(s,.2));
  assert.ok(Math.abs(G.sharePrice(s)-q.openPrice)<1e-8);
});
test('loan maturity warns and confirms payoff once (#752)', () => {
  const s=ready({cash:1e6});s.notePaid=0;
  s.termLoans=[{amt:200000,r:.05,pay:1000,w:2,bank:'vale'}];
  G.termWeek(s);assert.ok(s.fresh.some(t=>/final Vale Savings term loan payment/.test(t)));
  s.week++; G.termWeek(s);assert.equal(s.termLoans.length,0);
  assert.equal(s.fresh.filter(t=>/Vale Savings term loan is paid off/.test(t)).length,1);
  G.termWeek(s);assert.equal(s.fresh.filter(t=>/Vale Savings term loan is paid off/.test(t)).length,1);
});
test('payout blocker is concrete (#757)', () => {
  const s=ready({cash:1e6});s.hold=1;
  assert.match(G.payoutWhy(s),/bank is waiting/);
  s.hold=0;s.co.you.debt=1e10;assert.match(G.payoutWhy(s),/Profit covers loan payments|Bond promises/);
});
test('construction is not an opening in the Herald (#747)', () => {
  const s=ready();s.feed=[];G.say(s,'Work has started on The Halcyon. Port Avalon has waited a long time for this.','good');
  const e=G.edition(s);assert.equal(e.lead.head,'Work starts on The Halcyon');assert.match(e.lead.sub,/Port Avalon/);
});
