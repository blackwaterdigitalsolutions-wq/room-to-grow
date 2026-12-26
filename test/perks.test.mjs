import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 1e-6) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const grown = ready({ seed: 3, week: 120, hotels: 3, city: 0, cash: 5e6, cond: 80, rep: 65, mgrs: true });
const firm = () => { const s = copy(grown); s.hq.lv = 1; s.hq.dept.hr = 1; s.co.you.cash = 5e6; return s; }, every = (s, i) => { for (const k in G.BEN) assert.ok(G.setBen(s, k, i), k); };
const weeks = (s, n) => { for (let i = 0; i < n; i++) { s.over = null; s.ev = null; s.report = null; G.step(s); } };

test('with everything off a game plays out to the dollar as it would without benefits', () => {
  const a = firm(), b = copy(a); every(b, 2); every(b, 0); assert.deepEqual(b.ben, { on: {} }); weeks(a, 20); weeks(b, 20); assert.deepEqual(a, b); assert.equal(G.benRep(a), 0); assert.equal(G.benKeep(a), 1); assert.equal(G.benMood(a, G.mine(a)[0]), 0); for (const h of G.mine(a)) assert.equal(G.costs(a, h, 50).ben, 0);
});
test('benefits need the People team, go in steps, and can always be taken down', () => {
  const s = firm(); s.hq.dept = {}; assert.equal(G.benOpen(s), false); assert.equal(G.setBen(s, 'health', 1), false); s.hq.dept.hr = 1; assert.ok(G.setBen(s, 'health', 3)); assert.equal(G.setBen(s, 'health', 4), false); assert.equal(G.setBen(s, 'nope', 1), false); s.hq.dept = {}; assert.ok(G.benOpen(s)); assert.equal(G.setBen(s, 'leave', 1), false); assert.ok(G.setBen(s, 'health', 1)); assert.ok(G.setBen(s, 'health', 0)); assert.equal(G.benOpen(s), false);
});
test('every step costs more and does more than the one before', () => {
  const s = firm(); for (const k in G.BEN) { const b = G.BEN[k]; for (let i = 1; i < 4; i++) { assert.ok(b.steps[i]); for (const x of ['mood', 'keep', 'rep']) assert.ok(b[x][i] >= b[x][i - 1] && b[x][i] > 0, k + x); assert.ok(G.benBill(s, k, i) > G.benBill(s, k, i - 1), k); } }
});
test('the cost is in the bill, the books and the week, and they add up', () => {
  const s = firm(); every(s, 2); const w = G.mine(s).map(h => G.benCost(s, h)); assert.ok(w.every(x => x > 0)); s.week = Math.ceil((s.week - 1) / 13) * 13 + 3; weeks(s, 1); const was = s.bk.cur.ben; weeks(s, 1); let sum = 0;
  for (const h of G.mine(s)) { assert.ok(h.bill.ben > 0); assert.equal(G.income(h.bill) - G.outgo(h.bill), h.last); sum += h.bill.ben; const y = G.because(s, h, 'ben'); assert.match(y.out.join(' '), /Health cover \$/); assert.ok(y.moved.length); } near(s.bk.cur.ben - was, sum, 5); const n = G.nowBook(s); near(n.change - n.revalue - n.own, n.profit, 1);
});
test('they lift mood, keep people, raise reputation and teach', () => {
  const a = firm(), b = copy(a); every(b, 3); const h = G.mine(a).find(h => h.gm), i = a.hotels.indexOf(h); a.hotels[i].gm.mood = b.hotels[i].gm.mood = 40; a.hotels[i].gm.t = b.hotels[i].gm.t = 'loyal'; for (const s of [a, b]) for (const x of G.mine(s)) x.last = 5000; assert.ok(G.moodAim(b, b.hotels[i]) > G.moodAim(a, a.hotels[i])); assert.ok(G.repAim(b, b.hotels[i]) > G.repAim(a, a.hotels[i]) || G.repAim(a, a.hotels[i]) === 100); assert.ok(G.benKeep(b) < .5); const k = b.hotels[i].gm.k; G.benWeek(a); G.benWeek(b); assert.equal(a.hotels[i].gm.mood, 40); assert.ok(b.hotels[i].gm.mood > 41); assert.ok(b.hotels[i].gm.k > k);
});
test('profit sharing costs nothing and cheers nobody after a losing week', () => {
  const s = firm(), h = G.mine(s)[0]; G.setBen(s, 'share', 3); h.last = -900; assert.equal(G.benCost(s, h), 0); assert.equal(G.benMood(s, h), 0); h.last = 10000; near(G.benCost(s, h), 100); assert.equal(G.benMood(s, h), 7);
});
test('rivals and building sites pay nothing', () => { const s = firm(); every(s, 3); const r = s.hotels.find(h => h.o !== 'you'); assert.equal(G.benCost(s, r), 0); const h = G.mine(s)[0]; h.work = { k: 'build', w: 3, paid: 1 }; assert.equal(G.benCost(s, h), 0); });
test('older and broken saves load, and a saved game plays on the same', () => {
  const s = firm(); delete s.ben; for (const b of [s.bk.cur, ...s.bk.q]) delete b.ben; const m = G.migrate(copy(s)); assert.deepEqual(m.ben, { on: {} }); assert.equal(m.bk.cur.ben, 0); assert.ok(Number.isFinite(G.nowBook(m).profit)); assert.ok(G.periods(m, true).every(p => Number.isFinite(p.costs)));
  const x = firm(); x.ben = { on: { health: 9, leave: 2, zzz: 1 } }; assert.deepEqual(G.migrate(x).ben, { on: { leave: 2 } }); const y = firm(); every(y, 1); const z = G.migrate(copy(y)); weeks(y, 10); weeks(z, 10); y.saved = z.saved; assert.equal(JSON.stringify(y.hotels), JSON.stringify(z.hotels)); assert.equal(bad(y), false);
});
test('benefits cost the same to the last digit after a save is loaded, whatever order they were picked in', () => { const a = firm(); for (const k of Object.keys(G.BEN).reverse()) G.setBen(a, k, 3); const b = G.migrate(copy(a)); assert.deepEqual(G.bens(a), G.bens(b)); for (const h of G.mine(a)) assert.equal(G.benCost(a, h), G.benCost(b, G.mine(b).find(x => x.id === h.id))); });
