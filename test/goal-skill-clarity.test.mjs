import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const src=ui.slice(ui.indexOf('  const goalProgress ='),ui.indexOf('  const goalRow ='));
const progress=new Function('best','mine','cityOf','stake','storyWorth','usd','pc','clamp','GO',src+'return goalProgress;')((s,f)=>Math.max(0,...G.mine(s).map(f)),G.mine,G.cityOf,G.stake,(s,i)=>i===9?5e6:8e6,G.usd,x=>Math.round(x*100)+'%',(x,a,b)=>Math.max(a,Math.min(b,x)),G.GO);
test('early goal bars show real values and staff stars announce the same scale',()=>{
 const s=ready({week:1,hotels:1,cond:44,rep:50});
 assert.equal(progress(s,0),'44 of 85 condition');assert.equal(progress(s,1),'50 of 65 reputation');assert.equal(progress(s,3),'1 of 2 hotels');
 assert.match(ui,/Paint and amenities do not replace it/);assert.match(ui,/Skill \$\{\(k \/ 2\).toFixed\(1\)\} of 5 stars/);assert.match(ui,/Already-earned badges/);
});
