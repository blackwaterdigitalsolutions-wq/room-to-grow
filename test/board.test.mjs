// The board: who votes for what, what a vote costs, and that half the shares always wins.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const grown = ready({ seed: 7922, week: 90, hotels: 3, city: 0, openCities: [0, 1], cash: 2e7, debt: 0, cond: 80, rep: 65 }), copy = o => JSON.parse(JSON.stringify(o));
const pub = (own = .4, seed = 5) => { const s = copy(grown); s.seed = seed; Object.assign(s, { ev: null, over: null, report: null }); s.co.you.cash = 2e7; s.co.you.debt = 0; s.me.pay = 0; for (const h of s.hotels.filter(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))).slice(0, 4)) { h.o = 'you'; h.ask = 0; } assert.ok(G.canList(s)); assert.ok(G.goPublic(s, 1 - own)); s.co.you.cash = 2e7; return s; };
const seat = (s, v) => s.board.seats.find(x => x.v === v), trust = (s, t) => s.board.seats.forEach(x => { x.t = t; }), near = (a, b, d = 2) => assert.ok(Math.abs(a - b) <= d, `${a} is not near ${b}`);
test('going public seats four directors with one view each, dealt differently each game', () => { const k = new Set(); for (let i = 0; i < 30; i++) { const s = pub(.4, i); assert.deepEqual(s.board.seats.map(x => x.v).sort(), Object.keys(G.VIEW).sort()); k.add(s.board.seats.map(x => x.v).join()); } assert.ok(k.size > 8, k.size + ' orders'); });
test('votes can be won and lost, and dinner can turn one around', () => {
  const s = pub(); trust(s, 50); assert.equal(G.boardOk(s, 'sell'), false); assert.equal(G.boardAsk(s, 'sell'), false); assert.equal(G.boardAsk(s, 'sell'), false, 'not twice'); s.week += 13; const i = s.board.seats.indexOf(seat(s, 'safe')), cash = s.co.you.cash, c = G.dinnerCost(s);
  assert.ok(G.dinner(s, i)); near(s.co.you.cash, cash - c); assert.equal(s.board.seats[i].k, 1); assert.equal(G.dinner(s, i), false, 'one a quarter'); assert.ok(G.boardAsk(s, 'sell')); assert.ok(G.boardOk(s, 'sell')); s.week += 13; assert.equal(G.boardOk(s, 'sell'), false, 'approval runs out');
});
test('under half, the board guards your raise, payouts, new shares and big purchases', () => {
  const s = pub(); trust(s, 0); s.pub.cool = 0; assert.equal(G.setPay(s, 2), false); assert.equal(G.payOut(s, 1e4), false); assert.equal(G.issue(s), false); const h = s.hotels.find(h => h.o === 'ind' && s.cities.includes(G.cityOf(h))); s.board.ok = {};
  const r = G.offer(s, { ...h, val: 1e9 }, 1.5, 0); assert.equal(r.ok, 0); const o = G.RIV.find(o => !s.co[o].gone); s.co[o].cool = 0; s.co[o].cash = 1e8; s.co.you.cash = 5e8; const big = G.takeover(s, o, 1.5); if (G.takePlan(s, o, 1.5).price > G.bigDeal(s)) assert.match(big.msg, /board has to approve/);
  for (const k of Object.keys(G.BASK)) s.board.ok[k] = s.week + 9; trust(s, 100); s.divPolicy.wait = {}; s.co.you.debt = 0; s.divPolicy.profit = 1e7; s.divPolicy.last = s.week; assert.equal(G.setPay(s, 2), false, 'public salary comes from the package'); assert.ok(G.payOut(s, 1e4)); assert.ok(G.issue(s)); assert.equal(G.boardOk(s, 'sell'), false, 'one sale per approval'); s.board.ok = {}; assert.equal(G.setPay(s, 1), false, 'the public salary picker cannot bypass the package');
});
test('half the shares always wins, but overruling costs trust', () => {
  const s = pub(.5); for (const k of Object.keys(G.BASK)) assert.ok(G.boardOk(s, k)); trust(s, 10); const i = s.board.seats.indexOf(seat(s, 'crew')), c = s.co.you.cash; G.boardVote(s, i, false); assert.equal(s.co.you.cash, c); assert.ok(s.board.seats.every(x => x.t <= 10) && s.board.seats[i].t < 10);
  s.pub.faith = 0; G.boardOut(s); assert.equal(s.over, null);
});
test('a meeting motion does what it says, and your no never helps it pass', () => {
  for (const v of Object.keys(G.VIEW)) { const s = pub(); s.co.you.debt = 4e6; const i = s.board.seats.indexOf(seat(s, v)), x = G.bringCost(s, v), c = s.co.you.cash; assert.ok(G.canBring(s, v), v); trust(s, 100); G.boardVote(s, i, true); near(s.co.you.cash, c - x); assert.ok(!bad(s)); }
  const s = pub(), i = s.board.seats.indexOf(seat(s, 'crew')), q = copy(s), c = s.co.you.cash; trust(s, 90); G.boardVote(s, i, false); assert.equal(s.co.you.cash, c); trust(q, 5); G.boardVote(q, i, false); assert.equal(q.co.you.cash, c);
  // #805: whatever they think of you, a motion that passes on your no would have passed on your yes, and the no side never gains from it
  for (const v of Object.keys(G.VIEW)) for (const t of [0, 5, 30, 45, 50, 55, 70, 90]) for (const debt of [0, 4e6, 4e7]) {
    const yes = pub(.3); yes.co.you.debt = debt; if (!G.canBring(yes, v)) continue; trust(yes, t); const no = copy(yes), j = yes.board.seats.indexOf(seat(yes, v)), n = s => +/(\d) for,/.exec(s.board.log)[1];
    G.boardVote(yes, j, true); G.boardVote(no, j, false); assert.ok(n(yes) > n(no), `${v} at trust ${t}: ${n(yes)} for with a yes, ${n(no)} with a no`);
  }
});
test('big purchases pass while debt is low, and need trust once it is high', () => { const s = pub(); assert.ok(G.boardAsk(s, 'buy')); s.board.ok = {}; s.co.you.debt = 1e8; trust(s, 40); assert.equal(G.boardAsk(s, 'buy'), false); s.board.no = {}; trust(s, 60); assert.ok(G.boardAsk(s, 'buy')); });
test('they meet every 13 weeks, once each', () => { const s = pub(); let n = 0, last = 0; for (let i = 0; i < 60; i++) { s.week++; G.boardWeek(s); if (s.ev) { assert.equal(G.evView(s).t, 'The board meets'); assert.ok(G.evView(s).c.length === 2); if (last) assert.equal(s.week - last, 13); last = s.week; n++; G.resolve(s, 0); s.co.you.cash = 2e7; } } assert.ok(n >= 4, n + ' meetings'); });
test('directors who trust you save your job, and the rest do not', () => { const s = pub(), q = copy(s); trust(s, 60); s.pub.faith = 0; G.boardOut(s); assert.equal(s.over, null); assert.equal(s.pub.faith, 20); trust(q, 30); q.pub.faith = 0; G.boardOut(q); assert.equal(q.over, 'fired'); });
test('older public saves get a board, private ones do not, and junk is replaced', () => {
  const s = pub(); delete s.board; assert.equal(G.migrate(s).board.seats.length, 4); const p = copy(grown); delete p.board; assert.deepEqual(G.migrate(p).board.seats, []); const j = pub(); j.board.seats[1] = { p: 99, v: 'x' }; const m = G.migrate(j); assert.ok(m.board.seats.every(x => G.SEAT[x.p] && G.VIEW[x.v])); G.evView({ ...m, ev: { i: G.EVI('The board meets'), x: { i: 0 } } });
});
