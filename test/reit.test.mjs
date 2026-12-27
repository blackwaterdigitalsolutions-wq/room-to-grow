// Deterministic late-game fixture; these are rules tests, not bot-played games.
import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G, bad } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const setup = () => { const s = ready({ week: 160, hotels: 4, cash: 20e6, debt: 5e5, mgrs: true }); s.house.on = 100; return s; };
const hotel = s => G.mine(s).find(h => !G.trustWhy(s, h));
test('the trust is late-game only and the transfer exactly reconciles all three statements', () => {
  const s = setup(), h = hotel(s); assert.ok(h); const early = copy(s); early.week = 50;
  assert.equal(G.trustOpen(early), false); assert.equal(G.trustTransfer(early, h.id), false);
  const before = G.sheet(s), worth = G.worth(s), seed = s.seed, p = G.trustPlan(s, h), gross = G.value(h), priorRoom = G.room(s);
  assert.ok(G.trustTransfer(s, h.id)); assert.equal(s.seed, seed); assert.equal(h.o, 'you'); assert.equal(G.mine(s).length, 4);
  assert.equal(G.value(h), gross - p.building); assert.equal(G.trustValue(s), p.stake);
  const after = G.sheet(s); assert.equal(after.cash - before.cash, p.cash); assert.equal(before.debt - after.debt, p.bank);
  assert.equal(before.hotels - after.hotels, p.building); assert.equal(after.prop - before.prop, p.stake); assert.equal(worth - G.worth(s), p.fee);
  assert.equal(G.equity(after), G.worth(s)); assert.ok(G.room(s) <= priorRoom);
  const b = G.nowBook(s); assert.equal(b.hotels, p.proceeds); assert.equal(b.loans, -p.bank); assert.equal(b.once, 0); assert.equal(b.change, -p.fee);
  assert.equal(G.trustTransfer(s, h.id), false); assert.equal(G.worth(s), worth - p.fee); assert.match(G.homesWhy(s, h), /trust owns/);
});
test('fixed rent is charged in hotel costs, even during closures, and dividends reach the books', () => {
  const s = setup(), h = hotel(s), before = G.costs(s, h, 0), p = G.trustPlan(s, h);
  assert.ok(G.trustTransfer(s, h.id)); assert.equal(G.costs(s, h, 0).building - before.building, p.rent);
  const a = copy(s), b = a.hotels.find(x => x.id === h.id); a.fund.reit = []; // same operator, no stake, isolates the dividend
  G.step(a); G.step(s);
  assert.equal(s.led.div - a.led.div, p.dividend); assert.equal(s.led.net - a.led.net, p.dividend);
  assert.equal(s.led.op, a.led.op); assert.equal(G.nowBook(s).rent - G.nowBook(a).rent, p.dividend);
  assert.equal(G.trustRent(b), p.rent); assert.ok(!bad(s));
  h.work = { k: 'upgrade', w: 3, paid: 0, counted: 1 };
  const free = { ...h }; delete free.trustLease;
  assert.equal(G.costs(s, h, 0).building - G.costs(s, free, 0).building, p.rent);
});
test('more properties can join, sale of the operating business does not release the title or duplicate the stake', () => {
  const s = setup(), first = hotel(s); assert.ok(G.trustTransfer(s, first.id));
  const second = hotel(s); assert.ok(second); assert.ok(G.trustTransfer(s, second.id));
  assert.equal(G.trustHotels(s).length, 2); const v = G.trustValue(s), r = G.trustDividend(s), cash = s.co.you.cash, sale = G.saleOf(s, first);
  G.sell(s, first); assert.equal(s.co.you.cash - cash, sale); assert.equal(first.o, 'ind');
  assert.equal(G.trustValue(s), v); assert.equal(G.trustDividend(s), r); assert.ok(first.trustLease); assert.equal(G.trustTransfer(s, first.id), false);
  first.o = 'you'; assert.equal(G.trustTransfer(s, first.id), false); assert.equal(G.trustHotels(s).length, 2);
  G.sellOut(s); assert.equal(G.trustValue(s), 0); assert.ok(first.trustLease); assert.equal(G.trustDividend(s), 0);
});
test('bad collateral, residences, work and malformed saves cannot create another transfer', () => {
  const s = setup(), h = hotel(s); s.co.you.debt = G.port(s) * 2;
  assert.equal(G.trustTransfer(s, h.id), false);
  s.co.you.debt = 0; h.homes = { n: 10, fee: 1, due: 200 }; assert.equal(G.trustTransfer(s, h.id), false);
  delete h.homes; h.work = { k: 'refresh', w: 2, paid: 0 }; assert.equal(G.trustTransfer(s, h.id), false);
  delete h.work; assert.ok(G.trustTransfer(s, h.id)); const worth = G.worth(s), rent = G.trustDividend(s);
  const loaded = G.migrate(copy(s)); assert.equal(G.worth(loaded), worth); assert.equal(G.trustDividend(loaded), rent);
  loaded.fund.reit = [h.id, h.id, -91]; assert.equal(G.trustHotels(G.migrate(loaded)).length, 1);
  loaded.hotels.find(x => x.id === h.id).trustLease.rent = 'oops';
  assert.equal(G.trustValue(G.migrate(loaded)), 0); assert.ok(!bad(loaded));
  const old = setup(); delete old.fund.reit; const oldWorth = G.worth(old);
  assert.deepEqual(G.migrate(old).fund.reit, []); assert.equal(G.worth(old), oldWorth);
});
test('the lease keeps charging and booking rent in every closed construction week', () => {
  for (const kind of ['wing', 'build']) {
    const s = setup(), h = G.mine(s).find(h => !G.trustWhy(s, h) && G.fits(h, 'wing', 10)); assert.ok(h);
    const p = G.trustPlan(s, h); assert.ok(G.trustTransfer(s, h.id));
    if (kind === 'wing') assert.ok(G.doWork(s, h, 'wing', 10));
    else { // A defensive check for a saved construction state; new builds cannot join until open.
      h.work = { k: 'build', w: 3, paid: h.val, counted: 1 };
      assert.equal(G.trustTransfer(s, h.id), false);
    }
    const a = copy(s), free = a.hotels.find(x => x.id === h.id); delete free.trustLease; a.fund.reit = [];
    assert.equal(G.costs(s, h, 0).building - G.costs(a, free, 0).building, p.rent, kind);
    for (let w = 0; w < 2; w++) {
      for (const x of [s, a]) { x.ev = null; x.over = null; G.step(x); }
      assert.equal(h.rev, 0); assert.equal(h.last, free.last - p.rent, kind);
      assert.equal(G.lastBill(s, h).building - G.lastBill(a, free).building, p.rent, kind);
      assert.equal(s.led.op - a.led.op, -p.rent, kind);
      assert.equal(s.led.div - a.led.div, p.dividend, kind);
      assert.equal(G.nowBook(s).building - G.nowBook(a).building, p.rent * (w + 1), kind);
      assert.equal(G.nowBook(s).rent - G.nowBook(a).rent, p.dividend * (w + 1), kind);
    }
  }
});
