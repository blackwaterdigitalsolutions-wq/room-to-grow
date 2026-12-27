import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('half-full capacity in the last refresh week cannot earn No vacancy',()=>{
 const s=ready({week:20,hotels:1}),h=G.mine(s)[0],badge=G.BADGE.find(b=>b[0]==='full')[3];
 h.work={k:'refresh',w:1};h.occ=1;h.nights=G.full(h);
 assert.equal(badge(s),false);
 h.work=null;assert.equal(badge(s),false);
 h.nights=G.full(h);assert.equal(badge(s),true);
 h.occ=.98;h.nights=G.full(h)*.98;assert.equal(badge(s),false);
});
