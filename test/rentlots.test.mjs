// Rental buildings on the city map (#468): the lots, the one-third rule, putting one up, and what the town owns.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), go = (s, n) => { for (let i = 0; i < n; i++) { s.ev = s.report = s.over = null; G.step(s); } return s; };
const rich = (o = {}) => { const s = ready({ seed: 7, week: 120, hotels: 9, cash: 2e9, ...o }); s.me.cash = 2e9; return s; }, near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
const noTwo = s => { const at = [...s.hotels.map(h => `${h.d},${G.HOTLOT + h.slot}`), ...[...G.allLets(s), ...G.townLets(s), ...s.fund.list].filter(b => b.at !== undefined).map(b => b.at < G.HOTLOT ? `c${Math.floor(b.d / 3)},${b.at}` : `${b.d},${b.at}`)]; assert.equal(new Set(at).size, at.length, 'two things on one lot'); };

test('a new game starts with rentals standing in every city with rental lots, and the first week puts some up for sale', () => {
  const s = G.newGame(3); for (const c of Object.keys(G.RENTLOTS).map(Number)) { assert.equal(G.lotsMap(s, c).filter(l => l.b).length, 3); assert.equal(G.lotsMap(s, c).length, G.RENTLOTS[c][0].length + 1); }
  go(s, 1); assert.ok(s.fund.list.length > 0); assert.ok(s.fund.list.every(b => b.at !== undefined && b.x >= .96)); assert.ok(s.fund.list.every(b => s.cities.includes(Math.floor(b.d / 3))), 'only where you have an office'); noTwo(s);
});
test('rentals can take a third of the lots, whoever builds them', () => {
  for (const c of Object.keys(G.RENTLOTS).map(Number)) { const hotels = [0, 1, 2].reduce((a, i) => a + G.lotsOn(c * 3 + i), 0), rents = G.RENTLOTS[c][0].length + 1; assert.equal(G.letCap(c), Math.max(Math.floor(hotels / 2), rents)); assert.ok(G.letCap(c) - rents <= 1 && rents - Math.floor(hotels / 2) <= 1, 'the lots drawn in ' + c); }
  const s = rich(); let n = 0; for (let d = 0; d < 3; d++) for (let i = 0; i < G.lotsOn(d); i++) if (!G.lotTaken(s, d, i) && G.raiseLet(s, n % 2 ? 'me' : 'co', 'shops', d, G.HOTLOT + i)) n++;
  assert.ok(n > 0 && G.letsIn(s, 0).length <= G.letCap(0)); for (let at = 0; at < 8; at++) G.raiseLet(s, 'co', 'flats', G.streetAt(0, at), at); G.raiseLet(s, 'me', 'mall', 1, G.BIGLOT);
  assert.equal(G.letsIn(s, 0).length, 9); assert.equal(G.letRoom(s, 0), 0); const free = G.lotsMap(s, 0).find(l => !l.b); assert.ok(free); assert.equal(G.siteWhy(s, free.at === G.BIGLOT ? 'mall' : 'shops', free.d, free.at), 'third'); noTwo(s);
  go(s, 300); assert.ok(G.letsIn(s, 0).length <= 9, 'nobody in town builds past it either'); noTwo(s);
});
test('every rental lot and the big site can be built on, in every city (#577)', () => {
  const s = rich({ cash: 2e10 }); s.cities = Object.keys(G.RENTLOTS).map(Number);
  for (const c of s.cities) { for (const l of G.lotsMap(s, c)) if (!l.b) assert.ok(G.raiseLet(s, 'co', l.at === G.BIGLOT ? 'mall' : 'shops', l.d, l.at), `${G.CITY[c].n}, lot ${l.at}: ${G.raiseWhy(s, 'co', l.at === G.BIGLOT ? 'mall' : 'shops', l.d, l.at)}`); assert.ok(G.lotsMap(s, c).every(l => l.b)); }
  noTwo(s); const b = G.migrate(copy(s)); assert.ok(s.cities.every(c => G.lotsMap(b, c).every(l => l.b)), 'and they are all there after loading');
});
test('forty years of townspeople building never break the rule, or leave you without a lot', () => { const s = G.newGame(11); for (let i = 0; i < 160; i++) { s.week = 13 * i + 6; G.lotsWeek(s); s.week = 13 * (i + 1); if (i % 4 === 0) G.townSells(s); for (const c of [0, 3]) { assert.ok(G.letRoom(s, c) >= 3); assert.ok(G.letsIn(s, c).length <= 5); } } noTwo(s); assert.ok(G.letsIn(s, 0).length > 3, 'and they do build'); });
test('a rental on a hotel lot keeps hotels off it, yours and everybody else\'s', () => {
  const s = rich(), [d, i] = [0, 1, 2].flatMap(d => [...G.LANDS[d]].map((_, i) => [d, i])).find(([d, i]) => !G.lotTaken(s, d, i)); assert.ok(G.raiseLet(s, 'co', 'desks', d, G.HOTLOT + i)); assert.ok(G.lotTaken(s, d, i)); s.co.mer.cash = 1e9; assert.equal(G.build(s, 'you', d, i, 1, 'No'), null); assert.equal(G.build(s, 'mer', d, i, 1, 'No'), null);
  assert.equal(G.raiseWhy(s, 'co', 'desks', d, G.HOTLOT + i), 'taken'); const h = s.hotels.find(h => h.d < 3); assert.equal(G.raiseWhy(s, 'co', 'shops', h.d, G.HOTLOT + h.slot), 'taken');
});
test('a mall or a stadium needs the big site, and nothing else fits there', () => { const s = rich(); for (const k of ['mall', 'stadium']) { assert.equal(G.raiseWhy(s, 'co', k, 0, 3), 'no'); assert.equal(G.raiseWhy(s, 'co', k, 1, G.BIGLOT), ''); } assert.equal(G.raiseWhy(s, 'co', 'tower', 1, G.BIGLOT), 'no'); for (const [k, d, at] of [['shops', 0, 99], ['shops', 0, 1], ['shops', 0, 199], ['nope', 0, 3], ['shops', 99, 3], ['shops', 0, 1.5], ['shops', 3, 0]]) assert.equal(G.raiseLet(s, 'co', k, d, at), null); });
test('whoever pays owns it, nobody rents it before it is done, and it fills up after', () => {
  const s = rich(), co = s.co.you.cash, me = s.me.cash, p = G.raiseCost(s, 'flats', 0), q = G.raiseCost(s, 'desks', 1), a = G.raiseLet(s, 'co', 'flats', 0, 3), b = G.raiseLet(s, 'me', 'desks', 1, 5); near(s.co.you.cash, co - p); near(s.me.cash, me - q); assert.ok(s.fund.own.includes(a) && s.me.lets.own.includes(b)); assert.equal(G.nowBook(s).prop, -p);
  const w = G.LETWORK.flats; go(s, w - 1); const x = G.letBy(s, a.id); assert.equal(x.work, 1); assert.equal(G.plotFull(x), 0); assert.equal(G.coWeek(s, x).up, 0); assert.equal(x.c, 100); go(s, 30); assert.equal(G.letBy(s, a.id).work, undefined); assert.ok(G.plotFull(G.letBy(s, a.id)) > 3); assert.ok(!bad(s));
});
test('putting one up and selling it never pays, in good times or bad', () => { for (const v of [.7, 1, 1.08]) for (const k of Object.keys(G.PLOT)) { const s = rich(); for (const h of s.hotels) h.o = 'you'; s.econ.v = v; const big = ['mall', 'stadium'].includes(k), c = s.co.you.cash, b = G.raiseLet(s, 'co', k, big ? 1 : 0, big ? G.BIGLOT : 3); assert.ok(b, k); assert.ok(G.sellPlot(s, b.id)); assert.ok(s.co.you.cash < c - 1000, `${k} at ${v}`); } });
test('no office, no money or no rank means no building, and it costs nothing to be refused', () => {
  const s = rich(); s.cities = [0]; assert.equal(G.raiseWhy(s, 'co', 'shops', 9, 3), 'office'); s.co.you.cash = 10; s.me.cash = 10; assert.equal(G.raiseWhy(s, 'co', 'shops', 0, 3), 'cash'); assert.equal(G.raiseLet(s, 'me', 'shops', 0, 3), null); assert.equal(s.me.cash, 10); const t = ready({ hotels: 1, cash: 1e6 }); assert.equal(G.raiseWhy(t, 'co', 'tower', 0, 3), 'later');
});
test('what you let go of stays on its lot, with somebody in town', () => {
  const s = rich(), b = G.raiseLet(s, 'co', 'flats', 0, 3), c = G.raiseLet(s, 'me', 'shops', 0, 4); G.sellPlot(s, b.id); G.sellMine(s, c.id); assert.deepEqual([3, 4].map(at => G.lotsMap(s, 0).find(l => l.at === at).who), ['town', 'town']); assert.ok(G.townLets(s).every(b => b.loan === undefined && b.paid === undefined)); noTwo(s);
  const e = G.raiseLet(s, 'co', 'desks', 1, 5); s.hq.lv = 2; G.sellOut(s); assert.equal(G.lotsMap(s, 0).find(l => l.at === 5).b.k, 'desks', 'selling the company does not clear the street'); assert.ok(e); go(s, 3); noTwo(s); assert.ok(!bad(s));
});
test('a city that is not redrawn has its list and its limit, and no lots on the map', () => { const c = G.CITY.findIndex((_, i) => i && !G.hasLots(i)); if (c < 0) return; /* every city has its lots now */ const s = rich({ openCities: [c] }); s.cities = [c]; s.fund.list = []; assert.deepEqual(G.lotsMap(s, c), []); go(s, 1); assert.ok(s.fund.list.length >= 3); assert.ok(s.fund.list.every(b => b.at === undefined)); const [d, i] = [0, 1, 2].map(i => c * 3 + i).flatMap(d => [...G.LANDS[d]].map((_, i) => [d, i])).find(([d, i]) => !G.lotTaken(s, d, i)); assert.ok(G.raiseLet(s, 'co', 'shops', d, G.HOTLOT + i)); assert.equal(G.lotsMap(s, c).length, 1); let n = 0; while (n < 40 && s.fund.list.length) { s.co.you.cash = 2e9; G.buyPlot(s, s.fund.list[0].id); if (!s.fund.list.length) G.newPlots(s); n++; } assert.equal(G.letRoom(s, c), 0); assert.equal(s.fund.list.length, 0); });
test('older saves load: what you own gets a lot, and a broken save cannot stack two on one', () => {
  const s = rich(); go(s, 1); delete s.plots; for (const b of s.fund.list) delete b.at; const old = (k, id) => ({ id, k, d: 2, v: G.PLOT[k].c, w: 1, pl: 1, x: 1, ask: 1, u: Array(G.PLOT[k].u).fill(null), c: 80 }); s.fund.own = [old('flats', 900), old('mall', 901)]; s.me.lets.own = [old('shops', 902)]; const a = G.migrate(copy(s)); assert.equal(a.fund.own[1].at, G.BIGLOT); assert.ok(a.fund.own[0].at >= 0 && a.me.lets.own[0].at >= 0); noTwo(a); assert.ok(!bad(go(a, 3)));
  const b = copy(a); b.fund.own.push({ ...copy(b.fund.own[0]) }); b.plots.held.push({ ...copy(b.fund.own[0]), at: 500 }, { k: 'x' }, null); b.plots.seen = ['<b>', 0, 0, 77]; b.fund.own[1].work = '<img>'; const c = G.migrate(b); noTwo(c); assert.ok(c.fund.own.every(x => x.work === undefined)); const ids = [...c.fund.own, ...c.me.lets.own, ...c.fund.list, ...c.plots.held].map(x => x.id); assert.equal(new Set(ids).size, ids.length); assert.ok(!bad(go(c, 3)));
  for (const junk of [5, 'x', [], { held: 7, seen: 'q', seed: 'z', w: -4 }]) { const j = copy(a); j.plots = junk; const m = G.migrate(j); assert.ok(Array.isArray(m.plots.held)); go(m, 2); }
});
test('the town\'s buildings never change the rest of the game', () => { const a = G.newGame(21), b = copy(a); b.plots.held = []; for (let i = 0; i < 60; i++) for (const s of [a, b]) { s.ev = s.report = s.over = null; G.step(s); } assert.equal(a.seed, b.seed); assert.equal(G.worth(a), G.worth(b)); });
test('the property chief puts one up when the money is there, and asks you first when it is big', () => {
  const s = rich({ cash: 4e8 }), x = { r: 'cre', name: 'Ada', k: 8, lim: 0, on: { lets: 1 }, log: [], y: 0 }; const cost = G.raiseCost(s, 'tower', 0); assert.ok(G.DECIDE.raise.ok(s, x, 'tower', 0, 3)); assert.equal(G.DECIDE.raise.size(s, x, 'tower', 0), cost); assert.match(G.DECIDE.raise.why(s, x, 'tower', 0), /a year/); assert.ok(G.DECIDE.raise.go(s, x, 'tower', 0, 3)); assert.equal(s.fund.own.at(-1).k, 'tower'); assert.ok(!G.DECIDE.raise.ok(s, x, 'tower', 0, 3)); assert.equal(G.siteFor(s, 0, 'mall'), G.BIGLOT);
});
test('putting up a rental building costs the price level once, matching its value (#544)', () => {
  for (const pl of [1, 1.55]) {
    const s = rich({ cash: 9e8 }); s.econ.v = 1; s.infl = { ...(s.infl || { rate: 0, yr: 0, last: 0 }), p: pl }; G.econ(s);
    for (const [k, at] of [['shops', 3], ['desks', 4], ['tower', 5]]) {
      const d = G.streetAt(0, at), w0 = G.worth(s), p = G.raiseCost(s, k, d), b = G.raiseLet(s, 'co', k, d, at);
      assert.ok(b, `${k} at ${pl}`);
      const v = G.plotVal(s, b);
      assert.ok(Math.abs(p - v) <= 1000, `${k} at ${pl}: paid ${p}, valued ${v}`);
      assert.ok(Math.abs((G.worth(s) - w0) - (v * G.CUT - p)) <= 1000, `${k} at ${pl}: worth moved ${G.worth(s) - w0}, expected ${Math.round(v * G.CUT - p)}`);
    }
    s.infl.p = 1; G.econ(s);
  }
});
test('the rules and the maps agree on how many rental lots there are', async () => {
  globalThis.document ??= { createElement: () => ({ width: 0, height: 0, getContext: () => new Proxy({}, { get: (o, k) => k === 'measureText' ? () => ({ width: 100 }) : () => { }, set: () => true }) }) };
  const names = ['avalon', ...[...readFileSync(new URL('../models/street.js', import.meta.url), 'utf8').match(/export const FILES = \[(.*)\]/)[1].matchAll(/'(\w+)'/g)].map(m => m[1])];
  for (const c of Object.keys(G.RENTLOTS).map(Number)) { const { city } = await import(`../models/cities/${names[c]}.js`); assert.equal(city.plan.rentals.length, G.RENTLOTS[c][0].length, names[c]); assert.equal(city.plan.big.length, 3); }
  const { KINDS, rental, SITE, isBig } = await import('../models/rentals.js'), { Box3 } = await import('three'); assert.deepEqual(KINDS, Object.keys(G.PLOT)); for (const k of KINDS) { const g = rental({ k }), b = new Box3().setFromObject(g), [w, d] = isBig(k) ? SITE : [46, 34]; assert.ok(b.max.x - b.min.x < w + 3 && b.max.z - b.min.z < d + 3, `${k} is ${b.max.x - b.min.x} x ${b.max.z - b.min.z}`); let n = 0; g.traverse(o => { if (o.geometry) n += o.geometry.index.count / 3; }); assert.ok(n < 4e4, `${k} has ${n} triangles`); }
});
