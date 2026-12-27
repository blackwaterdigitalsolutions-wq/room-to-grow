import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs'; import { ready as makeReady } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), ready = s => Object.assign(s, { ev: null, report: null, over: null });
test('the lines of every hotel bill add up to its profit, in every week of a long game', () => {
  const s = run('everything', 77, 'normal', 'starlite', 60).s; let n = 0, closed = 0; ready(s);
  for (let w = 0; w < 90; w++) { s.ev = null; s.report = null; s.over = null; if (w === 5) { const h = G.mine(s).find(h => !h.work); s.co.you.cash += 5e6; G.doWork(s, h, 'wing', 10); } G.step(s); for (const h of G.mine(s)) { const b = G.lastBill(s, h); if (!b) continue; n++; if (b.at.shut) closed++; assert.equal(G.income(b) - G.outgo(b), h.last, h.name); assert.ok([...G.BILLIN, ...G.BILLOUT].every(k => Number.isInteger(b[k])), h.name); assert.ok(b.building >= 0); for (const k of [...G.BILLIN, ...G.BILLOUT]) { const x = G.because(s, h, k); assert.ok([...x.out, ...x.moved].every(t => /^[\x20-\x7e]+$/.test(t) && !/NaN|undefined|Infinity/.test(t)), k + JSON.stringify(x)); } } }
  assert.ok(n > 150 && closed > 5, `${n} bills, ${closed} closed`); const h = G.mine(s)[0]; assert.ok(h.past.r.length <= 26); assert.equal(h.past.p.at(-1), h.last);
});
test('the rate and nights reasons explain all of the change in room money', () => {
  const s = makeReady({ seed: 9, week: 30, hotels: 2 }), h = G.mine(s)[0]; h.mgr = false; G.step(s); s.ev = null; h.rate = Math.round(h.rate * 1.12); G.step(s); const b = h.bill, o = h.bill0, x = (b.at.rate - o.at.rate) * o.free + (b.free - o.free) * b.at.rate; assert.ok(Math.abs(x - (b.rooms - o.rooms)) < 1); assert.match(G.because(s, h, 'rooms').moved.join(' '), /Rate up from/);
});
test('loan parts add up over your hotels, and so do shares of a city', () => {
  const s = makeReady({ seed: 7, week: 90, hotels: 3, debt: 1e6 }); G.step(s); const hs = G.mine(s), l = hs.map(h => G.loanPart(s, h)); assert.ok(Math.abs(l.reduce((a, x) => a + x.k, 0) - 1) < 1e-9); assert.ok(Math.abs(l.reduce((a, x) => a + x.int, 0) - s.led.int) <= hs.length);
  const c = G.cityPart(s, G.cityOf(hs[0])); for (const k of ['rooms', 'guests']) assert.ok(Math.abs(c.reduce((a, x) => a + x[k], 0) - 1) < 1e-9, k);
});
test('stars follow the hotel, and looking changes nothing', () => {
  const s = makeReady({ seed: 9, week: 60, hotels: 2 }), h = G.mine(s)[0], was = JSON.stringify(s), v = G.votes(s, h); assert.equal(v.length, 4); assert.ok(v.every(x => x.x >= 1 && x.x <= 5)); for (const x of v) for (const l of G.lifts(s, h, x.k)) assert.ok(l.x > x.x); G.gmDoes; assert.equal(JSON.stringify(s), was);
  const at = (o, k) => G.vote(s, { ...h, ...o }, k); assert.ok(at({ cond: 30 }, 'clean') < at({ cond: 90 }, 'clean')); assert.ok(at({ staff: 0 }, 'serve') < at({ staff: 2 }, 'serve')); assert.ok(at({ rate: h.rate * 1.4 }, 'worth') < at({}, 'worth')); assert.ok(at({ am: [] }, 'comfy') < at({ am: ['pool', 'gym'] }, 'comfy'));
  for (const k in G.RV) for (const t of G.RV[k]) assert.equal(G.aboutOf(t.replace('@', 'Ann')) === '', k === 'meh', t);
});
test('pay: the mood it heads for is the one the week uses, a cut costs more than a raise gives, and cuts have a floor', () => {
  const s = makeReady({ seed: 9, week: 60, hotels: 2, mgrs: true }), h = G.mine(s)[0]; h.gm.mood = 60; h.mgr = true; const before = JSON.stringify(s), d = G.gmDoes(s, h); assert.equal(JSON.stringify(s), before); assert.ok(d.staff > 0 && Number.isFinite(d.net)); const m = h.gm.mood, g = h.gm;
  G.step(s); assert.equal(h.gm, g); const seen = (g.mood - m) / .07 + m; const g2 = { ...g }; h.gm = { ...g, k: g.k }; assert.ok(Math.abs(seen - G.payAim(s, h)) < 1.5, `${seen} ${G.payAim(s, h)}`); h.gm = g2; s.ev = null;
  g2.mood = 60; const pay = g2.pay; assert.ok(G.raiseGm(s, h)); assert.ok(G.cutGm(s, h)); assert.ok(g2.mood < 60); assert.ok(g2.pay <= pay); assert.equal(G.cutGm(s, h), false, 'once a quarter'); s.week += 13; for (let i = 0; i < 9; i++) { g2.cut = 0; G.cutGm(s, h); } assert.ok(g2.pay >= (260 + g2.k * 115) * .69); assert.equal(G.cutGm(s, s.hotels.find(x => x.o !== 'you')), false);
});
test('older saves get a history to add to', () => { const s = makeReady({ seed: 9, week: 30, hotels: 2 }); s.hotels.forEach(h => { delete h.past; delete h.bill; delete h.bill0; }); const m = G.migrate(copy(s)), h = G.mine(m)[0]; assert.equal(h.past, undefined); assert.equal(G.pastNow(h).p.length, h.hist.length); assert.equal(G.lastBill(m, h), null); m.ev = null; G.step(m); assert.equal(h.past.p.length, h.past.r.length); assert.ok(G.lastBill(m, h)); });
test('a new game has no bill from before you owned the place', () => {
  for (const [mode, story, at] of [['story', 'starlite'], ['classic', 'mess'], ['classic', 'snow'], ['tycoon', 'starlite', 6]]) for (const seed of [1, 2, 3, 42]) {
    const s = G.newGame(seed, 'normal', story, 2, mode, at), h = G.mine(s)[0]; assert.equal(G.lastBill(s, h), null, `${mode} ${story}`); assert.equal(h.bill, undefined);
    // a game saved in week 1 before this was fixed still carries the old bill
    h.bill = { w: 0, rooms: 12262, mgr: 350 }; assert.equal(G.lastBill(s, h), null); G.step(s); assert.equal(h.bill0, null, 'and it is not what week 1 is compared with'); assert.equal(G.income(h.bill) - G.outgo(h.bill), h.last); assert.equal(G.lastBill(s, h), h.bill);
  }
});
