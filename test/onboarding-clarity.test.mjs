import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const src = ui.slice(ui.indexOf('  const firstGoalText ='),ui.indexOf('  const modes ='));
const {firstGoalText,firstHotelText} = new Function('usd','storyWorth','port','stake','pc','forecast','askAt','owed',src+'return {firstGoalText,firstHotelText};')(G.usd,(s,i)=>s.mode==='story'?8e6:G.GOAL,G.port,G.stake,x=>Math.round(x*100)+'%',G.forecast,G.askAt,G.owed);
test('fresh story, classic and tycoon show their actual mode objective and finances',()=>{
 for(const mode of ['story','classic','tycoon']){
  const s=G.newGame(8,'normal','starlite',2,mode),h=G.mine(s)[0],before=JSON.stringify(s);
  const text=firstHotelText(s,h);
  assert.ok(text.includes(G.usd(s.co.you.cash)));assert.ok(text.includes(G.usd(s.co.you.debt)));assert.ok(text.includes(G.usd(G.stake(s))));
  assert.match(text,/first week has not been played/);assert.equal(JSON.stringify(s),before);
  if(mode==='tycoon')assert.match(text,/no finish line/);else assert.ok(text.includes(G.usd(mode==='story'?8e6:G.GOAL)));
 }
 assert.match(ui,/placeholder="Your choice \(optional\)"/);
});

test('first hotel forecast uses the actual surge-adjusted rate',()=>{
 const s=ready(), h=G.mine(s)[0];
 s.boost[h.d]=1.5; h.surge=80;
 const before=JSON.stringify(s);
 const expected=Math.round(G.forecast(s,h,G.askAt(s,h,h.rate))*100)+'%';
 assert.ok(firstHotelText(s,h).includes(expected+' of available rooms'));
 assert.equal(JSON.stringify(s),before);
});

test('first hotel summary includes seller and revolving credit liabilities',()=>{
 const s=ready({week:1,hotels:1,debt:100000,cash:200000}), h=G.mine(s)[0];
 s.notes=[{to:'Previous owner',h:h.name,amt:250000,due:105}];
 s.cl={lim:100000,used:30000,auto:0,at:1,k:0,over:0};
 const before=JSON.stringify(s), total=G.usd(s.co.you.debt+G.owed(s)), text=firstHotelText(s,h);
 assert.ok(text.includes(total+' in total company debt'));
 assert.equal(JSON.stringify(s),before);
});
