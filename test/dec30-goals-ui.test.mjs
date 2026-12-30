// Rules behind the second batch of rtg-183 fixes: the marketing goal waits for a campaign worth running (#731), and the offer you were building is saved with the talks (#733).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), ADS = G.STEPGOALS[0];
const wait = () => { const s = ready({ hotels: 1, week: 16, cash: 9e4, doneAll: false }); s.mode = 'story'; s.heard = 0; s.done = [0, 1, 2]; const h = G.mine(s)[0]; h.am = ['bfast']; h.ads = 0; delete h.promo; delete h.plaque; return s; };
test('the marketing goal shows only while a campaign would bring in more than it costs, and names it', () => {
  const s = wait(), h = G.mine(s)[0], was = JSON.stringify(s), a = G.adPick(s); assert.ok(a && a.net > 0); assert.ok(JSON.stringify(s) === was, 'looking changes nothing'); assert.equal(Math.round(G.promoPlan(s, a.h, a.k, a.l).net), Math.round(a.net)); 
  assert.equal(G.nextGoal(s), ADS); assert.ok(G.goalHint(s, ADS).includes(h.name)); assert.match(G.goalHint(s, ADS), /more than it costs/);
  h.rate = 20; assert.equal(G.adPick(s), null, 'full at a low rate, so nothing pays'); assert.equal(G.nextGoal(s), G.STEPGOALS[1]); assert.match(G.goalHint(s, ADS), /Wait until more rooms stand empty/);
});
test('the offer you were building is kept in the save, and a broken one is dropped', () => {
  const s = ready({ hotels: 1, week: 31 }), h = s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0 && !h.work); h.cool = 0; assert.ok(G.talkOpen(s, h));
  assert.equal(G.migrate(copy(s)).talk.deal, undefined, 'a save from before it loads as it was');
  s.talk.deal = { pct: 98, fin: .5, terms: { name: true, carry: false } }; const t = G.migrate(copy(s)); assert.deepEqual(copy(t.talk.deal), { pct: 98, fin: .5, terms: { name: true } });
  for (const bad of ['x', { pct: '"><b>', fin: 1, terms: {} }, { pct: 98, fin: 9, terms: {} }, { pct: 98, fin: 1 }]) { s.talk.deal = bad; assert.equal(G.migrate(copy(s)).talk.deal, undefined); }
});
test('hiring and training have a sound of their own', () => { const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8'), snd = readFileSync(new URL('../public/js/sound.js', import.meta.url), 'utf8'); assert.match(ui, /up: \(\) => SND\.play\('up'\)/); assert.match(snd, /\n    up\(\) \{/); });
