// Managers set the staffing level (#645): off until asked, what pays best, never lean, never with money the company does not have.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), base = ready({ seed: 7922, week: 120, hotels: 4, cash: 5e6, mgrs: true });
const firm = (staff, o = {}) => { const s = copy(base); G.mine(s).forEach(h => { h.staff = staff; }); Object.assign(s.co.you, { cash: o.cash ?? 5e6 }); s.fresh = []; return s; };
const month = s => { for (let i = 0; i < 4; i++) { s.week++; G.levelsWeek(s); } }, play = (s, n) => { for (let i = 0; i < n; i++) { G.step(s); s.report = null; s.over = null; if (s.ev) G.resolve(s, 0); } return s; };
const levels = s => G.mine(s).map(h => h.staff);
// a hotel where better staffing pays: a well kept motel
const good = s => { const h = G.mine(s)[0]; Object.assign(h, { cond: 95, rep: 60, staff: 0 }); return h; };
test('off by default, for a new game and for a save from before it, and then nothing is touched', () => {
  assert.equal(G.newGame(3, 'normal', 'starlite', 2).crew.lvl, 0); const old = copy(base); delete old.crew.lvl; const m = G.migrate(old); assert.equal(m.crew.lvl, 0);
  for (const l of [0, 1, 2]) { const s = firm(l); month(s); assert.deepEqual(levels(s), levels(firm(l))); assert.deepEqual(s.fresh, []); } G.setLevels(m, true); assert.equal(G.migrate(copy(m)).crew.lvl, 1); play(m, 5); assert.ok(!bad(m));
});
test('switched on, each manager ends at the level that earns the most, and says what changed and why', () => {
  const s = firm(0); good(s); G.setLevels(s, true); const want = G.mine(s).map(h => { const p = G.levelPlan(s, h); return p ? p.to : h.staff; }); assert.ok(want.some((l, i) => l > levels(s)[i]), 'somebody should hire'); month(s); assert.deepEqual(levels(s), want); assert.match(s.fresh.join(' '), /hired more staff at .*Pay is .* higher, and profit should end up about/); assert.doesNotMatch(s.fresh.join(' '), /NaN|undefined/);
  const n = s.fresh.length; month(s); assert.equal(s.fresh.length, n, 'and then leaves it alone');
});
test('nobody is cut to lean, whatever it would earn', () => { for (const l of [1, 2]) for (const cond of [30, 60, 95]) { const s = firm(l); G.mine(s).forEach(h => { h.cond = cond; h.rep = cond; }); G.setLevels(s, true); month(s); assert.ok(levels(s).every(x => x > 0)); } });
test('only where there is a manager, and not while the hotel is closed', () => { const s = firm(0), h = good(s); G.setLevels(s, true); assert.ok(G.levelPlan(s, h)); h.work = { k: 'upgrade', w: 3 }; assert.equal(G.levelPlan(s, h), null); h.work = null; h.gm = null; assert.equal(G.levelPlan(s, h), null); });
test('tight cash, a missed payment or a loss puts hiring on hold, and cuts still go ahead', () => {
  const s = firm(0), h = good(s); G.setLevels(s, true); const p = G.levelPlan(s, h); assert.ok(!p.wait && p.need >= G.SAFE + p.pay * G.LVLWK);
  s.co.you.cash = p.need - 1; assert.ok(G.levelPlan(s, h).wait); month(s); assert.equal(h.staff, 0); s.co.you.cash = p.need; assert.ok(!G.levelPlan(s, h).wait); s.hold = 4; assert.ok(G.levelPlan(s, h).wait); s.hold = 0; s.late = 1; assert.ok(G.levelPlan(s, h).wait); s.late = 0;
  s.led = { ...s.led, net: -50000, tax: 0 }; assert.equal(G.levelPlan(s, h).need, p.need + 50000 * G.LVLWK); assert.equal(G.levelPlan(s, h, 1000).need, p.need + 51000 * G.LVLWK, 'what other managers took on this week counts too');
  const q = firm(2, { cash: 0 }), c = G.mine(q)[0]; Object.assign(c, { t: 2, rooms: 80, cond: 40, rep: 30 }); G.setLevels(q, true); const cut = G.levelPlan(q, c); assert.ok(cut && cut.to === 1 && !cut.wait, 'saving money needs none');
});
test('asking changes nothing, uses no dice, and two years of it does not go back and forth', () => {
  const s = firm(1), h = good(s); G.setLevels(s, true); const was = JSON.stringify(s); G.levelPlan(s, h); assert.equal(JSON.stringify(s), was); const seed = s.seed, crew = s.crew.seed; month(s); assert.equal(s.seed, seed); assert.equal(s.crew.seed, crew);
  let moves = 0, last = levels(s); for (let i = 0; i < 104; i++) { play(s, 1); const now = levels(s); now.forEach((l, j) => { if (l !== last[j]) moves++; }); last = now; } assert.ok(moves <= 12, `${moves} changes in two years`); assert.ok(!bad(s));
});
