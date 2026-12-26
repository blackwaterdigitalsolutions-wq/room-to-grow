// The farm store, selling what is left over, better varieties and the farm manager (#279).
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o));
// a company with a farm, at the first week of a season (week 105 is winter)
const firm = (lv = 2, week = 105, hotels = 4) => { const s = ready({ seed: 7922, week, hotels, cash: 5e6 }); s.biz = {}; G.startBiz(s, 'farm'); Object.assign(s.biz.farm, { w: 0, lv, slv: lv }); G.mine(s)[0].am = ['bfast']; return s; }, farm = s => s.biz.farm;
const weeks = (s, n) => { for (let i = 0; i < n; i++) { s.week++; G.ventureWeek(s); } };
test('a farm nobody opens plays exactly as it did', () => {
  for (const lv of [1, 2, 3]) { const s = firm(lv), h = G.mine(s)[0], cash = s.co.you.cash, seed = s.seed; weeks(s, 60); assert.equal(farm(s).st, null); assert.equal(G.farmOff(s, h), lv * .25); assert.equal(s.co.you.cash, cash); assert.equal(s.seed, seed); assert.equal(G.sellWorth(s), 0); }
});
test('opening the store never moves the dice of the rest of the game', () => {
  const play = open => { const s = firm(); if (open) { G.openStore(s); G.setBoss(s); } const seeds = []; for (let i = 0; i < 40; i++) { s.week++; farm(s).next = 'mix'; G.ventureWeek(s); seeds.push(s.seed); } return seeds; }; assert.deepEqual(play(true), play(false));
});
test('an older farm starts with no spare stock, and a mixed crop feeds the hotels as before', () => {
  for (const at of [105, 109, 117]) { const s = firm(2, at), h = G.mine(s)[0]; assert.ok(G.openStore(s)); assert.equal(G.openStore(s), false); assert.ok(G.spareOf(s, farm(s)) < 1e-9); assert.equal(G.farmOff(s, h), .5); for (let i = 0; i < 30; i++) { weeks(s, 1); assert.ok(Math.abs(G.farmOff(s, h) - .5) < 1e-9, `week ${s.week}`); assert.ok(G.spareOf(s, farm(s)) < 1e-9); } }
});
test('hotels eat first, a big harvest leaves spare food, and a poor one runs out', () => {
  const s = firm(); G.openStore(s); farm(s).next = 'mix'; weeks(s, 12); farm(s).next = 'greens'; weeks(s, 1); assert.equal(farm(s).crop, 'greens'); const w = G.spareWeeks(s, farm(s)); assert.ok(w > 2 && w < 9, String(w)); assert.equal(farm(s).fed, 1);
  G.sellSpare(s); assert.ok(G.spareOf(s, farm(s)) < 1e-9); weeks(s, 12); assert.equal(farm(s).fed, 1, 'selling the spare never leaves your own hotels short'); 
  const p = firm(2, 117); G.openStore(p); p.week = 104 + 52; farm(p).st = 0; farm(p).next = 'fruit'; weeks(p, 1); weeks(p, 9); assert.equal(farm(p).fed, 0); assert.equal(G.farmOff(p, G.mine(p)[0]), 0);
});
test('spare food spoils a little each week, and only the spare', () => {
  const s = firm(); G.openStore(s); farm(s).st += 10; const a = G.spareOf(s, farm(s)); weeks(s, 1); assert.ok(Math.abs(G.spareOf(s, farm(s)) - a * .97) < 1e-9); farm(s).gene.hardy = 3; const b = G.spareOf(s, farm(s)); weeks(s, 1); assert.ok(Math.abs(G.spareOf(s, farm(s)) - b * (1 - .03 * .1)) < 1e-9); farm(s).st = 1e6; weeks(s, 1); assert.ok(farm(s).st <= 26 * 2);
});
test('selling pays the price on the card once, and the price stays near its season', () => {
  const s = firm(); G.openStore(s); farm(s).st += 8; const x = G.sellWorth(s), half = G.sellWorth(s, .5), c = s.co.you.cash; assert.ok(Math.abs(half * 2 - x) <= 1); assert.equal(G.sellSpare(s), x); assert.equal(s.co.you.cash, c + x); assert.equal(farm(s).sold, x); assert.equal(G.sellSpare(s), 0); for (const p of [0, -1, 2, NaN]) assert.equal(G.sellSpare(s, p), 0);
  const sum = [0, 0, 0, 0], n = [0, 0, 0, 0]; for (let i = 0; i < 2080; i++) { weeks(s, 1); const q = Math.floor((s.week - 1) % 52 / 13); sum[q] += farm(s).px; n[q]++; } const avg = sum.map((v, i) => v / n[i]); assert.ok(avg[0] > avg[2] + .15, String(avg)); assert.ok(Math.abs(avg.reduce((a, b) => a + b) / 4 - 1) < .06, String(avg));
});
test('varieties take a year each, one at a time, and do what they say', () => {
  const s = firm(), h = G.mine(s)[0]; G.openStore(s); const c = s.co.you.cash; assert.ok(G.startBreed(s, 'yield')); assert.equal(s.co.you.cash, c - 3e4); assert.equal(G.startBreed(s, 'taste'), false); assert.equal(G.startBreed(s, 'toString'), false); weeks(s, 51); assert.equal(farm(s).gene.yield, 0); weeks(s, 1); assert.equal(farm(s).gene.yield, 1); assert.equal(farm(s).breed, null); weeks(s, 13); assert.equal(farm(s).hv, 1.08); assert.ok(G.spareWeeks(s, farm(s)) > .8);
  const rep = G.supplyRep(s, h); farm(s).gene.taste = 2; assert.equal(G.supplyRep(s, h), rep + 1); farm(s).gene.hardy = 3; assert.ok(Math.abs(G.weather(farm(s), 0) + .015) < 1e-9); assert.equal(G.weather(farm(s), 1), .15, 'good weather stays good'); farm(s).gene.yield = 3; assert.equal(G.startBreed(s, 'yield'), false);
});
test('a bigger farm brings its new fields into the store, so hotels never run short for growing', () => {
  const s = firm(1, 105); G.openStore(s); weeks(s, 5); farm(s).lv = 2; for (let i = 0; i < 20; i++) { weeks(s, 1); assert.ok(farm(s).fed > 1 - 1e-9, `week ${s.week}`); assert.ok(G.spareOf(s, farm(s)) < 1e-9); }
});
test('a farm manager plants, sells and breeds, costs pay, and keeps the crop you picked', () => {
  const s = firm(3); G.mine(s).forEach(h => { h.am = ['bfast', 'dine']; }); assert.equal(G.setBoss(s), false, 'there is nothing to run before the store opens'); G.openStore(s); const run = G.bizRun(s); G.setBoss(s); assert.equal(G.bizRun(s), run + G.bossPay(s, farm(s))); weeks(s, 4); assert.ok(farm(s).breed); assert.equal(farm(s).next, 'greens'); weeks(s, 104); assert.ok(farm(s).sold > 0); assert.ok(Object.values(farm(s).gene).some(x => x)); farm(s).next = 'roots'; weeks(s, 1); assert.equal(farm(s).next === 'roots' || farm(s).crop === 'roots', true);
  s.co.you.cash = 1000; farm(s).breed = null; weeks(s, 5); assert.equal(farm(s).breed, null, 'never spends money you need');
});
test('an older save loads, and broken farm data is repaired', () => {
  const o = copy(firm()); for (const k of ['st', 'slv', 'fed', 'px', 'gene', 'breed', 'boss', 'sold', 'die']) delete o.biz.farm[k]; const m = G.migrate(copy(o)); assert.equal(m.biz.farm.st, null); assert.deepEqual(m.biz.farm.gene, { yield: 0, hardy: 0, taste: 0 }); assert.equal(m.biz.farm.boss, 0);
  Object.assign(o.biz.farm, { st: 1e9, fed: 'x', px: -4, gene: { yield: 99, taste: 'a' }, breed: { k: 'constructor', w: 4 }, boss: 1, sold: NaN, die: null }); const b = G.migrate(copy(o)); assert.equal(b.biz.farm.st, 52); assert.equal(b.biz.farm.gene.yield, 3); assert.equal(b.biz.farm.breed, null); assert.equal(b.biz.farm.fed, 1); for (let i = 0; i < 60; i++) { b.ev = null; b.over = null; G.step(b); assert.ok(!bad(b)); }
  const c = firm(); G.openStore(c); G.setBoss(c); c.week += 3; assert.deepEqual(G.migrate(copy(c)).biz.farm, c.biz.farm, 'a good save comes back the same');
});
