import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const now = Date.UTC(2026, 11, 21), copy = s => JSON.parse(JSON.stringify(s)), load = spec => t => G.weeklyLoad(spec, t, t => G.migrate(JSON.parse(t)));
test('the UTC Monday boundary picks one identical seed, city and rule on every device', () => {
  const spec = G.weeklySpec(now); assert.equal(spec.date, '2026-12-21');
  for (const t of [now, now + 1, now + 7 * 864e5 - 1, Date.parse('2026-12-27T15:59:59-08:00')]) assert.deepEqual(G.weeklySpec(t), spec);
  assert.notEqual(G.weeklySpec(now - 1).id, spec.id); assert.equal(G.weeklySpec(now + 7 * 864e5).date, '2026-12-28');
  const cities = new Set(), rules = new Set();
  for (let i = 0; i < 45; i++) {
    const d = G.weeklySpec(now + i * 7 * 864e5); cities.add(d.city); rules.add(d.n);
    const a = G.weeklyGame(d), b = G.weeklyGame(d); assert.deepEqual(a, b); assert.equal(G.cityOf(G.mine(a)[0]), d.city); assert.equal(a.level, d.level); assert.equal(a.funds, d.funds); assert.ok(!bad(a));
  }
  assert.equal(cities.size, G.CITY.length); assert.equal(rules.size, 3);
});
test('one complete challenge stops at 52 weeks and freezes its actual score', () => {
  const spec = G.weeklySpec(now), s = G.weeklyGame(spec), b = G.weeklyGame(spec);
  // Keep the test's company liquid to isolate end-of-run behavior from a particular bot.
  for (const a of [s,b]) a.co.you.cash += 2e7;
  for (let w = 1; w <= 52; w++) {
    for (const a of [s,b]) { if (a.ev) G.resolve(a, 0); G.weeklyTurn(a); }
    assert.deepEqual(s,b); if (w < 52) assert.equal(G.weeklyScore(s), null);
  }
  assert.equal(s.week, 53); assert.equal(s.over, 'challenge'); assert.equal(s.ev, null); assert.equal(s.report, null); assert.equal(G.weeklyScore(s), Math.max(0, Math.round(G.stake(s) - s.weeklyBase)));
  const before = copy(s); G.weeklyTurn(s); G.step(s); assert.deepEqual(copy(s),before);
  assert.ok(G.weeklyScoreText(spec,s).includes('Score: $' + G.weeklyScore(s).toLocaleString('en-US') + ' | 52 weeks completed'));
  const lost = G.weeklyGame(spec); lost.over = 'bust'; assert.equal(G.weeklyScore(lost), 0); assert.match(G.weeklyScoreText(spec,lost), /Ended early/);
});
test('the challenge envelope only accepts its own week and a valid game, and never changes other games', () => {
  const spec = G.weeklySpec(now), s = G.weeklyGame(spec), own = ready({week:160}), before = copy(own);
  G.weeklyTurn(s); const a = load(spec)(G.weeklyEnvelope(spec,s)); assert.ok(a); assert.equal(a.week,s.week); assert.equal(G.stake(a),G.stake(s)); assert.equal(a.seed,s.seed);
  for (const bad of [null,'not JSON','{}',G.weeklyEnvelope(G.weeklySpec(now+7*864e5),s),G.weeklyEnvelope(spec,{...s, mode:'story'}),G.weeklyEnvelope(spec,{...s,week:54}),G.weeklyEnvelope(spec,{...s,over:'challenge'})]) assert.equal(load(spec)(bad),null);
  assert.deepEqual(own,before);
});

test('regular save and resume cannot change the challenge result or seed', () => {
  const spec = G.weeklySpec(now), a = G.weeklyGame(spec); let b = G.weeklyGame(spec);
  for (let w = 1; w <= 52; w++) {
    for (const s of [a,b]) { if (s.ev) G.resolve(s,0); G.weeklyTurn(s); }
    if (w % 7 === 0) b = load(spec)(G.weeklyEnvelope(spec,b));
    assert.ok(b); assert.equal(a.seed,b.seed); assert.equal(G.stake(a),G.stake(b));
  }
  assert.equal(a.over,'challenge'); assert.equal(G.weeklyScore(a),G.weeklyScore(b));
});

test('score measures growth, restores legacy baseline and starts Pine Summit in snow (#559)', () => {
  const spec = {...G.weeklySpec(now), city: 1};
  const s = G.weeklyGame(spec); assert.equal(s.scen, 'snow'); assert.equal(s.weeklyBase, G.stake(s));
  s.week = 53; s.over = 'challenge'; assert.equal(G.weeklyScore(s), 0);
  s.co.you.cash += 300000; assert.equal(G.weeklyScore(s), 300000);
  const legacy = G.weeklyGame(spec, 'starlite'), base = legacy.weeklyBase;
  delete legacy.weeklyBase; legacy.co.you.cash += 90000; legacy.week++;
  const restored = load(spec)(G.weeklyEnvelope(spec, legacy));
  assert.ok(restored); assert.equal(restored.weeklyBase, base);
});
