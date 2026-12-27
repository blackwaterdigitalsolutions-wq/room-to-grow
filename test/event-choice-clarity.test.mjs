import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

test('burst pipe patch states its real deterministic consequences',()=>{
 const s=ready({week:20,hotels:1,cond:65,rep:55}),h=G.mine(s)[0];
 s.ev={i:G.EVI('Burst pipe'),h:h.id};
 const v=G.evView(s),cash=s.co.you.cash,cond=h.cond,rep=h.rep;
 assert.match(v.c[1][0],/no cash cost; condition -9, reputation -7/);
 G.resolve(s,1);assert.equal(h.cond,cond-9);assert.equal(h.rep,rep-7);assert.equal(s.co.you.cash,cash);
});
test('upcoming event opens a specific event detail rather than generic news',()=>{
 const s=ready({week:20,hotels:1});s.cal=[{n:'Medical Convention',w:21,len:2,up:1.2,d:0}];
 const src=ui.slice(ui.indexOf('eventdetail: v =>'),ui.indexOf(', next:',ui.indexOf('eventdetail: v =>')));
 let dialog;const A=new Function('S','D','esc','wks','ask','return ({'+src+'})')(s,G.D,x=>x,n=>n+' weeks',(...x)=>dialog=x);
 A.eventdetail('0');assert.equal(dialog[0],'Medical Convention');assert.match(dialog[1],/week 21.*20% more guests/);
 assert.match(ui,/dataset.a = 'eventdetail'/);
});

test('Crowley reply describes the conditional price cut',()=>{const s=ready({week:20,hotels:1,rep:55});const h=G.mine(s)[0];s.ev={i:G.EVI('Crowley introduces himself'),h:h.id};assert.match(G.evView(s).c[0][0],/reputation \+3; he cuts rates for 4 weeks if Crownline/);});
