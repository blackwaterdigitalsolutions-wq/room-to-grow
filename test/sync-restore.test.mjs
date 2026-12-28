import test from 'node:test'; import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// The UI keeps these helpers in its closure. Exercise the actual rules, migration,
// validation and restore code in Node with the same ordered rule scripts as the page.
const read = f => readFileSync(new URL('../public/' + f, import.meta.url), 'utf8');
const html = read('index.html'), scripts = [...html.matchAll(/<script src="(js\/[^"]+)"/g)].map(m => m[1]);
// The first art script marks the UI boundary; include new rule scripts above it.
const rules = scripts.slice(scripts.indexOf('js/engine.js'), scripts.indexOf('js/art.js')).map(read).join('\n');
const ui = read('js/ui.js'), validation = ui.slice(ui.indexOf('  const clean ='), ui.indexOf('  let loaded')), done = ui.match(/  const done = .*?;\n/)[0], apply = ui.slice(ui.indexOf('  function applySync(data)'), ui.indexOf('  // the synced games replace'));
function fixture(challenge = false) {
  const stored = new Map(), SLOTS = [1, 2, 3], slotKey = n => 'roomtogrow' + n;
  let failure = null, active = null;
  const localStorage = {
    getItem: k => stored.get(k) ?? null,
    setItem(k, v) { if (failure && failure(k, v)) throw Error('storage full'); stored.set(k, v); },
    removeItem(k) { if (failure && failure(k, null)) throw Error('storage full'); stored.delete(k); },
  };
  const enter = (s, n) => { active = { s, n }; };
  const code = new Function('SLOTS', 'slotKey', 'localStorage', 'enter', 'challenge', rules + '\n' + validation + done + apply + '\nreturn { newGame, applySync };')(SLOTS, slotKey, localStorage, enter, challenge);
  const game = week => { const s = code.newGame(week); s.week = week; return s; };
  for (const n of SLOTS) stored.set(slotKey(n), JSON.stringify(game(10 + n)));
  stored.set('rtg-sync-hold', '1'); stored.set('rtg-sync-base', '42');
  return { game, apply: code.applySync, stored, get active() { return active; }, fail: f => { failure = f; }, weeks: () => SLOTS.map(n => JSON.parse(stored.get(slotKey(n)) || 'null')?.week ?? null) };
}
const pack = (slots, slot = 1) => ({ slots, slot });

test('missing, unexpected, malformed, falsy or future slots cannot replace any local save', () => {
  const f = fixture(), old = [...f.stored], newer = f.game(21);
  for (const slots of [
    { 1: newer, 2: { week: 55, seed: 1 } },
    { 1: newer, 2: null }, { 1: newer, 2: null, 4: null },
    { 1: newer, 2: { week: 55, seed: 1 }, 3: null },
    { 1: newer, 2: false, 3: null }, { 1: newer, 2: 0, 3: null },
    { 1: newer, 2: '', 3: null }, { 1: newer, 2: { ...newer, v: 999 }, 3: null },
    { 1: null, 2: { week: 55, seed: 1 }, 3: null },
    { 1: null, 2: null, 3: null }, [newer, null, null],
  ]) {
    assert.equal(f.apply(pack(slots)), false);
    assert.deepEqual([...f.stored], old);
    assert.equal(f.active, null);
  }
});

test('valid restore replaces all three slots, accepts old and finished games, and honors explicit null', () => {
  const f = fixture(), older = f.game(21), finished = f.game(30);
  older.v = 1; older.hotels = older.hotels.filter(h => h.d < 3);
  finished.over = 'bust'; for (const h of finished.hotels) if (h.o === 'you') h.o = 'ind';
  assert.equal(f.apply(pack({ 1: older, 2: null, 3: finished }, 3)), true);
  assert.deepEqual(f.weeks(), [21, null, 30]);
  assert.equal(f.active.n, 3);
  assert.equal(f.active.s.over, 'bust');
  assert.equal(JSON.parse(f.stored.get('roomtogrow1')).v, 2);
  assert.equal(f.stored.has('rtg-sync-hold'), false);
  assert.equal(f.stored.get('rtg-sync-base'), '42', 'UI acknowledges only after success');
});

test('a write or hold removal failure rolls back all prior changes and leaves the active game alone', () => {
  for (const badKey of ['roomtogrow2', 'rtg-sync-hold']) {
    const f = fixture(), old = Object.fromEntries(f.stored), newer = f.game(21), other = f.game(22);
    let failed = false;
    f.fail(k => k === badKey && !failed && (failed = true));
    assert.equal(f.apply(pack({ 1: newer, 2: other, 3: null })), false);
    assert.ok(failed);
    assert.deepEqual(Object.fromEntries(f.stored), old);
    assert.equal(f.active, null);
  }
});

test('a challenge rejects even a valid incoming sync without touching any personal slot', () => {
  const f = fixture(true), old = [...f.stored];
  assert.equal(f.apply(pack({ 1: f.game(25), 2: f.game(26), 3: null }, 2)), false);
  assert.deepEqual([...f.stored], old); assert.equal(f.active, null);
});

// #556
test('a restore keeps a plain & in game text, and still strips markup and character codes', () => {
  const f = fixture(), s = f.game(21), say = t => ({ w: 20, t, k: '' });
  s.feed = [say('Hosted Timber & Craft Assoc. for $102k'), say('<b onclick="x">hi</b> &lt;img&gt; &#60;i &LT;')];
  assert.equal(f.apply(pack({ 1: s, 2: null, 3: null })), true);
  const got = JSON.parse(f.stored.get('roomtogrow1')).feed.map(x => x.t);
  assert.ok(got.includes('Hosted Timber & Craft Assoc. for $102k')); assert.ok(got.every(t => !/[<>"]|&[#a-z]/i.test(t)));
});

test('unreadable personal cash in a synced game changes nothing here', () => {
  const f = fixture(), old = [...f.stored], s = f.game(21); s.me.cash = null;
  assert.equal(f.apply(pack({ 1: s, 2: null, 3: null })), false); assert.deepEqual([...f.stored], old);
});
