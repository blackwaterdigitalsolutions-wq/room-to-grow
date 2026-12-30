import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync } from 'node:fs';
import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 1e-6) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const grown = ready({ seed: 3, week: 120, hotels: 3, city: 0, cash: 5e6, cond: 80, rep: 65, mgrs: true });
const firm = () => { const s = copy(grown); s.hq.lv = 1; s.hq.dept.hr = 1; s.co.you.cash = 5e6; G.econ(s); /* prices are this game's own */ return s; };
const every = (s, part) => { for (const k of G.BENKEYS) if (k !== 'options' || s.pub.on) assert.ok(G.setBen(s, k, part ? Math.max(1, Math.round(G.BEN[k].max * part)) : 0), k); };
const weeks = (s, n) => { for (let i = 0; i < n; i++) { s.over = null; s.ev = null; s.report = null; G.step(s); } };
// a people chief who does nothing but benefits, unless jobs says more
const chief = (s, lim = 1, jobs = { perks: 1 }) => { s.hq.lv = 2; G.newExecs(s); assert.ok(G.hireExec(s, s.hq.pool.findIndex(p => p.r === 'chro'))); const x = s.hq.exec.chro; x.on = jobs; x.lim = lim; x.k = 10; return x; };
// the chief's turns, without the rest of a week
const turns = (s, n) => { for (let i = 0; i < n; i++) { G.DO.chro.perks(s, s.hq.exec.chro); s.week++; } };

