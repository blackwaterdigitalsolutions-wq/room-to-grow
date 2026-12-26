import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs'; import { run } from './tools/bots.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), print = (s, t, k = '') => G.story(s, { w: 1, e: 1, t, k });
test('every story comes from a line in that week\'s news, and every week has a paper that reads properly', () => {
  const heads = new Set(); let papers = 0; for (const k of ['full', 'everything']) for (let i = 0; i < 5; i++) run(k, i * 7919 + 3, 'normal', ['starlite', 'mess', 'snow'][i % 3], 200, s => {
    const e = G.edition(s), from = s.feed.filter(f => f.e === s.ed).map(f => G.story(s, f)).filter(Boolean).map(x => x.head); papers++; for (const x of [e.lead, ...e.more]) { assert.doesNotMatch(x.head + x.sub, /undefined|NaN|\b[Yy]ou\b|\b[Yy]our\b/, x.head + ' / ' + x.sub); assert.ok(x.sub.length > 3 && !/^[ .]/.test(x.sub)); if (x.size) assert.ok(from.includes(x.head)); heads.add(x.head); } assert.ok(e.more.length <= 4); if (from.length) assert.ok(e.lead.size > 0);
    assert.ok(G.tape(s).every(r => r.n && r.p > 0 && Number.isFinite(r.c))); }); assert.ok(papers > 1000 && heads.size > 150, String(heads.size));
});
test('the biggest story leads, and private business stays out of the paper', () => {
  const s = G.newGame(3), h = s.hotels.find(h => h.o === 'ind'); G.setFounder(s, { co: 'Harborline', n: 'Nora Marsh' }); s.ed = 5; s.feed = [['Bank rates went up half a point.'], [`You bought ${h.name} for $1.20M.`, 'good'], ['Your shares paid $800 in dividends.', 'good'], ['Goal reached: Pay yourself.', 'goal'], ['A recession has started. Travel is falling fast.', 'bad']].map(([t, k = '']) => ({ w: 5, e: 5, t, k })); s.feed.push({ w: 4, e: 4, t: 'You bought out Meridian. All 5 of their hotels are yours.', k: 'good' });
  const e = G.edition(s); assert.equal(e.lead.head, 'Recession begins'); assert.deepEqual(e.more.map(x => x.head), [`Harborline buys ${h.name}`, 'Bank rates go up half a point']); assert.equal(e.more[0].sub, `${h.rooms} rooms on ${G.D[h.d].name}, for $1.20M.`); assert.equal(e.more[0].id, h.id);
});
test('odd lines read well', () => {
  const s = G.newGame(3); assert.equal(print(s, 'You sold Tide Vase for $40k.').sub, 'The price was $40k.'); assert.equal(print(s, 'You sold the building for $1.20M and stayed on as a tenant.').sub, 'The price was $1.20M.'); assert.equal(print(s, 'You bought the old pickup.'), null); assert.equal(print(s, 'Jazz Weekend started on Waterfront.', 'good').on, 2); assert.equal(print(s, 'Jazz Weekend started on the waterfront.', 'good').on, 2); assert.equal(print(s, 'Book Fair started downtown.', 'good').head, 'Book Fair opens downtown'); for (let i = 0; i < G.D.length; i++) { assert.equal(print(s, `Book Fair started ${G.onSt(i)}.`, 'good').on, i); assert.match(print(s, `Crownline is building The Heron ${G.onSt(i)}.`).head, /^Crownline breaks ground \w/); } assert.equal(print(s, 'Roadworks started on Downtown.', 'bad').head, 'Roadworks on Downtown'); assert.equal(print(s, 'The Gulls finished 19 and 8. They are champions, and the prize is $1.00M.').head, 'Gulls win the title');
  s.me.gifts = ['0library']; assert.equal(print(s, 'The Innkeeper Library opened in Port Avalon.', 'good').gift, 'library');
});
test('a week lands in one paper, and older saves get one', () => {
  const s = G.newGame(7); for (let i = 0; i < 30; i++) { s.ev = null; G.step(s); assert.equal(s.ed, s.week); assert.ok(s.feed.filter(f => f.w >= s.week).every(f => f.e === s.ed)); }
  const o = copy(s); delete o.ed; o.feed.forEach(f => delete f.e); const m = G.migrate(o); assert.equal(m.ed, m.week); assert.ok(G.edition(m).lead.head);
});
