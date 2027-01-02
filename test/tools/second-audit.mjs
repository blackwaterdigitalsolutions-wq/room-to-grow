import {game as G} from '../load.mjs';
import {run} from './bots.mjs';
for(const seed of [3,31001,31316,31301,31302,31303,31304,31305,31306,31307,31308,31309]){
 const rows=[];
 for(const bot of ['person','steady']){
 let second=null,first=null;
 const r=run(bot,seed,'normal','starlite',260,s=>{if(s.week===7){const f=G.secondHotelPlan(s);first=f?[Math.round(f.cash),Math.round(s.co.you.cash),Math.round(s.led.net)]:null;}if(second===null&&G.mine(s).length>=2)second=s.week;});
 rows.push([bot,second,first,r.bust,r.win]);
 }
 console.log(seed,JSON.stringify(rows));
}
