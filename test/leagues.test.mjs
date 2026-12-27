// Twelve clubs in twelve cities, their seasons, and owning one in each sport (#281).
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), near = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`), rich = (o = {}) => { const s = ready({ seed: 11, week: 150, ...o }); s.me.cash = 1e10; G.lgFirst(s); return s; }, weeks = (s, n) => { for (let i = 0; i < n; i++) { s.week++; G.clubWeek(s); } };
test('twelve cities have one club each, four in each sport, and the three smallest cities go without', () => {
  const cs = Object.values(G.CLUBS); assert.equal(cs.length, 12); assert.equal(new Set(cs.map(c => c.c)).size, 12); for (const sp in G.SPORT) { assert.equal(G.LEAGUE[sp].length, 4); assert.equal(G.SPORT[sp].pos.length, 6); }
  const size = c => [0, 1, 2].reduce((a, i) => a + G.D[c * 3 + i].dem, 0), out = G.CITY.map((_, c) => c).filter(c => !cs.some(x => x.c === c)), rest = cs.map(x => size(x.c)); assert.equal(out.length, 3); assert.ok(out.every(c => size(c) < Math.min(...rest)), 'the smallest');
  assert.equal(new Set(cs.map(c => c.s)).size, 12); for (const k in G.CLUBS) assert.equal(G.THING[k].cat, 'team');
});
test('every game has a winner and a loser, everybody plays 27, and somebody takes each title', () => {
  const s = rich({ week: 156 }); for (let i = 0; i < 104; i++) { weeks(s, 1); for (const sp in G.SPORT) { const at = G.seasonAt(s, sp), rs = G.standing(s, sp); assert.equal(rs.reduce((a, r) => a + r.w - r.l, 0), 0); assert.ok(rs.every(r => r.w + r.l === Math.min(27, at + 1)), `${sp} ${at}`); } }
  for (const sp in G.SPORT) assert.equal(G.LEAGUE[sp].reduce((a, k) => a + s.lg.t[k].ti, 0), 2); assert.ok(Object.values(s.lg.t).every(t => t.pl.length === 6)); const names = Object.values(s.lg.t).flatMap(t => t.pl.map(p => p.name)); assert.equal(new Set(names).size, 72);
});
test('one club in each sport, and each lifts hotels in its own city only', () => {
  const s = rich(); assert.ok(G.buyThing(s, 'team')); assert.equal(G.buyThing(s, 'dock'), false, 'one baseball club'); assert.ok(G.buyThing(s, 'owls')); assert.equal(G.buyThing(s, 'sol'), false); assert.ok(G.buyThing(s, 'stag')); assert.deepEqual(G.myClubs(s), ['team', 'owls', 'stag']); assert.equal(G.buyClub(s, 'toString'), false);
  for (let c = 0; c < 15; c++) assert.equal(G.sportPull(s, c) > 0, [0, 1, 3].includes(c), G.CITY[c].n); assert.ok(G.buyThing(s, 'owls')); assert.equal(G.clubOwn(s, 'owls'), .1);
  near(G.clubWorth(s, 'owls') / G.clubWorth(s), 1.4, .001); near(G.clubWorth(s, 'stag') / G.clubWorth(s), .6, .001); const w = G.meWorth(s), cash = s.me.cash, v = G.thingVal(s, 'owls'); assert.ok(G.sellThing(s, 'owls')); assert.equal(s.me.cash, cash + v); assert.equal(G.meWorth(s), w); assert.ok(G.buyThing(s, 'sol'), 'free to buy another');
});
test('you take a club as it is, and leave its players behind', () => { const s = rich({ week: 165 }), was = s.lg.t.surf.pl.map(p => p.name); G.buyClub(s, 'surf'); assert.equal(s.lg.t.surf.pl, null); assert.deepEqual(s.me.clubs.surf.pl.map(p => p.name), was); const n = G.playersView(s, 'surf').list[0].offers.find(o => !o.from && o.b.k > 6); G.swapPlayer(s, 0, n.j, 'you', 'surf'); G.sellThing(s, 'surf'); assert.equal(s.lg.t.surf.pl[0].name, n.b.name); assert.equal(s.me.clubs.surf, undefined); });
test('a swap with another club sends your player there', () => {
  const s = rich({ week: 165 }); G.buyClub(s, 'rover'); G.setClubGm(s, 0, 'rover'); const o = G.playersView(s, 'rover').list[2].offers.find(o => o.from === 'reef'), cash = s.me.cash; assert.ok(G.swapPlayer(s, 2, 'reef', 'you', 'rover')); assert.equal(s.me.clubs.rover.pl[2].name, o.b.name); assert.equal(s.lg.t.reef.pl[2].name, o.a.name); assert.equal(s.me.cash, cash - o.cost); const back = G.plSwap(s, 2, 'reef', 'rover'); assert.ok(o.cost + back.cost > 0, 'there and back costs money');
});
test('a season at a club you own is played, paid and remembered', () => {
  const s = rich({ week: 143 }); G.buyClub(s, 'volts'); s.week = 143; weeks(s, 28); assert.equal(s.week % 52, 15); const c = s.me.clubs.volts, r = s.lg.t.volts.r; assert.deepEqual(c.last, r); assert.equal(r[0] + r[1], 27); assert.match(s.feed.map(f => f.t).join(' '), new RegExp(`The Dynamos finished ${r[0]} and ${r[1]}`)); const top = G.standing(s, 'hoop')[0].k; if (top === 'volts') assert.equal(c.titles, 1); else assert.match(s.feed.map(f => f.t).join(' '), new RegExp(`The title went to the ${G.CLUBS[top].s}`));
});
test('the leagues change nothing for someone without a club', () => {
  const a = ready({ seed: 21 }), b = copy(a); b.lg.die.seed = 5; for (let i = 0; i < 80; i++) for (const s of [a, b]) { s.ev = null; G.step(s); } assert.notDeepEqual(a.lg, b.lg); assert.equal(a.seed, b.seed); for (const s of [a, b]) delete s.lg; assert.deepEqual(a, b);
});
test('older saves get their leagues, with the Gulls where they stood, and broken ones are mended', () => {
  const o = rich({ week: 128 }); G.buyClub(o); const x = copy(o); delete x.lg; delete x.me.clubs; x.me.rec = [9, 3]; const s = G.migrate(x); assert.deepEqual(s.lg.t.team.r, [9, 3]); assert.deepEqual(s.me.club.pl, x.me.club.pl); assert.deepEqual(G.migrate(copy(s)), s, 'loading again changes nothing');
  G.buyClub(s, 'crown'); for (const f of [s => { s.lg = 7; }, s => { s.lg.t.dock.pl[0].name = '<b>'; }, s => { delete s.lg.t.surf; }, s => { s.lg.t.owls.r = ['1', 2]; }, s => { s.me.clubs = 'x'; }, s => { s.me.clubs.crown.pl = 3; }, s => { s.me.things.sol = { w: 1, own: .5 }; }, s => { s.me.things.dock = { w: 1 }; }]) { const b = copy(s); f(b); const m = G.migrate(b); assert.deepEqual(G.myClubs(m), ['team', 'crown']); assert.ok(Object.keys(G.CLUBS).every(k => G.lineOf(m, k).length === 6 && G.lineOf(m, k).every(p => /^[A-Za-z ]+$/.test(p.name)))); weeks(m, 60); assert.ok(Number.isFinite(G.meWorth(m))); }
});
