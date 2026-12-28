// Reproducible cohort: each round's investors buy at the actual round price.
import {game as G} from '../load.mjs';
const count=+process.argv[2]||30000, die={seed:467}, tally=G.STARTUP_ROUNDS.map(()=>({n:0,fail:0,sale:0,ipo:0,sum:0,max:0}));
for(let k=0;k<count;k++){
  const c={round:0,str:Array.from({length:5},()=>1+(G.rnd(die)*5|0))};
  let outcome;
  while((outcome=G.startupOutcome(c,die))==='next')c.round++;
  const price=outcome==='ipo'?G.startupIpoPrice(die):0;
  for(let i=0;i<=c.round;i++){
    const a=tally[i], multiple=outcome==='sale'?1:price/G.STARTUP_PRICE[i];
    a.n++;a[outcome]++;a.sum+=multiple;a.max=Math.max(a.max,multiple);
  }
}
for(const [i,a] of tally.entries())console.log(G.STARTUP_ROUNDS[i],a.n,'fail/sale/IPO %',...['fail','sale','ipo'].map(k=>(100*a[k]/a.n).toFixed(2)), 'mean', (a.sum/a.n).toFixed(3),'max observed',a.max.toFixed(2));