test('with everything off a game plays out to the dollar as it would without benefits', () => {
  const a = firm(), b = copy(a); every(b, .5); every(b, 0); assert.deepEqual(b.ben, { amt: {} }); weeks(a, 20); weeks(b, 20); assert.deepEqual(a, b); assert.equal(G.benRep(a), 0); assert.equal(G.benKeep(a), 1); assert.equal(G.benMood(a, G.mine(a)[0]), 0); for (const h of G.mine(a)) assert.equal(G.costs(a, h, 50).ben, 0);
});
test('there are thirteen, each with a picture, and they need a People team or a people chief', () => {
  assert.equal(G.BENKEYS.length, 13); for (const k of G.BENKEYS) assert.ok(existsSync(new URL(`../public/img/ben-${k}.webp`, import.meta.url)), k);
  const s = firm(); s.hq.dept = {}; assert.equal(G.benOpen(s), false); assert.equal(G.setBen(s, 'health', 1), false); s.hq.dept.hr = 1; assert.ok(G.setBen(s, 'health', 10)); for (const n of [11, -1, 1.5, NaN]) assert.equal(G.setBen(s, 'health', n), false); assert.equal(G.setBen(s, 'nope', 1), false); assert.equal(G.setBen(s, 'constructor', 1), false);
  s.hq.dept = {}; assert.ok(G.benOpen(s)); assert.equal(G.setBen(s, 'leave', 1), false); assert.ok(G.setBen(s, 'health', 1)); assert.ok(G.setBen(s, 'health', 0)); assert.equal(G.benOpen(s), false); chief(s); assert.ok(G.setBen(s, 'health', 1));
});
test('every step costs more and does more, and each does less than the one before', () => {
  const s = firm(); for (const h of G.mine(s)) h.last = 5000; for (const k of G.BENKEYS) { const b = G.BEN[k]; let was = Infinity; for (let n = 1; n <= b.max; n++) { for (const x of ['mood', 'keep', 'rep']) assert.ok(G.benDoes(k, x, n) > G.benDoes(k, x, n - 1), k + x); if (k !== 'options') assert.ok(G.benBill(s, k, n) > G.benBill(s, k, n - 1), k); const up = G.benFx(k, n) - G.benFx(k, n - 1); assert.ok(up < was, k); was = up; } assert.equal(G.benFx(k, b.max), 1); }
});
test('the amount on the card is what it costs, and it follows wages', () => {
  const s = firm(), people = G.mine(s).reduce((a, h) => a + G.benPeople(s, h), 0); G.setBen(s, 'health', 4); assert.equal(G.benSays(s, 'health'), '$20 a week each'); near(G.benBill(s, 'health'), 20 * people); G.setBen(s, 'family', 2); near(G.benBill(s, 'family'), 1000 / 52 * .1 * people);
  s.wage = 1.5; assert.equal(G.benSays(s, 'health'), '$30 a week each'); near(G.benBill(s, 'health'), 30 * people);
});
test('the cost is in the bill, the books and the week, and they add up', () => {
  const s = firm(); every(s, .5); const w = G.mine(s).map(h => G.benCost(s, h)); assert.ok(w.every(x => x > 0)); s.week = Math.ceil((s.week - 1) / 13) * 13 + 3; weeks(s, 1); const was = s.bk.cur.ben; weeks(s, 1); let sum = 0;
  for (const h of G.mine(s)) { assert.ok(h.bill.ben > 0); assert.equal(G.income(h.bill) - G.outgo(h.bill), h.last); sum += h.bill.ben; const y = G.because(s, h, 'ben'); assert.match(y.out.join(' '), /Health cover \$/); assert.ok(y.moved.length); } near(s.bk.cur.ben - was, sum, 5); const n = G.nowBook(s); near(n.change - n.revalue - n.own, n.profit, 1);
});
test('they lift mood, keep people, raise reputation and teach', () => {
  const a = firm(), b = copy(a); every(b, 1); const h = G.mine(a).find(h => h.gm), i = a.hotels.indexOf(h); a.hotels[i].gm.mood = b.hotels[i].gm.mood = 40; for (const s of [a, b]) for (const x of G.mine(s)) x.last = 5000; assert.ok(G.moodAim(b, b.hotels[i]) > G.moodAim(a, a.hotels[i])); assert.ok(G.repAim(b, b.hotels[i]) > G.repAim(a, a.hotels[i]) || G.repAim(a, a.hotels[i]) === 100); assert.ok(G.benKeep(b) < .5); const k = b.hotels[i].gm.k; G.benWeek(a); G.benWeek(b); assert.equal(a.hotels[i].gm.mood, 40); assert.ok(b.hotels[i].gm.mood > 41); assert.ok(b.hotels[i].gm.k > k);
});
test('profit sharing costs nothing and cheers nobody after a losing week', () => {
  const s = firm(), h = G.mine(s)[0]; G.setBen(s, 'share', 2); h.last = -900; assert.equal(G.benCost(s, h), 0); assert.equal(G.benMood(s, h), 0); h.last = 10000; near(G.benCost(s, h), 100); assert.ok(G.benMood(s, h) > 1);
});
test('stock options need a public company, cost no cash and thin out what you own', () => {
  const s = firm(); assert.equal(G.setBen(s, 'options', 1), false); s.pub.on = true; s.pub.own = .7; assert.ok(G.setBen(s, 'options', 1)); assert.equal(G.benSum(s), 0); assert.ok(G.benMood(s) > 0); const sh = G.shares(s), n = G.optShares(s);
  s.week = 130; G.benWeek(s); assert.equal(G.shares(s), sh + n); near(s.pub.own, .7 * sh / (sh + n)); s.week = 131; G.benWeek(s); assert.equal(G.shares(s), sh + n); s.pub.on = false; assert.equal(G.benMood(s), 0); assert.deepEqual(G.bens(s), []);
});
test('rivals and building sites pay nothing', () => { const s = firm(); every(s, 1); const r = s.hotels.find(h => h.o !== 'you'); assert.equal(G.benCost(s, r), 0); const h = G.mine(s)[0]; h.work = { k: 'build', w: 3, paid: 1 }; assert.equal(G.benCost(s, h), 0); });
test('older and broken saves load, and a saved game plays on the same', () => {
  const s = firm(); delete s.ben; for (const b of [s.bk.cur, ...s.bk.q]) delete b.ben; const m = G.migrate(copy(s)); assert.deepEqual(m.ben, { amt: {} }); assert.equal(m.bk.cur.ben, 0); assert.ok(Number.isFinite(G.nowBook(m).profit)); assert.ok(G.periods(m, true).every(p => Number.isFinite(p.costs)));
  const old = firm(); old.ben = { on: { health: 3, share: 1, leave: 9, zzz: 1 } }; assert.deepEqual(G.migrate(old).ben, { amt: { health: 6, share: 1 } }); // the three steps there were before
  const x = firm(); x.ben = { amt: { health: 99, leave: 2, give: '3', zzz: 1 } }; assert.deepEqual(G.migrate(x).ben, { amt: { leave: 2 } }); const y = firm(); every(y, .3); const z = G.migrate(copy(y)); weeks(y, 10); weeks(z, 10); y.saved = z.saved; assert.equal(JSON.stringify(y.hotels), JSON.stringify(z.hotels)); assert.equal(bad(y), false);
});
test('benefits cost the same to the last digit after a save is loaded, whatever order they were picked in', () => { const a = firm(); for (const k of [...G.BENKEYS].reverse()) G.setBen(a, k, 1); const b = G.migrate(copy(a)); assert.deepEqual(G.bens(a), G.bens(b)); for (const h of G.mine(a)) assert.equal(G.benCost(a, h), G.benCost(b, G.mine(b).find(x => x.id === h.id))); });

