import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const base = ready({ seed: 3, week: 208, hotels: 8, cash: 9e7, debt: 2e6, mgrs: true, cond: 80, rep: 70, doneAll: true });
const firm = (...rs) => { const s = copy(base); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of rs) { assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === r)), r); s.hq.exec[r].lim = 3; for (const j in G.EXEC[r].jobs) s.hq.exec[r].on[j] = 1; } s.fresh = []; return s; };
const work = (s, r, j, n) => { const x = s.hq.exec[r]; for (let i = 0; i < n && !s.hq.asks[r]; i++) { s.week++; G.DO[r][j](s, x); } return s.hq.asks[r]; };
const ALL = Object.keys(G.EXEC);

test('all eight can be hired, paid, handed their jobs and given a limit, and the tower seats them all', () => {
  assert.equal(ALL.length, 8); assert.deepEqual(G.HQ.map(h => h.seats), [0, 8, 8, 8]); const s = firm(...ALL); assert.equal(G.execs(s).length, 8); assert.equal(G.execs(s).length, G.seats(s));
  for (const r of ALL) { const x = s.hq.exec[r]; assert.ok(x.pay > 0); assert.ok(G.setLim(s, r, 4)); assert.equal(G.LIM[x.lim].y, 25e6); assert.ok(G.payStep(s, r, 1)); for (const j in G.EXEC[r].jobs) assert.ok(G.EXEC[r].jobs[j].length === 2 && G.EXEC[r].jobs[j].every(t => /^[ -~]+$/.test(t)), `${r} ${j}`); }
  const small = copy(base); small.hq.lv = 1; G.newExecs(small); for (const r of ALL) assert.ok(G.hireExec(small, small.hq.pool.findIndex(p=>p.r===r))); assert.equal(G.execs(small).length, 8, 'a small office has all eight seats');
});
test('old limits keep their place, and the new ones reach half a billion', () => { assert.deepEqual(G.LIM.map(l => l.y), [25e4, 1e6, 5e6, Infinity, 25e6, 1e8, 5e8, 1e6]); assert.equal(G.LIMSHOW[0], G.LIMUP); const y = G.LIMSHOW.slice(1).map(i => G.LIM[i].y); assert.deepEqual(y, [...y].sort((a, b) => a - b)); assert.equal(new Set(G.LIMSHOW).size, G.LIM.length); for (const b of G.BIGS) assert.ok(G.LIM.some(l => l.y === b)); });
test('looking for the new three changes nobody else and no other dice', () => {
  const a = copy(base); a.hq.lv = 3; const b = copy(a); b.hq.die3.seed = 5; G.newExecs(a); G.newExecs(b); const old = s => s.hq.pool.filter(p => G.EXEC[p.r].own !== 2), late = s => s.hq.pool.filter(p => G.EXEC[p.r].own === 2);
  assert.deepEqual(old(a), old(b)); assert.notDeepEqual(late(a), late(b)); assert.equal(late(a).length, 3); assert.equal(a.seed, b.seed);
});
// ---------- the line ----------
test('a decision over the line never happens without you, and one under it never waits for you', () => {
  const s = firm(...ALL); s.hq.big = 1e6; let mine_ = 0, alone = 0; const was = {};
  for (const k in G.DECIDE) { was[k] = G.DECIDE[k].go; G.DECIDE[k].go = (s, x, ...a) => { const n = G.sizeOf(s, x, k, a); if (mine_) mine_--; else { alone++; assert.ok(!G.DECIDE[k].ceo && n <= G.soloMax(s, x), `${x.r} did ${k} alone for ${n}`); } return was[k](s, x, ...a); }; }
  try {
    for (let w = 0; w < 156; w++) { G.step(s); s.report = null; s.page = null; if (s.ev) { const c = G.evView(s).c, i = c.findIndex((o, i) => G.callCost(s, i) === 0); G.resolve(s, Math.max(0, i)); } if (s.over) s.over = null;
      for (const a of G.asksNow(s)) { assert.ok(G.DECIDE[a.k].ceo || a.size > G.soloMax(s, a.x), `${a.n} did not need you`); assert.doesNotMatch(a.n + a.why, /undefined|NaN|Infinity|null|</); assert.match(a.n + a.why, /^[ -~]+$/); if (w % 3 === 0) { mine_ = 1; if (!G.sayYes(s, a.r)) G.sayNo(s, a.r); mine_ = 0; } } }
  } finally { for (const k in was) G.DECIDE[k].go = was[k]; }
  assert.ok(alone > 20, `${alone} decisions without you`); assert.ok(s.hq.did > 0);
});
test('moving the line lets them carry on alone, and a yearly limit under it stops them sooner', () => {
  const s = firm('cre'), x = s.hq.exec.cre; s.hq.big = 25e4; assert.ok(work(s, 'cre', 'grow', 60), 'it waits on the desk'); const a = G.askOf(s, 'cre'); assert.ok(a.size > 25e4 && a.why.length > 10); assert.equal(a.x, x);
  assert.ok(G.setBig(s, 5)); assert.equal(s.hq.big, 5e8); assert.equal(G.setBig(s, 9), false); assert.deepEqual(G.asksNow(s), [], 'under the new line it is theirs again'); x.lim = 0; assert.equal(G.soloMax(s, x), 25e4); x.lim = 3; assert.equal(G.soloMax(s, x), 5e8);
});
test('a yes does it, tells the log, and does not use up their year', () => {
  const s = firm('cre'), x = s.hq.exec.cre; s.hq.big = 25e4; work(s, 'cre', 'grow', 60); const a = G.askOf(s, 'cre'), cash = s.co.you.cash, used = G.execSpent(s, x); assert.ok(G.sayYes(s, 'cre')); assert.ok(cash - s.co.you.cash >= a.cash * .99); assert.equal(G.execSpent(s, x), used); assert.equal(s.hq.asks.cre, undefined); assert.equal(x.log[0].w, s.week); assert.equal(G.askOf(s, 'cre'), null);
});
test('a no is a no for a year, and quiets that kind of thing for two months', () => {
  const s = firm('cre'); s.hq.big = 25e4; work(s, 'cre', 'grow', 60); const q = copy(s.hq.asks.cre), cash = s.co.you.cash; assert.ok(G.sayNo(s, 'cre')); assert.equal(s.co.you.cash, cash); assert.equal(G.file(s, s.hq.exec.cre, q.k, q.a), false); s.week += G.NOKIND || 8; G.asksWeek(s); assert.equal(G.file(s, s.hq.exec.cre, q.k, q.a), false, 'the same one again'); assert.equal(G.sayNo(s, 'cre'), false);
});
test('an answer waits its turn, and drops when it is stale, impossible or no longer their job', () => {
  const make = () => { const s = firm('cre'); s.hq.big = 25e4; work(s, 'cre', 'grow', 60); assert.ok(s.hq.asks.cre); return s; };
  let s = make(); s.week = s.hq.asks.cre.w + G.ASKFOR; G.asksWeek(s); assert.equal(s.hq.asks.cre, undefined); s = make(); s.hq.exec.cre.on.grow = 0; G.asksWeek(s); assert.equal(s.hq.asks.cre, undefined); s = make(); const h = s.hotels.find(h => h.id === s.hq.asks.cre.a[0]); G.release(h); h.o = 'mer'; assert.equal(G.asksNow(s).length, 0); assert.equal(G.sayYes(s, 'cre'), false);
  s = make(); s.co.you.cash = 1e4; const c = s.co.you.cash; assert.equal(G.sayYes(s, 'cre'), false); assert.equal(s.co.you.cash, c); assert.ok(s.hq.asks.cre, 'it stays on the desk until there is money');
});
// ---------- day one ----------
test('the property chief has rental buildings to look after on the first day, and buys hotels that earn their price', () => {
  const s = firm('cre'); s.hq.big = 5e8; s.fund.on = 1; const n = s.fund.own.length, hs = G.mine(s).length; for (let i = 0; i < 200 && s.fund.own.length === n; i++) { s.week++; if (!s.fund.list.length && G.fundWeek) G.fundWeek(s); G.DO.cre.lets(s, s.hq.exec.cre); } const x = s.hq.exec.cre; assert.ok(s.fund.own.length > n || s.fund.list.every(b => b.x > 1.04 || G.plotNet(s, b) * 52 / G.plotPrice(s, b) < .045), 'buys the ones that pay');
  const t = firm('cre'); t.hq.big = 5e8; for (const h of t.hotels) if (h.o !== 'you') { h.o = 'ind'; h.cool = 0; h.work = null; } for (let i = 0; i < 80 && G.mine(t).length === hs; i++) { t.week++; G.DO.cre.buy(t, t.hq.exec.cre); } assert.ok(G.mine(t).length > hs); assert.ok(G.ltv(t) < .6);
});
test('the investment chief buys shares on the first day, never more than 8% of the company or much of one business', () => {
  const s = firm('cio'); s.hq.big = 5e8; for (let i = 0; i < 200; i++) { s.week++; G.DO.cio.shares(s, s.hq.exec.cio); } assert.ok(Object.keys(s.fund.port).length > 1); assert.ok(G.fundStock(s) <= G.worth(s) * .09); assert.ok(s.co.you.cash > 0);
});
test('the destinations chief picks a place, pays for each stage and mends it, and operations covers the repairs until then', () => {
  const s = firm('cdo'); s.dest.on = 1; s.hq.big = 25e4; s.co.you.cash = 6e8; const q = work(s, 'cdo', 'plan', 8); if (q) { assert.equal(q.k, 'dest'); assert.ok(G.sayYes(s, 'cdo')); assert.ok(s.dest.list ? Object.keys(s.dest.list).length : G.destAt(s, q.a[0])); }
  assert.equal(G.destBoss(s).r, 'cdo'); const t = firm('coo'); assert.equal(G.destBoss(t).r, 'coo'); t.hq.exec.coo.on.dest = 0; assert.equal(G.destBoss(t), null);
});
test('nobody goes shopping in a crisis, or with the money for next quarter\'s taxes', () => {
  const s = firm('cre', 'cio', 'cdo'); s.hq.big = 5e8; s.co.you.cash = 2e5; s.co.you.debt = 0; const n = G.mine(s).length; assert.ok(G.idle(s) < 2e5); for (let i = 0; i < 60; i++) { s.week++; for (const r of ['cre', 'cio', 'cdo']) for (const j in G.DO[r]) if (j !== 'sell' && j !== 'close') G.DO[r][j](s, s.hq.exec[r]); } assert.equal(G.mine(s).length, n); assert.ok(s.co.you.cash >= 0);
});
// ---------- saves ----------
test('a save from before the desk loads with the line at a million and nothing waiting', () => {
  const s = firm('coo'); for (const k of ['big', 'asks', 'nope', 'die3']) delete s.hq[k]; const m = G.migrate(copy(s)); assert.equal(m.hq.big, 1e6); assert.deepEqual(m.hq.asks, {}); assert.deepEqual(m.hq.nope, {}); assert.ok(Number.isInteger(m.hq.die3.seed)); assert.ok(m.hq.exec.coo); assert.equal(m.hq.exec.cre || null, null); G.step(m); assert.ok(Number.isFinite(G.worth(m)));
});
test('an odd save cannot put anything on the desk that does not belong there', () => {
  const s = firm('cre'); s.hq.big = '5'; s.hq.die3 = 'x'; s.hq.nope = { 'buy,1': 1e9, zap: s.week + 3, buy: s.week + 4 }; s.hq.asks = { cre: { k: 'work', a: ['<b>'], w: s.week }, cio: { k: 'buy', a: [1], w: s.week }, constructor: { k: 'buy', a: [], w: 1 }, coo: null }; const m = G.migrate(copy(s)); assert.equal(m.hq.big, 1e6); assert.deepEqual(m.hq.asks, {}); assert.deepEqual(m.hq.nope, { buy: s.week + 4 }); G.step(m);
  const t = firm('cre'); t.hq.asks = { cre: { k: 'work', a: [99999, 'upgrade'], w: t.week } }; const n = G.migrate(copy(t)); assert.deepEqual(G.asksNow(n), []); G.step(n); assert.equal(n.hq.asks.cre && n.hq.asks.cre.a[0] === 99999, n.hq.asks.cre ? false : undefined);
  const u = firm('cre'); u.hq.big = 25e4; work(u, 'cre', 'grow', 60); const v = G.migrate(copy(u)); assert.deepEqual(G.asksNow(v).map(a => a.n), G.asksNow(u).map(a => a.n), 'what waits is still there after a reload');
});
test('property chief leaves rental buildings bought within the last 52 weeks alone (#578)', () => {
  const s = firm('cre'); const x = s.hq.exec.cre; x.on.lets = 1; x.lim = 3; s.hq.big = 1e9;
  s.week = 102; s.econ.v = 1; // s.week % 4 === 2
  const recent = G.raiseLet(s, 'co', 'shops', 0, 3); assert.ok(recent);
  delete recent.work; recent.u = recent.u.map(() => null); // vacant, negative net
  assert.ok(G.plotNet(s, recent) < 0);
  G.DO.cre.lets(s, x);
  assert.ok(s.fund.own.some(b => b.id === recent.id), 'must not sell a brand-new rental');
  // Once older than 52 weeks, it may be sold
  recent.w = s.week - 60;
  G.DO.cre.lets(s, x);
  assert.ok(!s.fund.own.some(b => b.id === recent.id), 'older losing rental should be sold');
});

test('automatic decision line scales with liquid company size and honors fixed and annual limits', () => {
  const s = firm('cre'), x = s.hq.exec.cre;
  s.hq.big = 1e6; s.co.you.cash = 1e9;
  assert.equal(G.bigLine(s), 1e6);
  assert.ok(G.setBig(s, G.BIGS.length));
  const big = G.bigLine(s); assert.ok(big > 1e7); assert.equal(G.soloMax(s, x), big);
  const restored = G.migrate(copy(s)); assert.equal(G.bigLine(restored), big);
  x.lim = 1; assert.equal(G.soloMax(s, x), 1e6);
  s.co.you.cash = 1e5; assert.equal(G.bigLine(s), 1e6);
  assert.ok(G.setBig(s, 0)); assert.equal(G.bigLine(s), 25e4);
  delete s.hq.bigAuto; assert.equal(G.bigLine(G.migrate(copy(s))), 25e4);
});
