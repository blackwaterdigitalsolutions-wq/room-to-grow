// Small slips a deep sweep found: a goal stuck at 99%, and a guest judged on the wrong hotel
import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const big = o => Object.assign(ready({ seed: 7, week: 100, hotels: 4, cash: 2e6, cond: 70, rep: 60, ...o }), { ev: null, report: null, over: null });
test('the public goal is not nearly done while hotels are missing', () => {
  const s = big({ cash: 3e7 }), g = G.GO.findIndex(x => x.t === 'Take the company public'); s.pub.on = false;
  G.mine(s).slice(2).forEach(h => { h.o = 'ind'; }); s.co.you.cash = 3e7; assert.ok(G.GO[g].p(s) <= .5);
});
test('a regular is judged on the hotel they will visit, whichever one is on screen', () => {
  const s = big(), hs = G.mine(s); G.regsView(s, hs[0]);
  s.regs.met = [{ id: s.regs.pool[0], l: 1, st: 'here', at: s.week + 5, visits: 1, comp: 0, last: '', perkOn: 0 }];
  hs.forEach((h, i) => { h.cond = i ? 30 : 95; h.rate = i ? 900 : 20; h.d = hs[0].d; h.work = null; });
  const seen = hs.map(h => { const x = G.regsView(s, h).list[0]; return [x.to, x.ok, x.cost]; });
  for (const x of seen) assert.deepEqual(x, seen[0]);
});
