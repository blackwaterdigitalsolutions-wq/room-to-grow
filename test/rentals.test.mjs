// Rental buildings: condition and bad luck, insurance, too many of a kind, and who owns them (#459, #466). Real prices and the long comparison are in docs/BALANCE.md, made by test/tools/rentals.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs'; import { company, own, route } from './tools/rentals.mjs';
const near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`), copy = o => JSON.parse(JSON.stringify(o)), KINDS = Object.keys(G.PLOT), BIG = ['tower', 'offices', 'mall', 'stadium'];
const base = ready({ seed: 5, week: 200, hotels: 5, cash: 2e9, debt: 0, mgrs: true, openCities: [1, 2, 3] });
const co = (o = {}) => { const s = copy(base); s.me.cash = 2e9; s.fund.list = []; s.fresh = []; s.feed = []; return Object.assign(s, o); };
const lot = (s, k, c = 0, x = {}) => { const b = { id: s.fund.id++, k, d: c * 3, v: G.PLOT[k].c, w: s.week, pl: G.priceLevel(), x: 1, ask: 1, u: [], c: 100 }; for (let i = 0; i < G.PLOT[k].u; i++) b.u.push({ r: G.unitRent(s, b), until: s.week + 500 }); Object.assign(b, x); s.fund.list.push(b); return b; };
const weeks = (s, n, f) => { for (let i = 0; i < n; i++) { s.ev = s.report = s.over = s.page = null; if (f) f(s); G.step(s); } };
test('the four big kinds can be bought, let, repaired, insured and sold', () => {
  for (const k of BIG) {
    const s = co(), b = lot(s, k, 0, { c: 60 }), c = s.co.you.cash; assert.ok(G.buyPlot(s, b.id)); near(s.co.you.cash, c - G.plotPrice(s, b)); assert.ok(G.plotNet(s, b) > 0, k);
    const was = G.plotVal(s, b), cost = G.fixCost_(s, b); assert.ok(G.fixPlot(s, b.id)); assert.equal(b.c, 100); assert.ok(G.plotVal(s, b) > was && G.plotVal(s, b) - was < cost, 'a repair adds a little less than it costs');
    assert.equal(G.premium(s, 'let'), 0); assert.ok(G.setCover(s, 'let', 2)); assert.ok(G.premium(s, 'let') > 0 && G.coverRun(s) === G.premium(s, 'let')); b.u = b.u.map(() => null); assert.ok(G.plotNet(s, b) < 0); b.ask = 0; for (let i = 0; i < 400; i++) G.tenantsWeek(s, b, s.fund); assert.ok(G.plotFull(b) > 0, 'tenants come back');
    const c2 = s.co.you.cash; assert.ok(G.sellPlot(s, b.id)); assert.ok(s.co.you.cash > c2 && !s.fund.own.length);
  }
});
test('the big ones only come up for sale once somebody could carry one, and there is always a small one', () => {
  // the list is for a city that has no rental lots on its map yet. When every city has them, the same rule says what may go up on a lot
  const off = G.CITY.findIndex((_, i) => i && !G.hasLots(i)), kinds = s => { const a = new Set(off < 0 ? [...G.kindsFor(s, 0), ...G.kindsFor(s, G.BIGLOT)] : []); if (off > 0) for (let i = 0; i < 40; i++) { G.newPlots(s); assert.ok(s.fund.list.length >= 3 && s.fund.list.some(b => !G.PLOT[b.k].big)); for (const b of s.fund.list) a.add(b.k); } return a; };
  const s = co(off < 0 ? {} : { cities: [0, off] }); s.me.cash = 0; assert.ok(![...kinds(s)].some(k => BIG.includes(k)), 'five small hotels'); s.me.cash = 3e8; assert.deepEqual([...kinds(s)].filter(k => BIG.includes(k)), ['tower', 'offices'], 'your own money counts too'); s.me.cash = 2e9; const all = kinds(s); assert.ok(all.has('stadium') && all.has('mall'));
});
test('a building wears down, rents and value go with it, and nobody signs for a ruin', () => {
  const s = co(), b = lot(s, 'flats'); G.buyPlot(s, b.id); const v = G.plotVal(s, b), r = G.unitRent(s, b); let n = 0; s.fund.seed = 9; for (let i = 0; i < 520; i++) { G.harmWeek(s, b, s.fund, 'co'); n++; } assert.ok(b.c < 80, `${b.c}`); assert.ok(G.plotVal(s, b) < v && G.unitRent(s, b) < r);
  b.c = G.SHABBY - 1; b.u = b.u.map(() => null); for (let i = 0; i < 300; i++) G.tenantsWeek(s, b, s.fund); assert.equal(G.plotFull(b), 0); G.fixPlot(s, b.id); for (let i = 0; i < 300; i++) G.tenantsWeek(s, b, s.fund); assert.ok(G.plotFull(b) > 0);
});
test('fires, storms, pipes and lawsuits all happen, and cover pays what is over your part', () => {
  const s = co(), b = lot(s, 'mall'); G.buyPlot(s, b.id); G.setCover(s, 'let', 1); const seen = {}; for (let i = 0; i < 9000; i++) { b.c = 100; b.u = b.u.map(() => ({ r: 1000, until: 1e5 })); const c0 = s.co.you.cash, x = G.harmWeek(s, b, s.fund, 'co'); if (!x) { assert.equal(s.co.you.cash, c0); continue; } seen[x.h.k] = (seen[x.h.k] || 0) + 1; near(s.co.you.cash - c0, x.paid - (x.h.pay ? x.loss : 0)); near(x.paid, Math.max(0, x.loss - G.letDed(s, b, 1))); if (x.h.pts) assert.ok(b.c < 100); if (x.h.k === 'fire') assert.ok(G.plotFull(b) < b.u.length, 'some have to leave'); }
  assert.deepEqual(Object.keys(seen).sort(), G.LETHARM.map(h => h.k).sort()); assert.ok(seen.burst > seen.fire * 2); assert.ok(s.cov.hist.every(x => x.k === 'let')); assert.ok(s.cov.hist.length <= G.COVX.keep);
});
test('the price of cover is fair: over a long time it pays back most of what it cost', () => {
  for (const l of [1, 2, 3]) { const s = co(), b = lot(s, 'offices'); s.econ = { k: 0, left: 1e9, v: 1 }; G.buyPlot(s, b.id); G.setCover(s, 'let', l); let paid = 0, cost = 0; const pr = G.letPrem(s, b, l); for (let i = 0; i < 52 * 1500; i++) { b.c = 100; const x = G.harmWeek(s, b, s.fund, 'co'); cost += pr; if (x) paid += x.paid; } assert.ok(paid / cost > .66 && paid / cost < .95, `step ${l}: ${(paid / cost).toFixed(2)}`); }
  assert.ok(G.letRate(0, 1) > G.letRate(0, 2) && G.letRate(0, 2) > G.letRate(0, 3) && G.letRate(0, 0) === 0); assert.ok(G.letUp(4, 30) < G.letUp(4, 2)); assert.equal(G.letUp(99, 1), G.COVX.most);
});
test('each extra building of a kind in a city pays less, whoever owns the others', () => {
  const s = co(), adds = []; for (let i = 0; i < 6; i++) { const b = lot(s, 'tower'); adds.push(G.plotAdds(s, b)); i % 2 ? assert.ok(G.buyMine(s, b.id)) : assert.ok(G.buyPlot(s, b.id)); } for (let i = 1; i < 6; i++) assert.ok(adds[i] < adds[i - 1] * .95, adds.join()); assert.ok(adds[5] < adds[0] * .35);
  const one = s.fund.own[0], here = G.glutOf(s, one); near(here, Math.pow(G.GLUT, 5), 1e-9); const far = lot(s, 'tower', 1); assert.equal(G.glutOf(s, far), 1, 'another city'); const other = lot(s, 'offices'); assert.equal(G.glutOf(s, other), 1, 'another kind');
});
test('a hotel beats every rental, and a rental beats leaving the money alone', () => {
  const mean = f => { let a = 0; for (let i = 0; i < 10; i++) a += f(i * 7 + 1); return a / 10; }; for (const k of KINDS) { const r = mean(q => company(q, k, 10).r); assert.ok(r > .05 && r < .1, `${k} ${(r * 100).toFixed(1)}%`); }
});
// ---------- yours, or the company's ----------
test('any rental can be bought either way, and the money comes from whoever buys it', () => {
  for (const k of KINDS) { const s = co(), a = lot(s, k), b = lot(s, k, 1), w = G.worth(s), m = G.meWorth(s), c = s.co.you.cash, me = s.me.cash; assert.ok(G.buyLet(s, a.id, 0)); assert.equal(s.me.cash, me); assert.ok(s.co.you.cash < c); assert.ok(G.buyLet(s, b.id, 1)); near(s.me.cash, me - G.plotPrice(s, b)); assert.ok(G.isMyLet(s, b) && !G.isMyLet(s, a)); near(G.worth(s), w - G.plotVal(s, a) * .05, 5); near(G.meWorth(s), m - G.plotVal(s, b) * .05, 5); }
});
test('a mortgage covers up to 60% of the price, and no other share', () => {
  const s = co(), b = lot(s, 'desks'); assert.equal(G.buyMine(s, b.id, .8), false); assert.equal(G.buyMine(s, b.id, NaN), false); const p = G.plotPrice(s, b), me = s.me.cash; assert.ok(G.buyMine(s, b.id, .6)); near(b.loan.amt, p * .6); near(me - s.me.cash, p * .4 + p * .6 * G.HOMELOAN.fee); near(b.loan.r, s.base, 1e-9);
  s.fund.seed = 1; const d = G.letsDebt(s); s.me.lets.man = 0; s.me.lets.seed = 77; for (let i = 0; i < 52; i++) { b.c = 100; G.letsWeek(s); s.week++; } assert.ok(G.letsDebt(s) < d && G.letsDebt(s) > d * .97); assert.ok(G.payLoan(s, b.id)); assert.equal(b.loan, undefined);
});
test('rent of your own is taxed 30%, on what is left after the running costs and the interest', () => {
  const s = co(), b = lot(s, 'desks'); G.buyMine(s, b.id, .3); const x = G.myWeek(s, b); near(x.tax, (x.rent - x.up - x.int) * .3); near(x.left, x.rent - x.up - x.tax - x.pay); const was = s.personalTax.paid.rent, c = s.me.cash; s.me.lets.seed = 4; G.letsWeek(s); near(s.personalTax.paid.rent - was, x.tax); near(s.me.cash - c, x.left);
  G.setMan(s, 1); const y = G.myWeek(s, b); near(y.man, y.rent * G.MANCUT); assert.ok(y.left < x.left);
});
test('a mortgage nobody pays takes that one building after eight weeks, and never touches the company, your home or your art', () => {
  const s = co(), a = lot(s, 'desks'), b = lot(s, 'flats', 1); G.buyMine(s, a.id, .6); G.buyMine(s, b.id, 0); s.me.things.loft = { w: s.week }; s.me.art = []; a.u = a.u.map(() => null); s.me.cash = 0; b.u = b.u.map(() => null); s.me.port = {}; const c = s.co.you.cash, w = G.worth(s);
  let n = 0; while (s.me.lets.own.includes(a) && n++ < 30) { s.me.cash = 0; s.week++; G.letsWeek(s); a.u = a.u.map(() => null); b.u = b.u.map(() => null); if (n === 3) { assert.equal(a.loan.n, 3); assert.equal(G.letsNeed(s)[0].left, 5); } }
  assert.equal(n, G.HOMELOAN.miss); assert.ok(s.me.lets.own.includes(b), 'the one without a loan is still yours'); assert.ok(s.me.things.loft); assert.equal(s.co.you.cash, c); assert.equal(G.worth(s), w); assert.ok(G.barred(s) > 100); s.me.cash = 1e9; const d = lot(s, 'shops'); assert.equal(G.buyMine(s, d.id, .3), false); assert.ok(G.buyMine(s, d.id, 0), 'cash is always fine');
});
test('your shares are sold to pay the bank, and paying what is late puts it right', () => {
  const s = co(), a = lot(s, 'desks'); G.buyMine(s, a.id, .6); G.trade(s, 'TOWN', 1e6); s.me.cash = 0; a.u = a.u.map(() => null); G.letsWeek(s); assert.ok(!a.loan.n, 'the broker found the money'); s.me.port = {}; s.me.cash = 0; G.letsWeek(s); assert.equal(a.loan.n, 1); const late = a.loan.late; assert.ok(late > 0); s.me.cash = 1e6; const m = s.me.cash, x = G.myWeek(s, a); G.letsWeek(s); assert.equal(a.loan.n, 0); near(m - s.me.cash, late + x.pay - x.net + x.tax, 5);
});
test('short of cash for something else, a building goes before your home', () => {
  const s = co(), a = lot(s, 'flats'); G.buyMine(s, a.id, 0); s.me.things = { loft: { w: s.week } }; s.me.port = {}; s.me.art = []; s.me.cash = -5e4; G.meWeek(s); assert.equal(s.me.lets.own.length, 0); assert.ok(s.me.things.loft && s.me.cash > 0);
});
test('between you and the company the price is fixed, so the company is never worse off', () => {
  const s = co(), a = lot(s, 'tower'), b = lot(s, 'offices', 1, { c: 55 }); G.buyPlot(s, a.id); G.buyMine(s, b.id, .6); let w = G.worth(s); const out = G.movePrice(s, a); assert.equal(out, G.plotVal(s, a)); assert.ok(G.moveLet(s, a.id, .6)); assert.ok(G.isMyLet(s, a) && a.loan); assert.ok(G.worth(s) >= w); w = G.worth(s); const m = G.meWorth(s);
  assert.ok(G.moveLet(s, b.id)); assert.ok(s.fund.own.includes(b) && !b.loan); near(G.worth(s), w, 5); assert.ok(G.meWorth(s) <= m + 5, 'nothing made out of thin air');
  // round and round only costs you
  const r = co(), c = lot(r, 'mall'); G.buyPlot(r, c.id); const all = G.worth(r) + G.meWorth(r), was = G.meWorth(r); for (let i = 0; i < 6; i++) G.moveLet(r, c.id); assert.ok(G.meWorth(r) < was); assert.ok(G.worth(r) + G.meWorth(r) <= all + 5);
});
test('once the company is listed the board votes on it, even when you hold most of the shares', () => {
  const s = co(); G.goPublic(s, .2); s.board.seats.forEach(x => { x.t = 0; }); const a = lot(s, 'tower'), b = lot(s, 'desks'); s.co.you.cash = 1e8; assert.ok(G.buyMine(s, a.id)); const ok = G.moveLet(s, a.id); assert.equal(ok, false, 'nobody trusts you'); assert.ok(G.isMyLet(s, a)); assert.equal(G.moveWait(s), 13); assert.equal(G.moveWhy(s, a), 'wait'); assert.match(s.board.log, /for, \d against/);
  s.week += 13; s.co.you.cash = 1e9; s.board.seats.forEach(x => { x.t = 100; }); assert.ok(G.moveLet(s, a.id)); assert.ok(s.fund.own.includes(a)); assert.ok(b);
});
test('who should own it: the company on paper, you in your pocket, and neither by much', () => {
  const N = 12, avg = (who, x, part, y, k) => { let a = 0; for (let i = 0; i < N; i++) a += route(i * 7 + 1, who, 3e6 * x, y, part)[y][k]; return a / N / 3e6; };
  for (const y of [10, 20]) { const paper = [avg('co', 1, 1, y, 'paper'), avg('me', 1, .6, y, 'paper')], hand = [avg('co', 1, 1, y, 'hand'), avg('me', 1, .6, y, 'hand')]; assert.ok(Math.abs(Math.log(paper[1] / paper[0])) < .25, `on paper after ${y}: ${paper.map(x => x.toFixed(2))}`); assert.ok(Math.abs(Math.log(hand[1] / hand[0])) < .25, `in your pocket after ${y}: ${hand.map(x => x.toFixed(2))}`); }
  assert.ok(own(1, 'flats', 10).r > 0);
});
test('the manager you hire sets the rents and has repairs done, and the property chief does it for the company', () => {
  const s = co(), a = lot(s, 'flats', 0, { c: 50 }); G.buyMine(s, a.id); G.setMan(s, 1); s.week += 4 - s.week % 4; G.letsWeek(s); assert.equal(a.c, 100);
  const t = co(); t.hq.lv = 3; t.hq.floors = Array(8).fill(null); G.newExecs(t); G.hireExec(t, t.hq.pool.findIndex(p => p.r === 'cre')); G.hireExec(t, t.hq.pool.findIndex(p => p.r === 'cfo')); const x = t.hq.exec.cre, f = t.hq.exec.cfo; x.lim = f.lim = 3; for (const j in G.EXEC.cre.jobs) x.on[j] = 1; for (const j in G.EXEC.cfo.jobs) f.on[j] = 1; t.hq.big = 5e8;
  const b = lot(t, 'tower', 0, { c: 45 }); G.buyPlot(t, b.id); t.fund.list = [lot(t, 'offices', 1)]; t.week = 202; G.DO.cre.lets(t, x); assert.equal(b.c, 100); assert.ok(t.fund.own.length > 1, 'and buys another'); for (let i = 0; i < 4; i++) G.DO.cfo.cover(t, f); assert.ok(G.coverOf(t, 'let'), 'finance has it insured'); assert.equal(G.letsNeed(t).length, 0);
});
test('over your line, the chief brings a repair or a purchase to you', () => { const t = co(); t.hq.lv = 3; t.hq.floors = Array(8).fill(null); G.newExecs(t); G.hireExec(t, t.hq.pool.findIndex(p => p.r === 'cre')); const x = t.hq.exec.cre; x.lim = 3; for (const j in G.EXEC.cre.jobs) x.on[j] = 1; t.hq.big = 25e4; const b = lot(t, 'tower', 0, { c: 45 }); G.buyPlot(t, b.id); t.week = 202; G.DO.cre.lets(t, x); assert.ok(b.c < 50); assert.match(G.asksNow(t)[0].n, /Repair a building for/); assert.ok(G.sayYes(t, 'cre')); assert.equal(b.c, 100); });
test('ignoring rentals changes nothing else in the game', () => { const a = co(), b = copy(a); G.newPlots(a); G.newPlots(b); for (const x of [...b.fund.list]) G.buyMine(b, x.id, .3); weeks(a, 30); weeks(b, 30); assert.equal(a.seed, b.seed); near(a.co.you.cash, b.co.you.cash, 1); });
test('a building from before prices moved keeps the 3% a year it had grown', () => {
  const s = co(), b = lot(s, 'desks'); G.buyPlot(s, b.id); const o = copy(s), q = o.fund.own[0]; delete q.pl; q.w = s.week - 156; const m = G.migrate(o), n = m.fund.own[0]; near(n.v, b.v * 1.03 ** 3); assert.equal(n.pl, m.infl.p);
});
test('older saves load with their buildings in good order, and broken ones do not crash', () => {
  const s = co(), b = lot(s, 'flats'); G.buyPlot(s, b.id); const o = copy(s); for (const x of [...o.fund.own, ...o.fund.list]) delete x.c; delete o.me.lets; delete o.cov.on.let; const m = G.migrate(o); assert.equal(m.fund.own[0].c, 100); assert.deepEqual(m.me.lets.own, []); weeks(m, 5); assert.ok(!bad(m));
  const x = copy(s); x.me.lets = { own: [{ k: 'constructor' }, null, { ...copy(b), id: 9e5, loan: { amt: 'x' } }, { ...copy(b), id: b.id }, { ...copy(b), id: 9e5 + 1, c: -5, paid: 'no', loan: { amt: 1e5, r: .06, pay: 900, late: -4, n: 99 } }], cov: 9, man: 'y', hist: [{ t: '<b>' }], bad: 'z', wait: 1e9 }; const y = G.migrate(x); assert.equal(y.me.lets.own.length, 3); assert.equal(new Set(G.allLets(y).map(b => b.id)).size, G.allLets(y).length, 'no two with one number'); assert.equal(y.me.lets.own[0].loan, undefined); assert.equal(y.me.lets.own[2].loan.n, 7); assert.equal(y.me.lets.cov, 0); assert.ok(G.moveWait(y) <= 13); weeks(y, 12); assert.ok(!bad(y));
});
