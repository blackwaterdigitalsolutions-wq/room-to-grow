import test from 'node:test';
import assert from 'node:assert/strict';
import { game } from './load.mjs';

const {
  newGame, step, migrate, mine, EV,
  deskOpen, deskStart, deskQuote, deskWeek, acceptEvent, declineEvent, setDeskAuto, deskView,
} = game;

test('duplicate wedding and conference popup events no longer fire', () => {
  const s = newGame(42, 'normal', 'starlite');
  const h = mine(s)[0];
  h.t = 2;
  h.am = ['pool', 'conf', 'ball'];
  const wedding = EV.find(e => e.t === 'A big wedding');
  const conf = EV.find(e => e.t === 'Conference needs a home');
  assert.ok(wedding && conf);
  assert.equal(wedding.f(s), null);
  assert.equal(conf.f(s), null);
});

test('events desk unlocks only with an event space or meeting room', () => {
  const s = newGame(101, 'normal', 'starlite');
  const h = mine(s)[0];
  h.am = ['bfast'];
  assert.equal(deskOpen(s, h), false);
  h.am = ['garden'];
  assert.equal(deskOpen(s, h), true);
  h.am = ['conf'];
  assert.equal(deskOpen(s, h), true);
  h.am = ['ball'];
  assert.equal(deskOpen(s, h), true);
});

test('same seed gives the exact same offers and save/reload stays deterministic', () => {
  const a = newGame(515, 'normal', 'starlite');
  const b = newGame(515, 'normal', 'starlite');
  mine(a)[0].am = ['conf', 'ball'];
  mine(b)[0].am = ['conf', 'ball'];
  for (let i = 0; i < 30; i++) { a.ev = null; b.ev = null; step(a); step(b); }
  assert.deepEqual(a.desk, b.desk);
  const reloaded = migrate(JSON.parse(JSON.stringify(a)));
  assert.deepEqual(reloaded.desk, a.desk);
});

test('quote accurately reports regular guests pushed out, lost revenue, and net gain', () => {
  const s = newGame(202, 'normal', 'starlite');
  const h = mine(s)[0];
  h.rooms = 40;
  h.occ = 0.75; // 30 occupied, 10 spare
  h.rate = 100;
  const q = deskQuote(s, h, { rooms: 20, days: 2, pay: 5000 });
  assert.equal(q.occRooms, 30);
  assert.equal(q.spare, 10);
  assert.equal(q.pushed, 10);
  assert.equal(q.lost, 2000);
  assert.equal(q.net, 3000);
  assert.ok(q.repHit < 0);

  const easy = deskQuote(s, h, { rooms: 8, days: 2, pay: 1500 });
  assert.equal(easy.pushed, 0);
  assert.equal(easy.lost, 0);
  assert.equal(easy.repHit, 0);
});

test('declining is always safe and accepting pays out properly', () => {
  const s = newGame(303, 'normal', 'starlite');
  deskStart(s);
  const h = mine(s)[0];
  h.am = ['conf'];
  h.occ = 0.5;
  h.rate = 80;
  s.desk.offers = [
    { id: 1, h: h.id, k: 'conf', tier: 1, who: 'Test Guild', rooms: 12, days: 3, pay: 4000, until: s.week + 2 },
    { id: 2, h: h.id, k: 'retreat', tier: 1, who: 'Acme Co', rooms: 10, days: 2, pay: 2500, until: s.week + 2 },
  ];
  const cash0 = s.co.you.cash, rep0 = h.rep;
  assert.equal(declineEvent(s, 1), true);
  assert.equal(s.co.you.cash, cash0);
  assert.equal(h.rep, rep0);
  assert.equal(s.desk.offers.length, 1);

  assert.equal(acceptEvent(s, 2), true);
  assert.equal(s.co.you.cash, cash0 + 2500);
  assert.equal(s.desk.offers.length, 0);
  assert.equal(deskView(s, h).hist.length, 2);
});

test('manager auto-handling accepts profitable low-impact offers and declines bad ones', () => {
  const s = newGame(404, 'normal', 'starlite');
  deskStart(s);
  const h = mine(s)[0];
  h.am = ['conf', 'ball'];
  h.gm = { name: 'Nora Marsh', k: 5, pay: 900, mood: 70, t: 'ops' };
  h.occ = 0.9;
  h.rate = 200;
  assert.equal(setDeskAuto(s, h, true), true);
  s.desk.offers = [
    { id: 10, h: h.id, k: 'conf', tier: 1, who: 'Good Group', rooms: 4, days: 2, pay: 4000, until: s.week + 3 },
    { id: 11, h: h.id, k: 'wedding', tier: 2, who: 'Huge Wedding', rooms: 36, days: 2, pay: 1000, until: s.week + 3 },
  ];
  const cash0 = s.co.you.cash;
  deskWeek(s);
  assert.equal(s.co.you.cash, cash0 + 4000);
  assert.equal(s.desk.hist.some(x => x.t.includes('Good Group')), true);
  assert.equal(s.desk.hist.some(x => x.t.includes('Declined Huge Wedding')), true);
});

test('old saves without desk hydrate safely', () => {
  const s = newGame(606, 'normal', 'starlite');
  delete s.desk;
  const loaded = migrate(JSON.parse(JSON.stringify(s)));
  assert.ok(loaded.desk && Array.isArray(loaded.desk.offers) && Array.isArray(loaded.desk.hist));
});

test('guests who are moved out cost what the offer said they would', () => {
  const s = newGame(707, 'normal', 'starlite'), h = mine(s)[0]; h.rooms = 40; h.occ = .75; h.rate = 100;
  s.desk.offers = [{ id: 1, h: h.id, k: 'conf', tier: 1, who: 'Test Guild', rooms: 20, days: 2, pay: 5000, until: s.week + 2 }];
  const net = deskView(s, h).offers[0].quote.net, cash = s.co.you.cash; assert.equal(net, 3000); acceptEvent(s, 1); assert.equal(s.co.you.cash - cash, net);
});
