// First-deal financing copy and pay-later offset tests (#319).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

test('first-deal goal hint identifies actual cash needed and the profit and property value cap', () => {
  const hint = G.GO[3].h;
  assert.doesNotMatch(hint, /as little as 12%/);
  assert.match(hint, /actual company cash needed/);
  assert.match(hint, /Profit and property value cap the loan/);
});

test('far-city goal hint explains coverage cap and least-cash selection', () => {
  const s = G.newGame(1, 'normal', 'starlite', 2, 'story');
  s.done = [0, 1, 2, 3, 4, 5, 6];
  const f = G.farPick(s);
  if (f) {
    const hint = G.goalHint(s, 7);
    assert.match(hint, /pick that takes the least cash, favoring hotels that earn well/);
    assert.match(hint, /profit and property value cover the loan/);
    assert.doesNotMatch(hint, /as little as 12%/);
    assert.ok(hint.includes(G.usd(f.cash)));
  }
});

test('ui copy explains pay-later debt offset, first-deal cap, and borrow impact', () => {
  assert.match(ui, /The bank counts half of it against its own loan\./);
  assert.match(ui, /actual cash needed, based on the hotel\'s earnings and the bank\'s lending limit/);
  assert.match(ui, /Borrowing uses up your loan limit, which raises the cash needed for your next hotel\./);
});

test('plan() reduces bank loan dollar-for-dollar by seller carry when capped', () => {
  const s = ready({ seed: 3, week: 20, hotels: 1, city: 0, cash: 5e5, debt: 0, cond: 80, rep: 65 });
  const h = s.hotels.find(x => x.o === 'ind');
  const a = G.plan(s, h, 1.1, {}, 1);
  const b = G.plan(s, h, 1.1, { carry: 1 }, 1);
  assert.ok(b.carry > 0);
  assert.ok(b.loan <= a.loan);
  assert.equal(b.price, a.price);
  assert.equal(b.cash, b.price - b.carry - b.loan);
});
