import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), firm = (lv = 2) => { const s = ready({ seed: 7922, week: 120, hotels: 3, city: 0, openCities: [0, 1, 2], cash: 5e6, debt: 0, cond: 80, rep: 65 }); G.econ(s); s.ev = null; s.over = null; s.biz = {}; for (const k in G.BIZ) { G.startBiz(s, k); Object.assign(s.biz[k], { w: 0, lv }); } return s; };
test('a business nobody opens works as it always did', () => {
  for (const lv of [1, 2, 3]) { const s = firm(lv), h = G.mine(s)[0]; assert.equal(G.washOff(s, h), lv * .2); assert.equal(G.farmOff(s, h), lv * .25); assert.equal(G.appDraw(s), lv * .1); assert.equal(G.appNight(s), 0); assert.equal(G.supplyRep(s, h), 0); assert.equal(G.bizRun(s), lv * 4 * 700); const seed = s.seed; for (let i = 0; i < 60; i++) { s.week++; G.ventureWeek(s); } assert.equal(s.seed, seed, 'and uses no luck'); }
});
test('crops follow the seasons, cost seed, and go back to mixed if you forget', () => {
  const at = q => { const s = firm(); s.week = 52 * 4 + q * 13; return s; };
  for (const [c, good, poor] of [['greens', 1, 0], ['fruit', 2, 0], ['roots', 3, 2]]) { const avg = q => { let x = 0; for (let i = 0; i < 30; i++) { const s = at(q); s.seed = i * 99 + 1; assert.ok(G.plant(s, c)); s.week++; const cash = s.co.you.cash; G.ventureWeek(s); assert.ok(s.co.you.cash < cash); assert.equal(s.biz.farm.crop, c); x += s.biz.farm.hv; } return x / 30; }; assert.ok(avg(good) > 1.2, c); assert.ok(avg(poor) < .8, c); }
  const s = at(2); G.plant(s, 'fruit'); for (let i = 0; i < 14; i++) { s.week++; G.ventureWeek(s); } assert.equal(s.biz.farm.crop, 'mix'); assert.equal(s.biz.farm.hv, 1); assert.equal(G.plant(s, 'toString'), false);
});
test('no single setting is best for everyone, and quality trades money for reputation', () => {
  const s = firm(), h = G.mine(s)[0]; h.am = ['bfast']; for (const k of ['farm', 'laundry']) { assert.ok(G.optGain(s, k, 'grade', 0) > 0); assert.ok(G.optGain(s, k, 'grade', 2) < 0); G.setVenture(s, k, 'grade', 2); } assert.equal(G.supplyRep(s, h), 3.5); const w = JSON.stringify(s.biz); G.growGain(s, 'app'); assert.equal(JSON.stringify(s.biz), w, 'asking changes nothing');
  assert.equal(G.setVenture(s, 'farm', 'lv', 3), false); assert.equal(G.setVenture(s, 'app', 'fee', 7), false); assert.equal(G.setVenture(s, 'club', 'grade', 1), false);
});
test('washing for others pays, and hurts only when your hotels are full', () => {
  const s = firm(), run0 = G.bizRun(s); G.setVenture(s, 'laundry', 'out', 1); assert.equal(G.bizRun(s), run0 - 3200); G.mine(s).forEach(h => { h.occ = .5; }); G.ventureWeek(s); const h = G.mine(s)[0]; assert.equal(G.supplyRep(s, h), 0); G.mine(s).forEach(h => { h.occ = .95; }); G.ventureWeek(s); assert.equal(G.supplyRep(s, h), -4);
});
test('a second site is paid once, opens later, and helps its own city only', () => {
  const s = firm(), c = s.co.you.cash; assert.equal(G.openSite(s, 'farm', s.cities[0]), false); assert.ok(G.openSite(s, 'farm', 1)); assert.equal(s.co.you.cash, c - G.siteCost(s, 'farm')); assert.equal(G.openSite(s, 'farm', 1), false); const at = d => ({ ...G.mine(s)[0], d }); assert.equal(G.farmOff(s, at(3)), .5); for (let i = 0; i < 8; i++) { s.week++; G.ventureWeek(s); } assert.ok(Math.abs(G.farmOff(s, at(3)) - .58) < 1e-9); assert.equal(G.farmOff(s, at(0)), .5); assert.equal(G.openSite(s, 'app', 1), false);
});
test('a small crew lets the app break, and you can pay to fix it', () => {
  const s = firm(); G.setVenture(s, 'app', 'crew', 0); let n = 0; for (let i = 0; i < 520; i++) { s.week++; G.ventureWeek(s); if (s.biz.app.down === 4) n++; } assert.ok(n > 10 && n < 35, String(n)); s.biz.app.down = 3; assert.equal(G.appDraw(s), 0); assert.ok(G.fixGain(s) > 0); const c = s.co.you.cash; assert.ok(G.fixApp(s)); assert.equal(s.co.you.cash, c - G.fixCost(s)); assert.equal(G.appDraw(s), .2); assert.equal(G.fixApp(s), false);
});
test('booking fees reach the hotels, and the forecast agrees', () => { const s = firm(), h = G.mine(s)[0], a = G.perNight(s, h); G.setVenture(s, 'app', 'fee', 1); assert.ok(Math.abs(G.perNight(s, h) - a - 1.2) < 1e-9); assert.ok(Math.abs(G.appDraw(s) - .17) < 1e-9); });
test('random choices never break a game, and broken saves are repaired', () => {
  const s = firm(); let r = 7; const rnd = n => (r = r * 48271 % 2147483647) % n; for (let i = 0; i < 300; i++) { s.ev = null; s.over = null; G.setVenture(s, ['farm', 'laundry', 'app'][rnd(3)], ['grade', 'out', 'fee', 'deal', 'crew'][rnd(5)], rnd(3)); G.plant(s, Object.keys(G.CROP)[rnd(4)]); G.openSite(s, ['farm', 'laundry'][rnd(2)], rnd(3)); G.step(s); if (!G.mine(s).length) break; assert.ok(!bad(s)); const b = G.nowBook(s); assert.ok(Math.abs(b.start.cash + b.cash - b.end.cash) < 1); }
  const o = copy(firm()); o.biz = { farm: { lv: 2, w: 0, paid: 5 }, app: { lv: 1, w: 0, paid: 1, fee: '9', crew: -1, down: 1e9 }, laundry: { lv: 1, w: 0, paid: 1, at: [{ c: 99 }, { c: 1, w: 2 }, { c: 1 }, null], grade: 'constructor' }, hack: { lv: 9 } }; const m = G.migrate(o); assert.equal(m.biz.hack, undefined); assert.deepEqual([m.biz.farm.crop, m.biz.farm.grade, m.biz.farm.hv, m.biz.app.fee, m.biz.app.crew, m.biz.app.down, m.biz.laundry.grade], ['mix', 1, 1, 0, 1, 0, 1]); assert.deepEqual(m.biz.laundry.at, [{ c: 1, w: 2 }]);
});
