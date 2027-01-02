// Paired as-run forecasts versus completed weeks. Run on main and the candidate with the same seeds.
import { game as G } from '../load.mjs';
import { run } from './bots.mjs';
const cases = +process.argv[2] || 6, start = +process.argv[4] || 31301;
const stats = {};
const record = (k, quote, actual, band) => {
  const a = stats[k] ||= { n: 0, wrong: 0, abs: 0, ratio: [], unclear: 0, sureWrong: 0, inside: 0 };
  a.n++; a.wrong += Math.sign(quote) !== Math.sign(actual); a.abs += Math.abs(quote - actual);
  if (quote > 0) a.ratio.push(actual / quote);
  if (band) { a.inside += band.low <= actual && actual <= band.high; const unclear = band.low <= 0 && band.high >= 0; a.unclear += unclear; a.sureWrong += !unclear && Math.sign(band.low) !== Math.sign(actual); }
};
const clone = s => JSON.parse(JSON.stringify(s));
function year(s, delay, id) {
  let total = 0;
  s.auto = false;
  for (let i = 0; i < delay + 52; i++) {
    s.ev = s.report = s.over = null; s.co.you.cash = Math.max(s.co.you.cash, 2e7); s.econ.left = 99;
    G.step(s);
    if (i >= delay) total += G.mine(s).filter(h => id == null || h.id === id).reduce((a,h) => a+h.last, 0) / 52;
  }
  return total;
}
for (let i=0; i<cases; i++) for (const w of process.argv[3] === "all" ? [52,104,208] : [[52,104,208][i%3]]) {
  const {s} = run('steady', start+i, 'normal', 'starlite', w);
  s.co.you.cash = 5e7;
  const own = G.mine(s).filter(h => !h.work);
  for (const [k,a] of [['wing',10],['wing',20],['wing',40],['upgrade'],['refresh'],['better']]) {
    const h = own.find(h => G.fits(h,k,a) && (k !== 'better' || h.am.some(x=>G.amUp(h,x)===1)));
    if (!h) continue;
    const v = k==='better' ? h.am.find(x=>G.amUp(h,x)===1) : a;
    const q = G.workGain(s,h,k,v), x=clone(s), y=clone(s);
    if (!G.doWork(x,x.hotels.find(hh=>hh.id===h.id),k,v)) continue;
    const delay=x.hotels.find(hh=>hh.id===h.id).work.w;
    record(k+(k==='wing'?a:''),q,year(x,delay)-year(y,delay),G.workBand?.(s,h,k,v,q));
  }
  for (const d of s.cities.flatMap(c=>[c*3,c*3+1,c*3+2]).slice(0,3)) {
    const h=s.hotels.find(h=>h.d===d && h.o==='ind'&&!h.work);
    if (h) {
      const q=G.buyerForecast(s,h)/52,x=clone(s);
      if (G.offer(x,x.hotels.find(hh=>hh.id===h.id),G.lowest(s,h)+.01,0).ok) record('buyer',q,year(x,0,h.id), (()=>{ const b=G.buyerBand?.(s,h,q*52); return b && {low:b.low/52,high:b.high/52}; })());
    }
    const slot=Array.from({length:10},(_,j)=>j).find(j=>j<G.lotsOn(d)&&!G.lotTaken(s,d,j));
    if (slot!==undefined) {
      const q=G.lotForecast(s,d,slot,1).net,x=clone(s),y=clone(s),built=G.build(x,'you',d,slot,1,'Audit',0);
      if (built) { const delay=built.work.w; record('build',q,year(x,delay)-year(y,delay),G.lotBand?.(s,d,slot,1,q)); }
    }
  }
  console.log('seed',start+i,'week',w);
}
for (const [k,v] of Object.entries(stats)) console.log(k, 'wrong',v.wrong+'/'+v.n,'MAE',Math.round(v.abs/v.n),'uncertain',v.unclear,'confident wrong',v.sureWrong+'/'+(v.n-v.unclear),'within range',v.inside+'/'+v.n,'median actual/quote',v.ratio.sort((a,b)=>a-b)[v.ratio.length>>1]?.toFixed(2));
