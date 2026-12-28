import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), rich = (seed = 3, cash = 1e8) => { const s = G.newGame(seed); s.me.cash = cash; return s; }, own = (s, ...k) => { for (const x of k) s.me.things[x] = { w: s.week }; return s; }, near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
test('renovating costs what it says, takes time, and lifts value, rent and fame', () => {
  for (const k of ['loft', 'cottage', 'house', 'chalet', 'pent', 'isle']) { const s = own(rich(), k); for (let up = 0; up < 2; up++) { const c = G.renoCost(s, k), cash = s.me.cash, rent = G.homeRent(s, k), fame = G.fameOf(s), w = G.meWorth(s); assert.ok(G.renovate(s, k)); near(s.me.cash, cash - c, 1); assert.ok(G.meWorth(s) < w, 'work never mints money'); assert.equal(G.renovate(s, k), false); assert.equal(G.letHome(s, k), false); for (let i = 0; i < 10; i++) { s.week++; G.meWeek(s); } assert.equal(s.me.things[k].up, up + 1); assert.ok(G.homeRent(s, k) >= rent); assert.ok(G.fameOf(s) > fame); } assert.equal(G.renoCost(s, k), 0); assert.equal(G.renovate(s, k), false); }
  const s = own(rich(3, 10), 'isle'); assert.equal(G.renovate(s, 'isle'), false); assert.equal(G.renovate(s, 'gt'), false); assert.equal(G.letHome(own(s, 'gt'), 'gt'), false);
});
test('rent arrives each week, and moving back costs four weeks of it', () => {
  const a = own(rich(), 'house'), b = own(rich(), 'house'); G.letHome(a, 'house'); for (const s of [a, b]) G.meWeek(s); near(a.me.cash - b.me.cash, G.homeRent(a, 'house') * .7, 5); const c = a.me.cash; assert.ok(G.moveBack(a, 'house')); near(a.me.cash, c - 4 * G.homeRent(a, 'house'), 1); assert.equal(G.moveBack(a, 'house'), false);
});
test('the club has choices that lock for the season, and the results follow from them', () => {
  const s = own(rich(), 'team'); s.week = 5; assert.ok(G.setClub(s, 'coach', 1)); assert.ok(G.setClub(s, 'squad', 2)); s.week = 20; assert.equal(G.setClub(s, 'squad', 0), false); assert.ok(G.setClub(s, 'tix', 0)); assert.equal(G.setClub(s, 'coach', 9), false); assert.equal(G.setClub(s, 'nope', 0), false); assert.equal(G.setClub(rich(), 'tix', 0), false);
  const wins = squad => { let w = 0; for (let i = 0; i < 40; i++) { const s = own(rich(i * 97 + 5), 'team'); s.me.club.squad = squad; for (let j = 0; j < 45; j++) { s.week++; G.meWeek(s); } w += s.me.club.last[0]; } return w / 40; }; const r = [0, 1, 2].map(wins); assert.ok(r[0] < r[1] - 1 && r[1] < r[2] - 1, r.join());
  assert.ok(G.growPark(s)); assert.equal(G.growPark(s), false); for (let i = 0; i < 12; i++) { s.week++; G.meWeek(s); } assert.equal(s.me.club.park, 1); G.sellThing(s, 'team'); assert.equal(s.me.club.park, 0);
});
test('a club nobody touches starts with the old odds, ticket money and hotel boost', () => { const s = own(rich(), 'team'); assert.equal(G.clubOdds(s), .53); assert.equal(G.clubGate(s, true), 9e4); assert.equal(G.clubGate(s, false), 25e3); assert.equal(G.clubDraw(s), .04); });
test('gifts are given once per city, never come back, and lift that city only', () => {
  const s = rich(); assert.ok(G.give2(s, 0, 'library')); assert.equal(s.me.cash, 1e8 - G.GIFTS.library.c); assert.equal(G.give2(s, 0, 'library'), false); assert.equal(G.give2(s, 1, 'library'), false, 'no office there yet'); assert.equal(G.give2(s, 0, 'toString'), false); assert.equal(G.giftRep(s, 0), 1.5); assert.equal(G.giftRep(s, 1), 0); assert.equal(G.giftFame(s), 5); assert.equal(G.giftName(s, 'library'), 'Innkeeper Library'); G.setFounder(s, { n: 'Nora Marsh' }); assert.equal(G.giftName(s, 'wing'), 'Marsh Hospital Wing');
  const a = G.newGame(8), b = G.newGame(8); b.me.gifts = ['0wing']; for (let i = 0; i < 30; i++) for (const x of [a, b]) { x.ev = null; G.step(x); } assert.ok(b.hotels[0].rep > a.hotels[0].rep);
});
test('older and broken saves are repaired', () => {
  const o = copy(own(G.newGame(4), 'team', 'loft')); delete o.me.club; delete o.me.gifts; const s = G.migrate(o); assert.equal(s.me.club.squad, 1); assert.deepEqual(s.me.gifts, []);
  const h = G.migrate({ ...o, me: { ...o.me, club: { coach: 'x', squad: -1, tix: 1.5, fans: null, young: 99, last: ['<b>', 2] }, gifts: ['0library', '0library', '99wing', '0constructor', 5], things: { loft: { w: 1, up: 77, work: -3, let: 'yes', add: 1e99 } } } }); assert.deepEqual([h.me.club.coach, h.me.club.squad, h.me.club.tix, h.me.club.fans, h.me.club.young, h.me.club.last], [0, 1, 1, 50, 0, null]); assert.deepEqual(h.me.gifts, ['0library']); assert.deepEqual(h.me.things.loft, { w: 1, up: 0, work: 0, let: 1, add: G.THING.loft.c }); assert.ok(Number.isFinite(G.stake(h)));
});
test('the ball club costs what a real one does, and is bought a share at a time', () => {
  const s = rich(6, 6e7), cash = s.me.cash, p = G.clubPrice(s); near(G.clubWorth(s), 1e9, 2e6); near(p, 5e7, 2e5); assert.ok(G.buyThing(s, 'team')); assert.equal(s.me.cash, cash - p); assert.equal(G.clubOwn(s), .05); assert.equal(G.buyThing(s, 'team'), false, 'not enough left for more');
  const fair = copy(s); fair.me.things.team.own = .032; near(G.clubYear(s) / G.clubYear(fair), .05 / .032, .01); // the money follows the share
  s.me.cash = 2e9; const y = G.clubYear(s); assert.ok(G.buyThing(s, 'team')); near(G.clubYear(s), y * 2, 5); while (G.buyThing(s, 'team')); assert.equal(G.clubOwn(s), 1); assert.equal(G.buyThing(s, 'team'), false);
  // a new stand is in the price, so a small owner cannot build it cheaply and then buy the rest for less than it is worth
  const a = rich(7, 2e9); G.buyThing(a, 'team'); const w = G.clubPrice(a); assert.ok(G.growPark(a)); assert.ok(G.clubPrice(a) > w * 1.05); const t = G.meWorth(a); G.buyThing(a, 'team'); assert.ok(G.meWorth(a) < t); G.sellThing(a, 'team'); assert.equal(G.clubOwn(a), 0); assert.equal(a.me.club.park, 0);
});
test('a club bought at the old price stays yours, worth at least as much, with the same money', () => {
  const o = copy(own(rich(9), 'team')); o.week = 110; o.me.things.team = { w: 60, add: 2e6 }; o.me.club.park = 1; const s = G.migrate(o), old = (32e6 * 1.04 ** (50 / 52) + 2e6) * .94; assert.equal(G.clubOwn(s), .032); assert.ok(G.thingVal(s, 'team') >= old); assert.equal(G.parkCost(s), 6e6); assert.equal(G.migrate(copy(s)).me.things.team.own, .032);
  for (const bad of [-1, 'x', null, 0]) { const b = copy(s); b.me.things.team.own = bad; assert.equal(G.clubOwn(G.migrate(b)), .032); } const b = copy(s); b.me.things.team.own = 7; assert.equal(G.clubOwn(G.migrate(b)), 1);
});
test('looking at a coach, a squad or a ticket price changes nothing, and shows what the rules would do', () => {
  const s = own(rich(5, 2e9), 'team'); const was = JSON.stringify(s); for (const k of ['coach', 'squad', 'tix']) { const v = G.clubView(s, k); assert.equal(v.length, 3); assert.ok(v.every(x => Number.isFinite(x.year) && x.fans >= 5 && x.fans <= 100 && x.wins > 0)); } assert.equal(JSON.stringify(s), was);
  assert.ok(G.clubView(s, 'squad')[2].wins > G.clubView(s, 'squad')[0].wins); assert.ok(G.clubView(s, 'tix')[2].fans < G.clubView(s, 'tix')[0].fans);
});

test('club forecast, gates, prizes and actual cash all move with prices (#552)', () => {
  const a = own(rich(), 'team'), b = copy(a); b.infl.p = 1.642;
  near(G.clubYear(b), G.clubYear(a) * 1.642, 2);
  near(G.clubPrize(b), G.clubPrize(a) * 1.642, 2);
  near(G.clubGate(b, true), G.clubGate(a, true) * 1.642, 1);
  for (const won of [true, false, null]) {
    const x = copy(a), y = copy(b), before = x.me.cash;
    G.clubMoney(x, 'team', won); G.clubMoney(y, 'team', won);
    near(y.me.cash - before, (x.me.cash - before) * 1.642, 1);
  }
});
