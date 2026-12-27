import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('a disappointed regular can recover on the next visit, even after reload',()=>{
  const s=ready({week:30,hotels:1}),h=G.mine(s)[0];h.rate=999;
  s.regs.pool=[];s.regs.met=[{id:'clara',l:1,st:'here',at:s.week,visits:1,comp:0,last:''}];
  G.regsWeek(s);assert.equal(s.regs.met[0].st,'here');assert.equal(s.regs.met[0].retry,1);
  const t=G.migrate(JSON.parse(JSON.stringify(s))), th=G.mine(t)[0];th.cond=90;th.rate=50;t.week=t.regs.met[0].at;
  G.regsWeek(t);assert.equal(t.regs.met[0].st,'here');assert.equal(t.regs.met[0].l,1);assert.equal(t.regs.met[0].retry,1);
  th.rate=999;t.week=t.regs.met[0].at;G.regsWeek(t);assert.equal(t.regs.met[0].st,'lost');
});
