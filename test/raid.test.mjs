// Buying up other companies through their shares: what your stake sets off, how they fight back, and somebody doing the same to you.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not ${b}`), odd = o => /undefined|NaN|Infinity|\[object/.test(typeof o === 'string' ? o : JSON.stringify(o)), RIVALS = ['MRDN', 'CRWN'], ALL = [...RIVALS, ...Object.keys(G.LISTED)];
const grown = ready({ seed: 7922, week: 160, hotels: 3, city: 0, cash: 2e7, debt: 0, cond: 80, rep: 65 }); Object.assign(grown, { ev: null, report: null, over: null, talk: null, hold: 0, told: 1 });
const rich = (cash = 5e9, own = 1) => { const s = copy(grown); s.me.cash = cash; s.co.you.cash = cash; if (own < 1) { s.pub = { on: true, own, sent: 1.1, faith: 70, q: 0, want: 5e4, since: s.week - 40, cool: 0 }; G.boardSeat(s); } delete s.bk; G.moneyStart(s); return s; };
const agrees = (s, m) => { const b = G.nowBook(s); near(b.ops + b.invest + b.fund, b.cash, 5); near(b.profit + b.revalue + b.own, b.change, 5); near(G.equity(b.end), G.worth(s), 5, m); };
// buys with your own money until you hold this much
const upTo = (s, y, x, who = 'me') => { const pay = G.blockCost(s, y, G.stakeOf(s, y), x) / (1 - .004); if (who === 'me') return G.trade(s, y, pay); s.board.ok.buy = s.week + 99; return G.fundTrade(s, y, pay); };
// plays on, answering their calls with pick, and letting everything else go
const play = (s, n, pick = () => 0, seen = []) => { for (let i = 0; i < n; i++) { s.over = null; s.report = null; G.step(s); if (s.ev) { const v = G.evView(s); assert.ok(!odd([v.b, v.c.map(c => c[0])]), v.b); seen.push(v.t); G.resolve(s, Math.min(v.c.length - 1, pick(v.t, v) ?? 0)); } } return seen; };
test('nothing ever starts unless you buy: other players leave no trace, and nobody comes for a company you own half of', () => {
  for (const b of ['steady', 'full', 'person', 'everything']) { const s = run(b, 11, 'normal', 'starlite', 208).s; for (const y in s.raid.t) assert.ok(s.me.port[y] || s.fund.port[y] || s.raid.t[y].seen, `${b} ${y}`); assert.deepEqual(s.raid.own, {}); if (!s.pub.on || s.pub.own >= .5) assert.equal(s.raid.foe, null); }
  const s = rich(1e5); play(s, 60); assert.deepEqual(s.raid.t, {}); assert.equal(s.raid.foe, null);
});
test('your shares and the company\'s are added up once', () => {
  for (const y of ALL) { const s = rich(), a = rich(); s.mode = 'tycoon'; upTo(s, y, .08); upTo(s, y, .2, 'co'); near(G.stakeOf(s, y), .2, 1e-6); near(G.heldBy(s, y, 'me'), .08, 1e-6); near(G.heldBy(s, y, 'co'), .12, 1e-6); near(G.holders(s, y).reduce((n, h) => n + h[2], 0), 1, 1e-9); upTo(a, y, .2); near(1e9 * 5 * 2 - s.me.cash - s.co.you.cash, 5e9 - a.me.cash + 5e9 - a.co.you.cash, 5e9 * 1e-9 + 5); }
  const s = rich(); s.mode = 'tycoon'; upTo(s, 'MRDN', .1); upTo(s, 'MRDN', .3, 'co'); near(G.heldPct(s, 'mer'), .3, 1e-6); near(G.takePlan(s, 'mer', 1.2).price, G.group(s, 'mer').eq * 1.2 * .7, 3);
});
test('the funds are not for taking', () => { for (const y of ['TOWN', 'BOND']) { const s = rich(); assert.ok(G.trade(s, y, 4e9)); assert.ok(G.fundTrade(s, y, 4e9)); play(s, 8); assert.equal(G.canOwn(y), false); assert.equal(G.stakeOf(s, y), 0); assert.equal(s.raid.t[y], undefined); assert.equal(G.takeControl(s, y), false); assert.equal(G.buyRest(s, y), false); assert.equal(G.dealOffer(s, y, 2).ok, 0); } });
test('own 30% and a buyout costs 70%', () => { const s = rich(), y = 'SNAX'; upTo(s, y, .3, 'co'); near(G.restCost(s, y, 1), G.capOf(s, y) * .7, 3); const r = rich(); upTo(r, 'CRWN', .3); near(G.takePlan(r, 'cro', 1).price, G.group(r, 'cro').eq * .7, 3); });
test('a bigger stake costs more for each share, and buying in slices saves nothing', () => {
  for (const y of ALL) { const s = rich(), t = rich(), p = G.priceOf(s, y); upTo(s, y, .4); for (let i = 1; i <= 80; i++) upTo(t, y, i * .005); near(t.me.port[y].n / s.me.port[y].n, 1, 1e-6); near(t.me.cash / s.me.cash, 1, 1e-6); assert.ok(s.me.port[y].cost / s.me.port[y].n > p * 1.1, y); }
  for (const y of Object.keys(G.LISTED)) { const s = rich(), x = G.capOf(s, y) * .04; near(G.costOf(s, y, x), G.priceOf(s, y), 1e-9); } // a small investor pays the market price
});
test('the boss does not sell until you run the company, and the funds want a little more', () => {
  for (const y of ALL) { const s = rich(); G.trade(s, y, 4e9); near(G.stakeOf(s, y), 1 - G.bossOwn(y), 1e-6); assert.equal(G.trade(s, y, 1e6), false); assert.ok(G.takeControl(s, y)); assert.equal(G.stakeCap(s, y), 1); assert.ok(G.trade(s, y, 3e9)); near(G.stakeOf(s, y), 1, 1e-6); }
  const s = rich(), y = 'WING', f = G.floatOf(s, y); assert.ok(G.blockCost(s, y, f, f + .1) > G.blockCost(s, y, f - .1, f) * 1.12);
});
test('each step is told once: 5%, their call at 10%, a quarter, and the question past half', () => {
  for (const y of ['MRDN', 'PILL']) { const s = rich(), n = () => G.raidOf(s, y); upTo(s, y, .06); play(s, 1); assert.equal(n().seen, 5); upTo(s, y, .12); let seen = play(s, 8, t => t === G.EVRAID.call ? 1 : 0); assert.equal(seen.filter(t => t === G.EVRAID.call).length, 1); assert.equal(n().mood, 'talk'); upTo(s, y, .3); play(s, 1); assert.equal(n().seen, 25); if (y === 'MRDN') assert.ok(G.groupNeed(s, 'mer') < s.co.mer.want - .1);
    seen = play(s, 30); assert.deepEqual(n().def, {}, 'a friendly owner is left in peace'); upTo(s, y, .6); seen = play(s, 6, t => t === G.EVRAID.half ? 1 : 0); assert.equal(seen.filter(t => t === G.EVRAID.half).length, 1); assert.ok(n().quiet && !n().run); assert.ok(G.takeControl(s, y), 'you may still change your mind'); }
});
test('every defense happens, once each and three at most, and the books and shares still add up', () => {
  const got = {}; for (const y of ALL) for (let i = 0; i < 14; i++) { const s = rich(); s.raid.seed = i * 7919 + 5; upTo(s, y, .28); const c = s.co[{ MRDN: 'mer', CRWN: 'cro' }[y]]; let last = 0;
    play(s, 60, t => t === G.EVRAID.call ? 2 : t === G.EVRAID.knight ? 1 : 0); const t = G.raidOf(s, y); if (!t) continue; const d = Object.entries(t.def).sort((a, b) => a[1] - b[1]); assert.ok(d.length <= 3); for (const [k, w] of d) { got[(c ? 'group ' : 'listed ') + k] = 1; assert.ok(!last || w - last >= 5); last = w; } near(G.holders(s, y).reduce((n, h) => n + h[2], 0), 1, 1e-9); if (t.def.knight) { near(t.block, .15, 1e-9); assert.ok(G.stakeCap(s, y) > .5); } if (i < 3) agrees(s, y); assert.ok(!odd(s.raid)); }
  for (const k of ['group ', 'listed ']) for (const d of ['pill', 'back', 'stag', 'jewel', 'knight']) assert.ok(got[k + d] || k + d === 'group jewel' && G.mine(grown, 'mer').length < 3, k + d);
});
test('a staggered board makes you wait, and then you get the keys', () => { const s = rich(), y = 'WING'; upTo(s, y, .6); G.raidT(s, y).def.stag = s.week; s.raid.t[y].seen = 10; assert.equal(G.mayRun(s, y), false); assert.equal(G.takeControl(s, y), false); play(s, 24); assert.equal(s.raid.t[y].run, 0); const seen = play(s, 6); assert.ok(seen.includes(G.EVRAID.half)); assert.ok(s.raid.t[y].run); });
test('a company you run does its one lasting thing for you, and stops when you sell down', () => {
  const look = { pull: s => G.mine(s).reduce((a, h) => a + G.forecast(s, h, 400), 0), supplies: s => -G.costs(s, G.mine(s)[0], 20).supplies, building: s => -G.costs(s, G.mine(s)[0], 20).building, staff: s => -G.costs(s, G.mine(s)[0], 20).staff, office: s => -G.office(s), build: s => -G.buildCost(s, 1, 0, 0), ill: s => G.perk(s, 'ill'), rate: s => -G.rateOf(s) };
  for (const y in G.LISTED) { const s = rich(), k = G.LISTED[y].k; upTo(s, y, .6); const a = look[k](s); assert.ok(G.takeControl(s, y)); assert.ok(look[k](s) > a, `${y} ${k}`); near(G.perk(s, k), G.LISTED[y].x, 1e-9); G.trade(s, y, -G.capOf(s, y) * .3); play(s, 2); assert.equal(G.raidOf(s, y).run, 0); assert.equal(G.perk(s, k), 0); }
  const s = rich(); upTo(s, 'MRDN', .7); s.co.mer.plan = { k: 'lift', h: 1, at: 1 }; G.takeControl(s, 'MRDN'); assert.equal(s.co.mer.plan, null); play(s, 40); assert.ok(!s.co.mer.plan);
});
test('buying the rest brings the hotels and the debt of a rival, or a business you can sell again', () => {
  const s = rich(), n = G.mine(s).length, m = G.mine(s, 'mer').length, d = s.co.mer.debt; assert.equal(G.mergeWhy(s, 'MRDN'), 'no'); upTo(s, 'MRDN', .7); G.takeControl(s, 'MRDN'); const p = G.foldPlan(s, 'MRDN'), was = s.co.you.debt; near(p.others, G.group(s, 'mer').eq * 1.08 * .3, 5); assert.ok(G.buyRest(s, 'MRDN', { brand: 'keep', loan: 0 })); assert.equal(G.mine(s).length, n + m); assert.ok(s.co.you.debt >= was + d - 2); assert.equal(s.co.mer.gone, 'bought'); assert.deepEqual([s.me.port, s.raid.t], [{}, {}]); agrees(s);
  for (const y in G.LISTED) { const s = rich(); upTo(s, y, .55); G.takeControl(s, y); const c = s.co.you.cash, x = G.restCash(s, y); assert.ok(G.buyRest(s, y)); near(c - s.co.you.cash, x); assert.ok(G.runs_(s, y)); near(G.raidValue(s), G.capOf(s, y) * .95); agrees(s, y); play(s, 5); agrees(s, y); assert.ok(s.led.firm > 0); const v = G.ownWorth(s, y), b = s.co.you.cash; assert.ok(G.sellOwn(s, y)); near(s.co.you.cash - b, v); assert.equal(G.perk(s, G.LISTED[y].k), 0); assert.equal(G.sellOwn(s, y), false); agrees(s, y); }
  const a = rich(); G.trade(a, 'BOTS', 4e9); G.takeControl(a, 'BOTS'); G.trade(a, 'BOTS', 4e9); play(a, 1); assert.ok(!a.raid.own.BOTS, 'your own shares are never given to the company'); const had = a.me.cash; assert.ok(G.buyRest(a, 'BOTS')); assert.ok(a.raid.own.BOTS && a.me.cash > had);
  const poor = rich(1e9); upTo(poor, 'CHIP', .6); G.takeControl(poor, 'CHIP'); poor.co.you.cash = 1e5; assert.equal(G.mergeWhy(poor, 'CHIP'), 'cash'); assert.equal(G.buyRest(poor, 'CHIP'), false);
});
test('a friendly offer: too low ends the talks, enough buys it, and a kind word helps', () => {
  for (const y in G.LISTED) { const s = rich(); assert.equal(G.dealOffer(s, y, 1.5).ok, 0); upTo(s, y, .12); G.raidT(s, y); const w = G.dealWant(s, y); assert.ok(w > 1.1 && w < 1.45); assert.equal(G.dealOffer(s, y, w - .05).ok, 0); assert.equal(G.dealWhy(s, y), 'cool'); s.raid.t[y].cool = 0; s.raid.t[y].mood = 'talk'; assert.ok(G.dealWant(s, y) < w); const c = s.co.you.cash; assert.equal(G.dealOffer(s, y, w).ok, 1); near(c - s.co.you.cash, G.capOf(s, y) * (w * .88 + .12), 1e4); agrees(s, y); }
});
test('no way of buying in and getting out makes you richer on the spot', () => {
  for (const y of ALL) for (const x of [.03, .12, .3, .6]) { const s = rich(), w = G.stake(s); if (!upTo(s, y, x)) continue; assert.ok(G.stake(s) < w); assert.ok(G.knightPay(s, y) <= s.me.port[y].cost + 1, 'a rescuer gives back what you paid at most'); const t = copy(s); G.knightSell(t, y); assert.ok(G.stake(t) <= w + 1); G.trade(s, y, -1e12); assert.ok(G.stake(s) < w); assert.ok(G.stake(s) > w - G.capOf(s, y) * x * .5, 'and selling is fair'); }
  for (const y in G.LISTED) { const s = rich(), w = G.stake(s); upTo(s, y, .6); G.takeControl(s, y); G.buyRest(s, y); assert.ok(G.stake(s) < w); G.sellOwn(s, y); assert.ok(G.stake(s) < w); }
});
test('the company asks its board about everything it has put into one name', () => { const s = rich(3e7, .4), x = G.bigDeal(s); assert.ok(G.fundTrade(s, 'WING', x * .6)); assert.equal(G.tradeSum(s, 'co', 'WING', x * .6 / s.co.you.cash).why, 'board'); assert.equal(G.fundTrade(s, 'WING', x * .6), false); assert.ok(G.fundTrade(s, 'TOWN', x * .9)); assert.ok(G.fundTrade(s, 'TOWN', x * .9)); });
test('the slip says exactly what the trade does', () => {
  for (const who of ['me', 'co']) for (const y of ['MRDN', 'WING', 'TOWN']) for (const f of [.01, .2, 1]) { const s = rich(1e8); s.mode = 'tycoon'; const p = who === 'me' ? s.me : s.fund, m = () => who === 'me' ? s.me.cash : s.co.you.cash; let q = G.tradeSum(s, who, y, f), c = m(); assert.equal(q.why, ''); assert.ok(G.tradeGo(s, who, y, f)); near(c - m(), q.pay); near(p.port[y].n, q.n, 1e-3); if (G.canOwn(y)) near(G.stakeOf(s, y), q.to, 1e-9); q = G.tradeSum(s, who, y, -f); c = m(); assert.ok(G.tradeGo(s, who, y, -f)); near(m() - c, q.get, 3); if (f === 1) assert.equal(p.port[y], undefined); agrees(s); }
  const s = rich(1e6); for (const f of [0, 2, NaN, -1]) assert.equal(G.tradeGo(s, 'me', 'WING', f), false);
});
// ---------- somebody after your company ----------
const hunted = (own, faith = 60) => { const s = rich(5e7, own); s.pub.faith = faith; s.raid.foe = { o: 'fund', pct: .05, at: s.week, end: s.week + 20, called: 0, pill: 0, friend: 0 }; return s; };
test('they come only for a public company you own less than half of, and never without weeks of warning', () => {
  let came = 0; for (let i = 0; i < 12; i++) for (const own of [.3, .6]) { const s = rich(5e7, own); s.raid.seed = i * 104729 + 1; let at = 0; for (let w = 0; w < 80; w++) { s.over = null; s.report = null; s.pub.on = true; s.pub.own = own; s.pub.want = 1; G.step(s); if (s.raid.foe && !at) { at = s.week; assert.ok(s.raid.foe.end - s.week >= 19); } if (s.ev) { const v = G.evView(s); if (v.t === G.EVRAID.vote) { assert.ok(s.week - at >= 19); came++; } G.resolve(s, 0); } } if (own > .5) assert.equal(at, 0); }
  assert.ok(came > 0);
});
test('each way to fight back works, and the books agree', () => {
  for (const k in G.FOEMOVE) { const s = hunted(.3); s.raid.foe.pct = .2; const v = G.forYou(s), c = s.co.you.cash; assert.ok(G.foeMove(s, k), k); if (k === 'off') { assert.equal(s.raid.foe, null); assert.ok(s.co.you.cash < c); near(s.pub.own, .3 / .8, 1e-9); } else { assert.ok(s.raid.foe.pct < .2); assert.ok(G.forYou(s) > v - .02, k); assert.equal(G.foeMove(s, k), false, 'once'); } agrees(s, k); play(s, 3); agrees(s, k); }
  const b = hunted(.3); b.raid.foe.pct = .2; b.co.you.cash = 9e7; b.board.ok.buy = b.week + 9; assert.ok(G.buyback(b)); near(b.raid.foe.pct / b.pub.own, .2 / .3, 1e-9); const h = hunted(.4); h.pub.own = .55; play(h, 1); assert.equal(h.raid.foe, null);
});
test('a trusted owner who does nothing keeps the company, and one nobody trusts can lose it', () => {
  const s = hunted(.35, 75); s.pub.want = 1; s.raid.foe.pct = .3; assert.ok(G.forYou(s) > .5); G.foeVote(s); assert.ok(s.pub.on && !s.raid.foe && s.raid.calm > s.week + 100);
  for (const o of ['fund', 'mer']) { const s = hunted(.2, 15); s.raid.foe.o = o; s.raid.foe.pct = .35; G.trade(s, 'WING', 1e6); s.hq.lv = 2; s.aca.on = s.week; assert.ok(G.setCover(s, 'storm', 1)); const w = G.stake(s), n = G.mine(s).length; assert.ok(n > 1); assert.ok(G.forYou(s) < .5); G.foeVote(s); assert.equal(G.mine(s).length, 1); assert.equal(s.pub.on, false); assert.ok(s.co.you.cash >= 3e5); assert.equal(s.co.you.debt, 0); assert.deepEqual([s.hq.lv, s.aca.on, G.hqRun(s), G.coverRun(s)], [0, 0, 0, 0]); near(G.stake(s) / w, 1, .06); assert.ok(!odd(s)); assert.ok(s.me.port.WING, 'what is yours stays yours'); const l = G.migrate(copy(s)); play(s, 20); play(l, 20); assert.equal(JSON.stringify(s), JSON.stringify(l)); assert.ok(!s.over && G.mine(s).length); }
});
// ---------- saves ----------
test('older saves have none of this, odd ones are repaired, and a loaded game plays on the same', () => {
  const o = copy(grown); delete o.raid; const m = G.migrate(o); assert.deepEqual([m.raid.t, m.raid.own, m.raid.foe], [{}, {}, null]); near(G.worth(m), G.worth(grown));
  const b = copy(grown); b.raid = { t: { WING: { seen: 7, mood: '<b>', sh: 'x', def: { pill: -1, zap: 3 }, block: 9 }, TOWN: {}, CRWN: null }, own: { SNAX: { w: 'x' }, MRDN: { w: 1 }, VOLT: { w: 3 } }, foe: { o: 'nobody', pct: .1 }, calm: -4 }; b.fund.port = { MRDN: { n: 5, cost: 9 }, NOPE: { n: 5, cost: 9 } }; const r = G.migrate(b); assert.deepEqual([r.raid.t.WING.seen, r.raid.t.WING.mood, r.raid.t.WING.sh, r.raid.t.WING.def, r.raid.t.WING.block, r.raid.t.TOWN, r.raid.foe, r.raid.calm], [0, '', 1, {}, 0, undefined, null, 0]); assert.deepEqual(Object.keys(r.raid.own), ['VOLT']); assert.deepEqual(Object.keys(r.fund.port), ['MRDN']); play(r, 5); assert.ok(!odd(r.raid));
  const s = rich(); upTo(s, 'CRWN', .3); upTo(s, 'PILL', .4); play(s, 20, () => 2); const l = G.migrate(copy(s)); play(s, 30, () => 1); play(l, 30, () => 1); assert.equal(JSON.stringify(s), JSON.stringify(l));
});

