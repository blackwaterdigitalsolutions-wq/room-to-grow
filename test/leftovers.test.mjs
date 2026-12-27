// What a sweep of the money rules found: things kept, lost or counted twice when a company changes hands, and cash that went in the wrong line.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const near = (a, b, d = 5) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`), rich = o => Object.assign(ready({ seed: 7922, week: 160, hotels: 4, cash: 3e7, debt: 0, cond: 80, rep: 65, ...o }), { ev: null, report: null, over: null, talk: null, hold: 0, told: 1 });
const lodge = s => { s.dest = { on: 1, p: { ski: { st: 3, w: 0, pick: [0, 0, 0], paid: 1e7, in: 0, dry: 0, fix: 0, mend: 0 } } }; };
test('selling the company, or losing it, takes the far places and landmarks along', () => {
  const s = rich(); lodge(s); s.marks = { 0: { st: 3, w: 0, ad: 0, in: 0 } }; assert.ok(G.destValue(s) > 0); const get = G.exitPrice(s) + s.me.cash; G.sellOut(s); assert.equal(G.destValue(s), 0); assert.deepEqual(s.marks, {}); near(G.legacy(s).worth, G.stake(s), 1); assert.ok(G.legacy(s).worth <= get + 1);
  const t = rich(); lodge(t); G.goPublic(t, .4); t.pub.own = .3; t.raid.foe = { o: 'fund', pct: .5, at: t.week, end: t.week, called: 1, pill: 0, friend: 0 }; G.loseCompany(t); assert.equal(G.destValue(t), 0);
});
test('owning only a lodge is not going bust', () => { const s = rich(); lodge(s); for (const h of G.mine(s)) h.o = 'ind'; s.co.you.cash = 4e4; G.step(s); assert.equal(s.over, null); const t = rich(); for (const h of G.mine(t)) h.o = 'ind'; t.co.you.cash = 4e4; G.step(t); assert.equal(t.over, 'bust'); });
test('paying back a seller is not a loss', () => {
  const s = rich(); s.notes = [{ to: 'Seller', h: 'a hotel', amt: 4e6, due: s.week }]; const c = s.co.you.cash; G.step(s); assert.equal(s.notes.length, 0); assert.ok(s.co.you.cash < c - 3e6); assert.ok(s.led.net > -1e6 && s.led.note < 1e5, `${s.led.net}`);
});
test('a second brand is a cost in the books', () => { const s = rich(); G.mine(s)[0].rep = 90; if (!s.brand) assert.ok(G.launch(s, 'Test')); s.brand.str = 90; const was = s.bk.cur.hq; assert.ok(G.launchBrandTier(s, 'luxury', 'Two')); assert.ok(s.bk.cur.hq > was); });
test('the home owners\' yearly payment is in the week\'s result', () => {
  const s = rich(), h = G.mine(s)[0]; h.homes = { n: 10, fee: 96000, due: s.week }; const c = s.co.you.cash; G.step(s); assert.ok(s.led.rent >= 48000); assert.ok(s.co.you.cash > c - 1e6);
});
test('the builder is judged on work it gives a discount on', () => { const s = rich(), was = G.firmGain(s, 'build'); G.bookFar(s, -5e6); assert.equal(G.firmGain(s, 'build'), was); G.book(s, 'work', -5e6); assert.ok(G.firmGain(s, 'build') > was); });
test('a company with a defense is worth the same after you buy the rest', () => {
  const s = rich({ cash: 5e9 }), y = 'BLDR'; s.raid.own[y] = { w: 1 }; const plain = G.capOf(s, y); s.raid.own[y] = { w: 1, sh: 1.1 }; near(G.capOf(s, y), plain * 1.1, 10); assert.equal(G.migrate(JSON.parse(JSON.stringify(s))).raid.own[y].sh, 1.1);
});
test('land next door counts while a hotel is being built', () => { const h = { t: 1, work: { k: 'build', paid: 1e6 }, land: 2e5, hist: [] }; assert.equal(G.target({ ...G.newGame(3).hotels[0], ...h }), 1e6 * .85 + 2e5); });
