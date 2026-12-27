// The five late-game and wording fixes from the Dec 27 play-through: the tax job (#429), the weekly message (#430), late calls (#431) and the big moments (#432).
import { readFileSync } from 'node:fs'; import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs'; import { ready } from './tools/ready.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), quiet = s => Object.assign(s, { ev: null, report: null, fresh: [], feed: [] });
const big = (o = {}) => quiet(ready({ seed: 3, week: 330, hotels: 30, cash: 3e8, mgrs: true, cond: 85, openCities: [...G.CITY.keys()], ...o }));
const choose = (s, t) => { const i = G.evView(s).c.findIndex(c => c[0].startsWith(t)); assert.ok(i >= 0, `${t} in ${G.evView(s).c.map(c => c[0]).join(' / ')}`); G.resolve(s, i); };
const say = (s, ...a) => G.say(s, ...a);
// ---------- the tax job ----------
const boss = (s, k, on = 1) => { s.hq.lv = 2; s.hq.exec.cfo = { r: 'cfo', k, name: 'Ada Finch', face: 1, pay: 2800, mood: 70, on: { tax: on }, lim: 1, used: { w: 1, x: 0 }, log: [], since: 1, lead: 5, loy: 50 }; return s; };
const bill = (s, profit) => { s.week = 104; s.tax.loss = s.tax.free = s.tax.skip = 0; s.bk.cur = { rev: profit }; s.led = { net: 0 }; G.taxWeek(s); };
test('the tax job shows this person\'s own cut and what it saved last quarter', () => {
  const s = boss(ready(), 4.8), j = G.taxJob(s); assert.ok(Math.abs(j.cut - .0144) < 1e-9); assert.ok(Math.abs(j.to - .1956) < 1e-9); assert.equal(j.saved, null, 'no bill yet');
  bill(s, 2.6e6); const k = G.taxJob(s); assert.equal(k.saved, Math.round(2.6e6 * .0144)); assert.equal(k.week, Math.round(k.saved / 13)); assert.equal(s.tax.last + k.saved, 2.6e6 * G.TAX_RATE);
  const off = boss(ready(), 10, 0); assert.equal(G.taxCfoCut(off), 0); assert.equal(G.taxJob(off).cut, .03); bill(off, 2.6e6); assert.equal(off.tax.saved, 0); assert.equal(G.taxJob(ready()), null);
  const old = copy(s); delete old.tax.saved; assert.equal(G.migrate(old).tax.saved, null, 'an old save does not know');
});
// ---------- the weekly message ----------
test('the economy leads the weekly message, and critics and badges come last', () => {
  const s = quiet(ready()); s.ed = s.week; for (const h of G.mine(s)) say(s, `Word is that Perpetua Flint, the hotel critic, will stay at ${h.name} in the next few weeks.`, 'deal', -1);
  say(s, 'New badge: No vacancy.', 'goal'); say(s, 'New badge: Free and clear.', 'goal'); say(s, 'Burst pipe at The Alder.', 'bad'); say(s, 'Callum is adding a rooftop bar at The Alder, $203k.', 'good', 1); say(s, 'A recession has started. Travel is falling fast.', 'bad', 3);
  assert.equal(G.weekSays_(s, s.fresh), 'A recession has started. Travel is falling fast. Burst pipe at The Alder. Callum is adding a rooftop bar at The Alder, $203k. And 2 more.');
  const few = quiet(ready()); few.ed = few.week; for (const h of G.mine(few)) say(few, `Word is that Perpetua Flint, the hotel critic, will stay at ${h.name} in the next few weeks.`, 'deal', -1); say(few, 'New badge: No vacancy.', 'goal');
  assert.equal(G.weekSays_(few, few.fresh), 'The hotel critic will visit 3 of your hotels soon. New badge: No vacancy.');
  assert.match(G.weekNews(s)[0].t, /recession/); assert.equal(G.weekNews(s).length, s.feed.length, 'the report lists every line');
});
test('the real economy lines rank first, whatever else happened', () => {
  const s = big(); s.econ = { k: 2, left: 1, v: .95 }; G.step(s); assert.ok(s.fresh.includes('A recession has started. Travel is falling fast.')); assert.ok(G.weekSays_(s, s.fresh).startsWith('A recession has started.'));
});
test('a very busy week keeps all of its news, and a quiet one does not pile up', () => {
  const s = quiet(ready()); s.ed = 7; say(s, 'A recession has started. Travel is falling fast.', 'bad', 3); for (let i = 0; i < 60; i++) say(s, `Line ${i}.`); assert.ok(s.feed.some(f => /recession/.test(f.t)));
  s.ed = 8; say(s, 'Next week.'); assert.equal(s.feed.length, G.FEEDMAX); for (let i = 0; i < 900; i++) say(s, `More ${i}.`); assert.ok(s.feed.length <= 161);
});
test('executives say what they spent', () => {
  const s = big(); s.hq.lv = 3; const x = { r: 'coo', k: 5, name: 'Callum Reyes', face: 1, pay: 2800, mood: 70, on: { care: 1 }, lim: 3, used: { w: 1, x: 0 }, log: [], since: 1, lead: 5, loy: 50 }; s.hq.exec.coo = x;
  const h = G.mine(s)[0]; h.flaw = { k: 'roof', known: true, due: 1 }; const c = G.flawCost(h); assert.ok(G.cooFix(s, h)); assert.equal(s.hq.now[0], `Callum fixed the roof at ${h.name}, ${G.usd(c)}`); assert.equal(s.hq.sum, c);
});
// ---------- fewer repeats ----------
const own = (s, c) => { for (const h of s.hotels) if (G.cityOf(h) === c) h.o = 'you'; };
test('cities that are ready together send one letter, and the next is a quarter away', () => {
  const s = quiet(ready({ hotels: 3, cash: 5e8, openCities: [0, 1, 2] })); for (const c of [0, 1, 2]) own(s, c); G.lawWeek(s); s.week += 8; G.lawWeek(s); assert.deepEqual(s.ev.x.cs, [0, 1, 2]);
  const v = G.evView(s), d = [0, 1, 2].reduce((a, c) => a + G.lawDeal(s, c), 0), cash = s.co.you.cash; for (const c of [0, 1, 2]) assert.ok(v.b.includes(G.CITY[c].n)); const t = copy(s); choose(t, 'Build a park'); assert.equal(t.co.you.cash, cash - d); for (const c of [0, 1, 2]) assert.equal(t.law[c].free, 1);
  const f = copy(s); choose(f, 'Pay'); for (const c of [0, 1, 2]) assert.equal(f.law[c].calm, f.week + 104); const q = copy(s); choose(q, 'Fight'); for (const c of [0, 1, 2]) assert.ok([260, 104].includes(q.law[c].calm - q.week)); const l = copy(s); choose(l, 'Sell'); for (const c of [0, 1, 2]) assert.equal(l.law[c].till, l.week + 26);
  const n = copy(t); own(n, 3); n.cities.push(3); n.law[3] = { warn: 1, calm: 0, till: 0, n: 0 }; G.lawWeek(n); assert.ok(!n.ev, 'too soon'); n.week += 13; G.lawWeek(n); assert.deepEqual(n.ev.x, { c: 3 }, 'one city writes as before');
});
test('a big company reads about new faults in one line, and only a neglected one calls', () => {
  const s = big(), hs = G.mine(s).slice(0, 5); hs.forEach(h => { h.flaw = { k: 'roof', known: false, due: s.week }; }); G.troubleList(s);
  assert.equal(s.fresh.length, 1); assert.match(s.fresh[0], /found 5 faults: the roof leaks at .+ and 2 more\. Repairs cost \$/); hs.forEach(h => assert.ok(h.flaw.known)); G.troubleList(s); assert.equal(s.fresh.length, 1, 'said once');
  s.week += 16; s.quiet = 0; G.deeper(s); assert.equal(G.evView(s).t, 'Trouble in the building');
  const small = quiet(ready({ hotels: 5 })); G.mine(small)[0].flaw = { k: 'roof', known: false, due: 1 }; G.troubleList(small); assert.deepEqual(small.fresh, []); assert.equal(G.troubleGap(small), 6); G.deeper(small); assert.equal(G.evView(small).t, 'Trouble in the building', 'a small company hears about it as before');
});
test('every late call works, whatever you answer', () => {
  for (const [i, e] of G.BIGEV.entries()) for (let j = 0; j < 4; j++) {
    const s = big(), x = e.w(s); assert.ok(x, e.t); s.ev = { i: G.BIGAT + i, h: x.id, x: x.id ? undefined : x }; const v = G.evView(s); assert.equal(v.t, e.t); assert.ok(!/undefined|NaN/.test(v.b + v.c.map(c => c[0])), v.b); assert.match(v.b + v.c.map(c => c[0]), /^[\x20-\x7e]*$/); if (!v.c[j]) continue;
    G.resolve(s, j); assert.ok(!s.ev); for (let w = 0; w < 10; w++) { G.step(s); s.report = null; if (s.ev) G.resolve(s, 0); } assert.ok(!bad(s), e.t);
  }
  const poor = big({ cash: 0 }); for (const [i, e] of G.BIGEV.entries()) { const x = e.w(poor); poor.ev = { i: G.BIGAT + i, h: x.id, x: x.id ? undefined : x }; for (const [k] of G.evView(poor).c.entries()) assert.equal(G.evOverdraw(poor, k), 0, 'nothing here can overdraw you'); }
});
test('the page loads the late calls after every other call, so old saves keep theirs', () => {
  const dir = new URL('../public/', import.meta.url), files = [...readFileSync(new URL('index.html', dir), 'utf8').matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]).filter(f => /\bEV\.push\(/.test(readFileSync(new URL(f, dir), 'utf8')));
  assert.equal(files.at(-1), 'js/bigco.js'); assert.equal(G.EVI('A new law'), G.BIGAT - 1);
});
test('late calls are for big, old companies only', () => {
  const s = quiet(ready({ week: 400, hotels: 5 })); G.bigWeek(s); assert.ok(!s.ev); const y = big({ week: 200 }); y.big.next = 1; G.bigWeek(y); assert.ok(!y.ev); const b = big(); b.big.next = 1; const seed = b.seed; G.bigWeek(b); assert.ok(b.ev); assert.equal(b.seed, seed, 'their dice are their own'); assert.ok(b.big.next >= b.week + 30);
});
test('no call comes round more than about four times a year in a company of 60 hotels', () => {
  const s = big({ hotels: 64, week: 320, cond: 75 }), seen = {}; let late = 0; assert.ok(G.mine(s).length >= 60); G.mine(s).forEach((h, i) => { if (i % 2) h.flaw = { k: 'roof', known: false, due: s.week + i * 2 }; });
  for (let w = 0; w < 260; w++) { G.step(s); s.report = null; s.co.you.cash = Math.max(s.co.you.cash, 1e8); if (!s.ev) continue; if (s.ev.i >= G.BIGAT) late++; const t = G.EV[s.ev.i].t; (seen[t] ||= []).push(w); G.resolve(s, G.evView(s).c.findIndex(c => !/^(Sell|Sign|Take)/.test(c[0]))); assert.ok(!s.over, t); }
  for (const t in seen) if (t !== 'The board meets') for (const a of seen[t]) assert.ok(seen[t].filter(b => b >= a && b < a + 52).length <= 4, `${t}: ${seen[t]}`);
  assert.ok(late >= 4, `${late} late calls in five years`); assert.ok(!bad(s));
});
// ---------- the big moments ----------
test('a billion gets its page once, and a save that had it already does not', () => {
  const s = quiet(ready()); s.co.you.cash = 1.2e9; G.step(s); assert.equal(s.page.k, 'bil'); G.pageDone(s); s.ev = null; s.report = null; G.step(s); assert.equal(s.page, null);
  const o = quiet(ready()); o.co.you.cash = 1.2e9; delete o.bil; delete o.page; delete o.big; delete o.lawNext; const m = G.migrate(copy(o)); assert.equal(m.bil, m.week); assert.equal(m.page, null); assert.equal(m.lawNext, 0); G.step(m); assert.equal(m.page, null); assert.ok(!bad(m));
});
test('buying out a rival keeps the facts for its page, and a broken page is dropped', () => {
  const s = quiet(ready({ cash: 9e8 })), n = G.mine(s, 'mer').length, debt = s.co.mer.debt; assert.ok(G.takeover(s, 'mer', 2).ok); assert.equal(s.page.k, 'rival'); assert.equal(s.page.o, 'mer'); assert.equal(s.page.n, n); assert.equal(s.page.debt, debt); assert.deepEqual(G.migrate(copy(s)).page, s.page);
  for (const p of [{ k: 'x' }, { k: 'rival', o: 'zed' }, 7, { k: 'rival', o: 'mer', n: 'a' }]) assert.equal(G.migrate({ ...copy(s), page: p }).page, null);
});
