// Market-only simulation isolates exchange returns and economy transitions without bot hotel purchases.
import { game as G } from '../load.mjs';
import { ready } from './ready.mjs';
const n = Number(process.argv[2]) || 40, years = Number(process.argv[3]) || 20;
const median = a => [...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
const range = a => [Math.min(...a), Math.max(...a)];
const data = [];
for (let seed=1; seed<=n; seed++) {
  const s=ready({seed,week:0}), symbols=Object.keys(G.STOCK).filter(G.marketStock);
  let value=1, peak=1, worst=0, total=1, drawAt=0, recovered=[], minAt=0, crash=false, trough=1, recessionTrough=1, recessionPeak=1, crashes=[];
  for (let i=0;i<years*52;i++) {
    const prev=symbols.map(y=>G.priceOf(s,y)); G.economy(s); s.week++; G.marketWeek(s);
    const r=symbols.reduce((a,y,j)=>a+G.priceOf(s,y)/prev[j],0)/symbols.length;
    const d=s.week%13===0 ? symbols.reduce((a,y,j)=>a+G.priceOf(s,y)/prev[j]*G.divOf(s,y)/4,0)/symbols.length : 0;
    value*=r; total*=r+d;
    if (value>=peak) { if (drawAt) recovered.push(i-minAt); peak=value; drawAt=0; }
    else if (!drawAt && value/peak<.8) { drawAt=i; minAt=i; trough=value; }
    else if(drawAt && value<trough){trough=value;minAt=i;}
    worst=Math.max(worst,1-value/peak);
    if(s.econ.k===3 && !crash){ crash=true; recessionTrough=value; recessionPeak=peak; }
    if(crash && s.econ.k===3)recessionTrough=Math.min(recessionTrough,value);
    if(crash && s.econ.k!==3){crashes.push(1-recessionTrough/recessionPeak);crash=false;}
  }
  data.push({ret:total**(1/years)-1,worst,recovered,crashes});
}
console.log(JSON.stringify({games:n,years,annualTotalReturnMedian:median(data.map(x=>x.ret)),annualTotalReturnRange:range(data.map(x=>x.ret)),maxDrawdownMedian:median(data.map(x=>x.worst)),maxDrawdownRange:range(data.map(x=>x.worst)),recoveryWeeksMedian:median(data.flatMap(x=>x.recovered)),recessionDrawdownMedian:median(data.flatMap(x=>x.crashes))},null,2));
