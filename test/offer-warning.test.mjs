import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

import {readFileSync} from 'node:fs';
test('a bid above the displayed price asks first, a matching bid proceeds normally',()=>{
  const s=ready({week:40, hotels:1}), h=s.hotels.find(h=>h.o==='ind' && s.cities.includes(G.cityOf(h))), dl={pct:110,terms:{},fin:1}; 
  const src=readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8'), from=src.indexOf('bid: () => { const h = H()'), code=src.slice(from,src.indexOf(', bidok: () => { hold',from));
  let prompt=null, bids=0, shut='';
  assert.ok(G.talkOpen(s,h)); const look=(s,h,pct,terms,fin)=>G.bidLook(s,h,pct,terms,fin), match=Math.ceil(G.counterPct(s,h,dl.terms)*100-1e-9); dl.pct=match+8;
  const a=new Function('H','S','dl','bidLook','bidShut','materialSpend','materialLoss','value','usd','ask','A','return ({'+code+'});')(()=>h,s,dl,look,()=>shut,G.materialSpend,G.materialLoss,G.value,G.usd,(...x)=>prompt=x,{bidok(){bids++}});
  const before=JSON.stringify(s);a.bid();assert.equal(bids,0);assert.match(prompt[0],/more than they ask/);assert.ok(prompt[2].some(x=>x[1]==='bidok'));assert.equal(JSON.stringify(s),before);
  dl.pct=match;prompt=null;s.co.you.cash=1e12;h.val=1e5;a.bid();assert.equal(prompt,null,'a small matching bid goes straight through');assert.equal(bids,1);
  bids=0;prompt=null;dl.pct=100;a.bid();assert.ok(prompt===null||!/more than they ask/.test(prompt[0]));
  shut='$5k short';bids=0;prompt=null;a.bid();assert.equal(bids,0);assert.equal(prompt,null);
});
