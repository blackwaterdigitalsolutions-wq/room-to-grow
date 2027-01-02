// The two modes: Story opens cities by chapter, Tycoon opens everything and starts anywhere, and older games change in neither way.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { run, bots } from './tools/bots.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), towns = [...Array(15).keys()], story = (seed = 4) => G.newGame(seed, 'normal', 'starlite', 2, 'story'), tycoon = (at = 0, level = 'normal', n = 2, scen = 'starlite') => G.newGame(4, level, scen, n, 'tycoon', at);
test('the chapters open every city but home once, and use each goal once', () => { assert.equal(G.PARTS.length, 5); assert.deepEqual(G.PARTS.flatMap(p => p.o).sort((a, b) => a - b), towns.slice(1)); const g = G.PARTS.flatMap(p => p.g); assert.equal(new Set(g).size, g.length); assert.ok(g.every(i => G.GO[i])); assert.equal(g.at(-1), 10); });
test('story cities stay shut until their chapter is done, whatever you can pay', () => {
  const s = story(); s.co.you.cash = 1e9; assert.equal(G.partOf(s), 0); for (const c of towns.slice(1)) { assert.ok(G.locked(s, c)); assert.equal(G.openCity(s, c), false); } assert.equal(s.co.you.cash, 1e9);
  G.PARTS.forEach((p, k) => { assert.ok(p.o.every(c => G.locked(s, c))); assert.equal(G.nextGoal(s), p.g[0]); s.done.push(...p.g); assert.equal(G.partOf(s), k + 1); for (const c of p.o) { assert.ok(!G.locked(s, c)); assert.ok(G.openCity(s, c), G.CITY[c].n); } }); assert.equal(s.cities.length, 15); assert.ok(towns.every(c => !G.locked(s, c)));
});
test('finishing a later goal early does not skip a chapter', () => { const s = story(); s.done = [...G.PARTS[1].g, ...G.PARTS[4].g]; assert.equal(G.partOf(s), 0); assert.ok(G.locked(s, 13)); s.done.push(...G.PARTS[0].g); assert.equal(G.partOf(s), 2); assert.ok(!G.locked(s, 9)); assert.ok(G.locked(s, 1)); assert.ok(G.locked(s, 13)); });
test('city tiers, letters and office fees match #456 without moving city indices', () => {
  assert.deepEqual(G.PARTS.map(p => p.o), [[3, 4, 5], [9, 6, 7], [8, 11, 10], [2, 1, 12], [13, 14]]);
  for (const p of G.PARTS) for (const c of p.o) assert.ok(p.t.includes(G.CITY[c].n), `${G.CITY[c].n} missing from letter`);
  assert.equal(G.CITY[1].fee, 260e3); assert.equal(G.CITY[9].fee, 120e3); assert.equal(G.CITY[11].fee, 180e3);
  assert.equal(G.CITY[1].n, 'Pine Summit'); assert.equal(G.CITY[9].n, 'Vinehurst'); assert.equal(G.CITY[11].n, 'Old Carrow');
});
test('Walt writes once for each chapter, in order, even when two end together', () => { const s = story(); s.ch = 99; s.walt = [0, 1, 2, 3, 4]; s.done = [...G.PARTS[0].g, ...G.PARTS[1].g]; const got = []; for (let i = 0; i < 30; i++) { s.co.you.cash = 1e6; s.over = null; G.step(s); s.report = null; if (s.ev) { const v = G.evView(s); if (G.PARTS.some(p => p.t === v.b)) got.push(v.b); G.resolve(s, v.c.length - 1); } } assert.deepEqual(got.slice(0, 2), [G.PARTS[0].t, G.PARTS[1].t]); assert.equal(new Set(got).size, got.length); assert.equal(s.heard, got.length); });
test('a rival you buy brings its cities along, even locked ones', () => { const s = story(); s.co.you.cash = 9e8; s.co.cro.cool = 0; const at = [...new Set(G.mine(s, 'cro').map(G.cityOf))]; assert.ok(at.some(c => G.locked(s, c))); assert.ok(G.takeover(s, 'cro', 2).ok); assert.ok(at.every(c => s.cities.includes(c) && !G.locked(s, c))); });
test('story players of every level can reach the last chapter, and nothing breaks', () => { for (const l of ['easy', 'normal', 'hard']) for (let i = 0; i < 2; i++) run('chief', i * 97 + 5, l, 'starlite', 260, s => { assert.ok(!bad(s)); assert.ok(s.cities.every(c => !G.locked(s, c))); assert.ok(s.heard <= G.partOf(s)); }, 2, 'story'); 
  // about nine games in ten get there on Standard (see "The last chapter" in docs/BALANCE.md). Any one seed can miss, so this plays twelve and wants two in three
  const ends = [...Array(12).keys()].map(i => run('chief', i + 1, 'normal', 'starlite', 260, null, 2, 'story').s), there = ends.filter(s => G.partOf(s) === 5); assert.ok(there.length >= 8, `${there.length} of 12 reached the last chapter`); assert.ok(there.every(s => s.cities.length > 2)); });
