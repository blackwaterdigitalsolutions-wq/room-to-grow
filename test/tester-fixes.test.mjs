// Regression tests for tester issues #522, #523, #531, #532, #534.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
test('Marketing step goal points to Run > Marketing and states there is no cash reward (#532)', () => {
  const g = G.GO[G.STEPGOALS[0]];
  assert.match(g.h, /Run/);
  assert.match(g.h, /Marketing/);
  assert.match(g.h, /No cash reward/);
});
test('Staff tab lifts do not suggest refreshing rooms while a refresh is already running (#522)', () => {
  const s = ready({ seed: 3, week: 20, hotels: 1, cash: 5e5, debt: 1e5, cond: 50, rep: 50 });
  const h = G.mine(s)[0];
  assert.ok(G.lifts(s, h, 'clean').some(x => x.n === 'Refresh the rooms'));
  h.work = { k: 'refresh', w: 2, paid: 1e5, counted: 1 };
  assert.ok(!G.lifts(s, h, 'clean').some(x => x.n === 'Refresh the rooms'));
});
test('UI copy avoids Opens in chapter, Harbor Herald nowrap overlap, autofocus headings, and text-selection glitches (#522, #523, #534)', () => {
  for (const f of ['public/js/ui.js', 'public/js/tab-destinations.js']) {
    assert.doesNotMatch(readFileSync(f, 'utf8'), /[Oo]pens in chapter/);
  }
  const css = readFileSync('public/style.css', 'utf8');
  assert.match(css, /touch-action:\s*manipulation/);
  assert.match(css, /user-select:\s*none/);
  assert.match(css, /env\(safe-area-inset-top/);
  assert.match(css, /flex-wrap:\s*wrap/);
  const ui = readFileSync('public/js/ui.js', 'utf8');
  assert.match(ui, /Loans against hotels you already own use up the same limit/);
  assert.match(ui, /Bank loan for this hotel:/);
  assert.match(ui, /Not open yet/);
  assert.doesNotMatch(ui, /id="dlgt"[^>]*autofocus/);
  assert.match(ui, /data-a="rate" data-v="5"/);
  assert.match(ui, /data-a="rate" data-v="-5"/);
});
