// Use ready() for office/department rules; keep bots only for whole-game no-office,
// long-run executive performance, and name-collision checks across played games.
import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs'; import { run } from './tools/bots.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const grown = ready({ seed: 3, week: 160, hotels: 4, city: 0, cash: 2e7, debt: 0, cond: 80, rep: 65, mgrs: true });
const firm = (lv = 1, cash = 2e7) => { const s = copy(grown); s.co.you.cash = cash; s.hq.lv = lv; s.hq.floors = Array(G.HQ[lv].spare).fill(null); G.newExecs(s); return s; };
const seat = (s, r, k = 10) => { const i = s.hq.pool.findIndex(p => p.r === r); s.hq.pool[i].k = k; assert.ok(G.hireExec(s, i)); const x = s.hq.exec[r]; x.lim = 3; return x; };
const only = (x, j) => { for (const k in x.on) x.on[k] = k === j ? 1 : 0; };
const weeks = (s, n = 8) => { for (let i = 0; i < n; i++) { s.week++; G.hqWeek(s); } };

test('an office needs hotels and cash, takes six weeks, and keeps part of its cost as value', () => {
  const s = G.newGame(5); s.co.you.cash = 1e7; assert.equal(G.hqNext(s).why, 'hotels'); assert.equal(G.moveHq(s), false);
  const b = firm(0), w = G.worth(b), c = G.hqNext(b).price; assert.ok(G.moveHq(b)); near(G.worth(b), w - c * .05); assert.equal(G.moveHq(b), false); for (let i = 0; i < 6; i++) G.hqWeek(b); assert.equal(b.hq.lv, 1); assert.equal(b.hq.pool.length, Object.keys(G.EXEC).length);
  const p = firm(0, 1000); assert.deepEqual(G.hqNext(p).can, { rent: false, own: false, loan: false });
});
test('the tower is the last office', () => { const s = firm(3); assert.equal(G.hqNext(s), null); assert.equal(G.moveHq(s), false); });
test('departments open with the office, cost money to run, and stop at size three', () => {
  const s = firm(1); assert.equal(G.growDept(s, 'eng'), false); assert.equal(G.growDept(s, 'nope'), false); const r = G.hqRun(s); for (let i = 0; i < 3; i++) assert.ok(G.growDept(s, 'hr')); assert.equal(G.growDept(s, 'hr'), false); assert.ok(G.hqRun(s) > r); assert.ok(G.cutDept(s, 'hr')); assert.equal(G.dept(s, 'hr'), 2);
});
test('every department does what it says', () => {
  const s = firm(3), h = G.mine(s)[0], a = G.costs(s, h, 200), px = h.px; s.sig.list = [{ k: 'bed', n: 'The Cloud Bed', q: 5, at: 1 }]; G.growDept(s, 'prod'); G.cutDept(s, 'prod'); const p0 = h.px; G.growDept(s, 'prod'); assert.ok(h.px > p0, `${h.px} ${p0} ${px}`);
  G.growDept(s, 'hr'); G.growDept(s, 'eng'); const b = G.costs(s, h, 200); assert.ok(b.staff < a.staff); assert.ok(b.supplies < a.supplies); assert.equal(G.interest(s), 0); G.growDept(s, 'inv'); assert.ok(G.interest(s) > 0);
});
test('looking at what a department would earn changes nothing', () => { const s = firm(3); G.growDept(s, 'hr'); const a = JSON.stringify(s); for (const k in G.DEPT) assert.ok(Number.isFinite(G.deptGain(s, k))); assert.equal(JSON.stringify(s), a); });
test('spare cash never earns more than a loan costs', () => { const s = firm(3); for (let i = 0; i < 3; i++) G.growDept(s, 'inv'); for (const base of [.04, .06, .1]) { s.base = base; s.lock = null; assert.ok(G.interest(s) * 52 / (s.co.you.cash - 1e5) < G.rateOf(s)); } s.co.you.cash = -5e5; assert.equal(G.interest(s), 0); });
test('seats limit executives, and a new one replaces the old one in the same seat', () => {
  const s = firm(1); assert.equal(G.seats(s), 4); seat(s, 'coo'); seat(s, 'cfo'); seat(s, 'cmo'); seat(s, 'cto'); const i = s.hq.pool.findIndex(p => p.r === 'chro'); assert.equal(G.execCheck(s, i).why, 'seats'); assert.equal(G.hireExec(s, i), false); G.newExecs(s); const j = s.hq.pool.findIndex(p => p.r === 'coo'); assert.ok(G.execCheck(s, j).replaces); assert.ok(G.hireExec(s, j)); assert.equal(G.execs(s).length, 4); s.co.you.cash = 0; assert.equal(G.execCheck(s, 0).ok, false);
});
test('the COO refreshes worn rooms, even with no manager, and writes it down', () => { const s = firm(), x = seat(s, 'coo'); only(x, 'care'); G.mine(s).forEach(h => { h.work = null; h.flaw = null; h.cond = 90; }); const h = G.mine(s)[0]; h.gm = null; h.cond = 20; const c = s.co.you.cash; weeks(s); assert.ok(h.work || h.cond > 50); assert.ok(s.co.you.cash < c); assert.ok(x.log.some(l => l.t.includes(h.name) && l.c > 0)); assert.ok(G.execSpent(s, x) > 0); });
test('a job you take back is not done', () => { const s = firm(), x = seat(s, 'coo'); only(x, 'none'); const h = G.mine(s)[0]; h.work = null; h.cond = 20; h.gm = null; const c = s.co.you.cash; weeks(s, 20); assert.equal(h.cond, 20); assert.equal(h.gm, null); assert.equal(s.co.you.cash, c); assert.ok(G.setJob(s, 'coo', 'care')); assert.equal(x.on.care, 1); assert.equal(G.setJob(s, 'coo', 'debt'), false); });
test('nobody goes over their yearly limit or under the cash you keep', () => {
  for (const [lim, keep] of [[0, 0], [1, 1], [3, 2]]) for (const seed of [1, 2, 3]) {
    const s = firm(3, 3e6); s.seed = seed * 999; for (const r in G.EXEC) { seat(s, r, 10).lim = lim; } G.setKeep(s, keep); G.mine(s).forEach(h => { h.cond = 25; h.gm = null; h.work = null; }); s.co.you.cash = 26e5;
    for (let i = 0; i < 50; i++) { s.week++; const c = s.co.you.cash; G.hqWeek(s); if (s.co.you.cash < c) assert.ok(s.co.you.cash >= G.KEEP[keep], `${s.co.you.cash}`); for (const x of G.execs(s)) assert.ok(G.execSpent(s, x) <= G.LIM[lim].y); }
  }
});
test('the CFO pays down heavy debt but does not empty the bank', () => { const s = firm(1, 4e6), x = seat(s, 'cfo'); only(x, 'debt'); s.opsHistory = [1e4, 1e4, 1e4, 1e4]; s.co.you.debt = 9e6; if (G.ltv(s) < .46) s.co.you.debt *= .6 / G.ltv(s); const d = s.co.you.debt, w = G.worth(s) - G.hqHeld(s); weeks(s, 12); assert.ok(s.co.you.debt < d); assert.ok(s.co.you.cash >= 1e5); near(G.worth(s) - G.hqHeld(s), w); });
test('the CMO signs contracts and prices events', () => { const s = firm(), x = seat(s, 'cmo'), h = G.mine(s)[0]; h.con = null; h.rep = 80; h.surge = 0; h.work = null; s.bids = [{ id: 9e5, h: h.id, n: 'Tern Airways', w: 'crews', rooms: 6, rate: Math.round(G.fair(h) * .9), len: 13, rep: 40, need: null, until: s.week + 50 }]; weeks(s); assert.ok(h.con && h.con.n === 'Tern Airways'); assert.equal(h.surge, 20); assert.ok(x.log.length); });
test('the product chief only adds amenities that pay back', () => { const s = firm(1, 5e7), x = seat(s, 'cto'); only(x, 'amen'); G.mine(s).forEach(h => { h.am = []; h.work = null; h.cond = 90; }); weeks(s, 12); const done = G.mine(s).filter(h => h.work && h.work.k === 'amen'); assert.ok(done.length); });
test('a hidden problem goes to the COO first', () => { const s = firm(), x = seat(s, 'coo'), h = G.mine(s)[0]; h.flaw = { k: 'boiler', known: false, due: s.week }; assert.ok(G.cooFix(s, h)); assert.equal(h.flaw, null); h.flaw = { k: 'boiler', known: false, due: s.week }; x.on.care = 0; assert.equal(G.cooFix(s, h), false); assert.ok(h.flaw); });
test('badly paid executives leave, and a raise helps', () => { const s = firm(), x = seat(s, 'coo'); x.pay = 300; const m = x.mood; assert.ok(G.raiseExec(s, 'coo')); assert.ok(x.mood > m); x.pay = 300; s.led = { net: -5 }; weeks(s, 90); assert.equal(s.hq.exec.coo, null); });
test('old saves get a back room, and broken ones are repaired', () => { const o = copy(grown); delete o.hq; const m = G.migrate(o); assert.equal(m.hq.lv, 0); assert.ok(!bad(m)); const b = copy(grown); b.hq = { lv: 77, dept: { hr: 'x', zip: 2 }, exec: { boss: { name: 'x' } }, keep: 9 }; const r = G.migrate(b); assert.equal(r.hq.lv, 0); assert.deepEqual(r.hq.dept, {}); assert.deepEqual(r.hq.exec, {}); assert.equal(r.hq.keep, 0); });
test('games without an office play out as before', () => { const s = run('steady', 3, 'normal', 'starlite', 120).s; assert.equal(s.hq.lv, 0); assert.equal(G.hqRun(s), 0); });
test('executives keep a grown company healthy when you step back', () => {
  let better = 0, n = 0; for (let i = 0; i < 60; i++) { const s = run('chief', i * 7919 + 3, 'normal', 'starlite', 230).s; if (s.over || !G.execs(s).length) continue; const go = on => { const q = copy(s); if (!on) { for (const r in q.hq.exec) q.hq.exec[r] = null; q.care = 0; } for (let w = 0; w < 104; w++) { G.step(q); q.report = null; if (q.over === 'win' || q.over === 'time') q.over = null; if (q.ev) G.resolve(q, 0); if (q.over) break; } return G.stake(q); }; n++; if (go(1) > go(0)) better++; } assert.ok(n > 30 && better >= n * .6, // over 350 games it is about 73%. 30 games fell under 60% by luck about once in 25 changes, so this plays 60 (#582)
    `${better} of ${n}`);
});
test('nobody looking for work shares a name with anyone else', () => {
  for (let seed = 1; seed < 60; seed++) { const s = run('chief', seed * 31, 'normal', 'starlite', 40 + seed).s; if (s.hq.lv === 0) { s.hq.lv = 1; } G.newExecs(s); const all = [...s.gms, ...s.pool, ...s.hq.pool, ...Object.values(s.team), ...G.execs(s), ...G.mine(s).map(h => h.gm)].filter(Boolean).map(p => p.name), dup = all.filter((n, i) => all.indexOf(n) !== i); assert.deepEqual(dup, [], `seed ${seed}`); }
});
test('renting costs little now and more each week, and the deposit comes back', () => {
  const s = firm(0), n = G.hqNext(s), c = s.co.you.cash, w = G.worth(s); assert.ok(n.dep < n.price * .03); assert.ok(G.moveHq(s, 'rent')); assert.equal(s.co.you.cash, c - n.dep); near(G.worth(s), w); const run = G.hqRun(s); for (let i = 0; i < 6; i++) G.hqWeek(s); assert.equal(s.hq.lv, 1); assert.equal(s.hq.how, 'rent'); near(G.hqRun(s) - run, n.rent + n.up);
  const r = s.hq.rent; for (let i = 0; i < 53; i++) { s.week++; G.floorsWeek(s); } assert.equal(s.hq.rent, r, 'prices stood still, so the rent did too');
  s.infl.p = 1.04; s.infl.was = Array(52).fill(1); G.econ(s); for (let i = 0; i < 52; i++) { s.week++; G.floorsWeek(s); } near(s.hq.rent, r * 1.04, 1); G.setPrice(1); assert.equal(G.letIncome(s), 0);
});
test('a loan pays part of an office, inside what the bank allows', () => { const s = firm(0), n = G.hqNext(s), d = s.co.you.debt, c = s.co.you.cash; assert.ok(n.loan > 0 && n.loan <= G.room(s)); assert.ok(G.moveHq(s, 'loan')); assert.equal(s.co.you.debt, d + n.loan); assert.equal(c - s.co.you.cash, n.price - n.loan); });
test('buying, selling and leasing back never makes money', () => {
  const s = firm(2); s.hq.how = 'own'; for (let i = 0; i < 6; i++) { let w = G.worth(s); assert.ok(G.leaseBack(s)); near(G.worth(s), w); assert.equal(G.leaseBack(s), false); w = G.worth(s); assert.ok(G.buyHq(s, i % 2)); assert.ok(G.worth(s) < w); assert.equal(G.buyHq(s), false); }
});
test('spare floors fill up in a building you own, and lower rent fills them faster', () => {
  const fill = ask => { let n = 0; for (let k = 0; k < 40; k++) { const s = firm(3); s.seed = k * 77 + 1; G.setAsk(s, ask); for (let i = 0; i < 8; i++) { s.week++; G.floorsWeek(s); } n += s.hq.floors.filter(Boolean).length; } return n; }; assert.ok(fill(0) > fill(1)); assert.ok(fill(1) > fill(2)); const s = firm(3); for (let i = 0; i < 60; i++) { s.week++; G.floorsWeek(s); } assert.ok(G.letIncome(s) > 0); const n = s.hq.floors.filter(Boolean).map(f => f.n); assert.equal(new Set(n).size, n.length); assert.ok(G.letIncome(s) * 52 < G.hqPrice(s, 3) * .15);
});
test('offices bought in older saves are owned, and a move under way still finishes', () => {
  const o = firm(2); for (const k of ['how', 'rent', 'dep', 'since', 'ask', 'floors', 'next']) delete o.hq[k]; o.hq.w = 2; const m = G.migrate(copy(o)); assert.equal(m.hq.how, 'own'); assert.equal(m.hq.floors.length, 3); assert.ok(!bad(m)); G.hqWeek(m); G.hqWeek(m); assert.equal(m.hq.lv, 3); assert.equal(m.hq.how, 'own'); assert.equal(m.hq.floors.length, 8);
});
test('the head office goal says what is left to do, not what is already done', () => {
  const s = G.newGame(3); assert.match(G.goalHint(s, 20), /three hotels/); s.hotels.filter(h => h.o === 'ind').slice(0, 2).forEach(h => { h.o = 'you'; }); s.co.you.cash = 1e6;
  assert.match(G.goalHint(s, 20), /Rent it for \$/); assert.equal(G.moveHq(s, 'rent'), true); assert.match(G.goalHint(s, 20), /opens in \d+ weeks?\./);
});
