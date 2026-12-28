// Figures that reconcile and choices that say what they do, from the build 12 testers (#524, #525, #533, #535)
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import vm from 'node:vm';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), call = (s, t, x) => { s.ev = { i: G.EVI(t), h: G.mine(s)[0].id, ...x && { x } }; return s; };
test('the parts of one thing always add up to 100', () => {
  for (const a of [[.56, .22, .225], [1, 1, 1], [.335, .335, .33], [5, 0, 0], [.1, .2, .7]]) { const p = G.wholePcts(a); assert.equal(p.reduce((x, y) => x + y), 100, a.join()); p.forEach((v, i) => assert.ok(Math.abs(v - a[i] / a.reduce((x, y) => x + y) * 100) < 1)); }
  assert.deepEqual(G.wholePcts([0, 0]), [0, 0]);
});
test('the refresh goal climbs while the builders are in, and is done only when the work is', () => {
  const s = ready({ week: 5, hotels: 1, cond: 44 }), h = G.mine(s)[0], goal = G.GO[0], start = goal.p(s); assert.ok(Math.abs(start - 44 / 85) < 1e-9);
  assert.ok(G.doWork(s, h, 'refresh')); let last = goal.p(s); assert.equal(last, start);
  while (h.work.w > 1) { h.work.w--; h.cond -= .5; const now = goal.p(s); assert.ok(now > last && now < 1, `${last} then ${now}`); last = now; }
  h.work = null; h.cond = 94; assert.ok(goal.p(s) >= 1);
});
test('the saving hint asks for the same cash as the listing', () => {
  const s = ready({ week: 20, hotels: 1, cash: 1e5 }), f = G.nearPick(s); assert.equal(f.cash, G.plan(s, f.h, G.openingAsk(s, f.h), {}, 1).cash);
});
test('a falling bank value says where it is going and why', () => {
  const s = ready({ week: 40, hotels: 1 }), h = G.mine(s)[0]; h.val = G.target(h, s) * 1.5; assert.match(G.valueWhy(s, h), /on its way down toward about \$.*last 13 weeks of profit/);
  h.val = G.target(h, s); assert.doesNotMatch(G.valueWhy(s, h), /on its way/);
});
test('every choice says what it does, without touching the game or giving the dice away', () => {
  const s = call(ready({ week: 60, hotels: 3 }), 'Housekeeping wants a raise'), was = JSON.stringify(s);
  assert.match(G.evEffect(s, 0), /^Reputation \+3 at every hotel; pay \+\$[\d,]+ a week from now on$/); assert.equal(G.evEffect(s, 1), 'Reputation -8 at every hotel'); assert.equal(JSON.stringify(s), was);
  const gamble = call(ready({ week: 60, hotels: 1 }), 'The power is out'), says = G.evEffect(gamble, 1); assert.equal(says, 'Reputation +4 or -5. It could go either way');
  for (const seed of [1, 17, 293]) { gamble.seed = seed; assert.equal(G.evEffect(gamble, 1), says, 'the same words for every seed'); }
  assert.equal(G.evEffect(call(ready({ week: 60, hotels: 1 }), 'Film crew in town'), 1), 'Nothing changes');
});
test('what a certain choice says is what happens', () => {
  for (const [t, i] of [['A guest has a complaint', 0], ['A guest has a complaint', 1], ['Film crew in town', 0], ['A school trip', 2]]) {
    const s = call(ready({ week: 60, hotels: 1, cond: 60, rep: 55 }), t), says = G.evEffect(s, i), r = copy(s); G.resolve(r, i);
    const a = G.mine(s)[0], b = G.mine(r)[0], rep = says.match(/reputation ([+-]\d+)/i), cond = says.match(/condition ([+-]\d+)/i); assert.equal(rep ? +rep[1] : 0, b.rep - a.rep, `${t}: ${says}`); assert.equal(cond ? +cond[1] : 0, b.cond - a.cond, `${t}: ${says}`);
  }
});
test('music starts on the first tap of an iPhone, which counts only when the finger lifts', () => {
  const on = {}; let state = 'suspended', allowed = false, ticks = 0; const node = () => ({ gain: { value: 0 }, connect() { } });
  class AudioContext { constructor() { this.currentTime = 0; this.destination = {}; } get state() { return state; } createGain() { return node(); } resume() { if (allowed) state = 'running'; return Promise.resolve(); } }
  vm.runInNewContext(readFileSync(new URL('../public/js/sound.js', import.meta.url), 'utf8'), { AudioContext, setInterval: () => ++ticks, clearInterval() { }, document: { hidden: false, addEventListener: (e, f) => { on[e] = f; } } });
  on.pointerdown(); assert.equal(state, 'suspended'); allowed = true; on.touchend(); assert.equal(state, 'running'); assert.equal(ticks, 1, 'one loop, not two');
  state = 'interrupted'; on.click(); assert.equal(state, 'running', 'and again after a phone call');
});