test('Tycoon starts in any city, on any level, with a small motel you mostly owe for', () => {
  for (const c of towns) for (const l of ['easy', 'normal', 'hard']) { const s = tycoon(c, l, 4), m = G.mine(s), n = G.CITY[c].n; assert.equal(m.length, 1, n); assert.equal(G.cityOf(m[0]), c); assert.deepEqual(s.cities, [c]); assert.equal(m[0].t, 1); assert.ok(m[0].rooms >= 24 && m[0].rooms <= 40); assert.ok(m[0].cond < 50); assert.ok(!bad(s)); assert.ok(G.stake(s) > -1e5 && G.stake(s) < 1.8e6, `${n} ${G.stake(s)}`); assert.equal(s.hotels.filter(h => h.name === 'Starlite').length, c ? 0 : 1); assert.ok(s.hotels.some(h => h.ask && G.cityOf(h) === c), n); assert.equal(new Set(s.hotels.map(h => h.d + '.' + h.slot)).size, s.hotels.length); const o = G.startOf('starlite', l, 'tycoon', c); assert.equal(o.cash, s.co.you.cash); assert.equal(o.name, m[0].name); }
  for (const n of [1, 2, 3, 4]) for (const c of towns) assert.equal(G.foes(tycoon(c, 'normal', n)).length, n);
});
test('Tycoon has every screen and city open, and no goals, letters, bet or finish line', () => {
  const s = tycoon(14); for (const k in G.OPEN) assert.ok(G.OPEN[k](s), k); assert.ok(towns.every(c => !G.locked(s, c))); assert.equal(G.nextGoal(s), -1); assert.ok(s.hall.on);
  for (const [bot, at] of [['chief', 0], ['chief', 9], ['steady', 3]]) run(bot, 11, 'normal', 'starlite', 300, s => { assert.ok(!bad(s)); assert.ok(!['win', 'time'].includes(s.over)); assert.equal(s.done.length, 0); if (s.ev) assert.doesNotMatch(G.evView(s).t, /Uncle Walt|What is it all for/); }, 2, 'tycoon', at);
});
test('The mess and First snow start in Tycoon as they always did', () => { for (const k of ['mess', 'snow']) { const a = G.newGame(4, 'normal', k), b = tycoon(k === 'snow' ? 1 : 0, 'normal', 2, k); assert.equal(b.co.you.debt, a.co.you.debt); assert.equal(b.co.you.cash, a.co.you.cash); assert.deepEqual(G.mine(b).map(h => h.name), G.mine(a).map(h => h.name)); assert.equal(G.nextGoal(b), -1); } });
test('games from before the modes keep their goals and every city, and saves survive a round trip', () => {
  const old = copy(run('steady', 9, 'normal', 'starlite', 70).s), done = [...old.done]; delete old.mode; delete old.heard; const m = G.migrate(old); assert.equal(m.mode, 'classic'); assert.deepEqual(m.done, done); assert.ok(G.nextGoal(m) >= 0); assert.ok(towns.every(c => !G.locked(m, c))); m.co.you.cash = 1e6; assert.ok(G.openCity(m, 14));
  for (const s of [story(), tycoon(7)]) { const b = G.migrate(copy(s)); assert.equal(b.mode, s.mode); assert.equal(G.partOf(b), G.partOf(s)); assert.equal(JSON.stringify(b.hotels), JSON.stringify(s.hotels)); }
  for (const x of ['<img src=x>', 5, null, 'toString']) { const s = story(); s.mode = x; s.heard = 'x'; const b = G.migrate(s); assert.equal(b.mode, 'classic'); assert.equal(b.heard, 0); }
});
test('the same seed gives the same game in both modes', () => { for (const f of [story, () => tycoon(8)]) { const a = f(), b = f(); for (let i = 0; i < 30; i++) for (const s of [a, b]) { s.over = null; G.step(s); s.report = null; if (s.ev) G.resolve(s, 0); } assert.equal(JSON.stringify(a), JSON.stringify(b)); } });
const away = () => { const s = story(); s.done = [...G.PARTS[0].g]; s.grew = 1; s.econ.k = 0; const h = s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0); h.o = 'you'; return s; }, inn = (s, c) => s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === c);
test('chapter 2 lends a free office and backs one hotel out of town, once', () => {
  const s = away(); assert.equal(G.partOf(s), 1); assert.ok(G.farOpen(s)); for (const c of G.PARTS[0].o) { assert.equal(G.officeFee(s, c), 0); assert.equal(G.downOf(s, inn(s, c)), G.FIRST_DOWN); } assert.equal(G.downOf(s, inn(s, 0)), G.DOWN); assert.equal(G.downOf(s), G.DOWN);
  s.co.you.cash = 0; assert.ok(G.openCity(s, 5)); assert.equal(s.co.you.cash, 0); assert.equal(G.officeFee(s, 3), G.CITY[3].fee); assert.equal(G.openCity(s, 3), false);
  s.co.you.cash = 5e6; const h = inn(s, 5), p = G.plan(s, h, 1.4, {}, 1); assert.ok(p.cash >= p.price * G.FIRST_DOWN - 2); assert.equal(p.cash + p.loan + p.carry, p.price); assert.ok(G.offer(s, h, 1.4, 1).ok); assert.ok(!G.farOpen(s)); assert.equal(G.downOf(s, inn(s, 5)), G.DOWN); assert.equal(G.downOf(s, inn(s, 3)), G.DOWN);
  s.done.push(7); G.sell(s, h); assert.ok(!G.farOpen(s), 'selling it does not bring the offer back');
});
test('the bank stops backing it once a boom turns, and no other mode gets the offer', () => {
  const s = away(); for (const [k, d] of [[0, G.FIRST_DOWN], [1, G.FIRST_DOWN], [2, G.DOWN], [3, G.DOWN]]) { s.econ.k = k; assert.equal(G.downOf(s, inn(s, 5)), d); assert.match(G.goalHint(s, 7), /company needs .* including any office fee/); assert.doesNotMatch(G.goalHint(s, 7), /as little as 12%/); }
  for (const mode of ['classic', 'tycoon']) { const t = away(); t.mode = mode; assert.ok(!G.farOpen(t)); assert.equal(G.downOf(t, inn(t, 5)), G.DOWN); assert.equal(G.officeFee(t, 5), G.CITY[5].fee); assert.equal(G.farPick(t), null); }
});
test('the goal card names a real hotel you could go and buy', () => { const s = away(), f = G.farPick(s); assert.ok(f.h.o === 'ind' && G.PARTS[0].o.includes(G.cityOf(f.h))); assert.equal(f.cash, G.plan(s, f.h, G.openingAsk(s, f.h), {}, 1).cash); assert.ok(G.goalHint(s, 7).includes(f.h.name) && G.goalHint(s, 7).includes(G.CITY[G.cityOf(f.h)].n)); });
test('a finished chapter stays finished when its goals change, and goals keep their places', () => {
  const s = story(); s.done = [0, 1, 2, 3, 14, 7, 5, 4, 20, 8, 9]; s.heard = 4; const b = G.migrate(copy(s)); assert.equal(G.partOf(b), 4); assert.ok(!G.locked(b, 2)); assert.equal(G.nextGoal(b), 10);
  assert.deepEqual([28, 29].map(i => G.GO[i].t), ['Fill every post at one hotel', "Put your brand on another owner's hotel"]); assert.equal(G.GO[29].p(s), 0); s.brand = { n: 'Test', str: 90 }; inn(s, 0).flag = { since: 1 }; assert.equal(G.GO[29].p(s), 1);
});

