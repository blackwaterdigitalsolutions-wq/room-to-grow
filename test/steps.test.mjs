// The four small steps between the first amenity and the second hotel (#345): when they show, when they stop, and that they change nothing else.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), [ADS, AMEN, SAVE, STARS] = G.STEPGOALS;
// a Story game with the first amenity in and one hotel, which is where the steps start
const wait = (o = {}) => { const s = ready({ hotels: 1, week: 16, cash: 9e4, doneAll: false, ...o }); s.mode = 'story'; s.heard = 0; s.done = [0, 1, 2]; const h = G.mine(s)[0]; h.am = ['bfast']; h.ads = 0; delete h.promo; delete h.plaque; return s; };
test('the steps sit at the end of the goals, pay nothing and belong to no chapter', () => {
  assert.deepEqual(G.STEPGOALS, [30, 31, 32, 33]); assert.equal(G.MAINGOALS, 30);
  for (const i of G.STEPGOALS) { assert.equal(G.GO[i].r, 0); assert.ok(!G.PARTS.some(p => p.g.includes(i))); assert.ok(G.goalHint(wait(), i)); }
});
test('the card shows each step in turn, then the second hotel', () => {
  const s = wait(), h = G.mine(s)[0]; assert.equal(G.nextGoal(s), ADS);
  assert.ok(G.setPromo(s, h, 'board', 1)); G.checkGoals(s); assert.ok(s.done.includes(ADS)); assert.equal(G.nextGoal(s), AMEN);
  h.am.push('gym'); G.checkGoals(s); assert.equal(G.nextGoal(s), SAVE);
  s.co.you.cash = 149999; G.checkGoals(s); assert.equal(G.nextGoal(s), SAVE); s.co.you.cash = 15e4; G.checkGoals(s); assert.equal(s.co.you.cash, 15e4, 'no reward'); assert.equal(G.nextGoal(s), STARS);
  s.co.you.cash = 0; assert.equal(G.nextGoal(s), STARS, 'spending it does not undo the step');
  G.critVisit(s, h); G.checkGoals(s); assert.equal(G.nextGoal(s), 3); assert.equal(G.partOf(s), 0); assert.equal(G.mainDone(s), 3);
});
test('the card moves on from a campaign or an amenity you would rather not buy', () => { const s = wait(); s.week = 25; assert.equal(G.nextGoal(s), ADS); s.week = 26; assert.equal(G.nextGoal(s), AMEN); s.week = 36; assert.equal(G.nextGoal(s), SAVE); G.setPromo(s, G.mine(s)[0], 'radio', 1); G.checkGoals(s); assert.ok(s.done.includes(ADS), 'it still counts later'); });
test('a second hotel ends the chapter at once and the steps fall away', () => {
  const s = wait(); const x = s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0); x.o = 'you'; s.co.you.cash = 1e6; G.checkGoals(s);
  assert.equal(G.partOf(s), 1); assert.ok(G.STEPGOALS.every(i => !s.done.includes(i))); assert.equal(G.nextGoal(s), G.PARTS[1].g[0]);
  x.o = 'ind'; G.checkGoals(s); assert.ok(!G.stepsOn(s), 'selling it does not bring them back');
});
test('they wait for the first amenity, and older and Tycoon games never see them', () => {
  const s = wait(); s.done = [0, 1]; G.mine(s)[0].am = []; s.co.you.cash = 1e6; G.checkGoals(s); assert.deepEqual(s.done, [0, 1]); assert.equal(G.nextGoal(s), 2);
  for (const mode of ['classic', 'tycoon']) { const t = wait({ cash: 1e6 }); t.mode = mode; G.checkGoals(t); assert.ok(G.STEPGOALS.every(i => !t.done.includes(i))); assert.ok(!G.STEPGOALS.includes(G.nextGoal(t))); }
});
test('a save from before the steps loads and picks them up where it is', () => { const old = copy(wait()), s = G.migrate(copy(old)); assert.deepEqual(s.done, old.done); assert.equal(G.nextGoal(s), ADS); G.checkGoals(s); assert.deepEqual(s.done, [0, 1, 2]); });
test('the critic hint says what a visit today would find, and looking changes nothing', () => {
  const s = wait(), h = G.mine(s)[0], was = JSON.stringify(s), r = G.critNow(s, h); assert.match(G.goalHint(s, STARS), new RegExp(`score ${r.sum} of 100`)); assert.ok(G.GO[STARS].p(s) < 1); assert.equal(JSON.stringify(s), was);
  h.insp = { at: 40, said: 1 }; assert.match(G.goalHint(s, STARS), /due any week/);
  for (const n of [1, 3, 5]) { h.plaque = { n }; assert.match(G.GO[STARS].w(s), /^".+"$/); }
});
test('the saving hint names the hotel that takes the least cash', () => { const s = wait(), f = G.nearPick(s); assert.ok(f.h.o === 'ind' && G.cityOf(f.h) === 0); assert.equal(f.cash, G.plan(s, f.h, G.openingAsk(s, f.h), {}, 1).cash); const actual = G.secondHotelPlan(s); assert.equal(actual.cash, G.plan(s, actual.h, G.openingAsk(s, actual.h), {}, 1).cash); assert.ok(G.goalHint(s, SAVE).includes(actual.h.name)); for (const h of s.hotels) if (h.o === 'ind') h.cool = 9; assert.equal(G.nearPick(s), null); assert.ok(G.goalHint(s, SAVE)); });
test('the hint follows the builders, and the page lists steps apart from side goals', () => {
  const s = wait(); G.mine(s)[0].work = { k: 'amen', w: 2, a: 'gym' }; assert.match(G.goalHint(s, AMEN), /2 weeks left/);
  const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8'); assert.match(ui, /!GO\[i\]\.step && !S\.done\.includes\(i\)/);
});
