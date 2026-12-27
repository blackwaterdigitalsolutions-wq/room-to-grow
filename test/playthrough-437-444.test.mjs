import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('#437 settled lot forecasts include nearby loss and match the first open year', () => {
  for (const [d, slot, type] of [[0,2,1],[1,2,2],[4,2,1],[5,1,1]]) {
    const s = ready({week:416,hotels:8,cash:50e6}), before = JSON.stringify(s);
    const p = G.lotForecast(s,d,slot,type);
    assert.equal(JSON.stringify(s),before);
    assert.equal(p.net,p.weekly-p.displaced);
    if (p.payback !== null) assert.equal(p.payback,p.cost/p.net/52);
    const h = G.build(s,'you',d,slot,type,'New house'); assert.ok(h);
    h.mgr = true;
    let sum = 0;
    for(let i=0;i<66;i++){G.market(s,0);if(i>=14)sum+=h.last;s.week++;}
    assert.ok(Math.abs(sum/52-p.weekly) <= Math.max(1000,Math.abs(sum/52)*.3), `${d}: ${p.weekly} vs ${sum/52}`);
  }
  const s = ready({week:416,hotels:8,cash:50e6});
  assert.ok(G.lotForecast(s,1,2,1).displaced>0);
});

test('#438 the asking price and financed cash match the first negotiation, all phases',()=>{
  for(const seed of [3,31,85]) {
    const s=ready({seed,week:312,hotels:2});
    s.cities=[...G.CITY.keys()]; let count=0;
    for(const [k,v] of [[0,1],[1,1.08],[2,.95],[3,.75]]) {
      s.econ.k=k;s.econ.v=v;
      for(const h of s.hotels.filter(h=>h.o!=='you'&&!h.work)) {
        h.ask=.94;h.cool=0;
        const p=G.plan(s,h,G.openingAsk(s,h),{},1);
        assert.ok(G.talkOpen(s,h)); assert.deepEqual(G.plan(s,h,s.talk.ask,{},1),p);
        assert.ok(Math.abs(s.talk.ask*100-Math.round(s.talk.ask*100))<1e-8); count++;
      }
    }
    assert.ok(count>100);
  }
});

test('#439 buyer forecast is read-only and matches a late year after changing hands',()=>{
  for(const name of ['Meridian Air','Runway Inn','Meridian One']) {
    const s=ready({week:416,hotels:8,cash:50e6}), h=s.hotels.find(x=>x.name===name), before=JSON.stringify(s);
    const p=G.buyerForecast(s,h); assert.equal(JSON.stringify(s),before);
    G.give(s,h,'you',G.value(h)); let sum=0;
    for(let i=0;i<52;i++){G.market(s,0);sum+=h.last;s.week++;}
    assert.ok(Math.abs(sum-p)<=Math.max(50000,Math.abs(sum)*.2),`${name}: ${p} vs ${sum}`);
  }
});

// The market-only simulation isolates the card strategy from hotel choices and runs 20 years.
test('#440 buying solely by the economy card has no consistent outsized timing edge',()=>{
  const symbols=['WING','CHIP','BLDR','BANK','TOWN'], ratios=[];
  for(let seed=1;seed<=8;seed++){
    const s=ready({seed,week:1}), hold=symbols.map(()=>1), timed=[...hold], reverse=[...hold];
    for(let i=0;i<1040;i++){
      const prev=symbols.map(y=>G.priceOf(s,y)), on=s.econ.k<2;
      G.economy(s); G.marketWeek(s); s.week++;
      symbols.forEach((y,j)=>{const r=G.priceOf(s,y)/prev[j];hold[j]*=r;if(on)timed[j]*=r;else reverse[j]*=r;});
    }
    ratios.push(...hold.map((h,j)=>Math.max(timed[j],reverse[j])/h));
  }
  ratios.sort((a,b)=>a-b);
  assert.ok(ratios[ratios.length>>1]<1.2,JSON.stringify(ratios));
  assert.ok(ratios.filter(x=>x>2).length<=2,JSON.stringify(ratios));
});

