// A conservative goal-following fresh Story playthrough, no hidden seller prices.
// Keep $30k after purchases, set the visible next-week profit-maximizing rate,
// refresh, pick an affordable amenity, and use the displayed opening deal.
import { game as G } from '../load.mjs';
const seeds = [3,31001,31316,31301,31302,31303,31304,31305,31306,31307,31308,31309];
for (const seed of seeds) {
  const s = G.newGame(seed,'normal','starlite',2,'story'); let at = null, opening = null, qualified = null, purchase = null, firstNet = null;
  const keep = 30000;
  for (let w=0;w<104 && !s.over && at===null;w++) {
    const h=G.mine(s)[0];
    if (s.ev) { const v=G.evView(s), choice={ 'The contractor has a question':1,'A guest has a complaint':0,'A neighbor stops by':0,'Crowley introduces himself':1 }[v.t] ?? v.c.length-1;G.resolve(s,Math.min(choice,v.c.length-1)); }
    s.report=null;
    if (!h.work) {
      const prices=Array.from({length:15},(_,i)=>Math.round(G.fair(h)*(.65+i*.04)));
      h.rate=prices.sort((a,b)=>G.profitAt(s,h,b)-G.profitAt(s,h,a))[0];
      if(h.cond<65 && s.co.you.cash-G.workCost(s,h,'refresh')>=keep) G.doWork(s,h,'refresh');
      else if(h.cond>=85 && !h.am.length) {
        const a=Object.keys(G.AM).filter(k=>G.AM[k].t<=h.t).sort((x,y)=>G.workCost(s,h,'amen',x)-G.workCost(s,h,'amen',y))[0];
        if(s.co.you.cash-G.workCost(s,h,'amen',a)>=keep)G.doWork(s,h,'amen',a);
      }
    }
    const f=G.secondHotelPlan(s);
    if(f && s.week===7)opening={cash:f.cash,available:Math.round(s.co.you.cash),net:s.led?.net};
    if(f && f.price>0 && G.loanTerms(s,[f.h],f.price,0,0,G.downOf(s,f.h)).by==='firstunit' && !qualified) qualified={week:s.week,cash:f.cash,available:Math.round(s.co.you.cash)};
    if(f && !h.work && h.cond>=85 && h.am.length && f.cash+keep<=s.co.you.cash && G.talkOpen(s,f.h)) {
      const q=G.plan(s,f.h,s.talk.ask,{},1); if(q.cash+keep<=s.co.you.cash && G.talkOffer(s,s.talk.ask,{},1).ok) { at=s.week;purchase={cash:q.cash,price:q.price,loan:q.loan,reserve:Math.round(s.co.you.cash)}; }
    }
    G.step(s); if(at!==null)firstNet=s.led?.net;
  }
  console.log(JSON.stringify({seed,opening,qualified,at,purchase,firstNet}));
}
