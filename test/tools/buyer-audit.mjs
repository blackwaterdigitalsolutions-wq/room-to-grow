// Deterministic as-bought acquisition audit. Run unchanged on main and candidate.
import { game as G } from '../load.mjs';
import { run } from './bots.mjs';
const count = Number(process.argv[2] || 12);
const first = Number(process.argv[3] || 31316);
const rows = [];
const clone = s => JSON.parse(JSON.stringify(s));
const quantile = (values, p) => values.slice().sort((a,b)=>a-b)[Math.floor((values.length-1)*p)];
for (let seed=first; seed<first+count; seed++) {
  for (const week of [52,104,208]) {
    const {s}=run('steady',seed,'normal','starlite',week);
    s.co.you.cash=5e7;
    const candidates=s.hotels.filter(h=>h.o==='ind'&&!h.work&&s.cities.includes(G.cityOf(h)));
    for (const h of candidates.slice(0,4)) {
      const x=clone(s), bought=x.hotels.find(a=>a.id===h.id);
      G.setPrice(s.infl.p);
      const forecast=G.buyerForecast(s,h)/52;
      if (!G.offer(x,bought,G.lowest(s,h)+.01,0).ok) continue;
      if (bought.mgr) throw new Error('unexpected manager');
      x.auto=false;
      let actual=0;
      for(let i=0;i<52;i++){
        x.ev=x.report=x.over=null;
        x.co.you.cash=Math.max(x.co.you.cash,2e7);
        G.step(x);
        actual+=bought.last/52;
      }
      const band=G.buyerBand?.(s,h,forecast*52), row={seed,week,id:h.id,forecast,actual,...(band ? {low:band.low/52,high:band.high/52} : {})};
      rows.push(row);
      console.log(JSON.stringify(row));
    }
  }
}
const ratio=rows.filter(r=>r.forecast>0).map(r=>r.actual/r.forecast);
console.log(JSON.stringify({n:rows.length,positive:ratio.length,uncertain:rows.filter(r=>r.low<=0&&r.high>=0).length,confidentWrong:rows.filter(r=>(r.low>0||r.high<0)&&Math.sign(r.low)!==Math.sign(r.actual)).length,inside:rows.filter(r=>r.low<=r.actual&&r.high>=r.actual).length,wrong:rows.filter(r=>Math.sign(r.forecast)!==Math.sign(r.actual)).length,medianForecast:quantile(rows.map(r=>r.forecast),.5),medianActual:quantile(rows.map(r=>r.actual),.5),p10:quantile(ratio,.1),medianRatio:quantile(ratio,.5),p90:quantile(ratio,.9),mae:rows.reduce((a,r)=>a+Math.abs(r.actual-r.forecast),0)/rows.length}));
