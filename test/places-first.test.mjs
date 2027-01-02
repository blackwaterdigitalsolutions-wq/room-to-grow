// Place first, fewer things at once (#859, #860, #863, #864): the rules behind what the screens bring up. The screens themselves are in test/ui/places-first.mjs
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync, readdirSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const src = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8'), story = () => G.newGame(7, 'normal', 'starlite', 4, 'story');
test('runway says how many weeks the cash lasts at the pace of the last four weeks', () => {
  const s = story(); assert.ok(Number.isNaN(G.runway(s)), 'nothing to go by before a week is played'); s.co.you.cash = 1e5; s.led = { net: -2e3, tax: 0 };
  s.opsHistory = [-1e3, -3e3, -2e3, -2e3]; assert.equal(G.runway(s), 50); s.opsHistory = [4e3, -1e3]; assert.equal(G.runway(s), Infinity); s.opsHistory = [-2e3]; s.co.you.cash = -5; assert.equal(G.runway(s), 0);
});
test('a new company sees two hotel tabs and none of the far-off places', () => {
  const s = story(), h = G.mine(s)[0], on = ['crew', 'num', 'extras', 'rooms', 'promo', 'hood', 'surge', 'reviews', 'stars', 'regulars', 'auction', 'mark', 'club', 'invest', 'dest'].filter(k => G.shows(s, k, h)); s.cal = []; assert.deepEqual(on.filter(k => k !== 'surge'), []);
  s.week = 2; for (const k of ['crew', 'num', 'promo', 'reviews']) assert.ok(G.shows(s, k, h), k); assert.ok(!G.shows(s, 'rooms', h) && !G.shows(s, 'extras', h)); s.done.push(0); assert.ok(G.shows(s, 'extras', h)); s.done.push(2); assert.ok(G.shows(s, 'rooms', h)); assert.ok(G.shows(s, 'office'), 'a place with no rule of its own is never hidden');
  const t = G.newGame(7, 'normal', 'starlite', 4, 'tycoon'); for (const k in G.SHOW) assert.ok(G.shows(t, k, G.mine(t)[0]), `${k} in Tycoon`);
});
test('a place comes up with the size of the company, and never goes away again', () => {
  const s = story(); s.nw = [[2e6, 0, 0, 0, 0]]; assert.ok(G.stake(s) < 1e6 && G.shows(s, 'auction') && G.shows(s, 'mark'), 'it was worth $2M once'); assert.ok(!G.shows(s, 'club') && !G.shows(s, 'invest')); s.nw.push([9e6, 0, 0, 0, 0]); assert.ok(G.shows(s, 'club') && G.shows(s, 'invest'));
  const own = story(); own.marks[0] = { st: 1, w: 0, in: 0 }; assert.ok(G.shows(own, 'mark'), 'what you already use shows whatever you are worth');
  assert.ok(!G.shows(s, 'dest')); s.dest.on = 1; assert.ok(G.shows(s, 'dest'), 'destinations are not mentioned before they can be built');
});
test('an old save loads and shows what it already uses', () => {
  // a save from before the marks, the sports clubs, the worth history and the company's weekly results were kept
  const s = JSON.parse(JSON.stringify(ready({ week: 200, hotels: 5 }))); s.mode = 'story'; for (const k of ['nw', 'marks', 'opsHistory', 'dest', 'led', 'league']) delete s[k]; delete s.me.art; for (const h of G.mine(s)) for (const k of ['plaque', 'insp', 'surge', 'regs', 'pet']) delete h[k];
  G.hydrate(s); for (const h of G.mine(s)) for (const k in G.SHOW) assert.equal(typeof G.shows(s, k, h), 'boolean', k); assert.ok(G.shows(s, 'rooms', G.mine(s)[0]) && G.shows(s, 'crew', G.mine(s)[0])); G.runway(s); for (const r in G.EXEC) assert.equal(typeof G.execWant(s, r), 'string', r);
});
test('event prices show on a hotel only while there is an event to price', () => {
  const s = ready({ week: 40, hotels: 2 }), h = G.mine(s)[0]; s.mode = 'story'; s.cal = []; h.surge = 0; assert.ok(!G.shows(s, 'surge', h)); s.cal = [{ n: 'Regatta', d: h.d, w: 43, len: 1, up: 1.3 }]; assert.ok(G.shows(s, 'surge', h)); s.cal = []; h.surge = 20; assert.ok(G.shows(s, 'surge', h));
});
test('only the screens read what is worth showing, so no number in the game can move with it', () => {
  for (const f of readdirSync(new URL('../public/js/', import.meta.url)).filter(f => f.endsWith('.js') && !/^(tab-|ui|modes|street3d|inside3d|city-)/.test(f))) assert.doesNotMatch(src(f), /\bshows\(|\bSHOW\b|\bexecWant\(s(?!, r\) =>)/, f);
});
test('a role comes up when its problem does, says the problem, and changes nothing', () => {
  const s = ready({ seed: 5, week: 120, hotels: 2, cash: 3e5, debt: 0, rep: 80 }); for (const h of G.mine(s)) { h.occ = .9; h.cond = 90; h.am = G.T[h.t].am ? Object.keys(G.AM).slice(0, G.T[h.t].am) : []; } s.bids = []; s.notes = []; const was = JSON.stringify(s);
  assert.equal(G.execWant(s, 'cfo'), ''); assert.equal(G.execWant(s, 'cmo'), ''); assert.equal(G.execWant(s, 'cto'), ''); assert.equal(G.execWant(s, 'cdo'), ''); assert.equal(JSON.stringify(s), was);
  s.co.you.debt = G.port(s) * .6; assert.match(G.execWant(s, 'cfo'), /You owe 60% of what your hotels are worth/); for (const h of G.mine(s)) { h.occ = .5; h.cond = 40; } assert.match(G.execWant(s, 'cmo'), /50% of your rooms stood empty/); assert.match(G.execWant(s, 'coo'), /2 hotels are wearing out/);
  assert.deepEqual(Object.keys(G.WANT).sort(), Object.keys(G.EXEC).sort(), 'every role has its problem');
});
test('nothing sets every hotel at once, because that is what the executives are for', () => { assert.doesNotMatch(src('ui.js'), /allmgr|allsurge/); });
test('the guide teaches what you can do and never what is best', () => {
  const t = src('tab-guide.js'), says = [...t.matchAll(/'((?:[A-Z][^'\\]{8,}))'/g)].map(m => m[1]); assert.ok(says.length >= 10, `${says.length} lines`); for (const x of says) { assert.doesNotMatch(x, /\b(best|should|cheaper|lower|higher|raise|cut|refresh|profit|hire|must|need)\b/i, x); assert.ok(/^[\x20-\x7e]*$/.test(x)); }
});
