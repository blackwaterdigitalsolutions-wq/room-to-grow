// Starting cash in Tycoon: tight, usual, comfortable or rich. Story and older saves are always usual.
import test from 'node:test'; import assert from 'node:assert/strict'; import { game as G, bad } from './load.mjs';
const copy = o => JSON.parse(JSON.stringify(o)), KEYS = ['tight', 'usual', 'comfortable', 'rich'];
const start = (funds, { level = 'normal', scen = 'starlite', at = 0, mode = 'tycoon' } = {}) => G.newGame(4, level, scen, 2, mode, at, funds);

test('each choice changes the cash you start with and nothing else about the start', () => {
  assert.deepEqual(Object.keys(G.FUNDS), KEYS);
  for (const level of ['easy', 'normal', 'hard']) for (const [scen, at] of [['starlite', 0], ['starlite', 9], ['mess', 0], ['snow', 1]]) {
    const u = start('usual', { level, scen, at });
    let last = 0;
    for (const k of KEYS) {
      const s = start(k, { level, scen, at }), more = Math.round(u.co.you.cash - start('usual', { level }).co.you.cash);
      assert.ok(!bad(s)); assert.equal(s.funds, k);
      assert.equal(s.co.you.cash, start('usual', { level }).co.you.cash * G.FUNDS[k].x + more);
      assert.ok(s.co.you.cash > last); last = s.co.you.cash;
      assert.equal(s.co.you.debt, u.co.you.debt);
      assert.equal(JSON.stringify(s.hotels), JSON.stringify(u.hotels));
      assert.equal(s.seed, u.seed);
      assert.equal(Math.round(s.qtr.nw - G.stake(s)), Math.round(u.qtr.nw - G.stake(u)), 'the first quarter does not count the gift as profit');
      assert.equal(G.startOf(scen, level, 'tycoon', at, k).cash, s.co.you.cash, 'the new game screen shows the real sum');
    }
  }
});

test('Story and classic games keep their set start, whatever is asked for', () => {
  for (const mode of ['story', 'classic']) for (const k of KEYS) assert.equal(JSON.stringify(start(k, { mode })), JSON.stringify(start('usual', { mode })));
});

test('older saves and odd values load as usual, and a choice survives a reload', () => {
  const old = copy(start('usual')); delete old.funds; const cash = old.co.you.cash, m = G.migrate(old);
  assert.equal(m.funds, 'usual'); assert.equal(m.co.you.cash, cash);
  for (const x of ['<b>', 'toString', 5, null, {}]) assert.equal(G.migrate({ ...copy(start('usual')), funds: x }).funds, 'usual');
  for (const k of KEYS) { const s = G.migrate(copy(start(k))); assert.equal(s.funds, k); assert.equal(s.co.you.cash, start(k).co.you.cash); assert.equal(G.legacy(s).funds, k); }
  assert.equal(start('toString').funds, 'usual');
});

test('badges for getting wealthy do not count on rich, and every other badge does', () => {
  const badge = k => G.BADGE.find(b => b[0] === k)[3];
  assert.ok(G.WEALTH.every(k => G.BADGE.some(b => b[0] === k)));
  for (const k of KEYS) {
    const s = start(k); s.co.you.cash = 2e9; s.co.you.debt = 0; s.deals = 3;
    for (const w of ['nodebt', 'rich']) assert.equal(badge(w)(s), k !== 'rich', `${w} on ${k}`);
    for (const scen of ['mess', 'snow']) { s.scen = scen; assert.equal(badge(scen)(s), k !== 'rich', `${scen} on ${k}`); }
    assert.ok(badge('deal')(s));
  }
});
