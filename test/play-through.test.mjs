// Slips found by playing the whole game through (#396, #404, #405, #407). The screens are in test/ui/play-through.mjs.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';

test('what a board is likely to want: the top of the range is always enough, and under the range never is', () => {
  for (const seed of [1, 2, 3, 4, 5]) for (const o of ['mer', 'cro']) {
    const base = ready({ seed, cash: 3e8 }), [lo, hi] = G.boardRange(base, o), at = pct => { const s = G.migrate(JSON.parse(JSON.stringify(base))); return G.takeover(s, o, pct / 100).ok; };
    assert.equal(hi - lo, 5); assert.ok(at(hi), `${o} ${seed} takes ${hi}%`); assert.ok(!at(lo - 1), `${o} ${seed} turns down ${lo - 1}%`);
  }
});

test('the investment house opens by the rule its locked page gives', () => {
  for (const k of ['public', 'buyouts', 'reit']) assert.match(G.LOCK[k], /once lenders have rated your company and it is worth \$5\.00M, or without waiting for a rating if you own four hotels and are worth \$8M/);
  const at = (worth, rated, hotels = 2) => { const s = ready({ seed: 3, week: 60, hotels, cash: 4e6 }); s.house.on = 0; Object.assign(s.bond, { g: rated ? 3 : -1, list: [] }); s.co.you.cash += worth - G.worth(s); return G.houseReady(s); };
  assert.equal(at(5e6 - 1e4, true), false); assert.equal(at(5e6 + 1e4, true), true); assert.equal(at(5e6 + 1e4, false), false, 'no rating yet');
  assert.equal(at(8e6 + 1e4, false, 4), true); assert.equal(at(8e6 + 1e4, false, 3), false); assert.equal(at(8e6 - 1e4, false, 4), false);
});

test('weekly upkeep is what leaves your own cash, the estate included', () => {
  const s = ready({ seed: 3 }); s.me.cash = 5e6; assert.equal(G.meUpkeep(s), 0); assert.ok(G.buyEstate(s)); assert.equal(G.meUpkeep(s), G.estateUpkeep(s)); assert.ok(G.meUpkeep(s) > 0);
  s.me.things.moth = { w: s.week }; const due = G.meUpkeep(s); assert.equal(due, G.estateUpkeep(s) + G.THING.moth.up);
  s.me.pay = 0; s.base = .025; const had = s.me.cash; G.meWeek(s); assert.equal(had - s.me.cash, due, 'no pay and no interest, so only upkeep moved');
});

test('a hotel is empty from the day its ground is broken', () => {
  const s = ready({ seed: 3, cash: 5e8 }); let h = null; for (let i = 0; i < 5 && !h; i++) h = G.build(s, 'you', 0, i, 1, 'Test House');
  assert.ok(h); assert.equal(h.occ, 0); assert.equal(h.work.k, 'build');
});
