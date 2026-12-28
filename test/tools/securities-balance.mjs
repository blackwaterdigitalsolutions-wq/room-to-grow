// Gross nominal returns, assuming dividends/coupons reinvested. 30 years, 32 seeds.
import {game as G} from '../load.mjs';
import {ready} from './ready.mjs';
const assets=['TOWN','LARG','SMAL','YILD','BOND','GOLD','PROP'], keys=Object.keys(G.SECURITY);
const records=Object.fromEntries([...assets,...keys].map(k=>[k,[]]));
for(let i=0;i<32;i++){
  const s=ready({seed:i*7919+3,week:1}), a=Object.fromEntries(assets.map(k=>[k,{shares:1/G.priceOf(s,k),peak:1,draw:0,value:1}]));
  const issue=(k,face)=>({k,at:s.week,due:s.week+G.SECURITY[k].term,face,coupon:G.securityYield(s,k)});
  const b=Object.fromEntries(keys.map(k=>[k,{h:issue(k,1),cash:0,peak:1,draw:0,value:1}]));
  for(let w=0;w<1560;w++){
    G.economy(s);G.pricesWeek(s);s.week++;G.marketWeek(s);
    for(const k of assets){const a_=a[k],p=G.priceOf(s,k);if(s.week%13===0)a_.shares*=1+G.divOf(s,k)/4;a_.value=a_.shares*p;a_.peak=Math.max(a_.peak,a_.value);a_.draw=Math.max(a_.draw,1-a_.value/a_.peak);}
    for(const k of keys){const x=b[k],h=x.h,c=G.SECURITY[k],risk=G.securityRisk(s,h,s.week);
      // Reinvest interim cash at the prevailing short rate. Renew each maturing issue.
      x.cash*=1+G.securityYield(s,'n2')/52;
      if(c.short){if(s.week>=h.due)x.cash+=h.face*h.coupon*c.term/52;}
      else if(!risk)x.cash+=h.face*h.coupon/52;
      if(risk==='default'||s.week>=h.due){x.h=issue(k,h.face*(risk==='default'?c.recovery:1)+x.cash);x.cash=0;}
      x.value=x.cash+x.h.face*G.securityPrice(s,x.h);x.peak=Math.max(x.peak,x.value);x.draw=Math.max(x.draw,1-x.value/x.peak);
    }
  }
  for(const [k,x] of Object.entries({...a,...b}))records[k].push({r:x.value**(1/30)-1,d:x.draw});
}
const pc=x=>(100*x).toFixed(2)+'%', median=a=>a.sort((x,y)=>x-y)[a.length>>1];
for(const [k,a] of Object.entries(records))console.log(k.padEnd(5),pc(a.reduce((x,y)=>x+y.r,0)/a.length),pc(median(a.map(x=>x.r))),pc(median(a.map(x=>x.d))));
