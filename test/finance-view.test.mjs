// Finance dashboard display checks (#329).
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs'; import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

test('Money screen includes Debt and credit summary with key metrics and binding limit', () => {
  assert.match(ui, /<h3>Debt and credit<\/h3>/);
  assert.match(ui, /\['Total debt', usd\(tot\)\]/);
  assert.match(ui, /\['Weekly interest', usd\(wkInt\)\]/);
  assert.match(ui, /\['Can borrow', usd\(can\)\]/);
  assert.match(ui, /Debt vs property value/);
  assert.match(ui, /Profit coverage is your tighter limit/);
  assert.match(ui, /Property value is your tighter limit/);
  assert.match(ui, /\$\{financeHtml\(\)\}/);
});

test('finance driver numbers match engine formulas for a ready company', () => {
  const s = ready({ seed: 3, week: 80, hotels: 3, city: 0, cash: 2e6, debt: 5e5, cond: 80, rep: 65 });
  const b = G.bankOf(s), r = G.rateOf(s), v = G.port(s), can = G.room(s);
  const n = G.mine(s).reduce((x, h) => x + G.noi(h), 0) + G.fees(s) * 52;
  const ltvCap = Math.max(0, Math.round(v * b.ltv));
  const covCap = Math.max(0, Math.round(n / (b.cover * (r + .026))));
  assert.ok(Number.isFinite(ltvCap) && ltvCap >= 0);
  assert.ok(Number.isFinite(covCap) && covCap >= 0);
  assert.equal(can, Math.max(0, Math.min(ltvCap, covCap) - s.co.you.debt - G.owed(s)));
});
