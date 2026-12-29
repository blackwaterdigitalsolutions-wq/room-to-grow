import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), base = ready({ seed: 7922, week: 60, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 }); Object.assign(base, { ev: null, report: null, over: null });
const fresh = () => { const s = copy(base), h = G.mine(s).find(h => h.rooms >= 30); h.work = null; h.con = null; h.t = 2; s.co.you.cash = 5e6; return { s, h }; }, total = h => G.BEDKEYS.reduce((a, k) => a + G.kindSp(h, k), 0), step = s => { s.ev = null; G.step(s); s.ev = null; };
test('a hotel nobody has touched sells standard kings and nothing about it changes', () => {
  const { h, s } = fresh(); assert.equal(G.openRooms(h), h.rooms); assert.equal(G.roomRate(s, h, 80, 100), 80); assert.equal(G.roomWare(h), 1); assert.equal(G.roomRep(h), 0); assert.equal(h.kinds, undefined); assert.equal(G.roomPull(h, 70, 0, 100), Math.exp(2.3 * (1 - 70 / 100)));
});
test('a floor costs money, closes its rooms, and opens as the new kind. The parts always add up', () => {
  const { s, h } = fresh(), cash = s.co.you.cash, c = G.kindCost(s, h, 'suite', 10), all = h.rooms; assert.equal(G.redoFloor(s, h, 'suite', 'king'), true); assert.equal(s.co.you.cash, cash - c); assert.equal(G.openRooms(h), all - 10); assert.equal(total(h), all); assert.equal(G.redoFloor(s, h, 'queen', 'king'), false, 'one at a time');
  for (let i = 0; i < G.BEDS.suite.w; i++) step(s); assert.equal(h.redo, undefined); assert.equal(h.kinds.suite.n, 10); assert.equal(G.kindRooms(h, 'suite'), 6); assert.equal(G.openRooms(h), all - 4); assert.equal(total(h), h.rooms); assert.ok(!bad(s));
  h.work = { k: 'wing', a: 10, w: 1, paid: 0, counted: 1 }; step(s); assert.equal(h.rooms, all + 10); assert.equal(total(h), h.rooms, 'a wing adds kings'); assert.equal(G.redoFloor(s, h, 'king', 'suite'), true); for (let i = 0; i < 4; i++) step(s); assert.equal(h.kinds, undefined, 'and back again');
});
test('what a floor cannot be', () => {
  const { s, h } = fresh(); h.t = 1; assert.match(G.floorWhy(s, h, 'suite', 'king'), /Upgrade/); for (const x of [['nope', 'king'], ['queen', 'suite'], ['constructor', 'king'], ['king', 'king']]) assert.equal(G.redoFloor(s, h, ...x), false, x.join()); h.rooms = 14; assert.match(G.floorWhy(s, h, 'queen', 'king'), /Too few/); h.rooms = 40; s.co.you.cash = 5; assert.equal(G.redoFloor(s, h, 'queen', 'king'), false); const foe = s.hotels.find(x => x.o !== 'you'); assert.equal(G.redoFloor(s, foe, 'queen', 'king'), false); assert.equal(G.setDeal(foe, 0, 1), false);
});
test('nights and money split over the kinds without losing any', () => {
  const { s, h } = fresh(); h.kinds = { queen: { n: 10, p: 1.1 }, stay: { n: 10, p: 1 } }; h.deal = [5, 0, -5]; for (const free of [0, 40, h.rooms * 7]) { const x = Object.values(G.roomSplit(h, h.rate, free)); assert.ok(Math.abs(x.reduce((a, o) => a + o.n, 0) - Math.min(free, G.full(h))) < .1); assert.ok(x.every(o => o.n <= o.max + .01 && o.rate > 0)); }
  step(s); const sold = Object.values(h.slept).reduce((a, x) => a + x, 0); assert.ok(Math.abs(sold - h.nights) < 3, `${sold} ${h.nights}`); const v = G.kindView(s, h, 'queen'); assert.equal(v.sold, h.slept.queen); assert.ok(v.margin < 1 && v.cost > 0 && v.stars > 0 && v.stars <= 5);
  const c = G.costs(s, h, h.nights), shown = Object.keys(h.slept).reduce((a, k) => a + G.kindView(s, h, k).cost * h.slept[k], 0); assert.ok(Math.abs(shown / (c.supplies + c.staff) - 1) < .06, 'the cost on the cards is the wages and supplies on the bill');
});
test('prices for a group move in steps, and a wide gap costs reputation', () => {
  const { h, s } = fresh(); assert.equal(G.setDeal(h, 0, 1), true); assert.deepEqual(h.deal, [5, 0, 0]); for (let i = 0; i < 9; i++) G.setDeal(h, 0, 1); assert.equal(h.deal[0], 15); const a = G.spreadRep(h); G.setDeal(h, 2, -1); assert.ok(G.spreadRep(h) < a - 1.5); assert.equal(G.setDeal(h, 7, 1), false); for (const v of [1, 2, 3]) G.setDeal(h, 0, -1); G.setDeal(h, 2, 1); assert.equal(h.deal, undefined);
  h.kinds = { queen: { n: 10, p: 1 } }; const r = G.kindRate(h, 'queen'); assert.equal(G.setKindRate(h, 'queen', 1), true); assert.equal(G.kindRate(h, 'queen'), r + 1); for (let i = 0; i < 200; i++) G.setKindRate(h, 'queen', 5); assert.ok(h.kinds.queen.p <= 1.4); assert.equal(G.setKindRate(h, 'king', 1), false); const was = JSON.stringify(s); G.floorGain(s, h, 'stay', 'king'); G.dealGain(s, h); assert.equal(JSON.stringify(s), was, 'looking changes nothing');
});
test('no kind is right for a whole house, and the widest prices never pay', () => {
  const { s } = fresh(); let seen = 0; for (const h of s.hotels.filter(h => !h.work && h.rooms >= 30 && h.d < 9).slice(0, 8)) { h.o = 'you'; h.con = null; seen++; for (const k of ['queen', 'access', 'stay']) assert.ok(G.roomGain(s, h, x => { G.moveSpaces(x, 'king', k, x.rooms - 10); }).x < 0, `${h.name} all ${k}`); assert.ok(G.roomGain(s, h, x => { x.deal = [15, -15, -15]; }).x < 0); } assert.ok(seen > 4);
});
test('old saves load, and broken ones are put right', () => {
  const { s, h } = fresh(), id = h.id, at = x => { const c = copy(s); Object.assign(c.hotels.find(q => q.id === id), x); return G.migrate(c).hotels.find(q => q.id === id); }; assert.equal(at({}).kinds, undefined);
  for (const x of [{ kinds: 'x' }, { kinds: { king: { n: 9 }, nope: { n: 4 } } }, { kinds: { queen: { n: null } } }, { deal: [99, 0, 0] }, { deal: 'abc' }, { redo: { k: 'x', from: 'king', n: 3, w: 1 } }, { slept: { a: 1 } }]) { const q = at(x); for (const k of Object.keys(x)) assert.equal(q[k], undefined, JSON.stringify(x)); } const q = at({ kinds: { queen: { n: 9999, p: 88 }, stay: { n: 5, p: 1 } } }); assert.equal(total(q), q.rooms); assert.ok(q.kinds.queen.p <= 1.4); assert.equal(q.kinds.stay, undefined);
  const g = at({ kinds: { queen: { n: 10, p: 1.2 } }, deal: [5, 0, 0], redo: { k: 'stay', from: 'queen', n: 10, w: 2 } }); assert.deepEqual([g.kinds, g.deal, g.redo], [{ queen: { n: 10, p: 1.2 } }, [5, 0, 0], { k: 'stay', from: 'queen', n: 10, w: 2 }]);
  h.kinds = { queen: { n: 10, p: 1.3 } }; h.deal = [5, 0, 0]; h.o = 'mer'; step(s); assert.equal(h.deal, undefined); assert.equal(h.kinds.queen.p, 1, 'a new owner keeps the rooms, not your prices'); assert.ok(!bad(s));
});
// #647: loading used to sort the kinds of room, and the operations chief prices them in turn, so a loaded game priced another one
test('a loaded game prices the same kind of room as the game it was saved from', () => {
  const s = ready({ hotels: 3, week: 100 }); s.hq.lv = 3; const h = G.mine(s)[0]; h.t = 2; h.rooms = 240; h.kinds = { stay: { n: 90, p: .7 }, queen: { n: 90, p: .7 } }; // big enough for a step in price to be worth it
  const l = G.migrate(copy(s)), at = x => x.hotels.find(q => q.id === h.id); 
  const x = { name: 'Ada', k: 10, on: { prices: 1 }, log: [], lim: 3, pay: 1 }; let moved = 0; for (let w = 100; w < 160; w += 2) { s.week = l.week = w; const was = JSON.stringify(h.kinds); G.DO.coo.prices(s, x); G.DO.coo.prices(l, { ...x, log: [] }); if (JSON.stringify(h.kinds) !== was) moved++; assert.deepEqual(at(l).kinds, at(s).kinds, `week ${w}`); } assert.ok(moved > 0);
});
