// The rules behind the Dec 30 night tester round (#682, #784 to #810). One test for each fix, on a company built by ready().
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), odd = x => /undefined|NaN|Infinity|\[object/.test(JSON.stringify(x));
const made = (o = {}) => Object.assign(ready({ seed: 7922, week: 160, hotels: 4, cash: 2e7, ...o }), { ev: null, report: null, talk: null, fresh: [], feed: [] });
const listed = (s, own = .6) => { s.pub = { on: true, own, sent: 1, faith: 70, q: 0, want: 5e4, since: s.week - 40, cool: 0 }; G.boardSeat(s); G.privateStart && G.privateStart(s); return s; };
const others = s => s.hotels.filter(h => h.o === 'ind' && !h.work && s.cities.includes(G.cityOf(h)) && !h.cool);

test('#682 what more rooms would earn moves smoothly from size to size and from week to week', () => {
  for (const seed of [11, 22, 33, -40596846]) {
    const s = G.newGame(seed, 'normal', 'starlite'), h = G.mine(s)[0]; let last = null;
    for (const [w, cond] of [[49, 75], [50, 74.6], [51, 74.2], [52, 73.8], [53, 73.4]]) {
      s.week = w; h.cond = cond; const g = [10, 20, 40].map(n => G.workGain(s, h, 'wing', n));
      // each room added is worth no more than the one before it, give or take a little
      assert.ok(g[1] / 20 <= g[0] / 10 + 12 && g[2] / 40 <= g[1] / 20 + 12, `seed ${seed} week ${w}: ${g.map(Math.round)}`);
      if (last) g.forEach((x, i) => assert.ok(Math.abs(x - last[i]) < 350, `seed ${seed} week ${w} size ${i}: ${Math.round(last[i])} to ${Math.round(x)}`)); last = g;
    }
  }
});
test('#784 a yearly gift of a plain amount goes out at once and once a year, takes the place of the part of profit, and old saves have none', () => {
  const s = made(); assert.equal(G.setYearly(s, 5e5), false, 'no cause picked yet'); G.setCause(s, Object.keys(G.CAUSE)[0]); G.setGive(s, 2);
  for (const x of [-1, 999, 1e10, NaN, Infinity]) assert.equal(G.setYearly(s, x), false, String(x));
  assert.ok(G.setYearly(s, 5e5)); assert.equal(s.give.rate, 0); assert.equal(G.setCause(s, Object.keys(G.CAUSE)[0]), false, 'the last cause stays while money goes to it');
  const gifts = []; for (let i = 0; i < 110; i++) { s.week++; s.co.you.cash = 2e7; const was = s.give.log.length; G.fundWeek_(s); if (s.give.log.length > was) { gifts.push(s.week); assert.equal(s.co.you.cash, 2e7 - 5e5); } }
  assert.deepEqual(gifts.map(w => w - gifts[0]), [0, 52, 104]); const t = copy(s); G.hydrate(t); assert.equal(G.yearlyOf(t), 5e5);
  s.co.you.cash = 1e5; s.week = s.give.yearAt; G.fundWeek_(s); assert.equal(s.co.you.cash, 1e5, 'never more than there is'); assert.match(s.feed[0].t, /could not give/);
  assert.ok(G.setGive(s, 2)); assert.equal(G.yearlyOf(s), 0); const old = copy(s); delete old.give.yearly; delete old.give.yearAt; G.hydrate(old); assert.equal(G.yearlyOf(old), 0); assert.ok(!odd(old.give));
  for (const bad of ['5', -4, 1e12, null]) { const b = copy(s); b.give.yearly = bad; G.hydrate(b); assert.equal(G.yearlyOf(b), 0, String(bad)); }
});
test('#787 a term loan says what it does to the interest on everything else you owe', () => {
  const s = made({ debt: 5e6, cash: 1e5, hotels: 8, week: 300 }), a = G.termAdds(s, 2e6); assert.ok(a.r1 > a.r0); assert.ok(a.more > 0); assert.equal(G.termAdds(made({ debt: 0 }), 2e6).more, 0, 'nothing owed, nothing added');
  const was = JSON.stringify(s); G.termAdds(s, 2e6); assert.equal(JSON.stringify(s), was);
});
test('#789 talks with a second owner leave the first ones where they were, and old saves load', () => {
  const s = made(), [a, b] = others(s); assert.ok(G.talkOpen(s, a)); s.talk.pat = 2; s.talk.ask = 1.234; s.talk.log.push('90%'); const was = copy(s.talk);
  assert.ok(G.talkOpen(s, b)); assert.equal(s.talk.id, b.id); assert.ok(G.talking(s, a.id)); assert.ok(G.talkOpen(s, a)); assert.deepEqual(copy(s.talk), was); assert.ok(G.talking(s, b.id)); assert.equal(s.talks.length, 1);
  const t = copy(s); G.hydrate(t); assert.deepEqual(copy(t.talks), copy(s.talks)); const old = copy(s); delete old.talks; G.hydrate(old); assert.ok(G.talkOpen(old, old.hotels.find(h => h.id === b.id)));
  for (const bad of ['x', [null], [{ id: 'nobody' }], [{ id: b.id, pat: 'two' }]]) { const x = copy(s); x.talks = bad; G.hydrate(x); assert.equal((x.talks || []).length, 0, JSON.stringify(bad)); }
  let cool = 0; for (let i = 0; i < 6; i++) { s.ev = null; s.report = null; G.step(s); cool = Math.max(cool, a.cool || 0); } assert.ok(!G.talking(s, a.id) && !G.talking(s, b.id), 'nobody waits forever'); assert.ok(cool > 0, 'leaving a bid on the table counts as walking away');
});
test('#790 the last page has the facts: worth, cash, what took the money, and the quarters that missed', () => {
  const s = made({ debt: 9e6 }); s.co.you.cash = -8e5; s.over = 'bust'; G.step(copy(s)); s.led = { ...s.led, op: 33000, int: 41000, am: 0, hq: 5000, net: -13000 }; const f = G.endFacts(s);
  assert.equal(f.figs.length, 3); assert.ok(f.figs.some(x => x[1] === G.usd(-8e5))); assert.match(f.say[0], /overdrawn by \$800k at the end/); assert.match(f.say[1], /Loan payments took \$41k?,?0?0?0? in the last week, and the hotels made/); assert.ok(!odd(f));
  const t = listed(made()); t.over = 'fired'; t.board.out = 3; t.pub.past = [{ w: 120, q: 1e5, want: 4e5 }, { w: 133, q: 6e5, want: 4e5 }, { w: 146, q: -2e5, want: 5e5 }]; const g = G.endFacts(t);
  assert.match(g.say[0], /2 of the last 3 quarters/); assert.match(g.say[0], /week 120/); assert.match(g.say[1], /Three of the four directors/); delete t.pub.past; delete t.board.out; assert.ok(!odd(G.endFacts(t)), 'a company from an older save');
});
test('#794 no owner of the same kind opens with the same words as the last one, and small harm does not bring up the cover', () => {
  const s = made(), by = {}; for (const h of s.hotels.filter(h => h.o === 'ind' && h.seller)) (by[h.seller.why] ||= []).push(G.sellerHi(s, h));
  for (const [why, a] of Object.entries(by)) { assert.ok(a.every(Boolean)); assert.ok(new Set(a).size >= Math.min(5, a.length), why); }
  for (const f of ['tab-supply', 'tab-giving', 'tab-group', 'ui']) assert.ok(!/in 1 weeks/.test(readFileSync(new URL(`../public/js/${f}.js`, import.meta.url), 'utf8')));
});
test('#796 the forecasts for three sizes share the street without them, and one pass says the same as three', () => {
  const s = made(), h = G.mine(s)[0], seen = new Map(), a = [10, 20, 40].map(n => G.workGain(s, h, 'wing', n)), b = [10, 20, 40].map(n => G.workGain(s, h, 'wing', n, false, seen)); assert.deepEqual(a, b); assert.equal(seen.size, 1);
});
test('#804 most independent owners fix a worn-out hotel up, the rest sell it cheap, and nothing else in the game rolls differently', () => {
  const s = made(); for (const h of s.hotels) if (h.o === 'ind') { h.cond = 6; h.ask = 0; h.work = null; } const seed = s.seed; let sale = 0, fixed = 0;
  for (let i = 0; i < 80; i++) { s.week++; G.ownersWeek(s); for (const h of s.hotels) if (h.o === 'ind') { if (h.ask) sale++; if (h.work) { const to = h.work.to; fixed++; assert.ok(to >= G.OWNERS.to[0] && to <= G.OWNERS.to[1]); h.cond = to; h.work = null; } } }
  assert.equal(s.seed, seed, 'their dice are their own'); assert.ok(fixed > 5 && sale > 5, `${fixed} fixed, ${sale} for sale`); const near = s.hotels.filter(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))); assert.ok(near.filter(h => h.cond > 25).length > near.length / 2, `${near.map(h => h.cond)}`);
  const t = copy(s); G.hydrate(t); assert.ok(!odd(t.hotels));
});
test('#806 a long game does not run out of names: signatures, new companies and people', () => {
  const s = made(); assert.equal(new Set(Array.from({ length: 200 }, (_, i) => G.startupName({ id: i + 1 }))).size, 200); for (let i = 0; i < 80; i++) assert.ok(!/\d/.test(G.startupName({ id: i + 1 })), G.startupName({ id: i + 1 }));
  const k = Object.keys(G.SIGPART)[0], a = Object.keys(G.SIGPART[k].a[1])[0], b = Object.keys(G.SIGPART[k].b[1])[0], names = []; for (let i = 0; i < 12; i++) { const n = G.sigFree(s, { k, a, b, m: 0 }); names.push(n); s.sig.list.push({ k, a, b, m: 0, n, h: [] }); }
  assert.equal(new Set(names).size, 12, names.join(', ')); assert.ok(names.every(n => n.length <= 40));
});
test('#807 the finance chief speaks up once a quarter at most, and #808 a dividend that could not be paid gives the reason that applied', () => {
  const s = listed(made({ cash: 1e5 })); s.divPolicy.regular = 9e6; const said = G.unpaidSay(s, 9e6); assert.ok(!/ or .* or /.test(said), said); assert.ok(!odd(said)); s.hold = s.week + 4; assert.match(G.unpaidSay(s, 9e6), /bank is waiting/);
  const old = copy(s); delete old.divPolicy.told; G.hydrate(old); assert.ok(!odd(old.divPolicy));
});
test('#810 a group you hold most of is yours to run: rates, work out of its own cash, and the others keep their part', () => {
  const s = made({ rivals: 4 }); s.me.cash = 5e9; const o = 'mer', y = 'MRDN', h = G.mine(s, o).find(h => !h.work && !h.war); assert.equal(G.underYou(s, h), false); assert.equal(G.groupRate(s, h, 100), false); assert.equal(G.groupJobWhy(s, h, 'refresh'), 'no');
  G.trade(s, y, G.blockCost(s, y, 0, .6) / .996); assert.ok(G.takeControl(s, y)); assert.ok(G.underYou(s, h)); s.co[o].cash = 5e6;
  const [lo, hi] = G.groupRates(h); assert.ok(G.groupRate(s, h, 1e9)); assert.equal(h.rate, hi); assert.equal(h.mgr, false); assert.ok(G.groupRate(s, h, 1)); assert.equal(h.rate, lo); for (const x of [NaN, Infinity, 'cheap']) assert.equal(G.groupRate(s, h, x), false); assert.ok(G.groupRate(s, h, 'auto')); assert.equal(h.mgr, true);
  const cash = s.co.you.cash, theirs = s.co[o].cash, cost = G.workCost(s, h, 'refresh'); assert.ok(G.groupWork(s, h, 'refresh')); assert.equal(s.co.you.cash, cash, 'your company pays nothing'); assert.ok(Math.abs(theirs - cost - s.co[o].cash) < 2); assert.equal(G.groupJobWhy(s, h, 'refresh'), 'busy'); assert.equal(G.talkOpen(s, h), false, 'you do not bargain with yourself');
  G.groupRate(s, h, lo); G.trade(s, y, -G.capOf(s, y) * .3); for (let i = 0; i < 3; i++) { s.ev = s.report = null; G.step(s); } assert.equal(G.underYou(s, h), false); assert.equal(h.mgr, true, 'the front desk sets the rate again');
});
test('#799 to #810 on the page: rules stay out of the screens and the text stays plain', () => {
  for (const f of ['tab-group', 'sound', 'tab-giving']) assert.ok(!/[^\x00-\x7F]/.test(readFileSync(new URL(`../public/js/${f}.js`, import.meta.url), 'utf8')), f);
});
