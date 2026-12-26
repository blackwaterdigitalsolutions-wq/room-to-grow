import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), mid = ready({ seed: 7922, week: 120, hotels: 3, city: 0, cash: 5e6, debt: 0, cond: 80, rep: 65 }), go = s => { s.ev = null; s.over = null; s.report = null; G.step(s); };
const best = t => ({ t, cond: 95, flaw: 0, staff: 2, gm: 9, desk: 6, house: 6, am: 6, plus: 1, look: 1, worth: 1.2 }), poor = t => ({ t, cond: 35, flaw: 1, staff: 0, gm: 0, desk: 0, house: 0, am: 0, plus: 0, look: 0, worth: .6 });
test('the report explains every point: the lines add up to the parts, and the parts to the score', () => {
  let n = 0; for (const t of [1, 2, 3]) for (const cond of [20, 62, 95]) for (const staff of [0, 1, 2]) for (const gm of [0, 3.3, 8]) for (const am of [0, 2, 6]) for (const worth of [.6, .9, 1.3]) {
    const f = { ...best(t), cond, staff, gm, am, worth, flaw: +(cond < 50), desk: gm, house: 0, look: gm / 8, plus: +(am > 2) }, r = G.critReport(f); n++; assert.equal(r.parts.reduce((a, p) => a + p.of, 0), 100); assert.equal(r.sum, r.parts.flatMap(p => p.lines).reduce((a, l) => a + l.got, 0)); assert.equal(r.n, G.starsOf(r.sum));
    for (const p of r.parts) for (const l of p.lines) { assert.ok(Number.isInteger(l.got) && l.got >= 0 && l.got <= l.of); assert.ok(l.say.length > 8 && !/undefined|NaN|[^\x20-\x7e]/.test(l.say), l.say); }
  } assert.equal(n, 729);
});
test('a motel is judged as a motel: a great one earns five, and the same place would not as a grand hotel', () => {
  const f = { ...best(1), am: 1, staff: 1, gm: 5, look: 0, plus: 0, desk: 5, house: 5 }; assert.equal(G.critReport(f).n, 5); assert.ok(G.critReport({ ...f, t: 3 }).n < 5); for (const t of [1, 2, 3]) { assert.equal(G.critReport(best(t)).n, 5); assert.equal(G.critReport(best(t)).sum, 100); assert.equal(G.critReport(poor(t)).n, 1); }
});
test('nobody comes in the first half year, a rumor comes first, and then it is about once a year', () => {
  const s = G.newGame(5), seen = []; let said = 0; for (let i = 0; i < 230; i++) { s.co.you.cash = 1e6; go(s); const h = G.mine(s)[0]; if (s.fresh.some(t => /hotel critic, will stay/.test(t))) said = s.week; if (h.plaque && h.plaque.w !== (seen.at(-1) || [0])[0]) { seen.push([h.plaque.w, said]); assert.ok(h.plaque.w - said >= 1 && h.plaque.w - said <= 8, `rumor in ${said}, visit in ${h.plaque.w}`); } }
  assert.ok(seen[0][0] >= G.FIRSTVISIT); assert.ok(seen.length >= 3 && seen.length <= 5, String(seen)); for (let i = 1; i < seen.length; i++) assert.ok(seen[i][0] - seen[i - 1][0] >= 44);
});
test('stars sit beside reputation, move what guests pay, and can be lost', () => {
  const s = copy(mid), h = G.mine(s)[0]; delete h.plaque; const base = G.fair(h), rep = h.rep; h.plaque = { n: 3 }; assert.equal(G.fair(h), base); h.plaque.n = 5; assert.ok(G.fair(h) > base * 1.03); assert.ok(G.starGain(s, h, 5) > 0 && G.starGain(s, h, 1) < 0); assert.equal(h.plaque.n, 5); h.plaque.n = 1; assert.ok(G.fair(h) < base);
  Object.assign(h, { cond: 95, staff: 2, rate: Math.round(base * .8), work: null, flaw: null, am: ['bfast', 'gym', 'pool'], gm: { k: 9, t: 'loyal', name: 'A B', face: 1, pay: 1, mood: 80 } }); delete h.plaque; G.critVisit(s, h); const n = h.plaque.n; assert.ok(n >= 4); assert.equal(h.plaque.was, 0);
  Object.assign(h, { cond: 40, staff: 0, gm: null }); s.fresh = []; G.critVisit(s, h); assert.ok(h.plaque.n < n); assert.equal(h.plaque.was, n); assert.match(s.fresh[0], /lost/); assert.equal(h.rep, rep);
});
test('looking changes nothing, a visit rolls only its own dice, and only your hotels have stars', () => {
  const s = copy(mid), h = G.mine(s)[0], was = JSON.stringify(s); G.critNow(s, h); G.starGain(s, h, 4); G.freshReport(s, h); assert.equal(JSON.stringify(s), was); const dice = s.seed; G.critVisit(s, h); G.starsWeek(s); assert.equal(s.seed, dice);
  assert.ok(h.plaque); h.o = 'ind'; const f = G.fair(h); h.plaque.n = 1; assert.equal(G.fair(h), f); G.starsWeek(s); assert.equal(h.plaque, undefined); assert.equal(h.insp, undefined);
});
test('nobody reviews a building site', () => { const s = copy(mid), h = G.mine(s)[0]; h.work = { k: 'wing', a: 20, w: 9 }; h.insp = { at: s.week, said: 1 }; const p = JSON.stringify(h.plaque); G.starsWeek(s); assert.equal(JSON.stringify(h.plaque), p); assert.ok(h.insp.at > s.week + 9 && !h.insp.said); });
test('older saves start with no stars, get their first visit later, and nonsense is dropped', () => {
  const s = copy(mid); delete s.crit; for (const h of s.hotels) { delete h.plaque; delete h.insp; } const m = G.migrate(copy(s)); assert.ok(Number.isInteger(m.crit.seed)); assert.ok(G.mine(m).every(h => !h.plaque)); assert.equal(G.stake(m), G.stake(s)); for (let i = 0; i < 60; i++) go(m); assert.ok(G.mine(m).some(h => h.plaque));
  const t = copy(m), h = G.mine(t).find(h => h.plaque); assert.deepEqual(G.mine(G.migrate(copy(t))).find(x => x.id === h.id).plaque, h.plaque); for (const bad of [5, { n: 9 }, { ...h.plaque, f: null }, { ...h.plaque, w: 1e9 }, { ...h.plaque, f: { ...h.plaque.f, t: '<b>' } }]) { const c = copy(t); G.mine(c).find(x => x.id === h.id).plaque = bad; assert.equal(G.mine(G.migrate(c)).find(x => x.id === h.id).plaque, undefined); }
});
test('players who never think about the critic come out about even', () => { let sum = 0, n = 0; for (let i = 0; i < 6; i++) for (const b of ['steady', 'person']) for (const h of G.mine(run(b, i * 7919 + 3, 'normal', 'starlite', 170).s)) if (h.plaque) { sum += G.STARPAY[h.plaque.n]; n++; } assert.ok(n > 20 && Math.abs(sum / n) < .012, String(sum / n)); });
test('the paper prints a rating', () => { const s = G.newGame(3), f = t => G.story(s, { w: 1, e: 1, t, k: '' }); assert.equal(f('The critic gave Starlite 4 official stars.').head, '4 official stars for Starlite'); assert.equal(f('The critic gave Starlite 1 official star.').head, '1 official star for Starlite'); assert.equal(f('Starlite lost an official star and is down to 2.').head, 'Starlite loses a star'); });
