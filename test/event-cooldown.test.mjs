import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('old saves hydrate event history; seen random events do not repeat within 40 weeks',()=>{
  const s=ready({week:25,hotels:4,cash:1e8,cond:55,rep:75});delete s.evSeen;
  const t=G.migrate(JSON.parse(JSON.stringify(s)));assert.deepEqual(t.evSeen,{});
  let seen=0;for(let w=0;w<130;w++){t.ev=null;t.over=null;t.co.you.cash=1e8;const before={...t.evSeen};G.step(t);for(const [i,at] of Object.entries(t.evSeen)){if(before[i]===at)continue;assert.ok(before[i]===undefined||at-before[i]>=40);seen++;}}
  assert.ok(seen>=3,'several random events drawn');
  const restored=G.migrate(JSON.parse(JSON.stringify(t)));assert.deepEqual(restored.evSeen,t.evSeen);
});
test('birthday card no longer gives the same named guest a fixed age or room',()=>{
  const s=ready({week:40,hotels:2}),h=G.mine(s)[0],i=G.EVI('A regular has a birthday');s.ev={i,h:h.id};
  const a=G.evView(s).b;s.week+=41;s.ev.h=G.mine(s)[1].id;const b=G.evView(s).b;
  assert.notEqual(a,b);assert.doesNotMatch(a+b,/Abernathy|eighty|room 9/);
});
