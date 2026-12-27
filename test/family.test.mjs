// Passing the company on: when it opens, what each keepsake gives, that the old company and everyone else's game stay as they were, and that saves are kept safe.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), fresh = (mode = 'story', at = 0, scen = 'starlite') => G.newGame(5, 'normal', scen, 2, mode, at);
const old = () => { const s = ready({ seed: 12, hotels: 8, week: 640, cash: 6e7, rep: 78 }); s.founder = G.founderOf({ n: 'Alma Reyes', co: 'Harbor Star', p: 4, logo: 'key', c: 'teal', set: 1 }); for (const h of G.mine(s).slice(0, 3)) { h.gm = null; s.co.you.cash = 6e7; G.hireGm(s, h, 0); } G.famBoss(s).k = 9; return s; };
const pass = (s, k, more = {}) => G.passOn(s, { n: 'Theo Reyes', p: 1, k, ...more }), worth = s => G.stake(s);

test('it opens after chapter five or at $50M, and never for a company that failed', () => {
  const s = ready({ cash: 1e6 }); assert.equal(G.famOpen(s), false); s.co.you.cash = 6e7; assert.equal(G.famOpen(s), true); for (const o of ['bust', 'fired']) { s.over = o; assert.equal(G.famOpen(s), false); assert.equal(pass(s, 'name'), null); }
  const t = fresh(); assert.equal(G.famOpen(t), false); t.done = G.PARTS.flatMap(p => p.g); assert.equal(G.famOpen(t), true, 'the story is over'); t.mode = 'classic'; assert.equal(G.famOpen(t), false);
});
test('handing over changes nothing in the old company', () => { const s = old(), was = copy(s); for (const k of G.HANDED) assert.equal(pass(s, k).k, k); assert.deepEqual(copy(s), was); });
test('the family name brings the sign and a better reputation, and the others start with a new sign', () => {
  const s = heir('name'); assert.deepEqual([s.founder.n, s.founder.co, s.founder.logo, s.founder.c, s.founder.p, s.founder.set], ['Theo Reyes', 'Harbor Star', 'key', 'teal', 1, 1]); assert.equal(G.mine(s)[0].rep, G.mine(fresh())[0].rep + G.GIFT.rep);
  const t = heir('trait'); assert.deepEqual([t.founder.n, t.founder.co, t.founder.logo, t.founder.set], ['Theo Reyes', '', 'star', 0]);
});
function heir(k, more, game = fresh()) { return G.heirStart(game, pass(old(), k, more)); }
test('a hotel you pick gives its name to the first motel, and no two hotels share it', () => {
  const s = old(), pick = G.mine(s).find(h => h.name === 'Cedar Court') || G.mine(s)[3], t = G.heirStart(fresh(), pass(s, 'hotel', { h: pick.id })), h = G.mine(t)[0]; assert.equal(h.name, pick.name); assert.equal(h.cond, G.GIFT.cond);
  assert.equal(t.hotels.filter(x => x.name === pick.name).length, 1); assert.equal(new Set(t.hotels.map(x => x.name)).size, t.hotels.length); assert.equal(t.mus.a[0].n, pick.name); assert.ok(!t.feed.some(f => /Starlite|the The/.test(f.t)), t.feed.map(f => f.t).join());
  assert.equal(pass(s, 'hotel', { h: 99999 }).hotel, G.famHotels(s)[0].name, 'a hotel that is not there falls back to the best one');
});
test('each habit is cheaper for good, by a little', () => {
  const s = old(); assert.equal(G.habitOf(s), 'money'); s.co.you.debt = G.mine(s).reduce((a, h) => a + G.value(h), 0) * .5; assert.equal(G.habitOf(s), 'people'); G.mine(s).forEach(h => { h.rep = 50; }); assert.equal(G.habitOf(s), 'build');
  const at = x => { const t = fresh(); t.fam = { gen: 2, a: [], k: 'trait', x }; return t; }, base = fresh(), h = t => G.mine(t)[0];
  assert.ok(Math.abs(G.rateOf(base) - G.rateOf(at('money')) - .005) < 1e-9); assert.ok(G.workCost(at('build'), h(base), 'refresh') < G.workCost(base, h(base), 'refresh')); assert.ok(G.profitAt(at('people'), h(base), 52) > G.profitAt(base, h(base), 52)); assert.equal(G.rateOf(at('people')), G.rateOf(base));
});
test('the best manager comes along a little rusty, with a year of pay', () => {
  const s = heir('boss'), g = G.mine(s)[0].gm, b = G.famBoss(old()); assert.equal(g.name, b.name); assert.equal(g.k, G.GIFT.skill); assert.equal(s.co.you.cash - fresh().co.you.cash, g.pay * 52); assert.ok(![...s.gms, ...s.pool, ...s.crew.pool, ...s.hq.pool].some(p => p.name === g.name), 'nobody else has that name');
});
test('every keepsake is small, works in every start, and leaves the luck alone', () => {
  for (const k of G.HANDED) for (const [mode, at, scen] of [['story', 0, 'starlite'], ['tycoon', 7, 'starlite'], ['classic', 0, 'mess'], ['classic', 0, 'snow']]) {
    const base = fresh(mode, at, scen), s = heir(k, {}, fresh(mode, at, scen)); assert.equal(s.seed, base.seed); assert.ok(worth(s) - worth(base) < 12e4, `${k} ${mode} ${scen}: ${worth(s) - worth(base)}`); assert.ok(worth(s) >= worth(base) - 1); for (let w = 0; w < 20; w++) { if (s.ev) G.resolve(s, 0); G.step(s); } assert.ok(Number.isFinite(worth(s)));
  }
});
test('the wall keeps the first owner and the latest five, and only one keepsake at a time', () => {
  let s = old(); for (let i = 0; i < 9; i++) { const g = G.passOn(s, { n: 'Heir ' + i, p: i % 8, k: i % 2 ? 'trait' : 'name' }); s = G.heirStart(fresh(), g); s.co.you.cash = 6e7; }
  assert.equal(s.fam.gen, 10); assert.equal(s.fam.a.length, G.FAMMAX); assert.equal(s.fam.a[0].n, 'Alma Reyes'); assert.equal(s.fam.a.at(-1).n, 'Heir 7'); assert.equal(s.fam.k, 'name'); assert.equal(G.famX(s, 'rate'), 0);
});
test('someone who sold every hotel can still hand down a name or a habit', () => { const s = old(); G.sellOut(s); assert.equal(s.over, 'sold'); assert.deepEqual(G.famKeeps(s), ['name', 'trait']); assert.equal(pass(s, 'boss').k, 'name'); });
test('old saves load with no family, and a broken or tampered one is put right', () => {
  const s = old(); delete s.fam; const c = G.migrate(copy(s)); assert.equal(c.fam, null); assert.equal(c.heir, undefined);
  for (const bad of [7, 'x', [], {}, { a: 4 }, { a: [null, 3, { y: 'a' }] }]) { const t = copy(s); t.fam = bad; assert.equal(G.migrate(t).fam, null); }
  const t = copy(s); t.heir = '<img src=x>'; t.fam = { gen: -4, k: 'constructor', x: '__proto__', a: [{ n: '<b>Bo', co: '"><script>', p: 99, logo: 'toString', c: 4, y: 3, w: 5, h: 1, evil: '<i>' }] }; G.migrate(t); assert.doesNotMatch(JSON.stringify([t.fam, t.heir]), /[<>]|evil/); assert.deepEqual([t.fam.gen, t.fam.k, t.fam.a[0].logo, t.fam.a[0].p], [2, 'name', 'star', 0]);
  t.fam.k = 'trait'; t.fam.x = '__proto__'; G.migrate(t); assert.equal(t.fam.x, 'money'); const h = heir('trait'); assert.deepEqual(G.migrate(copy(h)).fam, h.fam);
});
test('a game with no family plays out the same, luck and all', () => {
  const a = ready({ seed: 9, hotels: 6, mgrs: true }), b = copy(a); a.fam = null; delete b.fam; for (let w = 0; w < 120; w++) { for (const s of [a, b]) { if (s.ev) G.resolve(s, 0); s.over = null; G.step(s); } const { fam, ...rest } = a; assert.deepEqual(b, rest, `week ${w}`); }
});
