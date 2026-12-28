import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const setup = () => {
  const s = ready({ week: 300, cash: 100e6 });
  s.co.mer.cash = 60e6; s.co.mer.debt = 0; s.co.cro.debt = 1e6; s.co.cro.cash = 2e6;
  s.rivalDeals.pending = { buyer: 'mer', target: 'cro', pct: 1.25, at: s.week + 6 };
  return s;
};
test('a rival bid waits six weeks, then assets and debts follow the buyer and holders get paid once', () => {
  const s = setup(), y = 'CRWN', shares = G.sharesOf(s, y);
  s.me.port[y] = { n: shares * .1, cost: 1 }; s.fund.port[y] = { n: shares * .05, cost: 1 };
  s.bond.held.cro = { f: 1e5, c: 9e4 };
  const count = G.mine(s, 'cro').length, hotels = G.mine(s, 'mer').length;
  const me = s.me.cash, co = s.co.you.cash, q = G.rivalDealPlan(s, 'mer', 'cro', 1.25);
  assert.ok(q); const seed = s.seed;
  for (let i = 0; i < 6; i++) { G.rivalDealsWeek(s); assert.ok(!s.co.cro.gone); s.week++; }
  G.rivalDealsWeek(s);
  assert.equal(s.co.cro.gone, 'merged'); assert.equal(s.co.cro.mergedInto, 'mer');
  assert.equal(G.mine(s, 'mer').length, hotels + count); assert.equal(G.mine(s, 'cro').length, 0);
  assert.equal(s.co.mer.cash, q.cash); assert.equal(s.co.mer.debt, q.debt);
  assert.ok(Math.abs(s.me.cash - me - (q.price * .1 - Math.round((q.price * .1 - 1) * .15))) < 2);
  assert.ok(Math.abs(s.co.you.cash - co - q.price * .05) < 2);
  assert.equal(s.me.port[y], undefined); assert.equal(s.fund.port[y], undefined);
  assert.equal(s.bond.held.cro, undefined); assert.deepEqual(s.bond.held.mer, { f: 1e5, c: 9e4 });
  assert.equal(s.rivalDeals.count, 1); assert.equal(s.rivalDeals.pending, null); assert.equal(s.seed, seed);
  const before = s.co.you.cash; G.rivalDealsWeek(s); assert.equal(s.co.you.cash, before);
  assert.equal(G.takeover(s, 'cro', 1.6).ok, 0);
});
test('the CEO can beat an announced rival bid before closing', () => {
  const s = setup(); assert.equal(G.groupNeed(s, 'cro') >= 1.25, true); assert.ok(G.takeover(s, 'cro', 1.6).ok);
  G.rivalDealsWeek(s); assert.equal(s.co.cro.gone, 'bought'); assert.equal(s.rivalDeals.count, 0); assert.equal(s.rivalDeals.pending, null);
});
test('neither player-controlled groups nor underfunded bidders can complete a deal', () => {
  const s = setup(); s.co.mer.cash = 0; s.co.mer.debt = G.port(s, 'mer'); assert.equal(G.rivalDealPlan(s, 'mer', 'cro', 1.25), null);
  s.co.mer.cash = 60e6; s.co.mer.debt = 0; s.me.port.CRWN = { n: G.sharesOf(s, 'CRWN') * .6, cost: 1 }; assert.equal(G.rivalDealPlan(s, 'mer', 'cro', 1.25), null);
});
test('old saves start a fresh deal clock; a valid announcement survives reloading', () => {
  const s = setup(), c = structuredClone(s); delete c.rivalDeals;
  const old = G.migrate(c); assert.equal(old.rivalDeals.pending, null);
  assert.deepEqual(G.migrate(structuredClone(s)).rivalDeals, s.rivalDeals);
  assert.equal(G.rivalStaffFactor({ week: 208 }), 1 + 208 * .0021);
  assert.equal(G.rivalStaffFactor({ week: 1040 }), 1);
});
test('either rival can be the buyer, and the last active group cannot be bought by another rival', () => {
  const s = setup(); s.co.cro.cash = 60e6; s.co.mer.cash = 1e6;
  const p = G.rivalDealPlan(s, 'cro', 'mer', 1.15); assert.ok(p);
  assert.ok(G.rivalDealClose(s, p)); assert.deepEqual(G.activeRivals(s), ['cro']);
  assert.equal(G.rivalDealPlan(s, 'cro', 'mer', 1.15), null);
});
test('announcements are generated from their own seeded dice and published in the newspaper', () => {
  const s = setup(); s.rivalDeals.pending = null;
  const seed = s.seed;
  for (let i = 0; i < 500 && !s.rivalDeals.pending; i++) { s.week++; G.rivalDealsWeek(s); }
  const p = s.rivalDeals.pending; assert.ok(p); assert.equal(p.at, s.week + 6); assert.equal(s.seed, seed);
  const story = G.story(s, s.feed[0]); assert.match(story.head, /bids for/); assert.match(story.sub, /6 weeks/);
});
test('even a cheap takeover stays on the CEO desk', () => {
  const s = setup(); s.hq.lv = 3; G.newExecs(s);
  assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === 'cio')));
  const x = s.hq.exec.cio; x.lim = 6; x.on.rivals = 1; s.hq.big = 5e8;
  assert.ok(G.sizeOf(s, x, 'rival', ['cro']) < G.soloMax(s, x));
  assert.equal(G.bring(s, x, 'rival', 'cro'), 'asked');
  assert.ok(G.askOf(s, 'cio')); G.asksWeek(s); assert.ok(G.askOf(s, 'cio'));
  assert.ok(!s.co.cro.gone); assert.ok(G.sayYes(s, 'cio')); assert.equal(s.co.cro.gone, 'bought');
});
test('the four-rival game has a small first target, two middle targets and a major rival', () => {
  const s = ready({ rivals: 4, week: 1, hotels: 1 });
  const targets = G.activeRivals(s).map(o => [G.rivalTier(s, o), G.group(s, o).eq]).sort((a, b) => a[1] - b[1]);
  assert.deepEqual(targets.map(x => x[0]), ['First target', 'Mid-game target', 'Mid-game target', 'Major rival']);
  assert.ok(targets[0][1] * 2 < targets[3][1]); assert.ok(targets[0][1] < 1e7);
});
test('a delisted rival cannot leave a hostile vote or stale share call waiting', () => {
  const s = setup(); s.raid.foe = { o: 'cro', pct: .2, at: s.week - 10, end: s.week, called: 1, pill: 0, friend: 0 };
  s.ev = { i: G.EVI(G.EVRAID.vote) }; assert.ok(G.rivalDealClose(s, s.rivalDeals.pending));
  assert.equal(s.raid.foe, null); assert.equal(s.ev, null);
});
