import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const progress=(s,i)=>G.goalMeasure(s,i).t;
test('early goal bars show real values and staff stars announce the same scale',()=>{
 const s=ready({week:1,hotels:1,cond:44,rep:50});
 assert.equal(progress(s,0),'Condition 44 of 85');assert.equal(progress(s,1),'Reputation 50 of 65');assert.equal(progress(s,3),'1 of 2 hotels');
 assert.match(ui,/Paint and amenities do not replace it/);assert.match(ui,/Skill \$\{\(k \/ 2\).toFixed\(1\)\} of 5 stars/);assert.match(ui,/Already-earned badges/);
});
