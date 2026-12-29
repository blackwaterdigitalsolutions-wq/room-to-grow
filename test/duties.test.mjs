import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const grown = ready({ seed: 3, week: 160, hotels: 5, cash: 3e7, debt: 2e6, mgrs: true, cond: 80, rep: 70 });
const firm = (...rs) => { const s = copy(grown); s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of rs) { assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === r))); s.hq.exec[r].lim = 3; } s.fresh = []; return s; };
const call = (s, t, h, x) => { s.ev = { i: G.EV.findIndex(e => e.t === t), h: h && h.id, x }; return s; };
const run = (s, r, j, n = 6) => { const x = s.hq.exec[r]; for (let i = 0; i < n; i++) { s.week++; G.DO[r][j](s, x); } return x; };

test('every call on the list is a real one, and belongs to a job that exists', () => {
  for (const [t, [r, j]] of Object.entries(G.CALLS)) { assert.ok(G.EV.some(e => e.t === t), t); assert.ok(G.EXEC[r].jobs[j], `${r} ${j}`); }
  for (const r in G.DO) for (const j in G.DO[r]) assert.ok(G.EXEC[r].jobs[j], `${r} ${j}`);
});
test('the operating officer answers an everyday call, pays for it, and the week keeps its news', () => {
  const s = firm('coo'), h = G.mine(s)[0], cash = s.co.you.cash; s.fresh = ['News']; call(s, 'Burst pipe', h);
  assert.ok(G.execTakes(s)); assert.equal(s.ev, null); assert.equal(cash - s.co.you.cash, h.rooms * 160); assert.equal(s.hq.exec.coo.used.x, h.rooms * 160); assert.equal(s.fresh[0], 'News'); assert.match(s.fresh.at(-1), /had a burst pipe fixed at/); assert.match(s.hq.exec.coo.log[0].t, /burst pipe/); assert.deepEqual(s.hq.now, []);
});
test('it comes to you when the job is yours, the seat is empty, or it costs more than they may spend', () => {
  const held = f => { const s = firm('coo'); call(s, 'Burst pipe', G.mine(s)[0]); f(s); const was = copy(s); assert.equal(G.execTakes(s), false); assert.deepEqual(copy(s), was); };
  held(s => { s.hq.exec.coo.on.calls = 0; }); held(s => { s.hq.exec.coo = null; }); held(s => { s.hq.exec.coo.lim = 0; s.hq.exec.coo.used = { w: s.week, x: 25e4 }; }); held(s => { s.co.you.cash = 5e4; });
});
test('your family, your standing and a fight for the company always come to you', () => {
  for (const t of ['An offer for everything', 'The board meets', 'What is it all for?', 'The winter gala', 'A letter from Uncle Walt', 'The account is empty', 'Somebody is buying your shares', 'The vote on your company']) { assert.ok(G.EV.some(e => e.t === t), t); assert.equal(G.CALLS[t], undefined, t); }
});
test('the people officer keeps leads and department heads when a rival calls', () => {
  const s = firm('chro'), h = G.mine(s)[0]; h.crew = { desk: { r: 'desk', name: 'Ann Lee', face: 1, k: 6, pay: 300, mood: 60, since: 1, weeks: 20 } }; call(s, 'Someone wants to hire your people', h, { r: 'desk', o: 'mer' }); assert.ok(G.execTakes(s)); assert.ok(h.crew.desk.pay > 300);
  s.team.ops = { r: 'ops', name: 'Bo Tan', k: 4, pay: 1500, face: 2 }; call(s, 'Someone is hiring your people', null, { r: 'ops' }); assert.ok(G.execTakes(s)); assert.equal(s.team.ops.pay, 1875);
});
test('a lawsuit is settled by the finance officer', () => { const s = firm('cfo'), h = G.mine(s)[0], c = s.co.you.cash; call(s, 'Somebody is suing you', h, { c: 0 }); assert.ok(G.execTakes(s)); assert.equal(c - s.co.you.cash, G.suitFor(h)); });
test('finance pays down the credit line and buys the cover you have not chosen', () => {
  const s = firm('cfo'); s.opsHistory = [1e4, 1e4, 1e4, 1e4]; s.cl = { lim: 2e6, used: 1e6, auto: 0, at: 1, k: 0, over: 0 }; run(s, 'cfo', 'debt', 1); assert.equal(s.cl.used, 0);
  assert.ok(G.setCover(s, 'ill', 1)); run(s, 'cfo', 'cover'); assert.deepEqual(Object.keys(s.cov.on).sort(), G.coverKinds(s).sort()); assert.equal(s.cov.on.ill, 1, 'your own choice stays');
});
test('operations sets staffing by what it earns, and never moves a hotel to lean', () => {
  const s = firm('coo'), hs = G.mine(s); hs.forEach(h => { h.staff = 1; }); run(s, 'coo', 'level', 10); assert.ok(hs.every(h => h.staff >= 1)); for (const h of hs) if (h.staff === 2) assert.ok(G.staffView(s, h)[2].profit > 0);
});
test('operations plants for the season and has the app fixed', () => {
  const s = firm('coo'); for (const k of ['farm', 'app']) { G.startBiz(s, k); s.biz[k].w = 0; s.biz[k].lv = 2; } s.biz.app.down = 4; s.biz.app.crew = 0; for (const h of G.mine(s)) if (!h.am.includes('bfast')) h.am.push('bfast');
  s.week = 52 * 4 + 7; const x = run(s, 'coo', 'side', 4); assert.equal(s.biz.app.crew, 1); assert.ok(s.biz.farm.next === null || G.CROP[s.biz.farm.next].y[1] > 1); assert.ok(x.used.x >= 0);
});
test('operations runs the farm store inside the limit, and leaves it to a farm manager', () => {
  const make = () => { const s = firm('coo'); G.startBiz(s, 'farm'); s.biz.farm.w = 0; s.biz.farm.lv = 2; for (const h of G.mine(s)) h.am = ['bfast', 'dine']; s.week = s.hq.exec.coo.used.w = 52 * 4 + 1; return s; };
  let s = make(), f = s.biz.farm, x = run(s, 'coo', 'side', 4); assert.ok(G.storeOn(f)); assert.ok(f.breed); assert.ok(x.log.some(l => /farm store/.test(l.t))); const seed = f.next ? 1500 * f.lv : 0; assert.equal(x.used.x, G.breedCost(f, f.breed.k) + seed);
  s = make(); f = s.biz.farm; s.hq.exec.coo.lim = 0; s.hq.exec.coo.used = { w: s.week, x: 25e4 }; const cash = s.co.you.cash; run(s, 'coo', 'side', 4); assert.equal(f.breed, null); assert.equal(f.next, null); assert.ok(s.co.you.cash >= cash);
  s = make(); f = s.biz.farm; G.openStore(s); f.boss = 1; const was = JSON.stringify(f); run(s, 'coo', 'side', 4); assert.equal(JSON.stringify(f), was);
});
test('marketing books events that pay, turns down the rest, and leaves a manager who has the desk alone', () => {
  const s = firm('cmo'), [a, b] = G.mine(s), o = (id, h, pay, rooms) => ({ id, h: h.id, k: 'conf', tier: 1, who: 'Guild', rooms, days: 2, pay, until: s.week + 9 }); a.occ = b.occ = .5; b.evAuto = true;
  s.desk.offers = [o(1, a, 9000, 5), o(2, a, 10, a.rooms), o(3, b, 9000, 5)]; const c = s.co.you.cash; run(s, 'cmo', 'desk', 1); assert.deepEqual(s.desk.offers.map(x => x.id), [3]); assert.equal(s.co.you.cash - c, 9000);
});
test('marketing looks after regulars just before they come', () => {
  const s = firm('cmo'), m = (id, at, st = 'here') => ({ id, l: 2, st, at, visits: 1, comp: 0, used: 0, perkOn: 0, rival: null, last: '' }); s.regs.met = [m('clara', s.week + 2), m('devon', s.week + 9), m('tessa', 0, 'won')]; run(s, 'cmo', 'regs', 1); assert.deepEqual(s.regs.met.map(x => x.comp), [1, 0, 0]); assert.equal(s.regs.met[2].perkOn, 1);
});
test('campaigns only start when they earn more than they cost, and a loser is stopped', () => {
  const s = firm('cmo'), hs = G.mine(s); run(s, 'cmo', 'promo', 10); for (const h of hs) for (const k in h.promo || {}) assert.ok(h.promo[k].l > 0); for (const h of hs) for (const k of ['flash', 'open', 'fair']) assert.ok(!(h.promo || {})[k], 'campaigns that end stay your call');
  const t = firm('cmo'), h = G.mine(t)[0]; h.am = []; assert.ok(G.setPromo(t, h, 'wedding', 3)); h.promo.wedding.w = t.week - 20; assert.ok(G.promoPlan(t, h, 'wedding', 3).net < 0); run(t, 'cmo', 'promo', 15); assert.ok(!h.promo.wedding || h.promo.wedding.l < 3);
});
test('product leaves company prices alone', () => { const s = firm('cto'); for (const k of Object.keys(G.EXTRA)) assert.ok(G.setStd(s, k, -1)); const was = G.mine(s).map(h => JSON.stringify(h.xt)); run(s, 'cto', 'extra', 12); assert.deepEqual(G.mine(s).map(h => JSON.stringify(h.xt)), was); });
test('product rebuilds floors inside the limit', () => { const s = firm('cto'), x = run(s, 'cto', 'beds', 20), n = G.mine(s).filter(h => h.redo).length; assert.ok(n > 0); assert.ok(x.used.x > 0); const t = firm('cto'); t.co.you.cash = 5e4; run(t, 'cto', 'beds', 20); assert.ok(G.mine(t).every(h => !h.redo)); });
test('people fills empty departments, and uses the academy without choosing executives', () => {
  const s = firm('chro'); s.pool = ['ops', 'mkt'].map((r, i) => ({ r, k: 4, name: ['Cy Marsh', 'Di Novak'][i], pay: 900, face: i })); run(s, 'chro', 'heads', 3); assert.ok(s.team.ops && s.team.mkt);
  s.hq.dept.hr = 2; assert.ok(G.openAca(s)); for (const h of G.mine(s)) h.crew = {}; run(s, 'chro', 'school', 1); assert.equal(s.aca.list.length, 1); s.aca.list = []; s.aca.ready = [{ name: 'Ed Pryce', face: 3, w: s.week }]; run(s, 'chro', 'school', 1); assert.equal(s.aca.ready.length, 0); assert.ok(G.mine(s).some(h => G.leads(h).some(p => p.name === 'Ed Pryce')));
  s.team.fin = { r: 'fin', k: 5, name: 'Flo Tan', pay: 900, face: 4, cert: 'exec' }; run(s, 'chro', 'school', 3); assert.equal(s.team.fin.name, 'Flo Tan'); assert.equal(s.hq.exec.cfo || null, null);
});
test('an executive from an older save keeps the jobs they had, and you are told once about the rest', () => {
  const s = firm('coo', 'cmo'); for (const x of G.execs(s)) for (const j of Object.keys(G.DUTY[x.r])) delete x.on[j]; delete s.hq.more; const t = G.migrate(copy(s)), n = () => t.feed.filter(f => /can take on more work/.test(f.t)).length;
  call(t, 'Burst pipe', G.mine(t)[0]); assert.equal(G.execTakes(t), false); t.ev = null; for (let i = 0; i < 3; i++) { t.week++; G.hqWeek(t); } assert.equal(n(), 1); assert.equal(t.hq.exec.coo.on.calls, undefined);
  assert.ok(G.allJobs(t, 'coo')); assert.deepEqual(G.jobsLeft(t.hq.exec.coo), []); assert.equal(G.allJobs(t, 'coo'), false);
});
test('extra jobs do not lift a mood past what three did', () => { const s = firm('coo'), x = s.hq.exec.coo, all = G.execAim(s, x); for (const j of Object.keys(G.DUTY.coo)) x.on[j] = 0; assert.equal(G.execAim(s, x), all); });
