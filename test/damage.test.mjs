// Saves can come from anybody (#311). A part that makes no sense goes back to its default and the game plays on. A save the game wrote itself is never touched.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), base = ready({ seed: 5, week: 170, hotels: 6, away: 2, mgrs: true, cash: 5e6 }); Object.assign(base, { ev: null, report: null, over: null });
const evil = ['x', -1, 1.5, 1e308, null, [], {}, ['x', 99, -1, null], '__proto__'];
const play = (s, what) => { for (let i = 0; i < 6; i++) { s.report = null; if (s.ev) G.resolve(s, 0); s.over = null; G.step(s); const r = bad(s); assert.ok(!r, `${what}: ${r}`); } };
for (const [name, paths] of [
  ['the market, the books and the economy', ['econ', 'econ.k', 'econ.v', 'mkt', 'mkt.q', 'mkt.q.TOWN', 'mkt.q.BOND', 'bk', 'bk.q', 'bk.cur.rev', 'bk.cur.start', 'qtr', 'qtr.net', 'qtr.riv', 'nw']],
  ['the company and its rivals', ['co.mer', 'co.mer.cash', 'co.cro.debt', 'co.pik', 'pub', 'pub.on', 'hq.w', 'hq.pool', 'hq.floors', 'emp.aim', 'emp.due', 'wage', 'ch', 'nid']],
  ['people, offers and your own life', ['me.glow', 'me.pay', 'me.fame', 'gms', 'pool', 'care', 'vc', 'vc.offers', 'bids', 'notes', 'walt', 'ev', 'boost', 'bw']],
  ['a hotel', ['hotels.0.gm', 'hotels.0.hist', 'hotels.0.past', 'hotels.0.cool', 'hotels.0.war', 'hotels.0.staff', 'hotels.9.hist', 'hotels.9.rep']]]) test(`broken on purpose: ${name}`, () => {
  for (const p of paths) for (const e of evil) { const s = copy(base), ks = p.split('.'); let o = s; for (const k of ks.slice(0, -1)) o = o[k]; o[ks.at(-1)] = copy(e); play(G.migrate(s), `${p} = ${JSON.stringify(e)}`); }
});
test('an ordinary save is left alone, down to the last key', () => {
  const late = ready({ seed: 9, week: 260, hotels: 9, away: 3, mgrs: true, cash: 4e7 }); G.moveHq(late, 'own'); for (let i = 0; i < 60; i++) { late.ev = late.report = late.over = null; G.step(late); } late.me.cash = 9e6; for (let i = 0; i < 20; i++) { late.ev = late.report = late.over = null; G.step(late); if (late.vc.offers[0]) G.backVc(late, late.vc.offers[0].id); }
  assert.ok(late.hq.lv > 0); for (const s of [base, late, G.newGame(4, 'hard', 'mess', 4, 'story'), G.newGame(8, 'easy', 'snow', 2, 'classic'), G.newGame(8, 'normal', 'starlite', 3, 'tycoon', 9, 'tight')]) { const a = copy(s), b = copy(s); G.mendSave(b); assert.deepEqual(b, a); }
});
// #557
test('a save without its net worth history plays on, at any size', () => {
  for (const from of [base, G.newGame(4)]) for (const nw of [undefined, null, []]) { const s = copy(from); if (nw === undefined) delete s.nw; else s.nw = nw; const g = G.migrate(s); assert.deepEqual(g.nw, []); assert.ok(Number.isFinite(G.listMult(g))); play(g, 'nw'); assert.ok(g.nw.length); }
});
