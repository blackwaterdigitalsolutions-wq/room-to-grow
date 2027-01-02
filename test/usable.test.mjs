// Screens you can use (#736, #742, #839): what a goal counts, what the paper leaves out, and where open talks stand. The pages themselves are checked in test/ui/usable.mjs
import test from 'node:test'; import assert from 'node:assert/strict';
import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const own = s => s.hotels.filter(h => h.o === 'you');
test('every goal says what it counts, and a yes or no goal has no bar (#736)', () => {
  const games = [ready({ week: 1, hotels: 1, cond: 44, rep: 50 }), ready({ week: 60, hotels: 2, cash: 4e5, debt: 2e5 }), ready({ week: 300, hotels: 8, away: 2, cash: 4e7, debt: 3e6, mgrs: true }), G.newGame(5, 'normal', 'starlite', 4, 'story')];
  for (const s of games) for (let i = 0; i < G.GO.length; i++) {
    const m = G.goalMeasure(s, i); assert.match(m.t, /[a-z]{2}/, `goal ${i} needs words: ${m.t}`); assert.doesNotMatch(m.t, /undefined|NaN|^\d+%/, `goal ${i}: ${m.t}`);
    assert.ok(m.x === null || m.x >= 0 && m.x <= 1, `goal ${i}: ${m.x}`);
  }
  const s = games[0]; assert.equal(G.goalMeasure(s, 0).t, 'Condition 44 of 85'); assert.equal(G.goalMeasure(s, 1).t, 'Reputation 50 of 65');
  const move = ready({ week: 120, hotels: 4, cash: 3e6 }); move.hq.lv = 1; move.hq.w = 6; const m = G.goalMeasure(move, 20); assert.deepEqual(m, { t: 'Moving in, 6 weeks left', x: null }); // it said "99% done" for weeks
});
test('open talks say how much patience is left and what they want (#839)', () => {
  const s = ready({ seed: 31501, week: 30, hotels: 2, cash: 6e6, debt: 2e5 }), [x, y] = s.hotels.filter(h => h.o === 'ind' && !h.cool && G.cityOf(h) === 0); x.work = y.work = null;
  assert.equal(G.talkView(s, x), null); assert.ok(G.talkOpen(s, x)); G.talkOffer(s, .8, {}, 0); G.talkOpen(s, y); assert.equal(s.talks.length, 1, 'the first talk is parked');
  const t = s.talks[0], v = G.talkView(s, x); assert.equal(v.pat, t.pat); assert.ok(v.pat < 4 && v.pat > 0); assert.deepEqual(v.bids, [80]); assert.ok(v.want > 80 && Number.isInteger(v.want)); assert.equal(G.talkView(s, y).pat, 4); assert.equal(G.talkView(s, own(s)[0]), null);
});
const feed = (s, rows) => { s.ed = s.week; s.feed = rows.map(([ago, t, k = '']) => ({ w: s.ed - ago, e: s.ed - ago, t, k })); return G.edition(s); };
test('the Herald drops a story that ran already, and a line that adds nothing (#742)', () => {
  const s = ready({ week: 200, hotels: 3 }), lot = 'The auction house has Three Umbrellas up for sale.'; s.auc = null;
  let e = feed(s, [[0, lot]]); assert.equal(e.lead.head, 'Three Umbrellas goes to auction'); assert.equal(e.lead.sub, '');
  e = feed(s, [[0, lot], [1, lot]]); assert.doesNotMatch([e.lead, ...e.more].map(x => x.head).join(), /Three Umbrellas/, 'old news');
  e = feed(s, [[0, lot], [20, lot]]); assert.match(e.lead.head, /Three Umbrellas/, 'it can run again later');
  e = feed(s, [[0, 'A recession has started. Travel is falling fast.', 'bad'], [3, 'A recession has started. Travel is falling fast.', 'bad']]); assert.equal(e.lead.head, 'Recession begins', 'big news always runs');
  for (const t of ['The council in Port Avalon said no to a hotel tax.', 'The Gulls finished 12 and 15.', 'Harbor Arms dropped the Starlite flag.']) { const x = G.story(s, { w: 1, e: 1, t, k: '' }); assert.ok(x.head); assert.equal(x.sub, '', t); }
  // two street events in one paper, and one the week after: the same sentence with another number runs once
  const rows = [[0, 'Book Fair started downtown.', 'good'], [0, 'Jazz Weekend started on the waterfront.', 'good']]; e = feed(s, rows); const subs = [e.lead, ...e.more].map(x => x.sub); assert.equal(subs.filter(Boolean).length, 1, subs.join(' | '));
  e = feed(s, [rows[0], [2, 'Food Week started on the waterfront.', 'good']]); assert.equal(e.lead.sub, '');
});
test('a company with no name still reads as one in the Herald (#742)', () => {
  const s = ready({ week: 40, hotels: 2 }); Object.assign(s.founder, { n: '', co: '' });
  const x = G.story(s, { w: 1, e: 1, t: 'The council in Port Avalon said yes to a hotel tax. It starts now.', k: '' }); assert.match(x.sub, /^The rule runs for two years\. The owner of .+ must follow it too\.$/);
});
test('a year of papers does not say the same thing every week (#742)', () => {
  const s = G.newGame(31511, 'normal', 'mess', 4, 'story'), subs = {}; let n = 0; s.co.you.cash = 5e6;
  for (let w = 0; w < 104; w++) { s.ev = s.report = s.over = null; G.step(s); const e = G.edition(s); n++; for (const x of [e.lead, ...e.more]) { assert.ok(x.head); if (x.sub) { const k = x.sub.replace(/\$?[\d,.]+[kM%]?/g, '#'); subs[k] = (subs[k] || 0) + 1; } } }
  const [t, most] = Object.entries(subs).sort((a, b) => b[1] - a[1])[0]; assert.ok(most <= n * .15, `"${t}" ran ${most} times in ${n} papers`); assert.ok(!Object.keys(subs).some(t => /Bidding is open|buyer is private|come back this year|not amused/.test(t)));
});
