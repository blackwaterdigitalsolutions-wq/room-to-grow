import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('burst pipe cash warning predicts the cost without changing the original state or seed',()=>{
  const s=ready({week:41, hotels:1, cash:1000}), h=G.mine(s)[0];
  s.ev={i:G.EVI('Burst pipe'),h:h.id};const before=JSON.stringify(s);
  assert.equal(G.evOverdraw(s,0),h.rooms*160-1000);
  assert.equal(G.evOverdraw(s,1),0);
  assert.equal(JSON.stringify(s),before);
  s.co.you.cash=h.rooms*160;assert.equal(G.evOverdraw(s,0),0);
  s.co.you.cash=-1000;assert.equal(G.evOverdraw(s,0),h.rooms*160+1000);assert.equal(G.evOverdraw(s,1),0);
});

test('insurance changes the warning to the net cash cost, not the gross charge',()=>{
  const s=ready({week:41,hotels:1,cash:1000}),h=G.mine(s)[0];
  s.ev={i:G.EVI('Burst pipe'),h:h.id};s.cov.on.storm=1;
  const before=JSON.stringify(s);
  assert.equal(G.evOverdraw(s,0),0);
  assert.equal(JSON.stringify(s),before);
  s.co.you.cash=1;
  const clone=JSON.parse(JSON.stringify(s));G.resolve(clone,0);
  assert.equal(G.evOverdraw(s,0),-clone.co.you.cash);
});
test('uncertain fines and lawsuits warn of a possible overdraft regardless of real seed',()=>{
  const s=ready({week:41,hotels:1,cash:1000}),h=G.mine(s)[0];
  s.ev={i:G.EVI('Crowley wants a quiet word'),h:h.id};
  const a=G.evOverdraw(s,1); assert.ok(a>0);
  for(const seed of [1,17,293,4554]){s.seed=seed;const before=JSON.stringify(s);assert.equal(G.evOverdraw(s,1),a);assert.equal(JSON.stringify(s),before);}
  s.ev={i:G.EVI('Somebody is suing you'),h:h.id,x:{c:0}};
  const b=G.evOverdraw(s,1); assert.ok(b>0);
  for(const seed of [1,17,293,4554]){s.cov.seed=seed;const before=JSON.stringify(s);assert.equal(G.evOverdraw(s,1),b);assert.equal(JSON.stringify(s),before);}
});
