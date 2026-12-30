// What more rooms bring in (#390): the figure is for all your hotels on the street, with the rest of the street answering, so it comes close to what the company really gains.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const two = () => ready({ seed: 3, week: 60, hotels: 2, cash: 6e6, debt: 1e6 }), named = (s, n) => G.mine(s).find(h => h.name === n);
// plays on with and without the job: letters off, the economy held, the best rate at every hotel of yours each week. Counts the year after the rooms are open
const best = (s, h) => { const f = G.fair(h); let b = [h.rate, -Infinity]; for (let x = .5; x < 1.4; x += .05) { const r = Math.round(f * x), v = G.profitAt(s, h, r); if (v > b[1]) b = [r, v]; } h.rate = b[0]; };
const year = s => { let x = 0; for (let i = 0; i < 82; i++) { s.econ.left = 99; s.co.you.cash = Math.max(s.co.you.cash, 3e6); s.ev = s.report = s.over = null; for (const h of G.mine(s)) if (!h.work) best(s, h); G.step(s); if (i >= 30) x += G.mine(s).reduce((a, h) => a + h.last, 0) / 52; } return x; };
for (const [name, rooms] of [['Starlite', 40], ['Cedar Court', 10]]) test(`${rooms} more rooms at ${name}: the promise is close to what all hotels together gain`, () => {
  const s = two(), says = G.workGain(s, named(s, name), 'wing', rooms); let real = 0; const N = 48;
  for (let i = 0; i < N; i++) { const a = two(), b = two(); for (const q of [a, b]) q.seed = 1000 + i * 7919; assert.ok(G.doWork(a, named(a, name), 'wing', rooms)); real += (year(a) - year(b)) / N; }
  assert.ok(Math.abs(says - real) < 1500, `says ${says} a week, the company gains ${Math.round(real)}`); // it was 4,200 and 1,500 out. 48 games leave about 400 of luck in the real figure
});
test('looking changes nothing, with other jobs under way on the street too', () => {
  const s = two(); G.doWork(s, named(s, 'Cedar Court'), 'wing', 10); s.hotels.find(h => h.d === 0 && h.o !== 'you').work = { k: 'upgrade', w: 5, paid: 1e5 }; const was = JSON.stringify(s); for (const n of [10, 20, 40]) assert.ok(Number.isFinite(G.workGain(s, named(s, 'Starlite'), 'wing', n))); assert.equal(JSON.stringify(s), was);
});
test('rooms next door to your own hotel are worth less than next door to somebody else\'s', () => {
  // the same street and the same two hotels, but the second one is yours in one game and not in the other
  const s = two(), t = two(), c = named(t, 'Cedar Court'); c.o = 'ind'; c.mgr = true; const mine = G.workGain(s, named(s, 'Starlite'), 'wing', 40), theirs = G.workGain(t, named(t, 'Starlite'), 'wing', 40); assert.ok(mine < theirs - 500, `${mine} against ${theirs}`);
});
test('rooms already being built on the street count as open', () => {
  const s = two(), h = named(s, 'Cedar Court'), alone = G.streetYear(s, 0); assert.ok(G.fits(h, 'wing', 20)); G.doWork(s, h, 'wing', 20); const during = G.streetYear(s, 0); s.hotels.find(x => x.id === h.id).work = null; h.rooms += 20; h.more = (h.more || 0) + 20; assert.ok(Math.abs(during - G.streetYear(s, 0)) < 1, 'as if the rooms were open'); assert.notEqual(during, alone);
});
