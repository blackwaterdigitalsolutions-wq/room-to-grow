import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), mid = ready({ seed: 7922, week: 120, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 }), LK = Object.keys(G.PROMO), CK = Object.keys(G.REACHOUT);
test('with no marketing nothing changes, and looking at a campaign changes nothing', () => {
  const s = copy(mid), h = G.mine(s)[0], was = JSON.stringify(s); assert.equal(G.promoPull(s, h), 0); assert.equal(G.promoCost(s, h), 0); for (const k of LK) G.promoPlan(s, h, k, 2); for (const k of CK) G.promoPlan(s, null, k, 2);
  if (h.promo && !Object.keys(h.promo).length) delete h.promo; assert.equal(JSON.stringify(s), was);
});
test('the old ad deal keeps its exact cost and effect until it is ended, and cannot come back', () => {
  const s = copy(mid), h = G.mine(s)[0]; h.ads = 0; const base = G.costs(s, h, 100).ads, w0 = G.forecast(s, h, h.rate); h.ads = 2; assert.equal(G.costs(s, h, 100).ads - base, 2200); assert.ok(G.forecast(s, h, h.rate) >= w0); assert.equal(G.promoPull(s, h), 0);
  const m = G.migrate(copy(s)); assert.equal(m.hotels.find(x => x.id === h.id).ads, 2); assert.equal(G.stopAds(h), true); assert.equal(h.ads, 0); assert.equal(G.stopAds(h), false);
});
test('campaigns build, fade when stopped and then go, and never fade slower than they build', () => {
  const s = copy(mid), h = G.mine(s)[0]; for (const k of [...LK, ...CK]) { const d = G.PROMO[k] || G.REACHOUT[k]; assert.ok(d.down >= d.up, k); }
  assert.ok(G.setPromo(s, h, 'board', 2)); assert.equal(G.setPromo(s, h, 'board', 2), false); const seen = []; for (let i = 0; i < 30; i++) { G.promoWeek(s); seen.push(h.promo.board.r); } assert.ok(seen.every((x, i) => !i || x >= seen[i - 1]) && Math.abs(seen.at(-1) - .8) < .03);
  G.setPromo(s, h, 'board', 0); assert.equal(G.promoCost(s, h), 0); assert.ok(G.promoPull(s, h) > 0, 'people still remember it'); for (let i = 0; i < 40; i++) G.promoWeek(s); assert.equal(h.promo.board, undefined);
});
test('a bad story is forgotten as fast as a good one', () => {
  const weeks = r => { const s = copy(mid), h = G.mine(s)[0]; h.promo = { writer: { l: 0, r, w: s.week, n: 0 } }; let n = 0; while (h.promo.writer && n < 200) { G.promoWeek(s); n++; } return n; };
  assert.equal(weeks(-.8), weeks(.8)); assert.ok(weeks(-.8) < 60);
});
test('each campaign has its own rule: weddings need a venue, a worn hotel gets a bad story, deals and platforms take a cut', () => {
  const s = copy(mid), h = G.mine(s)[0]; h.am = []; const none = G.promoFit(s, h, 'wedding'); h.am = ['garden']; assert.ok(G.promoFit(s, h, 'wedding') > none * 5);
  h.cond = 30; h.rep = 40; assert.ok(G.promoPlan(s, h, 'writer', 2).gross < 0); h.cond = 92; h.rep = 88; assert.ok(G.promoPlan(s, h, 'writer', 2).gross > 0);
  h.nights = 0; const a = G.promoBill(h, 'deal', 2); h.nights = 200; assert.ok(G.promoBill(h, 'deal', 2) > a + 200 * h.rate * .05); assert.ok(G.promoBill(h, 'book', 3) > G.promoBill(h, 'book', 1)); assert.equal(G.promoBill(h, 'board', 0), 0);
  s.brand = null; assert.equal(G.setPromo(s, null, 'brand', 1), false); assert.equal(G.setPromo(s, G.D && s.hotels.find(x => x.o !== 'you'), 'board', 1), false); for (const bad of [4, -1, 1.5, NaN, '2']) assert.equal(G.setPromo(s, h, 'board', bad), false);
});
test('each one more adds less, and everything at full size loses money at every hotel', () => {
  for (const [b, w] of [['steady', 120], ['everything', 200]]) { const s = copy(run(b, 77, 'normal', 'starlite', w).s), hs = G.mine(s).filter(h => !h.work && h.nights); assert.ok(hs.length); const base = hs.map(h => G.profitAt(s, h, h.rate));
    for (const h of hs) { h.promo = {}; for (const k of LK) h.promo[k] = { l: 3, r: G.promoSteady(h, k, 3), w: 1, n: 0 }; } for (const k of CK) s.promo.on[k] = { l: 3, r: 1, w: 1, n: 0 }; hs.forEach((h, i) => { assert.ok(G.profitAt(s, h, h.rate) < base[i], h.name); assert.ok(G.promoPull(s, h) < .7); }); }
  const s = copy(mid), h = G.mine(s)[0], one = [1, 2, 3].map(l => G.promoPlan(s, h, 'board', l)), per = one.map(x => x.gross / x.cost); assert.ok(per[0] > per[1] && per[1] > per[2]);
});
test('a game with marketing plays on, saves, and cleans up what makes no sense', () => {
  const s = copy(mid), h = G.mine(s)[0]; G.setPromo(s, h, 'writer', 3); G.setPromo(s, h, 'radio', 1); G.setPromo(s, null, 'sponsor', 3); for (let i = 0; i < 60; i++) { s.ev = null; s.over = null; G.step(s); } assert.ok(Number.isFinite(G.stake(s)) && Math.abs(h.promo.writer.r) <= 1);
  const m = G.migrate(copy(s)); assert.deepEqual(m.promo, s.promo); const t = copy(s), x = t.hotels.find(y => y.id === h.id); x.promo = { board: { l: 9, r: 1 }, radio: { l: 2, r: 99, w: 'x' }, '<b>': { l: 1, r: 1 }, constructor: { l: 1, r: 1 } }; x.ads = 7; t.promo = { on: 'no', seed: 'x' };
  const c = G.migrate(t), y = c.hotels.find(z => z.id === h.id); assert.deepEqual(Object.keys(y.promo), ['radio']); assert.equal(y.promo.radio.r, 1); assert.equal(y.ads, 0); assert.deepEqual(c.promo.on, {}); assert.ok(Number.isInteger(c.promo.seed));
  const old = copy(mid); delete old.promo; assert.deepEqual(G.migrate(old).promo.on, {});
});