test('the people chief starts with the job, sets benefits one at a time, and logs it', () => {
  const s = firm(); chief(s); assert.ok(G.EXEC.chro.jobs.perks); const t = firm(); t.hq.lv = 2; G.newExecs(t); G.hireExec(t, t.hq.pool.findIndex(p => p.r === 'chro')); assert.equal(t.hq.exec.chro.on.perks, 1);
  s.week = 122; turns(s, 1); assert.equal(G.bens(s).length, 1); assert.match(s.hq.exec.chro.log[0].t, /^set /); turns(s, 90); assert.ok(G.bens(s).length > 8, String(G.bens(s))); const set = copy(s.ben); turns(s, 12); assert.deepEqual(s.ben, set, 'they settle'); for (const k of G.bens(s)) if (G.BEN[k].max > 1) assert.ok(G.benAt(s, k) < G.BEN[k].max, k);
});
test('a year of benefits stays inside half of what the chief may spend, and counts against the rest', () => {
  const s = firm(); for (const h of s.hotels.filter(h => h.o === 'ind').slice(0, 40)) { h.o = 'you'; h.last = 9000; } const x = chief(s, 0); turns(s, 80); assert.ok(G.benYear(s) > 5e4); assert.ok(G.benYear(s) <= G.benCap(x), `${G.benYear(s)}`); near(G.execLeft(s, x), 25e4 - G.benYear(s), 1);
  x.lim = 3; turns(s, 80); assert.ok(G.benYear(s) > 125e3); x.lim = 0; turns(s, 80); assert.ok(G.benYear(s) <= G.benCap(x)); // a lower limit brings them down again
});
test('a chief without the job, or short of cash, raises nothing', () => { const s = firm(); chief(s, 1, { perks: 0 }); weeks(s, 6); assert.deepEqual(s.ben.amt, {}); s.hq.exec.chro.on.perks = 1; s.co.you.cash = 0; turns(s, 20); assert.deepEqual(s.ben.amt, {}); });
test('a big raise waits for your yes, a no is kept, and they get on with the smaller ones', () => {
  const s = firm(); for (const h of s.hotels.filter(h => h.o === 'ind').slice(0, 40)) { h.o = 'you'; h.last = 9000; } const x = chief(s, 3); s.hq.big = 1e5; s.hq.asks = {}; s.hq.nope = {}; let n = 0; while (!s.hq.asks.chro && n++ < 60) turns(s, 1); const q = s.hq.asks.chro; assert.ok(q, 'something was over the line'); assert.equal(q.k, 'ben');
  const a = G.askOf(s, 'chro'), [k, to] = q.a, was = G.benAt(s, k); assert.ok(a.size > 1e5); near(a.size, a.wk * 52, 1); assert.match(a.n, /^Set .* more a year$/); assert.match(a.why, /\$/); turns(s, 6); assert.equal(G.benAt(s, k), was, 'not without you'); const t = copy(s), cash = s.co.you.cash;
  assert.ok(G.sayYes(s, 'chro')); assert.equal(G.benAt(s, k), to); assert.equal(s.co.you.cash, cash); assert.ok(G.benYear(s) > 0); assert.ok(G.sayNo(t, 'chro')); const set = G.benAt(t, k); turns(t, 6); assert.equal(G.benAt(t, k), set); assert.ok(x);
});
