// The six players of the ball club (#280): swaps, seasons, the general manager, and older saves.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), near = (a, b, d, m = '') => assert.ok(Math.abs(a - b) <= d, `${m} ${a} is not near ${b}`), avg = c => c.pl.reduce((a, p) => a + p.k, 0) / 6;
// week 150 is between seasons, week 128 is in the middle of one
const club = (o = {}) => { const s = ready({ seed: 11, week: 150, ...o }); s.me.cash = 1e9; assert.ok(G.buyClub(s)); return s; }, weeks = (s, n) => { for (let i = 0; i < n; i++) { s.week++; G.clubWeek(s); } };
test('the first share brings six players, one for each position, and five offers for each: a youngster and a star who are free, and one from each other club', () => {
  const s = club(), v = G.playersView(s); assert.deepEqual(v.list.map(p => p.pos), G.SPORT.base.pos); assert.equal(v.gm, true); assert.ok(v.open); assert.ok(v.list.every(p => p.offers.length === 5 && p.offers.filter(o => o.from).length === 3)); const names = v.list.flatMap(p => [p.name, ...p.offers.map(o => o.b.name)]); assert.equal(new Set(names).size, names.length, 'nobody shares a name');
  const p = club({ week: 128 }); assert.equal(G.playersView(p).open, false); assert.ok(G.playersView(p).list.every(p => p.offers.length === 0));
});
test('an older club keeps its odds and its wage bill, whatever its squad level was', () => {
  for (const squad of [0, 1, 2]) for (const week of [128, 150]) {
    const o = copy(club()); o.week = week; o.me.club = { coach: 1, squad, tix: 2, fans: 61, young: 2, park: 1, work: 0, titles: 3, last: [16, 11] }; const s = G.migrate(o), c = s.me.club;
    assert.equal(c.pl.length, 6); near(G.squadEdge(c), G.SQUAD[squad].p, 1e-9); near(G.squadCost(c), G.SQUAD[squad].c, 1); assert.deepEqual([c.coach, c.squad, c.tix, c.young, c.park, c.titles, c.gm], [1, squad, 2, 2, 1, 3, 1]); assert.deepEqual(G.migrate(copy(s)).me.club, c, 'loading again changes nothing');
  }
});
test('a save without a club gets no players, and a broken lineup is replaced', () => {
  const o = copy(ready({ seed: 11 })); delete o.me.club; assert.equal(G.migrate(o).me.club.pl, null);
  const breaks = [c => { c.pl[0].name = '<img src=x>'; }, c => { c.pl.pop(); }, c => { c.pl[1].k = 99; }, c => { c.pl[2] = null; }, c => { c.pl[3].pay = -5; }, c => { c.die = 'x'; }, c => { c.pl = 'no'; }];
  for (const f of breaks) { const b = copy(club()); f(b.me.club); const s = G.migrate(b); assert.equal(s.me.club.pl.length, 6); assert.ok(G.playersView(s).list.every(p => /^[A-Z][a-z]+ [A-Z][a-z]+$/.test(p.name) && p.k <= 10 && p.pay > 0)); }
  const m = copy(club()); m.me.club.mk[2][0].name = '<b>'; m.me.club.log = [{ w: 1, in: '<b>', out: 'x' }, 7]; const s = G.migrate(m); assert.ok(G.playersView(s).list.every(p => p.offers.every(o => !/</.test(o.b.name)))); assert.deepEqual(s.me.club.log, []);
});
test('a swap costs what it says, does what it says, and waits for the end of the season', () => {
  const s = club(); G.setClubGm(s, 0); const o = G.playersView(s).list[0].offers.find(o => o.j === 1), cash = s.me.cash, odds = G.clubP(s, 'team'), pay = G.squadCost(s.me.club); assert.equal(o.b.name, s.me.club.mk[0][1].name); assert.ok(G.swapPlayer(s, 0, 1));
  assert.equal(s.me.cash, cash - o.cost); near((G.clubP(s, 'team') - odds) * 27, o.wins, .06); near((G.squadCost(s.me.club) - pay) / .032 * 52 * G.clubOwn(s), o.pay, 100); assert.equal(s.me.club.pl[0].name, o.b.name); assert.equal(s.me.club.mk[0].length, 1); assert.match(s.feed.map(f => f.t).join(' '), new RegExp(`signed ${o.b.name}`));
  for (const [i, j] of [[0, 9], [9, 0], [-1, 0], [0, 'x'], [0, 'team'], [0, 'stag']]) assert.equal(G.swapPlayer(s, i, j), false); s.me.cash = -1e9; assert.equal(G.swapPlayer(s, 1, 1), false, 'no money'); s.me.cash = 1e9; s.week = 160; const back = copy(s.me.club); assert.ok(G.playersView(s).open === (160 % 52 <= 12)); s.week = 180; assert.equal(G.swapPlayer(s, 1, 1), false, 'the season is on'); assert.deepEqual(s.me.club, back);
  delete s.me.things.team; assert.equal(G.raisePlayer(s, 0), false); assert.equal(G.setClubGm(s, 1), false);
});
test('swapping back and forth never makes money', () => { for (let k = 2; k <= 9; k++) for (const age of [19, 25, 31, 36]) { const f = G.plFee({ k, age }); assert.ok(f > 0 && f * G.PLBUY > f * G.PLSELL); } });
test('pay decides mood, mood decides form, and an unhappy player leaves', () => {
  const s = club({ week: 145 }); G.setClubGm(s, 0); const p = s.me.club.pl[0]; Object.assign(p, { k: 7, age: 26, pay: Math.round(G.plPay(7) * .45) }); const name = p.name, before = p.mood; weeks(s, 30); assert.ok(p.mood < before - 25, `mood ${p.mood}`); assert.ok(G.plForm(p) < p.k);
  const t = copy(s); G.raisePlayer(t, 0); assert.ok(t.me.club.pl[0].mood > p.mood && t.me.club.pl[0].pay > p.pay); while (G.raisePlayer(t, 0)); assert.ok(t.me.club.pl[0].pay <= G.plPay(7) * 2);
  while (s.week % 52 !== 40) weeks(s, 1); assert.notEqual(s.me.club.pl[0].name, name); assert.ok(s.me.club.pl[0].age < 22); assert.match(s.feed.map(f => f.t).join(' '), new RegExp(`${name} was unhappy and left`));
});
test('youngsters grow, veterans fade, and nobody plays forever', () => {
  const s = club(); G.setClubGm(s, 0); const c = s.me.club; c.pl.forEach((p, i) => { p.age = i < 3 ? 19 : 33; p.k = 5; p.pay = G.plPay(5); }); for (let i = 0; i < 3; i++) G.playersYear(s); assert.ok(c.pl.slice(0, 3).every(p => p.k > 5.5)); assert.ok(c.pl.slice(3).every(p => p.k < 4)); G.playersYear(s); assert.ok(c.pl.slice(3).every(p => p.age < 22), 'retired at 37');
});
test('the general manager keeps the team near what you asked for, with fair pay, and never empties your pockets', () => {
  for (const squad of [0, 1, 2]) { let sum = 0; for (let i = 0; i < 6; i++) { const s = club({ seed: 20 + i }); s.week = 145; assert.ok(G.setClub(s, 'squad', squad)); weeks(s, 52 * 5); sum += avg(s.me.club); assert.ok(s.me.club.pl.every(p => p.mood > 45 && p.pay === G.plPay(p.k))); } near(sum / 6, G.PLAIM[squad], .4, `brief ${squad}`); }
  const poor = club(); G.setClub(poor, 'squad', 2); poor.me.cash = 1e5; for (let i = 0; i < 10; i++) { const cash = poor.me.cash, n = poor.me.club.pl.map(p => p.name).join(); G.playersWeek(poor); if (poor.me.club.pl.map(p => p.name).join() !== n) assert.ok(cash - poor.me.cash <= cash * .05 + 1); }
});
test('players roll dice of their own, so the same game goes on around them', () => {
  const a = club(), b = club(); G.setClubGm(b, 0); G.swapPlayer(b, 0, 1); G.swapPlayer(b, 3, 'dock'); weeks(a, 60); weeks(b, 60); assert.equal(a.seed, b.seed);
  const c = ready({ seed: 9 }), d = copy(c); d.me.club = undefined; const e = G.migrate(d); for (let i = 0; i < 60; i++) for (const s of [c, e]) { s.ev = null; G.step(s); } assert.equal(G.stake(c), G.stake(e)); assert.equal(c.seed, e.seed);
});
test('selling the club lets everybody go', () => { const s = club(); G.sellThing(s, 'team'); assert.equal(s.me.club.pl, null); assert.deepEqual(G.playersView(s).list, []); G.clubWeek(s); });
