import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const read = f=>readFileSync(new URL('../public/js/'+f+'.js',import.meta.url),'utf8');
test('buyout offer is disabled for exact required cash, including rival overdraft',()=>{
  const s=ready({week:160,hotels:4}), o='cro', pct=()=>130;
  const src=read('tab-house'), code=src.slice(src.indexOf('  const termsOf'),src.indexOf('  const rivSum'))+src.slice(src.indexOf('  const offerLabel'),src.indexOf('  const sheet'));
  const {offerLabel,offerBlocked}=new Function('takePlan','pctOf','usd','wks','let later={};'+code+'; return {offerLabel,offerBlocked};')(G.takePlan,pct,G.usd,String);
  s.co[o].cool=0;s.co[o].cash=-1000;
  const needed=G.takePlan(s,o,1.3).cash; assert.ok(needed>0);
  s.co.you.cash=needed-1000;assert.equal(offerBlocked(s,o),true);assert.match(offerLabel(s,o),/Short .* in company cash/);
  s.co.you.cash=needed;assert.equal(offerBlocked(s,o),false);assert.equal(offerLabel(s,o),'Make the offer');
});
test('exchange offer label changes when cash covers the selected price',()=>{
  const s=ready({week:160,hotels:4}), src=read('tab-raid');
  const code=src.slice(src.indexOf('  const offerShort'),src.indexOf('  const offerBox'));
  const {offerShort,offerLabel}=new Function('restCost','offerPct','usd',code+';return {offerShort,offerLabel};')((_s,_y,p)=>100000*p,()=>125,G.usd);
  s.co.you.cash=124000; assert.equal(offerShort(s,'WING'),1000);assert.match(offerLabel(s,'WING'),/Short .* in company cash/);
  s.co.you.cash=125000; assert.equal(offerShort(s,'WING'),0);assert.equal(offerLabel(s,'WING'),'Make the offer');
});
