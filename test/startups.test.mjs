import test from 'node:test';
import assert from 'node:assert/strict';
import {game as G} from './load.mjs';
import {ready} from './tools/ready.mjs';
const setup=()=>{const s=ready({week:100,cash:1e8});s.me.cash=1e6;return s;};
const close=(a,b)=>assert.ok(Math.abs(a-b)<.01,`${a} != ${b}`);
test('round offers issue shares, cash belongs to the payer, and subsequent financing dilutes without changing share count',()=>{
  const s=setup(),c=G.startupNew(s), me=s.me.cash,co=s.co.you.cash;
  const p=G.startupOffers(s,c,'me')[1], q=G.startupOffers(s,c,'co')[0];
  assert.ok(G.startupInvest(s,c.id,'me',1));assert.ok(G.startupInvest(s,c.id,'co',0));
  close(s.me.cash,me-p.cost);close(s.co.you.cash,co-q.cost);assert.equal(c.me.n,p.n);assert.equal(c.co.n,q.n);
  close(G.startupValue(s,'me'),p.cost);close(G.startupValue(s,'co'),q.cost);
  const pct=c.me.n/c.total,n=c.me.n; s.week=c.next;c.round++;G.startupRound(s,c);
  assert.equal(c.me.n,n);assert.ok(c.me.n/c.total<pct);assert.ok(G.startupInvest(s,c.id,'me',0));
  s.week=c.open;assert.equal(G.startupInvest(s,c.id,'me',0),false);
});
test('an IPO creates a real per-save market listing and preserves exact share count and basis for each payer',()=>{
  const s=setup(), c=G.startupNew(s);G.startupInvest(s,c.id,'me',1);G.startupInvest(s,c.id,'co',1);
  const me={...c.me},co={...c.co},tax=s.personalTax.paid.gains, y=G.startupTicker(c.id);
  assert.ok(G.startupFinish(s,c,'ipo',10));assert.equal(G.startupList(s).length,0);
  assert.deepEqual(s.me.port[y],me);assert.deepEqual(s.fund.port[y],co);
  assert.equal(s.personalTax.paid.gains,tax);assert.equal(G.priceOf(s,y),10);
  assert.ok(G.marketStock(y,s));assert.ok(G.portfolioStock(y,s));assert.equal(G.sharesOf(s,y),c.total);
  assert.ok(G.marketNames(G.marketSector(y,s),s).includes(y));
  close(G.holders(s,y).reduce((a,b)=>a+b[2],0),1);
  assert.equal(G.startupSymbols(setup()).length,0);
  const restored=G.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(restored.me.port[y],me);assert.deepEqual(restored.fund.port[y],co);
  assert.equal(G.priceOf(restored,y),10);
  assert.ok(G.trade(restored,y,-1e9));assert.ok(G.fundTrade(restored,y,-1e9));
  assert.ok(restored.personalTax.paid.gains>tax);assert.ok(restored.tax.shareGain>0);
  assert.ok(G.trade(restored,y,1000));assert.ok(G.fundTrade(restored,y,1000));
});
test('failed startups book both realized losses; acquisitions return invested capital without a gain',()=>{
  for(const outcome of ['fail','sale']){
    const s=setup(),c=G.startupNew(s),me=s.me.cash,co=s.co.you.cash;
    G.startupInvest(s,c.id,'me',0);G.startupInvest(s,c.id,'co',0);
    const cost=c.me.cost;G.startupFinish(s,c,outcome);
    assert.equal(G.startupList(s).length,0);assert.equal(G.startupValue(s,'me'),0);
    close(s.me.cash,me-(outcome==='fail'?cost:0));close(s.co.you.cash,co-(outcome==='fail'?cost:0));
    close(s.personalTax.loss,outcome==='fail'?cost:0);close(s.tax.shareGain,outcome==='fail'?-cost:0);
  }
});
test('old saves load, forged strings cannot enter startup name, and saved dice reproduce next rounds',()=>{
  const s=setup();delete s.startups;const r=G.migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(G.startupList(r),[]);
  const c=G.startupNew(r);G.startupInvest(r,c.id,'me',0);const t=G.migrate(JSON.parse(JSON.stringify(r)));
  assert.deepEqual(t.startups,r.startups);
  for(let i=0;i<240;i++)for(const x of [r,t]){x.week++;G.startupWeek(x);G.startupMarketWeek(x);}
  assert.deepEqual(t.startups,r.startups);assert.deepEqual(t.mkt.q,r.mkt.q);
  t.startups.active.push({id:100,name:'<script>'});t.startups.listed.BAD={id:100,name:'<script>'};const z=G.migrate(JSON.parse(JSON.stringify(t)));
  assert.equal(G.startupAt(z,100),undefined);assert.equal(G.startupPublic(z,'BAD'),null);
});
test('CIO handles company only within its cash and spending limits, and disposal removes private company holdings',()=>{
  const s=ready({week:102,hotels:8,cash:9e7,debt:2e6,mgrs:true});s.hq.lv=3;s.hq.floors=Array(8).fill(null);G.newExecs(s);
  assert.ok(G.hireExec(s,s.hq.pool.findIndex(p=>p.r==='cio')));const x=s.hq.exec.cio;x.lim=1;s.hq.big=1e6;
  const c=G.startupNew(s);c.str=[5,5,5,5,5];const me=s.me.cash;
  G.DO.cio.startups(s,x);assert.ok(c.co.n>0);assert.equal(s.me.cash,me);assert.equal(c.me.n,0);
  s.me.cash=1e6;G.startupInvest(s,c.id,'me',0);const privateValue=G.startupValue(s,'me');
  G.sellOut(s);assert.equal(G.startupValue(s,'co'),0);close(G.startupValue(s,'me'),privateValue);
});
test('seed cohort resolves near 70/20/10 and IPO odds increase in later rounds',()=>{
  const die={seed:467}, tally=Array.from({length:6},()=>({n:0,fail:0,sale:0,ipo:0}));
  for(let i=0;i<12000;i++){
    const c={round:0,str:Array.from({length:5},()=>1+(G.rnd(die)*5|0))};
    let outcome;
    while((outcome=G.startupOutcome(c,die))==='next')c.round++;
    if(outcome==='ipo')assert.ok(G.startupIpoPrice(die)<=100);
    for(let j=0;j<=c.round;j++){tally[j].n++;tally[j][outcome]++;}
  }
  for(const [k,expected] of [['fail',.7],['sale',.2],['ipo',.1]])assert.ok(Math.abs(tally[0][k]/tally[0].n-expected)<.02);
  for(let i=1;i<6;i++)assert.ok(tally[i].ipo/tally[i].n>tally[i-1].ipo/tally[i-1].n);
});

