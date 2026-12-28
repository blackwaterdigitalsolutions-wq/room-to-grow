// What a loan costs (#389): borrowing lifts the rate on the whole loan, so the figure on the page has to be the change in the whole week's interest.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, t) => assert.ok(Math.abs(a - b) <= Math.max(2, Math.abs(b) * .025), `${t}: ${a} against ${b}`); // hotel values move a little in the week that is played, and past 55% debt the rate moves more with them (#348)
// the interest a played week really charges, on the loan and on a credit line in use
const charged = s => { const c = copy(s); c.ev = null; const line = G.creditCost(c); G.step(c); return c.led.int + line; };
test('the figure for a new loan and for paying back is what the next week really charges', () => {
  for (const [opts, x] of [[{ hotels: 4, debt: 3e6 }, 1e6], [{ hotels: 4, debt: 3e6 }, -1e6], [{ hotels: 4, debt: 3e6 }, -3e6], [{ hotels: 4, debt: 0 }, 5e5], [{ hotels: 6, debt: 1e6 }, 25e4]]) {
    const s = ready({ seed: 3, ...opts }), before = JSON.stringify(s), m = G.loanMove(s, x), after = copy(s); assert.equal(JSON.stringify(s), before, 'only looking'); after.co.you.debt += x; after.co.you.cash += x;
    near(m.was, charged(s), `owing ${opts.debt}`); near(m.now, charged(after), `then ${x}`); near(m.r1 * 1e6, G.rateOf(after) * 1e6, 'the rate after'); near(m.r0 * 1e6, G.rateOf(s) * 1e6, 'the rate before');
  }
});
test('a million more costs far more than a million at today\'s rate once the rate climbs', () => {
  const s = ready({ seed: 3, hotels: 4, debt: 3e6 }), m = G.loanMove(s, 1e6), alone = 1e6 * m.r0 / 52; assert.ok(m.r1 > m.r0 + .02, `${m.r0} to ${m.r1}`); assert.ok(m.now - m.was > alone * 2, `${m.now - m.was} against ${alone}`);
});
test('a credit line in use gets dearer too, and paying back counts the extra charge while the bank waits', () => {
  const s = ready({ seed: 3, hotels: 4, debt: 3e6 }), plain = G.loanMove(s, 1e6); assert.ok(G.openCredit(s), 'a credit line'); s.cl.used = Math.round(s.cl.lim / 2); const m = G.loanMove(s, 1e6), after = copy(s); after.co.you.debt += 1e6; near(m.now - m.was, charged(after) - charged(s), 'with a line in use'); assert.notEqual(m.now - m.was, plain.now - plain.was);
  const h = ready({ seed: 3, hotels: 4, debt: 3e6 }), free = G.loanMove(h, -1e6); h.hold = h.week + 8; const held = G.loanMove(h, -1e6), paid = copy(h); paid.co.you.debt -= 1e6; near(held.was, charged(h), 'while it waits'); near(held.now, charged(paid), 'after paying'); assert.ok(held.was - held.now > free.was - free.now);
});
// An offer for a hotel (#414): the loan lifts the rate on everything you owe, the hotel you buy counts as value, and what you pay the seller later costs interest too.
const offer = (opts, pct, terms, fin) => {
  const s = ready({ seed: 3, week: 60, hotels: 4, cash: 6e6, debt: 3e6, ...opts }), h = s.hotels.find(h => h.name === 'Shell Cottage'); h.cool = 0; assert.ok(G.talkOpen(s, h));
  const p = G.plan(s, h, pct, terms, fin), before = JSON.stringify(s), m = G.loanMove(s, p.loan, h, p.carry); assert.equal(JSON.stringify(s), before, 'only looking');
  const after = copy(s); assert.equal(G.talkOffer(after, pct, terms, fin).ok, 1, 'they take it'); assert.equal(after.co.you.debt - s.co.you.debt, p.loan); return { s, after, p, m };
};
const all = s => { const c = copy(s); c.ev = null; const other = G.creditCost(c) + c.notes.reduce((a, n) => a + n.amt * .09 / 52, 0); G.step(c); return c.led.int + other; };
test('the figure on an offer is what the next week charges once the hotel is yours', () => {
  for (const [opts, terms, fin] of [[{}, {}, 1], [{}, {}, .4], [{}, { carry: 1 }, 1], [{}, { carry: 1 }, .3], [{}, { cash: 1 }, 0], [{ debt: 0 }, {}, 1], [{ hotels: 8, debt: 1e6 }, {}, .2]]) {
    const { s, after, m } = offer(opts, 1.6, terms, fin), t = JSON.stringify([opts, terms, fin]); near(m.was, all(s), `before, ${t}`); near(m.now, all(after), `after, ${t}`); assert.ok(Math.abs(m.r1 - G.rateOf(after)) < 1e-9, `the rate, ${t}`); assert.equal(m.r0, G.rateOf(s));
  }
});
test('a big loan for a hotel costs far more than the loan alone, and paying cash lowers the rate', () => {
  const { p, m } = offer({}, 1.42, {}, 1), alone = p.loan * m.r0 / 52; assert.ok(m.r1 > m.r0 + .02, `${m.r0} to ${m.r1}`); assert.ok(m.now - m.was > alone * 1.5, `${m.now - m.was} against ${alone}`);
  const cash = offer({}, 1.42, { cash: 1 }, 0).m; assert.ok(cash.r1 < cash.r0 && cash.now < cash.was);
});
test('a bank loan for an office moves the interest the same way', () => {
  const s = ready({ seed: 3, week: 160, hotels: 4, debt: 1e6 }), n = G.hqNext(s); assert.ok(n.can.loan, 'the bank lends on it'); const m = G.loanMove(s, n.loan), after = copy(s); assert.ok(G.moveHq(after, 'loan')); assert.equal(after.co.you.debt - 1e6, n.loan); near(m.now, all(after), 'the next week');
});
