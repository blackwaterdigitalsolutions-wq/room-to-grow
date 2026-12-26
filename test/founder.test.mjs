import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G } from './load.mjs';
const copy = o => JSON.parse(JSON.stringify(o));
test('typed names lose markup, control characters and extra length, and cleaning twice changes nothing', () => {
  assert.equal(G.tidy('  <img src=x onerror="alert(1)">Nora  ', 24), 'img src=x onerror=alert('); assert.equal(G.tidy('Smith & Co', 20), 'Smith and Co'); assert.equal(G.tidy("Nora O'Brien", 24), "Nora O'Brien"); assert.equal(G.tidy('a\u202eb\nc', 24), 'abc');
  for (const t of ['&&&&&&&&&&', '<<b>>', 'x'.repeat(99), null, 7, {}]) { const a = G.tidy(t, 20); assert.ok([...a].length <= 20); assert.equal(G.tidy(a, 20), a); assert.ok(!/[<>"&`]/.test(a)); }
});
test('older saves get a default founder and still read as You', () => {
  const o = copy(G.newGame(5)); delete o.founder; const s = G.migrate(o); assert.deepEqual(s.founder, { n: '', co: '', p: 0, logo: 'star', c: 'red', set: 0 }); assert.equal(G.richList(s).find(x => x.you).n, 'You'); assert.equal(G.coName(s), 'You');
});
test('a broken or hostile founder in a save code falls back to safe values', () => {
  for (const f of [null, 'x', [], { p: 99, logo: 'constructor', c: '__proto__', n: '<b>', co: 5 }, { p: 1.5, logo: {}, c: ['red'] }]) { const s = G.migrate({ ...copy(G.newGame(5)), founder: f }); assert.equal(s.founder.p, 0); assert.equal(s.founder.logo, 'star'); assert.equal(s.founder.c, 'red'); assert.ok(!/[<>]/.test(s.founder.n + s.founder.co)); }
});
test('your name and company show on the rich list and survive a reload, and nothing about the game changes', () => {
  const a = G.newGame(9), b = G.newGame(9); G.setFounder(a, { n: 'Nora Marsh', co: 'Harborline', p: 3, logo: 'key', c: 'teal' }); const you = G.richList(a).find(x => x.you); assert.equal(you.n, 'Nora Marsh'); assert.match(you.w, /Harborline/);
  for (let i = 0; i < 30; i++) for (const s of [a, b]) { if (s.ev) G.resolve(s, 0); G.step(s); } assert.equal(G.stake(a), G.stake(b)); assert.equal(a.seed, b.seed); assert.deepEqual(G.migrate(copy(a)).founder, a.founder);
});
test('every logo and color on offer can be drawn, reads on a sign, and matches no rival', async () => {
  const { readFileSync } = await import('node:fs'), { runInNewContext } = await import('node:vm'), read = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8');
  const { LOGOS, COLORS, LOGO, TINT, OWN, MARKS } = runInNewContext(read('founder.js') + read('art.js').split('const coMark')[0] + ';({ LOGOS, COLORS, LOGO, TINT, OWN, MARKS })', { performance });
  const lum = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(c => c <= .04045 ? c / 12.92 : ((c + .055) / 1.055) ** 2.4).reduce((a, c, i) => a + c * [.2126, .7152, .0722][i], 0), ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + .05) / (y + .05); };
  assert.equal(Object.keys(LOGOS).join(), Object.keys(LOGO).join()); assert.equal(Object.keys(COLORS).join(), Object.keys(TINT).join()); assert.equal(new Set(Object.values(LOGO)).size, Object.keys(LOGO).length);
  for (const k in TINT) { assert.ok(ratio(TINT[k][0], '#ffffff') >= 4.5, k + ' under white'); assert.ok(ratio(TINT[k][1], '#ffd34d') >= 4.5, k + ' on gold'); for (const o in OWN) if (o !== 'you') assert.notEqual(TINT[k][0], OWN[o]); }
  for (const k in LOGO) { assert.match(LOGO[k], /^M[-\d.\sMLHVCQSATZmlhvcqsatz]+z$/, k); for (const o in MARKS) if (o !== 'you') assert.notEqual(LOGO[k], MARKS[o]); }
  for (const logo of Object.keys(LOGOS)) for (const c of Object.keys(COLORS)) { const s = G.newGame(5); G.setFounder(s, { logo, c }); const f = G.migrate(copy(s)).founder; assert.deepEqual([f.logo, f.c], [logo, c]); }
});
