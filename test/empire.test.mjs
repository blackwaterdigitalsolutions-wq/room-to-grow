// The late game: calls that fit how you built the company, lasting effects, promises, and endings.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
const base = ready({ seed: 7922, week: 150, hotels: 3, city: 0, cash: 4e7, debt: 0, cond: 80, rep: 65 });
const big = (cash = 4e7) => { const s = copy(base); Object.assign(s, { ev: null, over: null, report: null, told: 1, emp: copy(G.newGame(1).emp) }); s.hotels.filter(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))).slice(0, 5).forEach(h => { h.o = 'you'; h.ask = 0; h.flag = null; h.work = null; }); s.co.you.cash = cash; s.co.you.debt = 5e6; s.done = [...G.GO.keys()]; s.cities = [0, 1, 2]; s.hotels.filter(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))).slice(0, 4).forEach(h => { h.flag = null; h.work = null; h.cool = 0; }); s.law = { 0: { free: 1 }, 1: { free: 1 }, 2: { free: 1 } }; G.empireWeek(s); return s; };
const call = (s, t) => { const k = G.CALL.find(k => k.t === t); s.ev = { i: G.EVI(t), x: k.x ? k.x(s) : {} }; return G.evView(s); }, pickc = (s, t) => G.resolve(s, G.evView(s).c.findIndex(c => c[0].startsWith(t)));
const due = (mode = 'classic') => {
  const s = G.newGame(3, 'normal', 'starlite', 2, mode);
  s.co.you.cash = 4e7; s.week = 100; s.told = 1;
  if (mode !== 'tycoon') s.done = [...G.GO.keys()];
  G.empireWeek(s);
  assert.equal(s.emp.on, 100); assert.equal(s.emp.next, 102); assert.equal(s.ev, null);
  return s;
};
const question = 'What is it all for?';
test('nothing changes before $10M, then Walt asks first over many seeds', () => {
  const s = G.newGame(3);
  for (let i = 0; i < 20; i++) { s.week++; G.empireWeek(s); }
  assert.equal(s.emp.on, 0); assert.ok(!s.ev);
  for (const mode of ['classic', 'story']) {
    const base = due(mode);
    for (let i = 0; i < 128; i++) {
      const q = copy(base); q.seed = i * 7919 + 3;
      q.week++; G.empireWeek(q); assert.equal(q.ev, null);
      q.week++; G.empireWeek(q);
      assert.equal(q.ev && G.evView(q).t, question, mode + ' seed ' + i);
      assert.equal(q.emp.n, 1); assert.equal(q.emp.seen[0], q.week);
      assert.ok(q.emp.next >= q.week + 3 && q.emp.next <= q.week + 5);
      pickc(q, 'The best known'); assert.equal(q.emp.aim, 'name');
      q.week += 52; G.empireWeek(q); assert.ok(q.ev && G.evView(q).t !== question);
    }
  }
});
test('Walt takes the weekly event slot before a due building fault', () => {
  for (const mode of ['classic', 'story']) {
    const base = due(mode);
    for (let i = 0; i < 32; i++) {
      const s = copy(base); s.seed = i * 7919 + 3; s.week = s.emp.next - 1;
      const h = G.mine(s)[0]; h.flaw = { k: 'roof', due: s.emp.next, known: true };
      G.step(s); assert.equal(s.ev && G.evView(s).t, question, mode + ' seed ' + i);
      assert.equal(s.emp.n, 1); assert.equal(h.flaw.due, s.week);
      pickc(s, 'The best known'); G.step(s);
      assert.equal(s.ev && G.evView(s).t, 'Trouble in the building');
    }
  }
});
test('Walt takes priority over a bank warning without swallowing it', () => {
  const s = due(); s.week = s.emp.next - 1; s.co.you.debt = G.port(s) * 2;
  const weak = G.bankOf(s).weak; s.weak = weak.w - 1;
  G.step(s); assert.equal(s.ev && G.evView(s).t, question); assert.ok(!s.sur);
  pickc(s, 'The best known'); G.step(s);
  assert.equal(s.ev && G.evView(s).t, 'Your banker is calling'); assert.equal(s.sur, weak.sur);
});
test('Tycoon never gets Walt but still gets ordinary empire calls', () => {
  const base = due('tycoon');
  for (let i = 0; i < 128; i++) {
    const q = copy(base); q.seed = i * 7919 + 3; q.week = q.emp.next;
    G.empireWeek(q); assert.ok(q.ev); assert.notEqual(G.evView(q).t, question);
    assert.equal(q.emp.aim, null); assert.equal(q.emp.seen[0], undefined);
  }
  base.week = base.emp.next - 1; G.mine(base)[0].flaw = { k: 'roof', due: base.emp.next, known: true };
  G.step(base); assert.equal(base.ev && G.evView(base).t, 'Trouble in the building');
});
test('every call has a choice that costs nothing up front, even with no cash', () => { for (const k of G.CALL) for (const cash of [0, 4e7]) { const s = big(cash); G.goPublic(s, .2); s.co.you.cash = cash; const n = call(s, k.t).c.length; for (let i = 0; i < n; i++) { const q = copy(s), c = q.co.you.cash; G.resolve(q, i); assert.ok(!bad(q), k.t); if (i === n - 1) assert.ok(q.co.you.cash >= Math.min(c, 0), k.t); assert.ok(q.co.you.cash >= 0, `${k.t}, choice ${i}`); if (q.over !== 'sold') { G.step(q); assert.ok(!bad(q)); } } } });
test('what is shown is what is paid', () => { const s = big(), v = call(s, 'The booking sites want more'), c = s.co.you.cash; pickc(s, 'Pay'); assert.ok(s.co.you.cash < c); const q = big(), d = q.co.you.debt; call(q, 'The bank wants some back'); pickc(q, 'Pay back'); near(q.co.you.debt, d * .92); });
test('lasting effects end when they say', () => { const s = big(), h = G.mine(s)[0]; call(s, 'The bank wants some back'); const r = G.rateOf(s), up = G.ltv(s) > .4 ? .015 : .005; pickc(s, 'Keep the loan'); near(G.rateOf(s), r + up, 1e-9); s.week += 52; near(G.rateOf(s), r, 1e-9); call(s, 'A convention center'); s.ev.x.c = G.cityOf(h); pickc(s, 'Pay for it all'); near(G.empOwn(s, h), 1.08, 1e-9); s.week += 156; assert.equal(G.empOwn(s, h), 1); });
test('three hotels can be bought at once, and never without the cash', () => { const s = big(), n = G.mine(s).length, ids = G.trio(s).map(h => h.id); call(s, 'Three hotels, one signature'); pickc(s, 'Buy all 3'); assert.equal(G.mine(s).length, n + 3); assert.ok(ids.every(i => s.hotels.find(h => h.id === i).o === 'you')); const q = big(0); assert.equal(call(q, 'Three hotels, one signature').c.length, 1); });
test('selling the company pays you once and ends the story', () => { const s = big(), p = G.exitPrice(s), me = s.me.cash; call(s, 'An offer for everything'); pickc(s, 'Sell it all'); assert.equal(s.over, 'sold'); near(s.me.cash, me + p); assert.equal(G.mine(s).length, 0); assert.ok(!bad(s)); assert.equal(G.legacy(s).title, 'The Clean Exit'); const w = s.week; G.step(s); assert.equal(s.week, w); });
test('a promise is kept step by step, and gives its own ending', () => { const s = big(); G.setAim(s, 'name'); s.brand = { n: 'X', str: 85, avg: 0, camp: 0 }; G.empireWeek(s); s.brand.str = 40; assert.equal(G.aimSteps(s)[1].p, 1, 'a step stays done'); assert.ok(!G.aimDone(s)); s.emp.got = { name0: 1, name1: 1, name2: 1 }; assert.ok(G.aimDone(s)); assert.equal(G.legacy(s).title, 'The Household Name'); });
test('a big company gets a call in most months, and they vary', () => { const s = big(), seen = new Set(); let n = 0; for (let i = 0; i < 156 && !s.over; i++) { s.week++; G.empireWeek(s); if (s.ev) { seen.add(G.evView(s).t); n++; G.resolve(s, 0); s.co.you.cash = 4e7; } } assert.ok(n > 22, n + ' calls'); assert.ok(seen.size > 8, seen.size + ' kinds'); });
test('older and broken saves load', () => { const s = big(); delete s.emp; assert.equal(G.migrate(copy(s)).emp.on, 0); s.emp = { aim: 'moon', own: 'x', dem: [{ c: 0, x: 1e9, until: 1e9 }], got: 4 }; const q = G.migrate(s); assert.equal(q.emp.aim, null); assert.deepEqual(q.emp.dem, []); G.step(q); assert.ok(!bad(q)); });
test('selling the company pays for the office once, and a three hotel deal is booked as hotels, not a loss', () => {
  const s = G.newGame(12); G.econ(s); Object.assign(s.hq, { lv: 2, how: 'own' }); const own = G.meWorth(s); assert.ok(G.hqValue(s) > 1e5); s.ev = { i: G.EVI('An offer for everything'), x: {} }; const price = Math.round(G.firm(s) * 1.15); G.evView(s).c[1][1](s); assert.ok(Math.abs(G.stake(s) - own - price) <= 1);
  const t = G.newGame(12); t.co.you.cash = 5e7; t.bk.cur = JSON.parse(JSON.stringify(t.bk.cur)); t.bk.cur.start.cash = 5e7; const ids = t.hotels.filter(h => h.o === 'ind' && !h.work).slice(0, 3).map(h => h.id); t.ev = { i: G.EVI('Three hotels, one signature'), x: { ids } }; G.evView(t).c[0][1](t); const b = G.nowBook(t); assert.ok(b.hotels < -1e6); assert.ok(Math.abs(b.once) <= 1);
});
