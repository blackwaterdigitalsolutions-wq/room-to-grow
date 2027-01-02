// Brand card shows only its own franchise receipts; the family line sums every brand.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errors = [];
for (const [colorScheme, mixed] of [['light', false], ['dark', true]]) {
  const s = ready({ hotels: mixed ? 2 : 1, rep: 75 });
  s.founder = { n: 'Ada Bell', co: 'Harbor', p: 0, logo: 'bell', c: 'teal', set: 1 };
  s.brand = { n: 'Harbor Inn', str: 60, avg: 500, camp: 0 };
  G.launchBrandTier(s, 'budget');
  const [a, c] = s.hotels.filter(h => h.o === 'ind');
  a.flag = { since: s.week, k: 'budget' }; a.rev = 1e4;
  if (mixed) { c.flag = { since: s.week }; c.rev = 1e4; }
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, colorScheme, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(10000); p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(state => localStorage.setItem('roomtogrow1', state), JSON.stringify(s));
  await p.goto(URL_); await p.click('[data-a=play]'); await p.click('#goto');
  await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=team]');
  const figs = p.locator('#body .figs').first();
  const read = label => figs.locator('div').filter({ has: p.locator('span', { hasText: label }) }).locator('b').innerText();
  assert.equal(await read('Franchises'), mixed ? '1' : '0');
  assert.equal(await read('Fees last week'), mixed ? '$900' : '$0');
  assert.match(await p.locator('#body p').filter({ hasText: 'All brands together:' }).innerText(), mixed ? /2 of 2 franchise hotels\. \$1,600 in fees last week\./ : /1 of 1 franchise hotels\. \$700 in fees last week\./);
  assert.match(await p.locator('.br-card.open').innerText(), /1 franchise paid \$700 last week/);
  assert.ok(await p.evaluate(() => { const e = document.getElementById('body'); return e.scrollWidth <= e.clientWidth + 1; }));
  await p.close();
}
await b.close(); assert.deepEqual(errors, []); console.log('Primary and family franchise figures reconcile on a phone.');
