import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s)), week = s => { if (s.ev) G.resolve(s, 0); s.over = null; G.step(s); };
const compare = (s, r) => { const b = G.periods(s, true).find(b => b.year === r.y); assert.ok(b && !b.open); assert.deepEqual([r.rev, r.profit, r.cash, r.worth, r.debt, r.change], [b.rev, b.profit, b.end.cash, G.equity(b.end), b.end.debt + b.end.notes, b.change]); };
test('only completed years are printed; real weekly results, books and unchanged game', () => {
  const a = ready({ week: 1, seed: 16, hotels: 4, mgrs: true }), b = copy(a); delete b.annual;
  const actual = new Map(); let loss = null;
  for (let w = 1; w <= 104; w++) {
    for (const s of [a, b]) week(s);
    const { annual, ...rest } = a; assert.deepEqual(rest, b, `week ${w}`);
    if (w <= 52) {
      for (const h of G.mine(a)) { const p = actual.get(h.id) || 0; actual.set(h.id, p + h.last); if (h.last < 0 && (!loss || h.last < loss.p)) loss = { h: h.id, p: h.last, w }; }
    }
    if (w < 52) assert.equal(annual.issues.length, 0);
    if (w === 52) { const r = annual.issues[0]; compare(a, r); assert.ok(r.full); assert.equal(r.best.p, Math.max(...actual.values())); if (loss) assert.deepEqual([r.loss.h, r.loss.p, r.loss.w], [loss.h, loss.p, loss.w]); }
  }
  assert.deepEqual(a.annual.issues.map(r => r.y), [1, 2]); for (const r of a.annual.issues) compare(a, r);
  const saved = copy(a.annual); a.founder.co = 'Changed'; G.mine(a)[0].name = 'Renamed'; assert.deepEqual(G.migrate(copy(a)).annual, saved);
});
test('older games recover finished book years, but never invent highlights or a partial year', () => {
  const s = ready({ week: 1, hotels: 4 }); for (let i = 0; i < 68; i++) week(s);
  delete s.annual; const a = G.migrate(copy(s)); assert.equal(a.annual.issues.length, 1); const r = a.annual.issues[0]; compare(a, r); assert.deepEqual([r.full, r.best, r.loss], [false, null, null]);
  while (a.week <= 104) week(a); assert.equal(a.annual.issues.length, 2); assert.equal(a.annual.issues[1].full, false); compare(a, a.annual.issues[1]);
  const late = ready({ week: 88 }); assert.deepEqual(late.annual.issues, []); while (late.week <= 104) week(late); assert.deepEqual(late.annual.issues, []);
});
test('every edition survives the books rolling off, and reload does not change it', () => {
  const s = ready({ week: 1 }); for (let q = 1; q <= 52; q++) { s.week = 1 + 13 * q; G.closeBooks(s); }
  assert.equal(s.bk.q.length, 40); assert.deepEqual(s.annual.issues.map(r => r.y), Array.from({ length: 13 }, (_, i) => i + 1)); assert.deepEqual(G.migrate(copy(s)).annual, s.annual);
  const old = copy(s); delete old.annual; const a = G.migrate(old); assert.deepEqual(a.annual.issues.map(r => r.y), Array.from({ length: 10 }, (_, i) => i + 4));
});
test('a loss is a recorded result, not an invented explanation, and names are safe', () => {
  const s = ready({ week: 1 }), h = G.mine(s)[0]; h.name = '<img>Example'; h.last = -99; G.annualWeek(s, [h]); h.name = 'Later'; h.last = 5; s.week++; G.annualWeek(s, [h]); assert.equal(s.annual.current.hotels[0].p, -94); assert.equal(s.annual.current.loss.n, 'imgExample');
  const a = G.migrate({ ...copy(s), week: 3 }); assert.deepEqual(a.annual.current, s.annual.current);
  a.annual.issues.push({ y: 99, profit: 1 }, null); assert.deepEqual(G.migrate(copy(a)).annual.issues, []);
});
