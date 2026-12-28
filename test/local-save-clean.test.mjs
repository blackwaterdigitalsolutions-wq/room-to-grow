import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

import {readFileSync} from 'node:fs';
const code=readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8'), helper=code.slice(code.indexOf('  const clean ='),code.indexOf('  const num =')), loader=code.slice(code.indexOf('  const loads ='),code.indexOf(', read = n => loads('))+';';
const load=new Function('migrate','num','done','sound_','finiteCompany',helper+loader+'return loads;')(G.migrate,(...x)=>x.every(Number.isFinite),()=>false,()=>true,g=>Number.isFinite(g.co.you.cash)&&Number.isFinite(G.stake(g)));
test('local save load strips markup from names and feed without truncating long valid data',()=>{
  const s=ready({week:290,hotels:25});
  s.hotels[0].name='<img src=x onerror="alert(1)">Motel';s.founder.co='<b>Fox</b>';s.feed=[{w:100,t:'<script>bad</script> news',k:''}];
  s.extraHistory=Array.from({length:800},(_,i)=>i);s.extraLong='a'.repeat(600);s.extraMap=Object.fromEntries(Array.from({length:230},(_,i)=>['k'+i,i]));
  const t=load(JSON.stringify(s));assert.ok(t);assert.doesNotMatch(t.hotels[0].name,/[<>&"]/);assert.doesNotMatch(t.founder.co,/[<>&"]/);assert.doesNotMatch(t.feed[0].t,/[<>&"]/);
  assert.equal(t.extraHistory.length,800);assert.equal(t.extraLong.length,600);assert.equal(Object.keys(t.extraMap).length,230);
  assert.equal(t.co.you.cash,s.co.you.cash);assert.equal(t.hotels.length,s.hotels.length);
});
test('a game with unreadable company cash is rejected before a local save is accepted',()=>{
  for(const cash of [null,'broken']){const s=ready({week:290,hotels:4});s.co.you.cash=cash;assert.equal(load(JSON.stringify(s)),null);}
});
// #557: it used to load with your own cash quietly set to zero
test('a game with unreadable personal cash is refused, and one from before personal cash still opens',()=>{
  const s=ready({week:290,hotels:4});s.me.cash=94446;assert.equal(load(JSON.stringify(s)).me.cash,94446);
  for(const cash of [NaN,null,'broken',{}]){const t=JSON.parse(JSON.stringify(s));t.me.cash=cash;assert.equal(load(JSON.stringify(t)),null);}
  const old=JSON.parse(JSON.stringify(s));delete old.me.cash;assert.equal(load(JSON.stringify(old)).me.cash,0);
});
