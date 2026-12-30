// The Dec 30 batch: event choices (#738), the Tight cash week (#744), the practice games (#745), faster city building (#750) and holdings (#769).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as THREE from 'three';
import { mergeVertices } from 'three/addons/utils/BufferGeometryUtils.js';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
import { bots, run } from './tools/bots.mjs';
import { weld } from '../models/models.js';
const src = f => readFileSync(new URL('../' + f, import.meta.url), 'utf8'), near = (a, b) => assert.ok(Math.abs(a - b) < .01, `${a} is not ${b}`);

test('every choice of every event can say what it does, and only a choice that takes cash is a spending one', () => {
  let seen = 0, pays = 0; for (let i = 0; i < G.EV.length; i++) {
    const s = ready({ seed: 41, week: 160, hotels: 5, away: 1 }); let v; try { const x = G.EV[i].f(s); s.ev = { i, h: G.mine(s)[0].id, x: x && x.x || { c: 0 } }; v = G.evView(s); v.c.forEach((_, k) => G.evTries(s, k)); } catch (e) { continue; } // an event that needs more of a company than this one
    if (v.c.length > 1) v.c.forEach((_, k) => { const t = G.evTries(s, k), e = G.evEffect(s, k, t, true); assert.ok(typeof e === 'string' && (e.length || t.some(x => x.over)), `${v.t}, choice ${k}`); const spends = G.evSpends(s, k, t); assert.equal(typeof spends, 'boolean'); pays += spends; seen++; }); }
  assert.ok(pays > 5, pays + ' spending choices');
  assert.ok(seen > 20, seen + ' choices read');
});

test('Tight cash can pay for the first refresh in every city, and playing beats waiting', () => {
  const from = Date.UTC(2027, 0, 4), seen = new Set(); let n = 0;
  for (let i = 0; seen.size < 15; i++) {
    const spec = G.weeklySpec(from + i * 7 * 864e5); if (spec.funds !== 'tight' || seen.has(spec.city)) continue; seen.add(spec.city);
    const s = G.weeklyGame(spec); assert.ok(s.co.you.cash >= G.workCost(s, G.mine(s)[0], 'refresh') + 3e4, G.CITY[spec.city].n); assert.equal(s.weeklyBase, G.stake(s));
    if (seen.size > 5) continue; n++;
    const play = b => { const g = G.weeklyGame(spec); while (!g.over) { bots[b](g); G.weeklyTurn(g); g.report = null; if (g.ev) G.resolve(g, 0); } return g.over === 'challenge' ? G.stake(g) - g.weeklyBase : -1e9; };
    assert.ok(play('steady') > play('idle'), 'playing should beat waiting in ' + G.CITY[spec.city].n);
  }
  assert.equal(n, 5);
});
test('an attempt saved before the top up keeps its own starting point', () => {
  let i = 0; while (G.weeklySpec(Date.UTC(2027, 0, 4) + i * 7 * 864e5).funds !== 'tight') i++; const spec = G.weeklySpec(Date.UTC(2027, 0, 4) + i * 7 * 864e5), old = G.weeklyGame(spec, undefined, false), base = old.weeklyBase; delete old.weeklyBase;
  assert.equal(G.weeklyLoad(spec, G.weeklyEnvelope(spec, old), t => G.migrate(JSON.parse(t))).weeklyBase, base);
});

test('practice games play Story unless told otherwise, and a person refreshes the first motel on Tough', () => {
  assert.equal(run('idle', 3, 'normal', 'starlite', 1).s.mode, 'story'); assert.equal(run('idle', 3, 'normal', 'starlite', 1, null, 2, 'classic').s.mode, 'classic');
  const s = G.newGame(18401, 'hard', 'starlite', 2, 'story'); bots.person(s); assert.equal(G.mine(s)[0].work?.k, 'refresh');
});

test('the fast weld gives exactly what the library gives', () => {
  for (const g of [new THREE.BoxGeometry(2, 1, 3).toNonIndexed(), new THREE.CylinderGeometry(1, 2, 3, 9).toNonIndexed(), new THREE.IcosahedronGeometry(-1.5, 1)]) {
    const a = mergeVertices(g.clone(), 1e-3), b = weld(g.clone()); assert.deepEqual([...b.index.array], [...a.index.array]); for (const k in a.attributes) assert.deepEqual([...b.attributes[k].array], [...a.attributes[k].array], k); }
});