test('three campaigns end by themselves, are paid for by the week, and cannot start again until they are forgotten', () => {
  for (const k of ['flash', 'open', 'fair']) { const s = copy(mid), h = G.mine(s)[0], d = G.PROMO[k]; assert.ok(G.setPromo(s, h, k, 2)); let paid = 0; while (h.promo[k].l) { paid++; assert.equal(G.promoLeft(s, k, h.promo[k]), d.weeks - paid + 1); assert.ok(G.promoCost(s, h) > 0); G.promoWeek(s); s.week++; assert.ok(paid < 20); }
    assert.equal(paid, d.weeks, k); assert.equal(G.promoCost(s, h), 0); assert.equal(G.setPromo(s, h, k, 1), false, 'not yet'); const wait = G.promoRests(k, h.promo[k]); let n = 0; while (h.promo[k]) { G.promoWeek(s); s.week++; n++; } assert.ok(Math.abs(n - wait) <= 1, `${k} said ${wait}, took ${n}`); assert.ok(G.setPromo(s, h, k, 1)); }
  const c = copy(mid), x = G.mine(c)[0]; G.setPromo(c, x, 'flash', 2); x.work = { k: 'upgrade', w: 9 }; for (let i = 0; i < 4; i++) { G.promoWeek(c); c.week++; } assert.equal(x.promo.flash.l, 0, 'it ends on time at a hotel closed for work');
  const s = copy(mid), h = G.mine(s)[0]; G.setPromo(s, h, 'fair', 1); s.week += 4; const m = G.migrate(copy(s)).hotels.find(x => x.id === h.id); assert.deepEqual(m.promo, h.promo, 'a save in the middle of one'); assert.equal(G.promoRests('board', { l: 0, r: .5 }), 0, 'the others never have to wait');
});
test('an open house lifts reputation by what the card says, a flash sale costs some, and the rest leave it alone', () => {
  for (const k of LK) for (const l of [1, 2, 3]) { const end = on => { const s = copy(mid), h = G.mine(s)[0]; h.am = ['garden']; h.rep = 60; if (on) h.promo = { [k]: { l, r: 0, w: s.week, n: 0 } }; for (let i = 0; i < (G.PROMO[k].weeks || 6); i++) { h.rep += (60 - h.rep) * .08; G.promoWeek(s); s.week++; } return h.rep; }, x = end(true) - end(false); assert.ok(Math.abs(x - G.promoRepEnd(k, l)) < .06, `${k} ${l}: ${x}`); assert.equal(Math.sign(G.promoRepEnd(k, l)), { flash: -1, open: 1 }[k] || 0); }
  const s = copy(mid), h = G.mine(s)[0], was = JSON.stringify(s); assert.ok(G.promoPoint(s, h) > 0); assert.equal(JSON.stringify(s), was, 'asking changes nothing');
});
test('a nearly full motel checks ordinary busy-week demand before promising a return (#558)', () => {
  const s = ready({ hotels: 1, cash: 5e6, cond: 90, rep: 85 });
  const h = G.mine(s)[0]; h.occ = .89;
  const typical = G.promoPlan(s, h, 'board', 1);
  h.occ = .99;
  const cautious = G.promoPlan(s, h, 'board', 1);
  assert.ok(typical.net > 0);
  assert.ok(cautious.net < 0 && cautious.cautious);
  assert.equal(cautious.net, cautious.gross - cautious.cost);
  // Force plenty of demand: there are no additional rooms to sell.
  s.boost[h.d] = 20;
  const full = G.promoPlan(s, h, 'board', 1);
  assert.equal(full.nights, 0);
  assert.ok(full.net < 0);
});
