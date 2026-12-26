import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), base = ready({ seed: 7922, week: 60, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 }), KS = Object.keys(G.EXTRA);
const hotel = (am = ['bfast', 'pool', 'gym', 'park'], t = 2) => { const s = copy(base), h = G.mine(s).find(h => !h.work) || G.mine(s)[0]; Object.assign(h, { work: null, con: null, t, am, plus: [] }); delete h.xt; return [s, h]; };
test('until something is priced, extras change nothing and store nothing', () => {
  const [s, h] = hotel(); assert.deepEqual([G.extraPull(h), G.extraNight(s, h), G.extraCost(s, h, 100), G.extraRep(h)], [1, 0, 0, 0]); G.extrasWeek(s); assert.ok(s.hotels.every(h => h.xt === undefined && h.xs === undefined));
  G.setExtra(s, h, 'late', 2); assert.ok(G.extraNight(s, h) > 0); assert.ok(G.setExtra(s, h, 'late', -1)); assert.equal(h.xt, undefined);
});
test('a higher price means fewer takers, and guests who like the hotel less', () => {
  const [s, h] = hotel(['bfast', 'pool', 'gym', 'park', 'spa'], 3); h.xc = { ev: 1 }; h.nights = 300; const v = G.extrasView(s, h); assert.equal(v.list.length, KS.length);
  for (const x of v.list) { assert.equal(x.need, '', x.k); for (let i = 1; i < 4; i++) { const a = x.steps[i - 1], b = x.steps[i]; assert.ok(b.price > a.price && b.take < a.take && b.own < a.own && b.pull < a.pull, `${x.k} ${i}`); } assert.ok(x.steps[0].margin < 0 && x.steps[0].own > 0 && x.steps[2].margin > 0, x.k); }
});
test('what the screen shows is what the rules charge, and looking changes nothing', () => {
  const [s, h] = hotel(); const was = JSON.stringify(s), v = G.extrasView(s, h); assert.equal(JSON.stringify(s), was); const x = v.list.find(x => x.k === 'late').steps[2], rep = G.repAim(s, h); G.setExtra(s, h, 'late', 2);
  assert.ok(Math.abs(G.repAim(s, h) - rep - x.rep) < .06 || rep > 99); assert.ok(Math.abs(h.nights * G.extraNight(s, h) - G.extraCost(s, h, h.nights) - x.margin) < 1); const now = JSON.stringify(s); assert.equal(G.extrasView(s, h).margin, x.margin); assert.equal(JSON.stringify(s), now);
});
test('a parking price replaces the fees the garage already brought in, so nothing is paid twice', () => {
  const [s, h] = hotel(['park']); const fees = G.AM.park.inc * G.T[2].m, i = 2; G.setExtra(s, h, 'park', i); assert.ok(Math.abs(G.extraNight(s, h) + fees - G.extraTake(h, 'park', i) * G.extraPrice(h, 'park', i)) < 1e-9);
});
test('extras need what they are made of: a room for breakfast, a garage in a hotel, chargers for cars', () => {
  const [s, h] = hotel([]); for (const k of ['bfast', 'pool', 'gym', 'spa', 'park']) { assert.equal(G.extraNeeds(h, k), 'am'); assert.equal(G.setExtra(s, h, k, 1), false); } h.t = 1; assert.equal(G.extraNeeds(h, 'park'), ''); assert.deepEqual(G.extraSteps(h, 'park'), [1, 2]); assert.equal(G.setExtra(s, h, 'park', 3), false);
  assert.equal(G.setExtra(s, h, 'ev', 1), false); s.co.you.cash = 1; assert.equal(G.setupExtra(s, h, 'ev'), false); s.co.you.cash = 1e6; const c = G.setupCost(h, 'ev'); assert.ok(G.setupExtra(s, h, 'ev')); assert.equal(s.co.you.cash, 1e6 - c); assert.equal(G.setupExtra(s, h, 'ev'), false); assert.ok(G.setExtra(s, h, 'ev', 1));
  const foe = s.hotels.find(h => h.o !== 'you'); assert.equal(G.setExtra(s, foe, 'late', 1), false); assert.equal(G.setExtra(s, h, 'constructor', 1), false); G.setExtra(s, h, 'park', 1); h.t = 2; assert.equal(G.extraOn(h, 'park'), -1, 'a hotel without a garage has no lot to charge for');
});
test('sales are counted, saves keep them, and a tampered save is cleaned', () => {
  const [s, h] = hotel(); G.setExtra(s, h, 'late', 1); G.setExtra(s, h, 'bfast', 0); s.ev = null; G.step(s); assert.ok(h.xs.late[0] > 0 && h.xs.late[1] === null); s.ev = null; G.step(s); assert.ok(h.xs.late[1] > 0); assert.ok(!bad(s)); assert.ok(h.bill.extras !== 0);
  const m = G.migrate(copy(s)).hotels.find(x => x.id === h.id); assert.deepEqual([m.xt, m.xs], [h.xt, h.xs]);
  const t = copy(s), a = t.hotels.find(x => x.id === h.id); a.xt = { late: 9, bfast: '<b>', gym: 2, nope: 1 }; a.xc = 'x'; a.xs = { late: [NaN, 3], gym: [4, null] }; const c = G.migrate(t).hotels.find(x => x.id === h.id); assert.deepEqual([c.xt, c.xc, c.xs], [{ gym: 2 }, undefined, { gym: [4, null] }]);
});
test('charging the most for everything makes less than leaving it alone, and past three prices guests feel it', () => {
  const [s, h] = hotel(['pool', 'garden'], 1); Object.assign(h, { cond: 80, rep: 75 }); const at = xt => { if (xt) h.xt = xt; else delete h.xt; return G.staffView(s, h)[h.staff].profit; }, none = at(); assert.ok(at({ park: 2, late: 3, pet: 3, pool: 3 }) < none);
  h.xt = { late: 1, pet: 1, pool: 1 }; const three = G.extrasView(s, h); h.xt = { late: 1, pet: 1, pool: 1, park: 1 }; const four = G.extrasView(s, h); assert.equal(three.nickel, 0); assert.ok(four.nickel > 0);
});