test('late rounds can reward strong companies, and saved quotes survive the rebalance (#560)',()=>{
  const s=setup(), c=G.startupNew(s);
  for(let i=1;i<=5;i++){s.week=c.next;c.round=i;G.startupRound(s,c);}
  c.str=[5,5,5,5,5];const strong=G.startupRisk(c);
  c.str=[1,1,1,1,1];const weak=G.startupRisk(c);
  close(strong.fail+strong.sale+strong.ipo,1);assert.ok(strong.multiple>1&&weak.multiple<1);
  const r=c.rounds.at(-1), n=c.pool; r.pre=(c.total-n)*20;r.raise=n*20;
  const restored=G.migrate(JSON.parse(JSON.stringify(s))), old=G.startupAt(restored,c.id);
  assert.equal(G.startupRoundPrice(old),20);assert.ok(G.startupRisk(old).multiple<1);
  const offer=G.startupOffers(restored,old,'co')[0]; close(offer.cost,offer.n*20);
});

test('startup ownership can pass 10% and caps at 50% per payer (#570)',()=>{
  const s=setup();s.me.cash=1e9;const c=G.startupNew(s);
  for(let r=0;r<4;r++){
    if(r>0){s.week=c.next;c.round++;G.startupRound(s,c);}
    for(let k=0;k<4;k++)G.startupInvest(s,c.id,'me',2);
  }
  const pct=c.me.n/c.total;
  assert.ok(pct>.10,`expected stake > 10%, got ${pct}`);
  assert.ok(pct<=.50,`expected stake <= 50%, got ${pct}`);
});
