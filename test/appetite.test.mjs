import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const firm = (cash, o = {}, rs = Object.keys(G.EXEC)) => { const s = ready({ seed: 819, week: 160, hotels: 12, cash, mgrs: true, cond: 80, rep: 75, openCities: [1, 2], ...o }); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of rs) { G.hireExec(s, s.hq.pool.findIndex(p => p.r === r)); for (const j in G.EXEC[r].jobs) s.hq.exec[r].on[j] = 1; } s.co.you.cash = cash; s.fresh = []; return s; };
test('no hunger without ten million to spare, and every number is the old one', () => {
  const s = firm(9e6); assert.equal(G.hunger(s), 0); assert.equal(G.looksAt(0), 1); assert.equal(G.sitesMost(s), 3); assert.equal(G.tiredMost(s), 4); assert.deepEqual([G.GROWBACK(0), G.AMENBACK(0), G.LOTBACK(0), G.CITYNEED(0)], [.16, 156, 7, 3]); assert.equal(G.BUYBACK(s, 0), Math.max(.075, G.rateOf(s) + .01)); for (const x of G.execs(s)) assert.equal(G.limOf(s, x), 1e6);
});
test('hunger grows with idle cash, waits for debts and taxes first, and stops in a crisis', () => {
  const a = [2e7, 4e7, 6e8].map(c => G.hunger(firm(c))); assert.ok(a[0] <= a[1] && a[1] <= a[2] && a[2] === 1); const s = firm(6e8); s.notes.push({ to: 'x', h: 'y', amt: 5.95e8, due: s.week + 20, r: .09 }); assert.equal(G.hunger(s), 0); const t = firm(6e8); t.hold = t.week + 5; assert.equal(G.hunger(t), 0);
});
test('a limit that scales is a million while money is short, and grows with what is idle. One you set stays', () => {
  const s = firm(6e8), x = s.hq.exec.cre; assert.equal(x.lim, G.LIMUP); assert.ok(G.limOf(s, x) > 1e8); x.lim = 1; assert.equal(G.limOf(s, x), 1e6); assert.equal(G.heldBack(s).length, 1); assert.equal(G.scaleLims(s), 1); assert.equal(x.lim, G.LIMUP); assert.equal(G.heldBack(firm(5e6)).length, 0); x.lim = 0; assert.equal(G.limOf(s, x), 25e4);
});
test('with money to burn they start far more in a year, and keep the reserve', () => {
  const go = cash => { const s = firm(cash, {}, ['coo', 'cre', 'cto']); G.setBig(s, 3); let n = 0, was = new Set(); for (let w = 0; w < 26; w++) { s.ev = s.report = s.over = null; G.step(s); const at = G.mine(s).filter(h => h.work && h.work.k !== 'build'); n += at.filter(h => !was.has(h.id)).length; was = new Set(at.map(h => h.id)); } assert.ok(s.co.you.cash >= G.KEEP[s.hq.keep]); return n; };
  assert.ok(go(6e8) > go(9e6) * 1.5);
});
test('the list names a job for each hotel and a reason that is true', () => {
  const s = firm(6e8), l = G.backlog(s); assert.ok(l.length > 3); const o = l.find(o => ['amen', 'better'].includes(o.k)) || l[0], [r, j] = G.WHOSE[o.k]; for (const q of l) { assert.ok(q.c > 0 && G.fits(G.mine(s).find(h => h.id === q.h), q.k, q.a)); }
  const why = f => { const t = copy(s); f(t); return G.jobWait(t, o); }; assert.equal(why(t => { t.hq.exec[r] = null; }), 'seat'); assert.equal(why(t => { t.hq.exec[r].on[j] = 0; }), 'job'); assert.equal(why(t => { t.hold = t.week + 9; }), 'crisis'); assert.equal(why(t => { t.co.you.cash = 1e5; }), 'cash');
  assert.equal(why(t => { t.hq.big = 1; }), 'line'); assert.equal(why(t => { t.hq.big = 5e8; t.hq.exec[r].lim = 1; t.hq.exec[r].used = { w: t.week, x: 1e6 }; }), 'limit');
});
test('your word for the whole list spends no more than is spare and leaves half the hotels alone', () => {
  const s = firm(6e8), l = G.backlog(s), cash = s.co.you.cash, go = G.startable(s, l), n = G.startAll(s, l); assert.equal(n, go.length); assert.ok(n > 1 && n <= 6); assert.equal(Math.round(cash - s.co.you.cash), Math.round(go.reduce((a, o) => a + o.c, 0))); const p = firm(3e6), i = G.idle(p); G.startAll(p, G.backlog(p)); assert.ok(3e6 - p.co.you.cash <= Math.max(0, i)); assert.equal(G.startable(Object.assign(firm(6e8), { hold: 999 }), l).length, 0);
});
test('what the company needs to grow is said in words', () => {
  const s = firm(6e8), w = G.growWaits(s); assert.deepEqual(w.map(o => o.j), ['buy', 'build', 'rivals']); s.hq.exec.cio = null; assert.equal(G.growWaits(s)[2].w, 'seat'); s.hq.exec.cre.on.buy = 0; assert.equal(G.growWaits(s)[0].w, 'job');
});
