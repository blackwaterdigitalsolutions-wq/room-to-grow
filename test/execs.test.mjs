import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 1e-6) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const grown = ready({ seed: 3, week: 160, hotels: 4, city: 0, cash: 3e7, debt: 0, cond: 80, rep: 65 }); Object.assign(grown, { over: null, ev: null, report: null });
const firm = (lv = 3, cash = 3e7) => { const s = copy(grown); s.co.you.cash = cash; s.hq.lv = lv; s.hq.floors = Array(G.HQ[lv].spare).fill(null); G.newExecs(s); return s; };
const seat = (s, r) => { assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === r))); const x = s.hq.exec[r]; x.lim = 3; return x; };
const only = (x, j) => { for (const k in x.on) x.on[k] = k === j ? 1 : 0; }, weeks = (s, n = 8) => { for (let i = 0; i < n; i++) { s.week++; G.hqWeek(s); } };

test('the tower has a seat for everybody, the chief people officer included', () => {
  const s = firm(); assert.equal(G.seats(s), 8); for (const r of Object.keys(G.EXEC)) seat(s, r); assert.equal(G.execs(s).length, 8); assert.equal(s.hq.exec.chro.r, 'chro'); assert.deepEqual(Object.keys(s.hq.exec.chro.on).slice(0, 5), ['posts', 'glad', 'grow', 'heads', 'school']); assert.deepEqual(Object.keys(s.hq.exec.chro.on), Object.keys(G.EXEC.chro.jobs));
});
test('the fifth seat uses its own dice, so the other four people are the ones you would have met before', () => {
  const a = firm(), b = copy(a); b.hq.die.seed = 99; G.newExecs(a); G.newExecs(b); const four = s => s.hq.pool.filter(p => p.r !== 'chro').map(p => [p.r, p.k, p.face, p.pay]); assert.deepEqual(four(a), four(b)); assert.equal(a.seed, b.seed); const own = s => s.hq.pool.find(p => p.r === 'chro').face; assert.notEqual(own(a), own(b));
});
test('with nobody hired nothing changes, and an ordinary person changes nothing either', () => {
  const s = firm(); assert.equal(G.leadLift(s), 0); assert.equal(G.staffCare(s), G.dept(s, 'hr') * 5); const x = seat(s, 'coo'); x.lead = G.LEADMID; x.loy = G.LOYMID; assert.equal(G.leadLift(s), 0); near(G.quitAt(x), 20); near(G.matchPay(x), 1.35);
});
test('leadership lifts the mood of managers, up to a limit', () => {
  const s = firm(), x = seat(s, 'coo'), h = G.mine(s).find(h => h.gm) || G.mine(s)[0]; if (!h.gm) h.gm = { ...G.gmPerson(s), mood: 50 }; x.lead = 5; const a = G.payAim(s, h); x.lead = 8; const b = G.payAim(s, h); if (a < 98) near(b, a + 1.8, .01); for (const r of ['cfo', 'cmo', 'cto', 'chro']) seat(s, r); for (const y of G.execs(s)) y.lead = 10; assert.equal(G.leadLift(s), 8); for (const y of G.execs(s)) y.lead = 1; assert.equal(G.leadLift(s), -8);
});
test('expertise: the people officer saves on staff the way a bigger People team does', () => {
  const s = firm(), h = G.mine(s)[0], a = G.costs(s, h, 100).staff, x = seat(s, 'chro'); x.k = 10; assert.equal(G.hrSize(s), G.dept(s, 'hr') + 1); assert.ok(G.costs(s, h, 100).staff < a);
});
test('loyalty: loyal people put up with more and cost less to keep', () => {
  const s = firm(), x = seat(s, 'cfo'); x.loy = 100; const q = G.quitAt(x), m = G.matchPay(x); x.loy = 0; assert.ok(G.quitAt(x) > q + 10); assert.ok(G.matchPay(x) > m + .25);
  const t = firm(), y = seat(t, 'cfo'); y.mood = 21; y.loy = 0; y.pay = 500; weeks(t, 1); assert.equal(t.hq.exec.cfo, null, 'walks out early'); const u = firm(), z = seat(u, 'cfo'); z.mood = 21; z.loy = 100; z.pay = 500; weeks(u, 1); assert.ok(u.hq.exec.cfo, 'stays a while');
});
test('loyalty grows with years, mood and options', () => {
  const s = firm(), x = seat(s, 'cmo'), a = G.loyAim(s, x); s.week += 156; assert.ok(G.loyAim(s, x) > a + 20); const b = G.loyAim(s, x); x.mood = 90; assert.ok(G.loyAim(s, x) > b); const c = G.loyAim(s, x); x.opt = { g: 1, w: s.week, n: 1000, used: 0, strike: 1 }; assert.ok(G.loyAim(s, x) > c || c === 100);
});
test('pay moves in steps. Up and down again only loses, and there is a floor and a ceiling', () => {
  const s = firm(), x = seat(s, 'coo'), p = x.pay, m = x.mood, l = x.loy; assert.ok(G.payStep(s, 'coo', 1)); near(x.pay, p * 1.1, 6); assert.equal(x.mood, m + 10); assert.ok(G.payStep(s, 'coo', -1)); near(x.pay, p, 12); assert.ok(x.mood < m && x.loy < l);
  for (let i = 0; i < 40; i++) G.payStep(s, 'coo', -1); assert.ok(x.pay >= G.execPay(x.k, s) * .59); assert.equal(G.canPay(s, 'coo', -1), false); for (let i = 0; i < 40; i++) G.payStep(s, 'coo', 1); assert.ok(x.pay <= G.execPay(x.k, s) * 3.01); assert.equal(G.canPay(s, 'coo', 1), false); assert.equal(G.payStep(s, 'cfo', 1), false, 'nobody there');
});
test('the people officer fills posts, trains leads, keeps people and coaches executives, inside the limits', () => {
  const s = firm(2), x = seat(s, 'chro'); x.k = 10; s.crew.run = 0; for (const h of G.mine(s)) { h.crew = {}; h.work = null; } only(x, 'posts'); const before = G.mine(s).flatMap(h => G.leads(h)).length; weeks(s, 12); assert.ok(G.mine(s).flatMap(h => G.leads(h)).length > before); assert.ok(x.used.x > 0); assert.ok(x.log.some(l => /hired|training/.test(l.t)));
  const t = firm(2), y = seat(t, 'chro'), z = seat(t, 'coo'); y.k = 10; only(y, 'glad'); only(z, 'none'); z.mood = 40; const pay = z.pay; for (const h of G.mine(t)) { if (h.gm) h.gm.mood = 90; h.crew = {}; } weeks(t, 1); assert.ok(z.pay > pay); assert.ok(z.mood > 40);
  const u = firm(2), a = seat(u, 'chro'), b = seat(u, 'cfo'); a.k = 10; only(a, 'grow'); only(b, 'none'); a.lead = 8; b.lead = 3; u.week = Math.ceil(u.week / 4) * 4 - 1; const cash = u.co.you.cash; weeks(u, 1); assert.ok(b.lead > 3.3); assert.ok(u.co.you.cash < cash);
  const v = firm(2), c = seat(v, 'chro'); c.k = 10; v.co.you.cash = 5e4; for (const h of G.mine(v)) h.crew = {}; v.crew.run = 0; const was = v.co.you.cash; weeks(v, 6); assert.equal(v.co.you.cash, was, 'leaves the cash you said to leave');
});
test('the people officer leaves leads alone where a manager looks after them', () => {
  const s = firm(2), x = seat(s, 'chro'); x.k = 10; only(x, 'posts'); s.crew.run = 1; for (const h of G.mine(s)) { h.crew = {}; h.gm = h.gm || { ...G.gmPerson(s), mood: 70 }; } weeks(s, 6); assert.equal(G.mine(s).flatMap(h => G.leads(h)).length, 0);
});
test('executives in an older save get sensible bars, the same on every load, and keep their jobs and options', () => {
  const s = firm(); for (const r of ['coo', 'cfo', 'cmo', 'cto']) seat(s, r); s.week += 120; const x = s.hq.exec.coo; x.on.rates = 0; x.opt = { g: 1, w: s.week - 30, n: 1000, used: 0, strike: 1 };
  const old = copy(s); delete old.hq.die; for (const r in old.hq.exec) { delete old.hq.exec[r].lead; delete old.hq.exec[r].loy; } old.hq.pool = old.hq.pool.filter(p => p.r !== 'chro'); for (const p of old.hq.pool) { delete p.lead; delete p.loy; }
  const a = G.migrate(copy(old)), b = G.migrate(copy(old)); assert.deepEqual(a.hq, b.hq); for (const y of G.execs(a)) { assert.ok(y.lead >= 2 && y.lead <= 9, y.lead); assert.ok(y.loy >= 20 && y.loy <= 90, y.loy); } assert.equal(a.hq.exec.coo.on.rates, 0); assert.deepEqual(a.hq.exec.coo.opt, x.opt); assert.equal(a.hq.exec.coo.pay, x.pay); assert.ok(Math.abs(G.leadLift(a)) < 5);
  const bad = copy(s); bad.hq.exec.coo.lead = 'x'; bad.hq.exec.coo.loy = 1e9; bad.hq.die = { seed: null }; const m = G.migrate(bad); assert.ok(m.hq.exec.coo.lead >= 1 && m.hq.exec.coo.loy <= 100); assert.ok(Number.isInteger(m.hq.die.seed));
});
test('poach event skips executives already paid far above market so pay cannot compound forever (#572)', () => {
  const s = firm(); const coo = seat(s, 'coo');
  const poach = G.CALL.find(e => e.t === 'Someone wants your best executive');
  assert.ok(poach, 'poach call must exist');
  coo.pay = Math.round(G.execPay(coo.k, s) * 1.65);
  assert.equal(poach.w(s), 0);
  const cfo = seat(s, 'cfo');
  cfo.pay = Math.round(G.execPay(cfo.k, s));
  assert.ok(poach.w(s) > 0);
  assert.equal(poach.x(s).r, 'cfo');
});
test('poach offers expire and cannot increase pay beyond the market ceiling', () => {
  const s = firm(), e = seat(s, 'cfo'), call = G.CALL.find(x => x.t === 'Someone wants your best executive');
  e.pay = Math.round(G.execPay(e.k, s)); const first = call.x(s);
  for (let i = 0; i < 6; i++) call.c(s, first)[0][1](s);
  assert.ok(e.pay <= G.execPay(e.k, s) * 1.6);
  e.pay = Math.ceil(G.execPay(e.k, s) * 2); const was = e.pay;
  assert.equal(call.c(s, first)[0][0], 'Carry on'); call.c(s, first)[0][1](s); assert.equal(e.pay, was);
  assert.equal(call.c(s, {...first, face: first.face+1})[0][0], 'Carry on');
});
test('new executive candidates and hired staff do not share surnames', () => {
  const s = firm(); for (const r of Object.keys(G.EXEC)) seat(s,r); G.newExecs(s);
  const names = [...G.execs(s), ...s.hq.pool].map(x => x.name.split(' ').at(-1));
  assert.equal(new Set(names).size, names.length);
});
test('a stale or unavailable poaching call has a safe no-cost choice', () => {
  const s = firm(), call = G.CALL.find(x => x.t === 'Someone wants your best executive');
  assert.equal(call.w(s), 0);
  assert.deepEqual(call.x(s), {});
  const choices = call.c(s, call.x(s)); assert.equal(choices.length, 1);
  const cash = s.co.you.cash; choices[0][1](s); assert.equal(s.co.you.cash, cash);
});
