import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

import {readFileSync} from 'node:fs';
test('regulars due now and a first visit due now never display zero weeks',()=>{
  const s=ready({week:25,hotels:1}), h=G.mine(s)[0], TABS={};
  const src=readFileSync(new URL('../public/js/tab-regulars.js',import.meta.url),'utf8');
  new Function(...Object.keys(G),'TABS',src)(...Object.values(G),TABS);
  const v=TABS.regulars({S:s,sec:(_k,t,f)=>t+' '+f,priceBtn:()=>'',btn:()=>'',toggle:()=>''});
  s.regs={...s.regs,met:[],pool:['clara'],next:s.week};
  assert.match(v.html(h),/First this week/);assert.doesNotMatch(v.html(h),/0 wk|0 week/);
  h.cond=30;h.style='';s.regs.met=[{id:'clara',l:2,st:'here',at:s.week,visits:1,last:'Loved Starlite: a quiet room.'}];
  assert.match(v.html(h),/Due this week/);assert.match(v.html(h),/Next visit to Starlite: missing a quiet room/);assert.doesNotMatch(v.html(h),/Would miss: missing|0 wk|0 week/);
});
