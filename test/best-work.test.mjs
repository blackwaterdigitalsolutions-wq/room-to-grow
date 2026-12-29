// The short list of jobs worth doing next, shown on Your hotels.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('the list of work worth doing is real, pays back, and changes nothing', () => {
  const s = ready({ seed: 3, hotels: 5, away: 1, week: 190, cash: 9e6, cond: 50 }), before = JSON.stringify(s), jobs = G.bestWork(s);
  assert.equal(JSON.stringify(s), before);
  assert.equal(jobs.length, 4);
  for (const { h, k, a, cost, gain, weeks } of jobs) {
    assert.ok(G.mine(s).includes(h));
    assert.equal(cost, G.workCost(s, h, k, a));
    assert.equal(gain, G.workGain(s, h, k, a));
    assert.ok(gain > 0 && weeks <= 520 && Math.abs(weeks - cost / gain) < 1e-9);
  }
  assert.equal(new Set(jobs.map(j => j.h.id)).size, 4, 'one job a hotel before a second job at any of them');
  assert.deepEqual(jobs.map(j => j.weeks), jobs.map(j => j.weeks).sort((a, b) => a - b), 'soonest payback first');
});

test('hotels with work under way are left out, and one hotel can fill the list', () => {
  const s = ready({ seed: 3, hotels: 1, week: 60, cond: 50 }), [h] = G.mine(s), jobs = G.bestWork(s, 3);
  assert.ok(jobs.length > 1 && jobs.every(j => j.h === h));
  assert.equal(new Set(jobs.map(j => j.k + j.a)).size, jobs.length);
  h.work = { k: 'refresh', w: 3 };
  assert.deepEqual(G.bestWork(s), []);
  s.hotels.forEach(x => { if (x.o === 'you') x.o = 'ind'; });
  assert.deepEqual(G.bestWork(s), []);
});
