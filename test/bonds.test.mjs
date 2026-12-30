// The credit rating, the company's own bonds, and the bonds of rivals.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const grown = ready({ seed: 7922, week: 160, hotels: 6, city: 0, cash: 2e6, debt: 5e5, cond: 80, rep: 65 });
Object.assign(grown.bond, { g: 3, at: grown.week - 13, hist: 12, cool: 0, riv: {}, held: {} });
const firm = (x = {}) => { const s = copy(grown); s.co.you.cash = 2e6; s.pub = { on: true, own: 1, sent: 1, faith: 70, q: 0, want: 5e4, since: s.week, cool: 0 }; s.house.on = s.week; G.boardSeat(s); Object.assign(s.co.cro, { cash: 1e6, debt: G.port(s, 'cro') * .55 }); Object.assign(s.bond, { cool: 0, hist: 12, riv: {}, held: {} }, x); delete s.bk; G.moneyStart(s); return s; }, near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`);
const agrees = s => { const b = G.nowBook(s); near(b.ops + b.invest + b.fund, b.cash, 3); near(b.profit + b.revalue + b.own, b.change, 3); near(G.equity(b.end), G.worth(s), 3); return b; }, issued = (x = 1e6, t = 5, cov = 0) => { const s = firm(); assert.ok(G.sellBond(s, x, t, cov), G.bondWhy(s) || 'no'); return s; };
const weeks = (s, n, f = () => { }) => { for (let i = 0; i < n; i++) { s.ev = s.ev && G.evView(s).t === 'Your bonds are due' ? s.ev : null; if (s.ev) return s; s.over = null; s.report = null; f(s); G.step(s); } return s; };
test('the rating comes after half a year, moves with what you owe, and says what holds it back', () => {
  const t = G.newGame(5); assert.equal(t.bond.g, -1); assert.equal(G.gradeRate(t), 0); assert.equal(G.bondWhy(t), 'private'); weeks(t, G.RATED); assert.ok(t.bond.g >= 0);
  const s = firm(), a = G.ratingScore(s), g = G.gradeNow(s); s.co.you.debt = 0; assert.ok(G.ratingScore(s) > a); assert.ok(G.gradeNow(s) <= g); s.co.you.debt = G.port(s) * .85; assert.ok(G.ratingScore(s) < a); assert.equal(G.holdsBack(s).k, 'lev'); assert.equal(G.ratingParts(s).reduce((x, p) => x + p.max, 0), 100);
});
test('the rating prices the bank loan, a little either way', () => { const s = firm(); const at = g => { s.bond.g = g; return G.rateOf(s); }; assert.ok(at(0) < at(3) && at(3) < at(6)); assert.ok(at(6) - at(0) < .01); assert.equal(at(3), at(-1)); });
test('trouble costs points, and quiet quarters earn them back', () => { const s = firm(); s.bond.hist = 12; s.hold = s.week + 13; G.bondWeek(s); assert.equal(s.bond.hist, 6); G.bondWeek(s); assert.equal(s.bond.hist, 6); s.hold = 0; s.bond.at = s.week - 13; G.bondWeek(s); assert.equal(s.bond.hist, 7); });
test('a bond brings cash less the fee, and counts in debt, net worth and the books', () => {
  const s = firm(), w = G.worth(s), l = G.ltv(s), r = G.room(s), q = G.quote(s, 1e6, 5, 0); assert.ok(G.sellBond(s, 1e6, 5, 0)); near(s.co.you.cash, 2e6 + 1e6 - q.fee); near(G.worth(s), w - q.fee); assert.ok(G.ltv(s) > l); assert.ok(G.room(s) <= r - 9e5 || r < 1e6); assert.equal(G.bondOwed(s), 1e6); agrees(s); assert.equal(G.nowBook(s).notes, 1e6);
  const c = s.co.you.debt; for (let i = 0; i < 20; i++) { s.ev = null; G.step(s); agrees(s); } assert.ok(s.co.you.debt <= c); assert.equal(s.bond.list[0].amt, 1e6, 'interest only'); near(G.bondCost(s), 1e6 * s.bond.list[0].r / 52, 1);
});
test('longer bonds, weaker companies and recessions cost more, and promises cost less', () => { const s = firm(), r = (t, c, x = 5e5) => G.quote(s, x, t, c).r; assert.ok(r(3, 0) < r(5, 0) && r(5, 0) < r(10, 0)); assert.ok(r(5, 1) < r(5, 0)); const calm = r(5, 0); s.econ.k = 3; assert.ok(r(5, 0) > calm); s.econ.k = 0; s.bond.g = 5; assert.ok(r(5, 0) > calm); });
test('who may sell: size, rating, room, and a wait between sales', () => { const s = firm(); s.bond.g = 6; assert.equal(G.bondWhy(s), 'junk'); s.bond.g = 3; assert.equal(G.sellBond(s, G.bondMost(s) + 1e5, 5, 0), false); assert.equal(G.sellBond(s, 1e6, 4, 0), false); assert.ok(G.sellBond(s, 5e5, 5, 0)); assert.equal(G.bondWhy(s), 'soon'); const p = firm(); p.co.you.debt += G.worth(p) - 2e6; assert.equal(G.bondWhy(p), 'small'); });
test('once public with under half the votes, the board votes on a large sale', () => { const s = firm(); s.pub = { on: true, own: .3, sent: 1, faith: 70, q: 0, want: 5e4, since: s.week, cool: 0 }; G.boardSeat(s); const x = G.bondMost(s); assert.ok(x > G.bigDeal(s) && x >= 5e5, 'large'); assert.equal(G.sellBond(s, x, 5, 0), false); s.board.ok.bond = s.week + 5; assert.ok(G.sellBond(s, x, 5, 0)); assert.equal(s.board.ok.bond, 0); });
test('a broken promise costs more and stops dividends until it is fixed', () => {
  const s = issued(5e5, 5, 1), b = s.bond.list[0]; s.co.you.cash = 3e6; assert.ok(G.divMax(s) > 0); const r = G.couponOf(b), debt = s.co.you.debt; s.co.you.debt = G.port(s) * .8; for (let i = 0; i < 3; i++) G.bondWeek(s); assert.equal(b.bad, 0); G.bondWeek(s); assert.equal(b.bad, 1); assert.ok(G.couponOf(b) > r); assert.equal(G.divMax(s), 0); assert.equal(G.dividend(s, 1e5), false); s.co.you.debt = debt; G.bondWeek(s); assert.equal(b.bad, 0); assert.ok(G.divMax(s) > 0);
});
test('buying back waits half a year, goes below par when things look worse, and never by more than two cents a year', () => {
  const s = issued(1e6, 10), b = s.bond.list[0]; assert.equal(G.backWhy(s, b), 'soon'); s.week += 104; assert.ok(G.backAt(s, b) > 1 || G.bondPrice(s, b) < 1); s.bond.g = 5; s.econ.k = 3; assert.ok(G.bondPrice(s, b) < .9); near(G.backAt(s, b), .96 + G.BOND.tender, .001); const c = s.co.you.cash, w = G.worth(s); assert.ok(G.buyBond(s, b.id, .5)); near(s.bond.list[0].amt, 5e5); near(c - s.co.you.cash, 5e5 * .97, 5); assert.ok(G.worth(s) > w); assert.ok(s.bond.cool > s.week); agrees(s); assert.ok(G.buyBond(s, b.id)); assert.equal(s.bond.list.length, 0);
});
test('selling and buying back in circles always loses money', () => {
  for (const [name, grade, slump] of [['calm', 3, 0], ['made to look bad', 5, 0], ['in a slump', 5, 1]]) for (const wait of [26, 104, 260]) { const s = firm(), eq = () => s.co.you.cash - G.bondOwed(s), a = eq(); s.bond.g = 1; assert.ok(G.sellBond(s, 1e6, 10, 0)); let paid = 0; for (let i = 0; i < wait; i++) paid += G.bondCost(s); s.week += wait; s.bond.g = grade; if (slump) s.econ.k = 3; assert.ok(G.buyBond(s, s.bond.list[0].id)); assert.ok(eq() - paid < a - 1e4, `${name} ${wait}: ${eq() - paid - a}`); }
});
test('warnings come well ahead, and a company with the cash just pays', () => { const s = issued(1e6, 3), b = s.bond.list[0], h = s.bond.hist; for (const w of [52, 13]) { s.week = b.due - w; s.fresh = []; G.bondWeek(s); assert.ok(s.feed.some(f => /fall due/.test(f.t)), `${w}`); } s.week = b.due; s.co.you.cash = 3e6; s.ev = null; G.bondWeek(s); assert.equal(s.bond.list.length, 0); assert.equal(s.ev, null); assert.ok(s.bond.hist >= h); agrees(s); });
const dueShort = (cash = 1e5) => { const s = issued(1e6, 3), b = s.bond.list[0]; s.week = b.due; s.co.you.cash = cash; s.co.you.debt = Math.max(s.co.you.debt, G.port(s) * .72); delete s.bk; G.moneyStart(s); G.bondWeek(s); assert.equal(G.evView(s).t, 'Your bonds are due'); return s; }, choice = (s, re) => { const i = G.evView(s).c.findIndex(c => re.test(c[0] || c)); assert.ok(i >= 0, JSON.stringify(G.evView(s).c.map(c => c[0]))); G.resolve(s, i); return s; };
test('short on the day: more time at a higher rate', () => { const s = dueShort(), r = s.bond.list[0].r; choice(s, /Two more years/); assert.equal(s.over, null); near(s.bond.list[0].r, r + .03, 1e-9); assert.equal(s.bond.list[0].due, s.week + 104); });
test('short on the day: hand over hotels, and never the last one', () => { const s = dueShort(), n = G.mine(s).length, c = s.co.you.cash; choice(s, /Hand over/); assert.ok(G.mine(s).length < n && G.mine(s).length > 0); assert.equal(s.bond.list.length, 0); assert.ok(s.co.you.cash >= c); agrees(s); const t = dueShort(); G.mine(t).slice(1).forEach(h => { h.o = 'ind'; }); assert.equal(G.handSet(t, 1e6), null); });
test('short on the day: give up a share, private or public, and going public carries it along', () => {
  const s = dueShort(); s.pub.on = false; const w = G.worth(s), f = G.shareFor(s, 1e6); choice(s, /Give up/); near(G.worth(s), w + 1e6); near(s.bond.eq, f, 1e-9); near(G.firm(s), G.worth(s) * (1 - f)); assert.ok(G.own1(s) < 1); agrees(s); const back = G.migrate(copy(s)); assert.equal(back.bond.eq, s.bond.eq);
  const p = dueShort(); p.pub = { on: true, own: .8, sent: 1, faith: 70, q: 0, want: 5e4, since: p.week, cool: 0 }; G.boardSeat(p); const m = G.mcap(p), g = G.shareFor(p, 1e6); G.settle(p, p.bond.list[0].id, 'share'); near(p.pub.own, .8 * (1 - g), 1e-9); near(G.mcap(p), m + 1e6, 5);
});
test('there is always a way out, so a bond never ends the game by itself', () => { const s = dueShort(0); for (const h of G.mine(s).slice(1)) h.o = 'ind'; s.co.you.debt = G.port(s) * 2; const c = G.evView(s).c; assert.ok(c.length >= 1); G.resolve(s, 0); assert.equal(s.over, null); });
test('rivals\' debt: buy, get paid, sell, and it moves nothing of theirs', () => {
  const s = firm(); s.co.you.cash = 5e6; const was = JSON.stringify(s.co.cro), w = G.worth(s), px = G.rivOf(s, 'cro').px; assert.ok(G.buyDebt(s, 'cro', 1e6)); assert.equal(JSON.stringify(s.co.cro), was); near(5e6 - s.co.you.cash, 1e6 * px * 1.01, 5); assert.ok(G.worth(s) < w && G.worth(s) > w - 5e4); agrees(s); const c = s.co.you.cash; s.led = { inv: 0, net: 0 }; G.bondPay(s); near(s.co.you.cash - c, 7e4 / 52, 1); assert.ok(G.sellDebt(s, 'cro')); assert.ok(s.co.you.cash < 5e6); agrees(s); assert.equal(G.heldBond(s, 'cro'), 0); assert.equal(G.buyDebt(s, 'you', 1e5), false);
});
test('a rival that cannot pay: trading stops, and debt can be swapped for a hotel', () => {
  const s = firm(); s.co.you.cash = 2e7; s.cities = [0, 1, 2]; const h = s.hotels.filter(h => h.o === 'cro' && G.cityOf(h) < 3).sort((a, b) => G.value(a) - G.value(b))[0]; h.work = null; const f = Math.min(G.rivLeft(s, 'cro'), G.value(h)); assert.ok(G.buyDebt(s, 'cro', f)); assert.equal(G.swapWhy(s, 'cro', h), 'no'); s.co.cro.cash = -1e6; s.co.cro.debt = G.port(s, 'cro'); for (let i = 0; i < 8; i++) G.bondWeek(s); assert.equal(s.bond.riv.cro.def, 1); assert.equal(G.buyDebt(s, 'cro', 1e5), false); assert.equal(G.sellDebt(s, 'cro'), false);
  const p = G.swapPlan(s, 'cro', h), d = s.co.cro.debt, c = s.co.you.cash; assert.ok(p.claim > 0); assert.ok(G.swapDebt(s, 'cro', h.id)); assert.equal(h.o, 'you'); near(c - s.co.you.cash, p.cash); near(d - s.co.cro.debt, p.face); agrees(s);
});
test('buying the whole rival clears what it owed you', () => { const s = firm(); s.co.you.cash = 5e6; G.buyDebt(s, 'cro', 1e6); s.co.you.cash = 9e8; s.co.cro.cool = 0; delete s.bk; G.moneyStart(s); const r = G.takeover(s, 'cro', 3); assert.ok(r.ok, r.msg); const d = s.co.you.debt; G.bondWeek(s); near(d - s.co.you.debt, 1e6); assert.equal(G.heldBond(s, 'cro'), 0); agrees(s); });
test('older saves start unrated with nothing owed, broken ones load, and a saved game plays on the same', () => {
  const o = copy(grown); delete o.bond; const m = G.migrate(o); assert.equal(m.bond.g, -1); assert.deepEqual(m.bond.list, []); assert.equal(m.co.you.debt, grown.co.you.debt);
  for (const b of [null, 'x', { g: 99, hist: -4, eq: 7, list: [{ id: 1, amt: 'a' }, null, { id: 2, amt: 5, r: 9 }], held: { cro: { f: -1 }, zzz: { f: 5, c: 5 } }, riv: { cro: { px: NaN } } }]) { const x = copy(grown); x.bond = b; const y = G.migrate(x); assert.equal(y.bond.list.length, 0); assert.deepEqual(y.bond.held, {}); assert.ok(y.bond.eq === 0 && y.bond.g < 7); G.step(y); assert.ok(isFinite(y.co.you.cash)); }
  const a = issued(1e6, 3, 1); G.buyDebt(a, 'cro', 3e5); const b = G.migrate(copy(a)); for (let i = 0; i < 20; i++) { a.ev = b.ev = null; G.step(a); G.step(b); } assert.equal(JSON.stringify(a), JSON.stringify(b));
});
test('private companies cannot sell bonds, and old bonds stay valid if a company goes private again', () => {
  const s = copy(grown); s.co.you.cash = 2e6; s.pub = { on: false, own: 1, sent: 1, faith: 70, q: 0, want: 5e4, since: s.week, cool: 0 };
  assert.equal(G.bondWhy(s), 'private'); assert.equal(G.sellBond(s, 5e5, 5, 0), false);
  const p = issued(1e6, 3); const id = p.bond.list[0].id; p.pub.on = false;
  assert.equal(G.bondWhy(p), 'private'); assert.equal(G.sellBond(p, 5e5, 5, 0), false);
  p.week += G.BOND.keep; p.co.you.cash = 5e6; assert.ok(G.buyBond(p, id, 1)); assert.equal(p.bond.list.length, 0);
});
test('a missed loan payment lowers the credit rating right away and reports it in the news', () => {
  const s = firm({ g: 2, at: grown.week - 5 }); s.hold = s.week + 4; s.fresh = [];
  G.bondWeek(s);
  assert.equal(s.bond.g, 3); assert.equal(s.bond.at, s.week);
  assert.ok(s.feed.some(f => /Missed loan payment lowered your credit rating from A to BBB\./.test(f.t)));
  const t = firm({ g: 2, at: grown.week - 5 }); t.co.you.cash = -1e4; t.fresh = [];
  G.bondWeek(t);
  assert.equal(t.bond.g, 3);
  assert.ok(t.feed.some(f => /Missed loan payment lowered your credit rating from A to BBB\./.test(f.t)));
});
test('a missed bond payment lowers the credit rating right away once and reports it in the news', () => {
  const s = issued(5e5, 5, 1), b = s.bond.list[0]; s.bond.g = 2; s.bond.at = s.week - 5; s.co.you.debt = G.port(s) * .8;
  for (let i = 0; i < G.BOND.grace - 1; i++) G.bondWeek(s);
  assert.equal(s.bond.g, 2);
  G.bondWeek(s);
  assert.equal(s.bond.g, 3); assert.equal(b.bad, 1);
  assert.ok(s.feed.some(f => /Missed bond payment lowered your credit rating from A to BBB\./.test(f.t)));
  const d = issued(1e6, 3), db = d.bond.list[0]; d.bond.g = 2; d.week = db.due; d.bond.at = d.week - 5; d.co.you.cash = 1e4; d.ev = null;
  G.bondWeek(d);
  assert.equal(d.bond.g, 3); assert.equal(db.missed, 1);
  assert.ok(d.feed.some(f => /Missed bond payment lowered your credit rating from A to BBB\./.test(f.t)));
  d.ev = null; G.bondWeek(d);
  assert.equal(d.bond.g, 3, 'does not double-drop while waiting');
  const m = G.migrate(copy(d)); assert.equal(m.bond.list[0].missed, 1);
});
test('CFO bond job is registered and buys back due-soon bonds within reserve and yearly limits', () => {
  assert.ok(G.DUTY.cfo.bonds); assert.equal(G.EXEC.cfo.jobs.bonds, G.DUTY.cfo.bonds);
  const s = issued(1e6, 3), b = s.bond.list[0];
  s.week = b.due - 20; s.co.you.cash = 5e6;
  s.hq = { keep: 0, big: 5e6, asks: {}, nope: {}, exec: { cfo: { r: 'cfo', name: 'Pat Cole', on: { bonds: 1 }, lim: 3, used: { w: s.week, x: 0 }, log: [] } }, did: 0, now: [], sum: 0 };
  const cost = G.redeemCost ? G.redeemCost(s, b, b.amt) : 1e6;
  s.co.you.cash = G.KEEP[0] + cost + 1e5;
  G.DO.cfo.bonds(s, s.hq.exec.cfo);
  assert.equal(s.bond.list.length, 1, 'waits when cash buffer above reserve is under 250k');
  s.co.you.cash = G.KEEP[0] + cost + 5e5;
  G.DO.cfo.bonds(s, s.hq.exec.cfo);
  assert.equal(s.bond.list.length, 0, 'buys back due-soon bond when buffer and limit allow');
  assert.ok(s.hq.exec.cfo.log.some(l => /bought back/.test(l.t)));
});
test('handing hotels to bondholders lowers the credit rating rather than raising it (#579)', () => {
  const s = ready({ hotels: 6, cash: 1e6 }); G.bondStart(s);
  s.bond.g = 2; // A
  const b = { id: 99, amt: 1e6, r: .06, at: 1, due: s.week, term: 3, cov: 0, off: 0, bad: 0, ext: 0, missed: 1 };
  s.bond.list.push(b);
  const hs = G.handSet(s, b.amt); assert.ok(hs && hs.length);
  assert.ok(G.settle(s, b.id, 'hotels'));
  assert.equal(s.bond.g, 3, 'handing over collateral must lower rating from A (2) to BBB (3), never raise it');
});

test('a same-edition first rating and missed payment publish only the final rating', () => {
  const s = firm({g:-1}); s.fresh=[]; s.feed=[]; G.review(s); const was=s.bond.g;
  s.hold=s.week+13; s.bond.was.hold=0; G.bondWeek(s);
  assert.equal(s.bond.g,Math.min(6,was+1));
  assert.equal(s.feed.filter(f=>/first credit rating/.test(f.t)).length,1);
  assert.match(s.feed.find(f=>/first credit rating/.test(f.t)).t,new RegExp(G.GRADES[s.bond.g]));
  assert.equal(s.fresh.some(t=>/lowered your credit rating/.test(t)),false);
});