test('#440 company share gains and losses are realized pro rata, reset quarterly, and hydrate old saves',()=>{
  const s=ready({week:312,cash:25e6,debt:0}); s.tax.free=0;s.tax.loss=0;
  delete s.tax.shareGain; delete s.mkt.phase; G.hydrate(s);
  assert.equal(s.tax.shareGain,0);assert.equal(s.mkt.phase,s.econ.k);
  const base=G.taxBase(s);
  assert.ok(G.fundTrade(s,'TOWN',1e6));const h={...s.fund.port.TOWN};s.mkt.q.TOWN.p*=2;
  assert.equal(G.taxBase(s),base);
  const p=G.priceOf(s,'TOWN'), half=h.n*p/2;
  assert.ok(G.fundTrade(s,'TOWN',-half));
  const gain=Math.round(half*.996-h.cost/2);assert.equal(s.tax.shareGain,gain);
  s.mkt.q.TOWN.p=p/4; const proceeds=s.fund.port.TOWN.n*G.priceOf(s,'TOWN')*.996;
  assert.ok(G.fundTrade(s,'TOWN',-1e9));
  assert.equal(s.tax.shareGain,Math.round(gain+proceeds-h.cost/2));
  assert.equal(G.taxBase(s),base+s.tax.shareGain);
  s.week=312;s.led={net:0};s.qtr={net:0};G.taxWeek(s);assert.equal(s.tax.shareGain,0);
});

test('#441 senior groups face material events and cannot get a shareholder payout for a token sale',()=>{
  for(const [week,profit] of [[312,3e5],[624,34e5],[1248,9e6]]) {
    const s=ready({week,hotels:16,cash:100e6});s.led={net:profit};
    assert.ok(G.bigEventCost(s,2e5,.4)>=profit*.4);
    const target=Math.max(...G.mine(s).map(h=>G.saleOf(s,h)))*1.1, hs=G.shareholderSale(s,target);
    assert.ok(hs.length>1);assert.ok(hs.reduce((n,h)=>n+G.saleOf(s,h),0)>=target);
    assert.ok(G.mine(s).length-hs.length>=3);
    assert.deepEqual(G.shareholderSale(s,1e15),[]);
  }
  const s=ready({week:624,hotels:25,mgrs:true,cash:20e6});s.led={net:1e6};const h=G.mine(s)[0];
  s.ev={i:G.EV.findIndex(e=>e.t==='Burst pipe'),h:h.id};const cash=s.co.you.cash;
  assert.equal(G.managerTakes(s),true);assert.equal(s.ev,null);assert.ok(s.co.you.cash<cash);
});

test('#442 due bonds precede a dozen critic reports and losses are grouped',()=>{
  const s=ready({week:520,hotels:15,cash:2e6,mgrs:true});
  for(const h of G.mine(s)){h.plaque={n:4,w:s.week,seen:false};h.last=-2000;}
  s.bond.list.push({amt:3e6,due:s.week,r:.08,cov:0});
  const src=readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8');
  const code=src.slice(src.indexOf('  const needs ='),src.indexOf('  const chev ='));
  const extra={S:s,wks:n=>n+' weeks',thumb:()=>'',face:()=>'',clubFace:()=>'',destPic:()=>'',esc:x=>String(x),CLUBTAB:{}};
  const env={...G,...extra};
  const a=new Function(...Object.keys(env),code+'return needs();')(...Object.values(env));
  assert.match(a[0].t,/bonds due/);assert.match(a.at(-1).t,/critic wrote about 15 hotels/);
  assert.ok(a.some(x=>/15 hotels are losing money/.test(x.t)));
  assert.equal(a.filter(x=>x.priority===9).length,1);
});

test('#443 trust forecast counts the interest actually saved with and without debt',()=>{
  for(const debt of [0,500000]){
    const s=ready({week:160,hotels:4,cash:20e6,debt,mgrs:true}); s.house.on=100;
    const h=G.mine(s).find(h=>!G.trustWhy(s,h));assert.ok(h);
    const p=G.trustPlan(s,h), before=debt*G.rateOf(s)/52;
    assert.ok(G.trustTransfer(s,h.id));
    assert.equal(p.interestSaved,Math.round(before-s.co.you.debt*G.rateOf(s)/52));
    assert.equal(p.cost,p.rent-p.dividend-p.interestSaved);
    if(!debt)assert.equal(p.interestSaved,0);
  }
});

test('#444 large dollar format and brand eligibility',()=>{
  assert.equal(G.usd(1218e9),'$1.22T');assert.equal(G.usd(-1218e9),'-$1.22T');
  const s=ready({week:520,hotels:6}); const v=G.brandsView(s);
  for(const t of v.tiers) assert.ok(Number.isInteger(t.eligible)&&t.eligible>=0);
});
