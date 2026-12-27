import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const src = ui.slice(ui.indexOf('  const firstGoalText ='),ui.indexOf('  const modes ='));
const {firstGoalText,firstHotelText} = new Function('usd','storyWorth','port','stake','pc','forecast',src+'return {firstGoalText,firstHotelText};')(G.usd,(s,i)=>s.mode==='story'?8e6:G.GOAL,G.port,G.stake,x=>Math.round(x*100)+'%',G.forecast);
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