test('Story wealth milestones use capped appraisals while classic keeps its original bet', () => {
  for (const mode of ['story', 'classic']) {
    const s = G.newGame(7, 'normal', 'starlite', 2, mode);
    s.co.you.cash += 5e6 - G.stake(s);
    assert.equal(G.GO[9].p(s) >= 1, mode === 'story');
    s.co.you.cash += 8e6 - G.stake(s);
    assert.equal(G.GO[10].p(s) >= 1, mode === 'story');
    assert.match(G.goalName(s, 10), mode === 'story' ? /\$8/ : /\$10/);
    const done = [0, 1, 2, 3, 14, 7, 5, 4, 20, 8, 29, 9, 10];
    s.done = done; s.heard = 5;
    const loaded = G.migrate(copy(s));
    assert.deepEqual(loaded.done, done);
    assert.equal(G.partOf(loaded), 5);
    assert.equal(G.GO[29].t, "Put your brand on another owner's hotel");
  }
});
test('the goal card says when the work it asked for is under way', () => {
  const s = G.newGame(4), h = G.mine(s)[0]; assert.match(G.goalHint(s, 0), /Improve/); assert.ok(G.doWork(s, h, 'refresh')); assert.match(G.goalHint(s, 0), /under way at Starlite, with 4 weeks left/); h.work.w = 1; assert.match(G.goalHint(s, 0), /1 week left/);
  h.work = null; s.co.you.cash = 1e6; assert.ok(G.doWork(s, h, 'amen', 'bfast')); assert.match(G.goalHint(s, 2), /under way/); assert.doesNotMatch(G.goalHint(s, 0), /under way/);
});
