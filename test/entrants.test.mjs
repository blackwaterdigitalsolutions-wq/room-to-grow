import { test } from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const wait = (s, n) => { for (let i = 0; i < n; i++) { G.entrantsWeek(s); s.week++; } };
const buyOut = (s, o) => { s.co[o].gone = 'bought'; s.co[o].cash = s.co[o].debt = 0; for (const h of G.mine(s, o)) h.o = 'you'; };

test('a rival you buy out is replaced by a new group, and the Herald says so', () => {
  const s = ready({ rivals: 4, openCities: [0, 1, 2] }); assert.equal(G.rivalsNow(s), 4); wait(s, 5); buyOut(s, 'mer'); s.feed = [];
  wait(s, G.ENTRY.wait); assert.equal(G.rivalsNow(s), 3, 'not straight away');
  wait(s, G.ENTRY.vary + 3); assert.equal(G.rivalsNow(s), 4);
  const o = G.RIV.find(o => s.co[o].gone !== 'none' && !['mer', 'cro', 'pik', 'mar'].includes(o)), hs = G.mine(s, o);
  assert.ok(hs.length >= G.ENTRY.few); assert.ok(s.co[o].cash > 0 && s.co[o].debt > 0 && G.worth(s, o) > 0);
  assert.ok(hs.some(h => s.cities.includes(G.cityOf(h))), 'one is where you are');
  assert.ok(s.feed.some(f => f.t.startsWith(`${G.CO[o]} is a new rival with`)));
  assert.equal(s.co.mer.gone, 'bought'); assert.ok(G.boughtOut(s, 'mer'));
});
test('there are never fewer than four for long, and eight offices bring a fifth', () => {
  const s = ready({ rivals: 1 }); wait(s, 260); assert.equal(G.rivalsNow(s), 4); wait(s, 100); assert.equal(G.rivalsNow(s), 4);
  s.cities = [0, 1, 2, 3, 4, 5, 6, 7]; wait(s, 80); assert.equal(G.rivalsNow(s), 5); wait(s, 100); assert.equal(G.rivalsNow(s), 5);
});
test('nobody comes when there is nothing to buy or build on, and lots are used when hotels run out', () => {
  const s = ready({ rivals: 2 }); buyOut(s, 'mer'); for (const h of s.hotels) if (h.o === 'ind') h.flag = 'x'; wait(s, 70);
  assert.equal(G.rivalsNow(s), 2); const o = G.RIV.find(o => !['mer', 'cro'].includes(o) && !s.co[o].gone); assert.ok(G.mine(s, o).every(h => h.work && h.work.k === 'build'));
  const t = ready({ rivals: 2 }); buyOut(t, 'mer'); t.cities = []; for (const h of t.hotels) if (h.o === 'ind') h.flag = 'x'; wait(t, 100); assert.equal(G.rivalsNow(t), 1);
});
test('names run out one day, and an old one comes back without losing your trophy', () => {
  const s = ready({ rivals: 2 }); for (const o of G.RIV) { s.co[o].gone = 'bought'; s.co[o].left = 50 + G.RIV.indexOf(o); for (const h of G.mine(s, o)) h.o = 'ind'; }
  assert.ok(G.rivalEnters(s)); assert.ok(!s.co.mer.gone); assert.ok(G.boughtOut(s, 'mer')); assert.equal(G.runs_(s, 'MRDN'), false); assert.ok(s.feed[0].t.startsWith('Meridian is back under new owners'));
  for (let i = 0; i < 10; i++) { s.ev = null; G.step(s); } assert.ok(!bad(s));
});
test('listed hotels and the one you are bidding on are left alone', () => {
  const s = ready({ rivals: 2 }), ind = s.hotels.filter(h => h.o === 'ind'), ids = ind.slice(0, 6).map(h => (h.ask = 1, h.id)); s.talk = { id: ind[7].id }; G.rivalEnters(s);
  for (const id of [...ids, ind[7].id]) assert.equal(s.hotels.find(h => h.id === id).o, 'ind');
});
test('an older or damaged save loads, and the same seed gives the same rivals', () => {
  const s = ready({ rivals: 2 }); buyOut(s, 'cro'); const old = copy(s); delete old.entry; for (const o of G.RIV.slice(4)) delete old.co[o];
  const play = () => { const a = G.migrate(copy(old)); a.told = 1; for (let i = 0; i < 90; i++) { a.ev = null; G.step(a); a.over = null; } return a; }, a = play(), b = play();
  assert.ok(!bad(a)); assert.deepEqual(a.co, b.co); assert.ok(G.foes(a).length > 2);
  for (const e of [null, 'x', [], { at: 1e9, most: 99, seed: 'q', big: { at: 1e9, pick: 'x' } }, { big: { at: -1, pick: ['<b>', null] } }]) { const x = G.migrate({ ...copy(old), entry: e }); assert.ok(x.entry.at === 0 && x.entry.most <= 5 && x.entry.big.at === 0 && !x.entry.big.pick.length && Number.isInteger(x.entry.seed)); }
});