const TERMS = { brand: 'keep', loan: 0 }, inCharge = (me = .3, co = .7, cash) => { const s = rich(cash), y = 'MRDN'; s.mode = 'tycoon'; if (me) upTo(s, y, me); if (co > me) upTo(s, y, co, 'co'); assert.ok(G.takeControl(s, y)); s.fresh = []; return s; };
test('#815 folding a controlled hotel group does what the quote says, and pays you for your own shares', () => {
  const r = rich(), y = 'MRDN', o = 'mer'; r.mode = 'tycoon'; upTo(r, y, .3); upTo(r, y, .5, 'co'); assert.equal(G.foldPlan(r, y), null);
  const s = inCharge(), ids = G.mine(s, o).map(h => h.id);
  s.co[o].cash = -123456; s.co[o].debt = 2e6; s.bond.held[o] = { f: 2e5, c: 1.9e5 }; s.bond.riv[o] = { px: .95, dry: 0, def: 0 }; s.me.port[y].cost *= .5; // so there is a gain to tax
  s.notes.push({ o, to: 'Meridian', h: 'Earlier purchase', amt: 50000, due: s.week + 20 });
  const before = copy(s), p = G.foldPlan(s, y); near(p.rest, .3, 1e-7); near(p.me, .3, 1e-7); assert.equal(p.offset, 200000); assert.equal(p.notes, 50000); assert.equal(p.overdraft, 123456);
  near(p.others, G.group(s, o).eq * 1.08 * p.rest); near(p.yours, G.capOf(s, y) * .3); assert.equal(p.price, p.others + p.yours); assert.ok(p.tax > 0); near(p.net, p.yours - p.tax, 1e-6); assert.ok(p.most > 1e5);
  G.foldPay(s, G.foldPlan(s, y, p.most)); assert.deepEqual(s, before, 'a quote changes nothing');
  for (const brand of ['keep', 'retire']) for (const loan of [0, Math.round(p.most / 2), p.most]) {
    const a = copy(s), q = G.foldPlan(a, y, loan), b = G.foldPay(a, q), me = a.me.cash, co = a.co.you.cash; near(q.cash + loan, p.total, 1e-6); assert.ok(G.buyRest(a, y, { brand, loan }));
    near(a.me.cash - me, p.net, 1e-3); near(a.me.cash, q.afterMe, 1e-3); near(co - a.co.you.cash, q.cash, 1); near(a.co.you.cash, q.afterCash); near(a.co.you.debt, q.afterDebt); near(G.rateOf(a), b.r1, 1e-9); near(a.co.you.debt * (G.rateOf(a) / 52 + .0005), b.now, 1);
    assert.equal(a.co[o].gone, 'bought'); assert.equal(a.co[o].cash, 0); assert.equal(a.co[o].debt, 0); assert.ok(!a.me.port[y] && !a.fund.port[y] && !a.raid.t[y] && !a.bond.held[o] && !a.notes.some(n => n.o === o));
    for (const id of ids) { const h = a.hotels.find(h => h.id === id); assert.equal(h.o, 'you'); assert.equal(h.acquiredBrand, brand === 'keep' ? o : undefined); assert.equal(h.name, s.hotels.find(h => h.id === id).name); }
    assert.equal(G.foldPlan(a, y), null); assert.equal(G.buyRest(a, y, TERMS), false); agrees(a);
    const loaded = G.migrate(copy(a)); for (const id of ids) assert.equal(loaded.hotels.find(h => h.id === id).acquiredBrand, brand === 'keep' ? o : undefined);
    const h = loaded.hotels.find(h => h.id === ids[0]); G.sell(loaded, h); assert.equal(h.acquiredBrand, undefined);
  }
});
test('#815 you choose how much to borrow: cash first, never more than the bank lends or less than it takes', () => {
  const s = inCharge(), y = 'MRDN', p = G.foldPlan(s, y); assert.equal(p.least, 0); assert.equal(p.loan, 0, 'nothing is borrowed unless you ask'); assert.ok(G.foldPay(s, G.foldPlan(s, y, p.most)).adds > 0); assert.equal(G.foldPay(s, p).adds, 0);
  const no = (s, terms) => { const was = copy(s); assert.equal(G.buyRest(s, y, terms), false); assert.deepEqual(s, was); };
  for (const loan of [-1, p.most + 1, 1.5, NaN, undefined, '0']) no(s, { brand: 'keep', loan }); no(s, { brand: 'other', loan: 0 });
  s.co.you.cash = p.total - Math.round(p.most / 2); const q = G.foldPlan(s, y); near(q.least, Math.round(p.most / 2), 1); assert.equal(G.mergeWhy(s, y), ''); no(s, { brand: 'keep', loan: q.least - 1 }); assert.ok(G.buyRest(copy(s), y, { brand: 'keep', loan: q.least }));
  s.co.you.cash = 0; assert.equal(G.mergeWhy(s, y), 'cash'); no(s, { brand: 'keep', loan: p.most });
});
test('#815 nobody folds a group in for you: not the week, not an executive, not a plain buyout', () => {
  const y = 'MRDN', s = inCharge(.7); upTo(s, y, 1); G.raidWeek(s); assert.equal(s.co.mer.gone, undefined); assert.equal(G.foldPlan(s, y).others, 0); assert.ok(G.foldPlan(s, y).yours > 0);
  const was = copy(s); assert.equal(G.buyRest(s, y), false); assert.equal(G.takeover(s, 'mer', 2).ok, 0); assert.deepEqual(s, was);
  const c = inCharge(), x = { r: 'cio', name: 'Ada', k: 5, lim: 9, used: 0, on: { rivals: true }, log: [], own: 0 }; c.hq.exec.cio = x; c.hq.asks = {}; c.hq.nope = {}; c.hq.big = 5e8;
  assert.equal(G.bring(c, x, 'rival', 'mer'), false, 'a group you run is not a buyout to bring up'); assert.equal(G.bring(c, x, 'rest', y), 'asked'); const a = G.askOf(c, 'cio'); assert.equal(a.see, y); assert.equal(a.size, G.foldPlan(c, y).price);
  const cash = [c.me.cash, c.co.you.cash]; assert.equal(G.sayYes(c, 'cio'), false); assert.equal(c.co.mer.gone, undefined); assert.deepEqual([c.me.cash, c.co.you.cash], cash); assert.ok(G.buyRest(c, y, TERMS)); assert.equal(G.askOf(c, 'cio'), null);
  G.trade(s, y, -G.capOf(s, y) * .6); assert.equal(G.foldPlan(s, y), null); assert.equal(G.buyRest(s, y, TERMS), false);
  const old = rich(); old.hotels[0].acquiredBrand = '<img src=x>'; assert.equal(G.migrate(old).hotels[0].acquiredBrand, undefined);
});
test('#815 buying into a group and folding it in never makes you richer', () => { for (const [me, co] of [[0, .7], [.3, .7], [.7, .7]]) for (const loan of [0, 1]) { const w = G.stake(rich()), s = inCharge(me, co); assert.ok(G.buyRest(s, 'MRDN', { brand: 'keep', loan: Math.round(loan * G.foldPlan(s, 'MRDN').most) })); assert.ok(G.stake(s) < w, `${me}: ${G.stake(s) - w}`); agrees(s); } });
