import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

import {readFileSync} from 'node:fs';
test('a bid above the displayed price asks first, a matching bid proceeds normally',()=>{
  const s=ready({week:40, hotels:1}), h=s.hotels.find(h=>h.o==='ind' && s.cities.includes(G.cityOf(h))), dl={pct:110,terms:{},fin:1}; 
  const src=readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8'), code=src.slice(src.indexOf('bid: () => { const h = H(), match'),src.indexOf(', bidok: () => { hold',src.indexOf('bid: () => { const h = H(), match')));
  let prompt=null, bids=0;
  const a=new Function('H','S','dl','counterPct','value','usd','ask','A','return ({'+code+'});')(()=>h,s,dl,()=>1.02,G.value,G.usd,(...x)=>prompt=x,{bidok(){bids++}});
  const before=JSON.stringify(s);a.bid();assert.equal(bids,0);assert.match(prompt[0],/more than they ask/);assert.equal(prompt[2][1][1],'bidok');assert.equal(JSON.stringify(s),before);
  dl.pct=102;prompt=null;a.bid();assert.equal(bids,1);assert.equal(prompt,null);
});