test('holdings show what was paid, what it is worth and the difference, and the two purses add up', () => {
  const s = ready({ seed: 9, week: 200, hotels: 6, cash: 4e7 }); s.me.cash = 2e6; s.house.on = 1;
  assert.deepEqual(G.shareHeld(s, 'TOWN'), []); assert.ok(G.trade(s, 'TOWN', 4e5)); assert.ok(G.fundTrade(s, 'TOWN', 1e6)); assert.ok(G.securityBuy(s, 'co', 'g2', 5e5));
  const before = JSON.stringify(s), me = G.folio(s, 'me').find(x => x.sym === 'TOWN'), co = G.folio(s, 'co').find(x => x.sym === 'TOWN'), all = G.shareHeld(s, 'TOWN').at(-1);
  near(me.cost, s.me.port.TOWN.cost); near(me.value, s.me.port.TOWN.n * G.priceOf(s, 'TOWN')); near(G.gainOf(me).x, me.value - me.cost); near(G.gainOf(me).f, me.value / me.cost - 1);
  assert.equal(all.who, 'both'); near(all.value, me.value + co.value); near(all.cost, me.cost + co.cost); near(all.n_, me.n_ + co.n_);
  const list = G.folio(s, 'co'); assert.ok(list.some(x => x.at === 'securities')); assert.deepEqual(list.map(x => x.value), list.map(x => x.value).sort((a, b) => b - a)); near(G.folioSum(list).value, list.reduce((a, x) => a + x.value, 0));
  assert.equal(JSON.stringify(s), before, 'looking changes nothing');
});
test('a home has no price to compare, so it is never called a loss', () => {
  const s = ready({ seed: 9, week: 200, hotels: 3 }); s.me.cash = 5e6; assert.ok(G.buyThing(s, 'loft')); const x = G.folio(s, 'me').find(x => x.id === 'loft'); assert.equal(x.cost, null); assert.equal(G.gainOf(x), null); assert.equal(G.folioSum([x]).gain, null);
});

test('font sizes follow the text size setting, and a double tap never zooms the page', () => {
  const css = src('public/style.css'); assert.deepEqual(css.replace(/clamp\([^)]*\)/g, '').match(/font-size:\s*[\d.]+px/g), null); assert.match(css, /:where\(\*\)\{touch-action:manipulation\}/); assert.match(src('public/js/theme.js'), /maximum-scale=1,user-scalable=no/);
});

test('the page for a rental on sale says what the week and the purchase really do (#770)', () => {
  const lot = (s, k, id, c) => { const x = { id, k, d: 0, v: G.PLOT[k].c, w: s.week, pl: G.priceLevel(), x: 1, ask: 1, u: [], c }; for (let i = 0; i < G.PLOT[k].u; i++) x.u.push({ r: G.unitRent(s, x), until: s.week + 300 }); return x; };
  for (const i of [0, 1, 2, 3]) {
    const s = ready({ seed: 7, week: 260, hotels: 8, cash: 3e8, debt: 0 }); s.me.cash = 2e8; s.fund.id = 100; s.fund.own = [lot(s, 'flats', 20, 100)]; s.fund.list = [lot(s, 'flats', 11, 70)];
    const b = s.fund.list[0], fin = i ? null : { part: .5, years: 10, bank: s.bank.k }, plan = i ? null : G.finPlan(s, G.plotPrice(s, b), fin), q = G.buyQuote(s, b, i, plan), me = s.me.cash, co = s.co.you.cash, other = G.plotRent(s, s.fund.own[0]);
    if (!i) { assert.ok(q.amt > 0 && q.pay > 0); near(q.week.tax, Math.round((q.week.net - q.week.int) * G.taxRate(s))); }
    near(q.cash, q.price - q.amt + q.fee); near(q.week.left, q.week.net - q.week.tax - q.week.pay); assert.equal(q.fix, G.fixCost_(s, b)); assert.ok(q.fix > 0);
    assert.ok(G.buyLet(s, 11, i, fin)); near(me - s.me.cash, i ? q.cash : 0); near(co - s.co.you.cash, i ? 0 : q.cash); // the other purse is never touched
    near(other - G.plotRent(s, s.fund.own[0]), q.lost); if (i) assert.deepEqual(G.myWeek(s, G.letBy(s, 11)), q.week); else near(Math.round(G.termPayment(s.termLoans.at(-1))), q.pay);
  }
});
