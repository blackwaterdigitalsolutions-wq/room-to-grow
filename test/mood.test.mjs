import test from 'node:test';
import assert from 'node:assert/strict';
import { game as G } from './load.mjs';

test('rivals start neutral at 0 with 1.0x dare and 1.0x takeover factor', () => {
  const s = G.newGame(12);
  G.moodStart(s);
  for (const o of G.RIV) {
    const v = G.moodView(s, o);
    assert.equal(v.v, 0);
    assert.equal(v.k, 'neutral');
    assert.equal(v.dare, 1);
    assert.equal(v.takeX, 1);
  }
});

test('moodMove changes rating, clamps to [-100, 100], records reason, and announces shifts', () => {
  const s = G.newGame(22);
  G.moodStart(s);
  s.feed = [];
  G.moodMove(s, 'mer', 35, 'Helped during a storm.');
  assert.equal(G.moodOf(s, 'mer').v, 35);
  assert.equal(G.moodTier(35).k, 'friendly');
  assert.equal(G.moodFriendly(s, 'mer'), true);
  assert.equal(G.moodDare(s, 'mer'), 0.35);
  assert.equal(G.moodTakeX(s, 'mer'), 0.97);
  assert.equal(G.moodOf(s, 'mer').why, 'Helped during a storm.');
  assert.ok(s.feed.some(f => f.t.includes('Meridian turned friendly')));

  G.moodMove(s, 'mer', -200, 'Outbid them on a key lot.');
  assert.equal(G.moodOf(s, 'mer').v, -100);
  assert.equal(G.moodTier(-100).k, 'hostile');
  assert.equal(G.moodDare(s, 'mer'), 1.45);
  assert.equal(G.moodTakeX(s, 'mer'), 1.04);
  assert.equal(G.moodOf(s, 'mer').why, 'Outbid them on a key lot.');
});

test('buying up rival shares turns them hostile via moodWeek', () => {
  const s = G.newGame(33);
  G.moodStart(s);
  const sym = G.symOf('cro');
  // Simulate holding 12% of Crownline's shares in company portfolio
  s.fund = s.fund || { port: {} };
  s.fund.port[sym] = { n: Math.ceil(G.sharesOf(s, sym) * 0.12), cost: 1 };
  G.moodWeek(s);
  const v = G.moodView(s, 'cro');
  assert.ok(v.v <= -20, `expected negative mood, got ${v.v}`);
  assert.match(v.why, /10% stake/);
});

test('old saves without rmood hydrate safely and clamp bad values', () => {
  const s = G.newGame(44);
  delete s.rmood;
  const loaded = G.migrate(JSON.parse(JSON.stringify(s)));
  assert.ok(loaded.rmood && loaded.rmood.mer);
  assert.equal(loaded.rmood.mer.v, 0);

  loaded.rmood.mer = { v: 9999, why: 'Too high', band: 99 };
  G.moodStart(loaded);
  assert.equal(loaded.rmood.mer.v, G.MOOD_MAX);
  assert.equal(loaded.rmood.mer.band, 3);
});
test('deals move the rating both ways, so a rival can become friendly', () => {
  const s = G.newGame(9), [a, b] = G.mine(s, 'mer'); s.co.mer.cash = 5e4; G.give(s, a, 'you', 0); assert.equal(G.moodOf(s, 'mer').v, G.MOODDEAL.help); assert.match(G.moodOf(s, 'mer').why, /needed the cash/);
  s.co.mer.cash = 5e4; G.give(s, b, 'you', 0); assert.ok(G.moodFriendly(s, 'mer'));
  const h = s.hotels.find(h => h.o === 'ind'); s.co.cro.plan = { k: 'buy', h: h.id, at: s.week + 2 }; G.give(s, h, 'you', 0); assert.equal(G.moodOf(s, 'cro').v, G.MOODDEAL.beat);
});
test('a friendly rival never fights you, but still runs its own business', () => {
  let grew = 0; for (let i = 1; i < 9; i++) { const s = G.newGame(i * 31); for (let w = 0; w < 120 && !s.over; w++) { s.ev = null; s.co.you.cash = 1e6; s.rmood.cro.v = 90; const n = G.mine(s, 'cro').map(h => h.id).join(); G.step(s); const p = s.co.cro.plan; assert.ok(!p || p.k !== 'war'); if (p || G.mine(s, 'cro').map(h => h.id).join() !== n) grew = 1; } } assert.ok(grew);
});
test('their mood shifts what their board wants for the whole group', () => { const s = G.newGame(9), was = G.groupNeed(s, 'mer'); s.rmood.mer.v = 50; assert.ok(G.groupNeed(s, 'mer') < was); s.rmood.mer.v = -50; assert.ok(G.groupNeed(s, 'mer') > was); });
