import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('all 48 approved listings are unique, eight per sector, with five separate funds', () => {
  const s = ready({rivals:4});
  const names=G.SECTORS.slice(0,6).flatMap(sec=>{const ys=G.marketNames(sec);assert.equal(ys.length,8,sec);return ys;});
  assert.equal(new Set(names).size,48); assert.equal(G.marketNames('Fund').length,5);
  assert.deepEqual(G.marketNames('Auto'), ['FNMR','BRMB','VAMB','KETT','OTBY','BTLE','GRDL','GASK']);
  assert.equal(Object.keys(s.mkt.q).length,51+G.RIV.length);
  for(const y of names){assert.ok(G.priceOf(s,y)>0);assert.ok(G.capOf(s,y)>0);assert.ok(Number.isFinite(G.peOf(s,y)));}
});
test('an old save keeps the original quotes, history and cost basis while new names are inserted', () => {
  const s=ready();s.me.cash=1e6;assert.ok(G.trade(s,'WING',5e4));assert.ok(G.fundTrade(s,'BOND',5e4));
  G.marketWeek(s);const old=structuredClone(s.mkt.q.WING), personal=structuredClone(s.me.port), company=structuredClone(s.fund.port);
  for(const y of Object.keys(G.STOCK).filter(G.portfolioStock))delete s.mkt.q[y];
  delete s.mkt.seed;delete s.mkt.mult;delete s.mkt.target;delete s.mkt.crashAt;
  const migrated=G.migrate(JSON.parse(JSON.stringify(s)));
  assert.deepEqual(migrated.mkt.q.WING,old);assert.deepEqual(migrated.me.port,personal);assert.deepEqual(migrated.fund.port,company);
  assert.ok(G.priceOf(migrated,'TIDL')>0);assert.equal(migrated.mkt.mult,1);
});
test('new portfolio companies have real ownership, a combined 100% cap and are run from past half (#817)', () => {
  const s=ready({cash:1e9});s.me.cash=1e9;
  const y='GULL', p=G.priceOf(s,y), cap=G.capOf(s,y);assert.ok(G.trade(s,y,cap*.10/.996));
  assert.ok(G.fundTrade(s,y,cap*.60/.996));assert.ok(Math.abs(G.stakeOf(s,y)-.70)<1e-9);
  assert.ok(Math.abs(G.holders(s,y).reduce((n,x)=>n+x[2],0)-1)<1e-9);
  assert.ok(G.fundTrade(s,y,cap*.40/.996));assert.ok(Math.abs(G.stakeOf(s,y)-1)<1e-9);
  assert.equal(G.trade(s,y,10000),false);assert.equal(G.canOwn(y),false);assert.equal(G.mayRun(s,y),true);
  assert.ok(Math.abs(G.holders(s,y).reduce((n,x)=>n+x[2],0)-1)<1e-9);
  assert.ok(G.trade(s,y,-1e12));assert.ok(G.trade(s,y,10000));assert.equal(G.priceOf(s,y),p);
});
test('quarterly dividends pay both owners, nonpayers do not, and cyclical dividends are cut', () => {
  const s=ready({week:12,cash:1e8});s.me.cash=1e7;
  assert.ok(G.trade(s,'GUDG',1e6));assert.ok(G.trade(s,'BTNH',1e6));assert.ok(G.fundTrade(s,'GUDG',1e6));
  const gross=s.fund.port.GUDG.n*G.priceOf(s,'GUDG')*G.divOf(s,'GUDG')/4;
  const tax=s.personalTax.paid.dividends;G.step(s);assert.equal(s.week,13);
  assert.equal(s.fund.div,Math.round(gross));assert.ok(s.personalTax.paid.dividends>tax);assert.equal(G.divOf(s,'BTNH'),0);
  const d=G.divOf(s,'GUDG');s.econ.k=3;assert.equal(G.divOf(s,'GUDG'),d*.6);
});
test('recession reprices equities 20-40%, spares bonds and retains deterministic saved market rolls', () => {
  const s=ready({week:100,seed:19}), names=Object.keys(G.STOCK).filter(G.marketStock), prev=names.map(y=>G.priceOf(s,y)), bond=G.priceOf(s,'BOND'),rival=G.priceOf(s,'MRDN');s.econ.k=3;s.econ.left=25;
  for(let i=0;i<7;i++){s.week++;s.econ.left--;G.marketWeek(s);}
  const fall=1-names.reduce((a,y,i)=>a+G.priceOf(s,y)/prev[i],0)/names.length;
  assert.ok(fall>=.2&&fall<=.4,fall);assert.ok(Math.abs(G.priceOf(s,'BOND')/bond-1)<.06);assert.ok(G.priceOf(s,'MRDN')/rival<.8);
  const restored=G.migrate(JSON.parse(JSON.stringify(s))); for(let i=0;i<10;i++){for(const g of [s,restored]){g.week++;g.econ.left--;G.marketWeek(g);}}
  assert.deepEqual(restored.mkt,s.mkt);assert.equal(restored.seed,s.seed);
});
test('listed stocks mean-revert toward TOWN so late-game prices stay reachable (#574)', () => {
  const s = ready({ seed: 1234 });
  for (let w = 1; w <= 3000; w++) { G.marketWeek(s); s.week++; }
  const town = s.mkt.q.TOWN.f / G.STOCK.TOWN.p;
  for (const y of Object.keys(G.STOCK).filter(G.marketStock)) {
    const rel = s.mkt.q[y].f / (G.STOCK[y].p * town);
    assert.ok(rel > 0.15 && rel < 8, `${y} drifted to ${rel.toFixed(2)}x TOWN`);
  }
});