// ---------- #780 ----------
test('a game already in progress comes up to four rivals, one at a time, even where some were bought out', () => {
  for (const [n, sold] of [[1, []], [2, []], [2, ['mer']], [4, ['mer', 'cro', 'pik', 'mar']]]) {
    const s = ready({ rivals: n }); for (const o of sold) buyOut(s, o); const old = copy(s); for (const o of ['col']) delete old.co[o]; delete old.entry.v; delete old.entry.big; delete old.entry.late; old.entry.most = Math.max(1, n);
    const a = G.migrate(old), had = G.rivalsNow(a); assert.equal(a.entry.late, 1); wait(a, 3); assert.equal(G.rivalsNow(a), had, 'nobody the moment it loads'); wait(a, 42);
    assert.equal(G.rivalsNow(a), 4, `${n} at first, ${sold.length} bought out`); assert.equal(a.entry.late, 0); assert.ok(!bad(a)); for (const o of sold) assert.ok(G.boughtOut(a, o));
    assert.equal(G.migrate(copy(a)).entry.late, 0, 'only once');
  }
  const v1 = G.migrate({ v: 1, seed: 5, week: 30, base: .06, hotels: [], co: { you: { cash: 1e5, debt: 0 }, mer: {}, cro: {} } }); assert.equal(v1.entry.late, 1);
});
test('every start a player can pick has four rivals, and the crowded week has five', () => {
  for (const r of G.WEEKLY_RULES) { let spec, at = Date.UTC(2027, 0, 4); while ((spec = G.weeklySpec(at)).n !== r.n) at += 7 * 864e5; const s = G.weeklyGame(spec); assert.equal(G.rivalsNow(s), r.n === 'Crowded market' ? 5 : 4, r.n); assert.equal(s.feed.length, 1, 'only the line about your motel'); assert.ok(!bad(s)); }
});
const rich = (o = {}) => ready({ rivals: 4, openCities: [0, 1, 2, 3], week: 230, hotels: 12, cash: 4e7, ...o });
test('the giant gives warning, buys in bulk, and a hotel you got to first is not taken', () => {
  const s = rich(), d = s.entry, had = G.mine(s).length, next = () => { G.entrantsWeek(s); s.week++; }; s.feed = [];
  for (let i = 0; i < 20 && !d.big.pick.length; i++) next(); const n = d.big.pick.length, see = G.giantComing(s); assert.ok(n >= G.GIANT.hotels[0]); assert.ok(s.co.col.gone); assert.ok(see.weeks > 0 && see.weeks <= G.GIANT.notice);
  assert.ok(s.feed.some(f => /^Colvane, the biggest hotel company in the country, plans to buy/.test(f.t))); const mineNow = s.hotels.find(h => h.id === d.big.pick[0]); mineNow.o = 'you'; const saved = G.migrate(copy(s)); assert.deepEqual(saved.entry.big, d.big, 'the plan survives a save');
  for (let i = 0; i < 9; i++) next(); assert.ok(!s.co.col.gone); assert.equal(mineNow.o, 'you'); const col = G.mine(s, 'col'); assert.equal(col.filter(h => !h.work).length, n); assert.ok(col.filter(h => s.cities.includes(G.cityOf(h))).length >= G.GIANT.near, 'some are where the player is'); assert.equal(G.mine(s).length, had + 1); assert.equal(G.rivalsNow(s), 4, 'on top of the four');
  assert.ok(s.co.col.cash > 0 && G.worth(s, 'col') > 1e7 && s.co.col.cool === G.GIANT.settle); for (const c of G.CITY.keys()) assert.ok(s.hotels.filter(h => h.o === 'ind' && G.cityOf(h) === c).length || !G.mine(s, 'col').some(h => G.cityOf(h) === c), 'leaves some to buy');
  assert.match(G.edition(s).lead.head + G.edition(s).more.map(m => m.head).join(), /Colvane buys \d+ hotels in a day/); assert.ok(!bad(s));
});
test('the giant stays away from a small company, and comes back larger or not at all while you hold its shares', () => {
  const s = ready({ rivals: 4, week: 230, hotels: 1, cash: 1e6 }); wait(s, 60); assert.equal(s.co.col.gone, 'none'); assert.equal(s.entry.big.at, 0);
  const t = rich(); wait(t, 40); assert.ok(!t.co.col.gone); buyOut(t, 'col'); wait(t, G.GIANT.back - 5); assert.ok(t.co.col.gone); wait(t, 60); assert.ok(!t.co.col.gone && G.boughtOut(t, 'col')); assert.ok(G.mine(t, 'col').length > G.GIANT.hotels[0]);
  const u = rich(); u.me.port.COLV = { n: 10, cost: 1 }; wait(u, 60); assert.equal(u.co.col.gone, 'none');
});
test('after year four the groups spend their cash on hotels nobody listed, up to a size set by yours', () => {
  const play = luck => { const was = [G.PRESS.luck, G.PRESS.giant.luck]; G.PRESS.luck *= luck; G.PRESS.giant.luck *= luck; const s = rich(); for (const o of G.RIV.slice(0, 4)) { s.co[o].cash = 6e7; s.co[o].debt = 0; }
    for (let i = 0; i < 104; i++) { s.ev = null; s.over = null; G.step(s); s.report = null; } [G.PRESS.luck, G.PRESS.giant.luck] = was; assert.ok(!bad(s)); return s; };
  const own = s => G.RIV.reduce((a, o) => a + G.mine(s, o).length, 0), a = play(0), b = play(1); assert.ok(own(b) > own(a) + 3, `${own(a)} without, ${own(b)} with`);
  assert.ok(G.mine(b, 'ind').length > 60, 'and plenty is left to buy');
});
test('#789 the giant leaves a hotel alone while your talks for it wait', () => {
  const s = rich(), d = s.entry; for (let i = 0; i < 40 && !d.big.pick.length; i++) wait(s, 1);
  const h = G.giantComing(s).hs[0]; assert.ok(h, 'it wants one in your cities'); s.talk = null; s.talks = [{ id: h.id, o: 'ind', need: 1, ask: 1, pat: 4, line: '', log: [] }];
  assert.ok(!G.giantComing(s).hs.includes(h)); s.talks = []; assert.ok(G.giantComing(s).hs.includes(h));
});
