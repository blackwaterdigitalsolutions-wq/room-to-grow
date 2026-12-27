import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('lender shows total debt ceiling separately from remaining capacity, even on hold', () => {
  const s = ready({ week: 40, hotels: 2 });
  const TABS = {}, src = readFileSync(new URL('../public/js/tab-banks.js', import.meta.url), 'utf8');
  const goodyear = Number(readFileSync(new URL('../public/js/banks.js', import.meta.url), 'utf8').match(/const GOODYEAR = ([.\d]+)/)[1]);
  new Function(...Object.keys(G), 'TABS', 'GOODYEAR', src)(...Object.values(G), TABS, goodyear);
  const tab = TABS.banks({ S:s, usd:G.usd, pc:x=>String(x), wks:String, face:()=>'', btn:()=>'', sfx:{} });
  s.hold = s.week + 8;
  const before = JSON.stringify(s), terms = G.bankTerms(s,s.bank.k);
  assert.ok(terms.most > 0);
  assert.equal(terms.more, 0);
  const html = tab.html();
  assert.ok(html.includes('<dt>Total loan ceiling</dt><dd>'+G.usd(terms.most)+'</dd>'));
  assert.ok(html.includes('<dt>Additional borrowing now</dt><dd>$0</dd>'));
  assert.equal(JSON.stringify(s), before);
});
