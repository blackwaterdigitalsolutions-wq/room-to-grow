// The three laws a player may break: what following costs, what an inspector does, and going back to the law.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), near = (a, b, d = 1) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
const base = ready({ seed: 41, week: 170, hotels: 4, away: 1, cash: 4e7, cond: 80, rep: 60 });
// four hotels in two cities, with all three laws in force
const land = () => { const s = copy(base); s.hall.on = 1; for (const h of s.hall.c) Object.assign(h, { st: 60, vote: null, race: null, laws: [], next: 1e6, elect: 1e6 }); s.code.on = 100; s.code.big = 1; s.code.next = 1e6; for (const k of G.CODEKEYS) s.code.l[k] = 120; return s; };
const here = (s, c = 0) => G.mine(s).filter(h => G.cityOf(h) === c), all = (s, v) => G.CODEKEYS.forEach(k => G.setCode(s, null, k, v));
const answer = (s, i) => { G.resolve(s, i); };

test('small companies are left alone, and letters come one at a time with weeks of notice', () => {
  const s = copy(base); s.hall.on = 0; G.codeWeek(s); assert.equal(s.code.on, 0); assert.equal(G.OPEN.laws(s), false);
  s.hall.on = 1; const seen = []; for (let i = 0; i < 100; i++) { s.week++; G.codeWeek(s); if (s.ev) { assert.equal(G.evView(s).t, 'A new law'); seen.push([s.ev.x.k, s.code.l[s.ev.x.k] - s.week]); answer(s, 0); } }
  assert.deepEqual(seen, G.CODEKEYS.map(k => [k, 8])); assert.ok(G.CODEKEYS.every(k => G.codeOn(s, k) && G.obeys(s, 0, k)));
  s.hotels.filter(h => h.o === 'you').slice(2).forEach(h => { h.o = 'ind'; }); G.codeWeek(s); assert.equal(G.codeCost(s, G.mine(s)[0], 50), 0);
});
test('the letter shows the cost, the chance and the fine before you choose', () => {
  const s = land(); s.code.l = {}; s.code.next = 0; G.codeWeek(s); const v = G.evView(s), x = G.codeView(s, null, 'pay'); assert.ok(v.b.includes(G.usd(x.save)) && v.b.includes(`${Math.round(x.year * 100)}%`) && v.b.includes(G.usd(x.fine[1]))); assert.match(v.b, /shuts for a week/); answer(s, 1); assert.equal(G.obeys(s, 1, 'pay'), false);
});
test('following costs money each week, ignoring saves exactly that, and never uses the game\'s own dice', () => {
  const s = land(), h = here(s)[0], a = G.costs(s, h, 100).town; assert.ok(a > 0); near(a, G.CODEKEYS.reduce((n, k) => n + G.codePart(h, k, 100), 0), .01); G.setCode(s, 0, 'fire', 0); near(G.costs(s, h, 100).town, a - G.codePart(h, 'fire', 100), .01);
  const b = land(); all(b, 0); const seed = b.seed; for (let i = 0; i < 50; i++) { b.week++; G.codeWeek(b); } assert.equal(b.seed, seed); assert.ok(b.code.paid > 0);
  const f = land(); for (let i = 0; i < 200; i++) { f.week++; G.codeWeek(f); } assert.equal(f.code.paid, 0); assert.deepEqual(f.code.r, {});
});
test('fines climb, standing drops, and the third time the hotel shuts for a week, then two', () => {
  const s = land(), h = here(s)[0], fines = [], st = [s.hall.c[0].st]; all(s, 0);
  for (let i = 0; i < 4; i++) { const c = s.co.you.cash, f = G.codeFine(s, h, 'pay'); G.caught(s, h, 'pay'); near(c - s.co.you.cash, f); fines.push(f); st.push(s.hall.c[0].st); assert.equal(h.work ? h.work.w : 0, [0, 0, 1, 2][i]); assert.equal(G.shut(h), i > 1); h.work = null; }
  assert.ok(fines[0] < fines[1] && fines[1] < fines[2] && fines[2] === fines[3], fines.join()); assert.ok(st[1] < st[0] && st[2] - st[1] < st[1] - st[0]); assert.ok(G.codeOdds(s, h) > G.codeOdds(s, here(s, 1)[0]));
});
test('a shut hotel earns nothing for its week and then opens by itself', () => {
  const s = land(), h = here(s)[0]; s.code.r[h.id] = { n: 2, w: s.week }; G.caught(s, h, 'fire'); s.ev = null; G.step(s); assert.equal(h.rev, 0); assert.ok(h.last < 0); assert.equal(h.work, null); assert.match(G.because(s, h, 'staff').out.join(' '), /inspector had shut/); assert.match(s.feed.map(f => f.t).join(' '), new RegExp(`${h.name} is open again`)); s.ev = null; G.step(s); assert.ok(h.rev > 0); assert.ok(!bad(s));
});
test('a warning fades after two quiet years, and a sold hotel takes nothing along', () => {
  const s = land(), h = here(s)[0]; s.code.r[h.id] = { n: 2, w: s.week }; s.week += 104; G.codeWeek(s); assert.equal(G.codeHits(s, h), 1); s.week += 104; G.codeWeek(s); assert.equal(G.codeHits(s, h), 0); s.code.r[h.id] = { n: 2, w: s.week }; h.o = 'ind'; G.codeWeek(s); assert.deepEqual(s.code.r, {});
});
test('each city can differ, one choice can cover them all, and you can go back at any time', () => {
  const s = land(); assert.ok(G.setCode(s, 1, 'waste', 0)); assert.deepEqual([G.obeys(s, 0, 'waste'), G.obeys(s, 1, 'waste'), G.codeMixed(s, 'waste')], [true, false, true]); assert.ok(G.setCode(s, 1, 'waste', 1)); assert.deepEqual(s.code.c, {}); G.setCode(s, 1, 'waste', 0); assert.ok(G.setCode(s, null, 'waste', 0)); assert.deepEqual([s.code.c, G.obeys(s, 7, 'waste')], [{}, false]); assert.equal(G.setCode(s, 0, 'toString', 0), false); assert.equal(G.setCode(s, 0, 'pay', 2), false);
});
test('the operating officer goes back to a law before a hotel is shut, if that job is theirs', () => {
  const s = land(), h = here(s)[0]; s.hq.lv = 2; const x = s.hq.exec.coo = { r: 'coo', k: 6, name: 'Ana Tan', face: 3, pay: 3000, mood: 70, lead: 5, loy: 50, since: 100, on: { legal: 0 }, lim: 1, used: { w: 100, x: 0 }, log: [] };
  all(s, 0); s.code.r[h.id] = { n: 2, w: s.week }; s.code.seed = 5; G.codeWeek(s); assert.equal(G.obeys(s, 0, 'pay'), false); x.on.legal = 1; G.codeWeek(s); assert.ok(G.CODEKEYS.every(k => G.obeys(s, 0, k) && !G.obeys(s, 1, k))); assert.match(x.log[0].t, /back to following/); assert.equal(G.setCode(s, 0, 'pay', 0), false);
});
test('old and broken saves load', () => {
  const s = land(); delete s.code; const m = G.migrate(copy(s)); assert.deepEqual([m.code.on, m.code.l, m.code.r], [0, {}, {}]); m.ev = null; G.step(m); assert.ok(!bad(m) && m.code.on > 0);
  const h = here(s)[0]; s.code = { seed: 'x', on: 1e9, big: '1', next: {}, l: { pay: '<b>', fire: 100, constructor: 5 }, all: { pay: 7, fire: 0 }, c: { 0: { fire: 1, x: 2 }, 99: { pay: 0 }, 1: null }, r: { [h.id]: { n: 'a', w: 3 }, 9999: { n: 2, w: 3 } }, paid: -5 };
  const q = G.migrate(copy(s)); assert.deepEqual([q.code.l, q.code.all, q.code.c, q.code.r, q.code.paid], [{ fire: 100 }, { pay: 1, fire: 0, waste: 1 }, { 0: { fire: 1 } }, {}, 0]); const t = land(); all(t, 0); G.setCode(t, 0, 'pay', 1); t.code.next = 180; t.code.r[here(t)[0].id] = { n: 2, w: 160 }; assert.deepEqual(G.migrate(copy(t)).code, t.code);
});
