import test from 'node:test';
import assert from 'node:assert/strict';
import {game as G} from './load.mjs';
import {ready} from './tools/ready.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<.01,`${a} != ${b}`);
const setup=()=>{ const s=ready({cash:1e8});s.me.cash=1e6;s.base=.04;return s; };
test('government issues start at par and duration determines rate sensitivity',()=>{
  const s=setup(), start=G.meWorth(s);
  for(const k of ['g2','g10','g30'])assert.ok(G.securityBuy(s,'me',k,1e4));
  near(G.securityValue(s,'me'),3e4);assert.equal(G.meWorth(s),start);
  s.base=.07;const p=s.securities.me.map(h=>G.securityPrice(s,h));assert.ok(p[0]>p[1]&&p[1]>p[2]&&p[2]<1);
  s.base=.02;assert.ok(G.securityPrice(s,s.securities.me[2])>G.securityPrice(s,s.securities.me[0]));
});
test('short notes pay exact principal and interest once, personal tax and renewal',()=>{
  const s=setup(), start=s.me.cash;
  assert.ok(G.securityBuy(s,'me','n2',1e5));const h=s.securities.me[0], gross=1e5*.04*2/52;
  G.securitiesPay(s,'me',s.week+1);near(s.me.cash,start-1e5);
  s.week+=2;G.securitiesPay(s,'me',s.week);near(s.me.cash,start+gross*.7);
  G.securitiesPay(s,'me',s.week);near(s.me.cash,start+gross*.7);assert.equal(s.securities.me.length,0);
  assert.ok(G.securityBuy(s,'me','n4',1e5));const r=s.securities.me[0];G.securityRoll(s,'me',r.id);
  const cash=s.me.cash;s.base=.06;s.week+=4;G.securitiesPay(s,'me',s.week);
  near(s.me.cash,cash+1e5*.04*4/52*.7);assert.equal(r.due,s.week+4);assert.equal(r.coupon,.06);
  near(G.securitySaleQuote(s,'me',r.id).net,1e5);assert.ok(G.securitySell(s,'me',r.id));
});
test('company principal is an asset and coupons are operating taxable investment income',()=>{
  const s=setup(), cash=s.co.you.cash, worth=G.worth(s), before=G.taxRawBase(s);
  assert.ok(G.securityBuy(s,'co','g2',1e5));near(s.co.you.cash,cash-1e5);near(G.worth(s),worth);
  s.led={net:0,inv:0};const q=s.qtr.net;G.securitiesCompanyPay(s);
  const interest=1e5*.043/52;near(s.led.inv,interest);near(s.qtr.net,q+interest);near(G.taxRawBase(s),before+interest);
  near(s.co.you.cash,cash-1e5+interest);s.week++;s.base=.02;
  const lot=s.securities.co[0], sale=G.securitySaleQuote(s,'co',lot.id);assert.ok(sale.gain>0);
  assert.ok(G.securitySell(s,'co',lot.id));near(s.tax.shareGain,Math.round(sale.gain));
});
test('corporate grades are priced by credit; missed and default losses are deterministic',()=>{
  const s=setup(); for(const [i,k] of ['ca','cb','cc','cd','ce'].entries())near(G.securityYield(s,k),s.base+.006+(i+1)*.01);
  assert.ok(G.securityBuy(s,'me','ce',1e5));const h=s.securities.me[0];s.econ.k=3;
  for(const wanted of ['miss','default']){
    for(let seed=0;seed<100000;seed++){s.securities.seed=seed;if(G.securityRisk(s,h,s.week+1)===wanted)break;}
    assert.equal(G.securityRisk(s,h,s.week+1),wanted);
    const copy=G.migrate(JSON.parse(JSON.stringify(s)));assert.equal(G.securityRisk(copy,copy.securities.me[0],s.week+1),wanted);
    const cash=s.me.cash;s.week++;G.securitiesPay(s,'me',s.week);
    if(wanted==='miss'){near(s.me.cash,cash);assert.equal(h.missed,1);}else{near(s.me.cash,cash+45000);assert.equal(s.securities.me.length,0);}
  }
});
test('old saves gain empty accounts and new assets; all new funds and assets trade for both owners',()=>{
  const s=setup();delete s.securities;for(const y of ['LARG','SMAL','YILD','GOLD','PROP'])delete s.mkt.q[y];
  const r=G.migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(r.securities.me,[]);assert.deepEqual(r.securities.co,[]);
  for(const y of ['LARG','SMAL','YILD','GOLD','PROP']){
    assert.ok(G.trade(r,y,1e4));assert.ok(G.fundTrade(r,y,1e4));assert.ok(G.trade(r,y,-1e6));assert.ok(G.fundTrade(r,y,-1e6));assert.equal(G.marketStock(y),false);
  }
});
test('CIO delegation uses company funds only and honors reserve and spending limits',()=>{
  const s=ready({week:135,hotels:8,cash:9e7,debt:2e6,mgrs:true});s.hq.lv=3;s.hq.floors=Array(8).fill(null);G.newExecs(s);
  assert.ok(G.hireExec(s,s.hq.pool.findIndex(p=>p.r==='cio')));
  const x=s.hq.exec.cio; x.lim=1;s.hq.big=1e6;const cash=s.me.cash;
  G.DO.cio.securities(s,x);assert.ok(G.securityValue(s,'co')>0);assert.ok(G.securityValue(s,'co')<=1e6);assert.equal(s.me.cash,cash);assert.equal(G.securityValue(s,'me'),0);
  s.week+=13;s.co.you.cash=100;const count=s.securities.co.length;G.DO.cio.securities(s,x);assert.equal(s.securities.co.length,count);
});
test('a real weekly turn services both accounts, and malformed imported positions are removed',()=>{
  const s=setup();
  assert.ok(G.securityBuy(s,'me','n2',1e5));assert.ok(G.securityBuy(s,'co','n2',1e5));
  const id=s.securities.me[0].id, saved=G.migrate(JSON.parse(JSON.stringify(s)));
  assert.equal(saved.securities.me[0].id,id);assert.equal(saved.securities.co.length,1);
  for(let i=0;i<2;i++){s.ev=null;s.over=null;G.step(s);s.report=null;}
  assert.equal(s.securities.me.length,0);assert.equal(s.securities.co.length,0);
  assert.ok(s.personalTax.paid.interest>0);assert.ok(s.led.inv>0);
  saved.securities.co=[null,{k:'<script>',id:1}];delete saved.qtr;
  const fixed=G.migrate(JSON.parse(JSON.stringify(saved)));assert.deepEqual(fixed.securities.co,[]);assert.ok(Number.isFinite(G.worth(fixed)));
});
test('selling or losing the company removes its own debt holdings, not personal ones',()=>{
  for(const exit of ['sellOut','loseCompany']){
    const s=setup();assert.ok(G.securityBuy(s,'me','g2',1e5));assert.ok(G.securityBuy(s,'co','n2',1e5));
    if(exit==='loseCompany')s.raid.foe={o:'fund',pct:.05};G[exit](s);assert.equal(G.securityValue(s,'co'),0);near(G.securityValue(s,'me'),1e5);
  }
});
