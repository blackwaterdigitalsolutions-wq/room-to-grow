// Buying with borrowed money: a seller who waits for part of it (#700), a group that does (#701), a loan for a side business or a company (#702), and a bank that looks at what the hotel earns (#703).
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), near = (a, b, d = 2, m = '') => assert.ok(Math.abs(a - b) <= d, `${m} ${a} is not near ${b}`);
const co = (o = {}) => { const s = ready({ seed: 7922, week: 100, hotels: 5, cash: 2e7, debt: 1e6, ...o }); return Object.assign(s, { ev: null, report: null, over: null }); };
const free = (s, o = 'ind') => s.hotels.find(h => h.o === o && s.cities.includes(G.cityOf(h)) && !h.work);
const gap = s => { const b = G.nowBook(s); return Math.abs(G.equity(b.start) + b.change - G.equity(b.end)); };
// a hotel that earns this share of its value a year
const earning = (h, part, n = 52) => { h.hist = Array(n).fill(h.val * part / 52); return h; };
const buy = (s, h, terms = { carry: 1 }) => { h.cool = 0; assert.ok(G.talkOpen(s, h)); const r = G.talkOffer(s, 1.5, terms, 1); assert.equal(r.ok, 1, r.msg); return s.notes.at(-1); };

// ---------- #700: pay 20% later ----------
test('paying later takes less cash today, whatever sets the limit on the loan', () => {
  // before, the bank cut its loan by the whole note, so these two were always the same
  for (const [n, o, y] of [['share', {}, .13], ['what you own', { hotels: 2, debt: 3e6 }, .3], ['what it earns', {}, .06]]) { const s = co(o), h = earning(free(s), y), a = G.plan(s, h, 1, {}, 1), b = G.plan(s, h, 1, { carry: 1 }, 1); assert.ok(b.carry > 0 && b.cash < a.cash - b.carry * .3, `${n}: ${b.cash} against ${a.cash}`); for (const p of [a, b]) assert.equal(p.price, p.loan + p.carry + p.cash); assert.ok(b.cash >= b.price * G.UNDER.cash - 2, n); }
});
test('the note is a real debt: amount, date, interest each week, and the whole of it on the day', () => {
  const s = co(), h = free(s), was = G.owed(s), n = buy(s, h); assert.equal(n.due, 204); assert.equal(n.h, h.name); assert.equal(n.to, h.seller.name); near(G.owed(s) - was, n.amt); assert.ok(gap(s) < 5);
  const l = G.migrate(copy(s)); assert.deepEqual(l.notes, s.notes, 'it survives a reload');
  l.cl = null; l.termLoans = []; near(G.notesWeek(l), n.amt * .09 / 52, 1e-6); l.week = n.due - 8; G.notesWeek(l); assert.ok(l.feed.some(x => /leaves the company account then, even if there is not enough/.test(x.t)));
  l.week = n.due; near(G.notesWeek(l), n.amt * (1 + .09 / 52), 1e-6); assert.equal(l.notes.length, 0);
});
test('a note you cannot pay on the day leaves you overdrawn, says so, and starts the usual six weeks', () => {
  const s = co(); buy(s, free(s)); s.notes[0].due = s.week; s.co.you.cash = 1000; s.cl = null; s.ev = null; G.step(s); assert.ok(s.co.you.cash < 0); assert.equal(s.late, 1); assert.equal(s.notes.length, 0); assert.ok(s.feed.some(x => /That payment left the company .* overdrawn/.test(x.t))); assert.equal(s.noteDue, undefined);
});
test('a note can be paid early, and saves from before notes still load', () => {
  const s = co(), n = buy(s, free(s)), c = s.co.you.cash; assert.ok(G.payNote(s, 0)); near(c - s.co.you.cash, n.amt); assert.equal(s.notes.length, 0);
  const o = copy(co()); delete o.notes; const m = G.migrate(o); assert.deepEqual(m.notes, []); G.step(m); assert.ok(!bad(m));
});
test('it goes together with a found fault, keeping the staff and the name, and every lender', () => {
  for (const k of Object.keys(G.BANKS)) { const s = co({ debt: 0 }); s.bank.k = k; const h = free(s); h.flaw = { k: 'roof', known: true }; h.seen = true; const t = { carry: 1, repair: 1, staff: 1, name: 1 }, p = G.plan(s, h, 1.5, t, 1), c = s.co.you.cash; buy(s, h, t); near(c - s.co.you.cash, p.cash, 2, k); assert.equal(h.flaw, null); assert.ok(h.keep && h.pledge > s.week); assert.equal(s.notes[0].amt, p.carry); }
});
test('a rival that waits for its money gets it when you pay, and not before', () => {
  const s = co(), h = free(s, 'mer'); h.ask = 1.1; const cash = s.co.mer.cash, w = G.worth(s, 'mer'), v = G.value(h), n = buy(s, h); assert.equal(n.o, 'mer'); assert.equal(n.to, 'Meridian');
  const price = Math.round(v * 1.5); near(s.co.mer.cash - cash, price - n.amt); near(G.worth(s, 'mer') - w, price - v, 2, 'the note is part of what it is worth'); const c = s.co.mer.cash; G.payNote(s, 0); near(s.co.mer.cash - c, n.amt);
});
// ---------- #701: a whole group ----------
test('the price of a group adds up, with and without paying part of it later', () => {
  for (const over of [0, -4e5]) for (const carry of [0, 1]) { const s = co({ hotels: 8, week: 160, cash: 9e7 }), r = s.co.cro; r.cool = 0; if (over) r.cash = over; const p = G.takePlan(s, 'cro', 1.6, { carry }); assert.equal(p.total, p.price + p.overdraft); assert.equal(p.cash, p.total - p.loan - p.carry); assert.equal(p.overdraft, Math.max(0, -over)); assert.equal(p.carry > 0, !!carry);
    const had = s.co.you.cash, own = r.cash, debt = s.co.you.debt, n = G.mine(s).length + G.mine(s, 'cro').length, owe = r.debt; s.co.you.cash = had; assert.equal(G.takeover(s, 'cro', 1.6, { carry }).ok, 1); near(s.co.you.cash, had - (p.price - p.loan - p.carry) + own); near(s.co.you.debt - debt, p.loan + owe, 2, 'their debt once'); assert.equal(G.mine(s).length, n); assert.equal(s.notes.length, carry); assert.ok(gap(s) < 5);
    if (carry) { assert.deepEqual([s.notes[0].amt, s.notes[0].due, s.notes[0].h], [p.carry, s.week + 104, 'the Crownline group']); assert.deepEqual(G.migrate(copy(s)).notes, s.notes); } }
});
test('a group that waits takes less cash today and wants 12 points more, as a rival does for one hotel', () => {
  const s = co({ hotels: 8, week: 160, cash: 9e7 }), a = G.takePlan(s, 'cro', 1.3), b = G.takePlan(s, 'cro', 1.3, { carry: 1 }); assert.ok(b.cash < a.cash); near(G.takeNeed(s, 'cro', { carry: 1 }) - G.groupNeed(s, 'cro'), .12, 1e-9);
  s.co.cro.cool = 0; const q = G.groupNeed(s, 'cro') + .01, t = copy(s); assert.equal(G.takeover(t, 'cro', q, { carry: 1 }).ok, 0); assert.equal(t.notes.length, 0); assert.equal(G.takeover(s, 'cro', q).ok, 1);
});
test('buying a group you owe for a hotel settles that note, and a merger hands it on', () => {
  const s = co({ hotels: 8, week: 160, cash: 9e7 }), h = free(s, 'cro'); h.ask = 1.1; buy(s, h); s.co.cro.cool = 0; const w = G.takePlan(s, 'cro', 1.6).price; s.notes[0].amt += 1e5; assert.ok(G.takePlan(s, 'cro', 1.6).price > w, 'the note is in the price'); assert.equal(G.takeover(s, 'cro', 1.6).ok, 1); assert.equal(s.notes.length, 0);
  const m = ready({ week: 230, hotels: 5, cash: 2e7 }), x = free(m, 'cro'); x.ask = 1.1; buy(m, x); m.co.mer.cash = 9e7; assert.ok(G.rivalDealClose(m, { buyer: 'mer', target: 'cro', pct: 1.1 })); assert.deepEqual([m.notes[0].o, m.notes[0].to], ['mer', 'Meridian']);
});
// ---------- #702: side businesses and companies ----------
const WAYS = [['a laundry', s => [G.bizCost(s, 'laundry'), f => G.startBiz(s, 'laundry', f)]], ['a second farm', s => { s.biz.farm = s.biz.farm || (G.startBiz(s, 'farm'), s.biz.farm); s.biz.farm.lv = 1; s.biz.farm.w = 0; if (!s.cities.includes(1)) s.cities.push(1); return [G.siteCost(s, 'farm'), f => G.openSite(s, 'farm', 1, f)]; }], ['a company', s => [G.firmPrice(s, 'linen'), f => G.buyFirm(s, 'linen', f)]]], fin = (part = .5, years = 10, bank = 'vale') => ({ part, years, bank });
for (const [n, way] of WAYS) test(`${n} can be bought with a term loan`, () => {
  const s = co(), [price, go] = way(s), p = G.finPlan(s, price, fin()), c = s.co.you.cash, lim = G.line(s); assert.ok(p.amt > 0); assert.equal(p.amt + p.cash, price); assert.ok(go(fin())); near(s.co.you.cash, c - p.cash); assert.equal(s.termLoans.length, 1); assert.equal(s.termLoans[0].amt, p.amt); assert.ok(G.line(s) <= lim, 'what you buy adds nothing to the limit'); assert.ok(gap(s) < 5);
  const l = G.migrate(copy(s)); assert.deepEqual(l.termLoans, s.termLoans); G.step(l); assert.ok(l.termLoans[0].amt < p.amt); assert.ok(G.payTerm(s, 0, p.amt)); assert.equal(s.termLoans.length, 0);
  const a = co(), b = co(), [, x] = way(a), [, y] = way(b); x(); y({ part: 0, years: 10, bank: 'vale' }); assert.equal(JSON.stringify(a), JSON.stringify(b), 'cash is as it was');
  const t = co(), [, z] = way(t); t.co.you.cash = p.cash - 1; const was = JSON.stringify(t); assert.ok(!z(fin())); assert.equal(JSON.stringify(t), was, 'nothing is borrowed for a purchase that fails'); const poor = co(), [pp, q] = way(poor); poor.co.you.debt = 9e7; poor.co.you.cash = pp - 1; assert.equal(G.finPlan(poor, pp, fin()).amt, 0); assert.ok(!q(fin()), 'no room to borrow, so the whole price is cash');
});
// ---------- #703: what the hotel earns ----------
test('the bank goes by an average year, so a bad month, a festival or a season does not decide', () => {
  const s = co(), h = earning(free(s), .12), a = G.cashAvg(h); h.hist = h.hist.map((x, i) => i > 47 ? 0 : x); near(G.cashAvg(h), a * 48 / 52, 1); h.hist = Array.from({ length: 52 }, (_, i) => a * (1 + .9 * Math.cos(i / 52 * 2 * Math.PI))); near(G.cashAvg(h), a, 1); const half = h.hist.slice(0, 13).reduce((x, y) => x + y, 0) / 13; assert.ok(half > a * 1.4, 'thirteen weeks alone would mislead');
});
test('a strong hotel gets more, a weak one less, a losing one most of the usual, and nothing past the limits', () => {
  const at = y => { const s = co({ debt: 0 }), h = earning(free(s), y); return { ...G.dealBank(s, h, 1e6 * Math.round(h.val / 1e6 + 1), 0), p: 1e6 * Math.round(h.val / 1e6 + 1) }; }, usual = p => p * .75;
  const hi = at(.35), mid = at(.17), lo = at(.07), neg = at(-.05); assert.equal(hi.by, 'strong'); near(hi.most, usual(hi.p) + hi.p * G.UNDER.more); near(hi.least, hi.p * (.25 - G.UNDER.more)); assert.ok(['share', 'strong'].includes(mid.by) && mid.most >= usual(mid.p)); assert.equal(lo.by, 'hotel'); assert.ok(lo.most < usual(lo.p)); assert.equal(neg.by, 'hotel'); near(neg.most, usual(neg.p) * G.UNDER.floor); assert.ok(neg.week < 0);
  for (const t of [hi, mid]) assert.ok(t.times(t.most) >= t.cover - .01); assert.equal(hi.times(0), null);
});
test('what is on the screen is what you get, for a listed, an unlisted and a rival hotel', () => {
  for (const [o, ask] of [['ind', 1], ['ind', 0], ['mer', 1.1], ['mer', 0]]) { const s = co(), h = free(s, o); h.ask = ask; const p = G.plan(s, h, 1.5, {}, 1), t = G.dealBank(s, h, p.price, 0); assert.equal(p.loan, t.most); const d = s.co.you.debt, c = s.co.you.cash; h.cool = 0; G.talkOpen(s, h); assert.equal(G.talkOffer(s, 1.5, {}, 1).ok, 1); near(s.co.you.debt - d, p.loan); near(c - s.co.you.cash, p.cash); }
});
test('a hotel with little or no record counts as usual for its kind, never as nonsense', () => {
  const s = co(), h = free(s); for (const x of [[], undefined, [NaN, null, 'x'], Array(3).fill(-1e6)]) { h.hist = x; const w = G.cashAvg(h); assert.ok(Number.isFinite(w)); } h.hist = []; near(G.cashAvg(h) * 52, h.val * G.T[h.t].cap * .8, 1);
  const o = co(); for (const h of o.hotels) h.hist = h.hist.slice(-26); const m = G.migrate(copy(o)); for (let i = 0; i < 30; i++) { m.ev = m.over = null; G.step(m); } assert.ok(m.hotels.every(h => h.hist.length <= 52) && m.hotels.some(h => h.hist.length === 52), 'an older save fills up to a year'); assert.ok(!bad(m));
});
test('while the bank waits for you it lends nothing', () => { const s = co(); s.hold = 5; const t = G.dealBank(s, free(s), 2e6, 0); assert.equal(t.most, 0); assert.equal(t.by, 'hold'); });
