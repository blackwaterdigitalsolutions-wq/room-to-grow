// The lobby pet is only for charm: it changes no numbers and no luck, one for each hotel, and its name can never carry markup.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs';
const copy = x => JSON.parse(JSON.stringify(x)), fresh = (seed = 31) => { const s = G.newGame(seed, 'normal', 'starlite', 2, 'tycoon'); return [s, G.mine(s)[0]]; };
const bare = s => { const c = copy(s); for (const h of c.hotels) delete h.pet; return c; };
test('a game with pets plays out exactly like one without, luck and all', () => {
  const [a] = fresh(), b = copy(a); for (const h of b.hotels) h.pet = { k: 'cat', c: 'black', n: 'Soot' };
  for (let w = 0; w < 120; w++) { for (const s of [a, b]) { if (s.ev) s.ev = null; s.over = null; G.step(s); for (const h of G.mine(s)) { G.petReview(s, h); G.reviews(s, h); } } assert.deepEqual(bare(b), bare(a), `week ${w}`); }
});
test('bringing one in costs nothing and moves nothing', () => { const [s, h] = fresh(), was = copy(s), v = G.value(h), votes = copy(G.votes(s, h)); assert.ok(G.setPet(h, 'dog', 'gold', 'Gus')); assert.deepEqual(bare(s), was); assert.equal(G.value(h), v); assert.deepEqual(G.votes(s, h), votes); assert.ok(G.dropPet(h)); assert.deepEqual(s, was); assert.equal(G.dropPet(h), false); });
test('one for each hotel, and only yours', () => { const [s, h] = fresh(), other = s.hotels.find(x => x.o !== 'you'); G.setPet(h, 'cat', 'gray', 'Ash'); G.setPet(h, 'dog', 'spots', 'Dot'); assert.deepEqual(h.pet, { k: 'dog', c: 'spots', n: 'Dot' }); assert.equal(G.setPet(other, 'cat', 'gray', 'Ash'), false); assert.equal(other.pet, undefined); for (const [k, c] of [['fish', 'gold'], ['cat', 'gold'], ['constructor', 'name'], ['cat', 'toString'], [null, null]]) assert.equal(G.setPet(h, k, c, 'X'), false); assert.equal(h.pet.n, 'Dot'); });
test('a name is plain letters, never too long, and never empty', () => { const [, h] = fresh(); G.setPet(h, 'cat', 'gray', '<img src=x onerror=alert(1)>'); assert.match(h.pet.n, /^[A-Za-z0-9 '.-]{1,14}$/); G.setPet(h, 'cat', 'gray', '  <>  '); assert.equal(h.pet.n, G.petName(h, 'cat')); for (const k in G.PETS) for (const n of G.PETS[k].names) assert.equal(G.cleanPet(n), n); });
test('old saves load without one, and a broken one is mended or dropped', () => {
  const [s, h] = fresh(), i = s.hotels.indexOf(h), load = pet => { const c = copy(s); if (pet !== undefined) c.hotels[i].pet = pet; return G.migrate(c).hotels[i].pet; }; assert.equal(load(undefined), undefined);
  for (const p of [null, 7, 'cat', [], {}, { k: 'cat' }, { k: 'cat', c: 'plaid', n: 'X' }, { k: '__proto__', c: 'x' }]) assert.equal(load(p), undefined, JSON.stringify(p));
  assert.deepEqual(load({ k: 'cat', c: 'calico', n: '<b>Mo</b>', extra: 1 }), { k: 'cat', c: 'calico', n: 'bMob' }); assert.equal(load({ k: 'dog', c: 'gold', n: 5 }).n, G.petName(h, 'dog')); const good = { k: 'dog', c: 'gray', n: 'Old Tom' }; assert.deepEqual(load(good), good);
});
test('guests mention it by name in some weeks, on top of the other reviews, and not while the hotel is closed', () => {
  const [s, h] = fresh(); G.setPet(h, 'cat', 'ginger', 'Biscuit'); let with_ = 0; const said = new Set();
  for (let w = 1; w <= 60; w++) { s.week = w; const all = G.reviews(s, h), mine = all.filter(x => x.pet), p = h.pet; delete h.pet; const plain = G.reviews(s, h); h.pet = p; assert.deepEqual(all.filter(x => !x.pet), plain); assert.ok(mine.length < 2); if (mine[0]) { with_++; said.add(mine[0].t); assert.match(mine[0].t, /Biscuit/); assert.ok(!/@|undefined/.test(mine[0].t + mine[0].by)); assert.equal(G.aboutOf(mine[0].t), ''); } }
  assert.equal(said.size, 5); assert.ok(with_ > 20 && with_ < 40, `${with_}`); h.work = { k: 'upgrade', w: 4 }; assert.equal(G.petIn(h), null); assert.ok(G.reviews(s, h).every(x => !x.pet)); h.work = null; assert.ok(G.petIn(h));
});
