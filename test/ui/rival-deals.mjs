// A competing takeover is visible on both Rival and Buyouts pages and an accepted bid wins it.
import { yes } from '../tools/yes.mjs'; import assert from 'node:assert/strict'; import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ week: 300, cash: 100e6 }); s.house.on = 1; s.co.mer.cash = 60e6; s.co.mer.debt = 0; s.co.cro.debt = 1e6;
s.rivalDeals.pending = { buyer: 'mer', target: 'cro', pct: 1.25, at: 306 }; s.fresh = [];
for (const width of [360, 820]) for (const colorScheme of ['light', 'dark']) {
  const p = await (await b.newContext({ viewport: { width, height: 800 }, colorScheme, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
  await p.click('#goto'); await p.click('#body .tile[data-v=stocks]'); await p.click('#subs [data-v=rivals]');
  assert.match(await p.locator('#body').innerText(), /Meridian has made a bid/);
  assert.match(await p.locator('#body').innerText(), /125% of net worth/);
  assert.equal(await p.locator('#body').evaluate(e => e.scrollWidth > e.clientWidth), false);
  await p.click('[data-a=hopen][data-v="riv,cro"]');
  assert.match(await p.locator('#body').innerText(), /Meridian has made a bid/);
  await p.locator('#hbid').evaluate(e => { e.value = 160; e.dispatchEvent(new Event('input', { bubbles: true })); });
  await p.click('[data-a=hbidgo]'); await yes(p);
  const now = await p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')));
  assert.equal(now.co.cro.gone, 'bought');
  assert.equal(G.mine(now, 'cro').length, 0); await p.close();
}
await b.close(); assert.deepEqual(errs, []);
// The giant (#780): the warning on the Rivals page, then the company itself
{
  const { shots } = await import('../tools/giant.mjs'), b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
  for (const width of [360, 820]) for (const [s, words] of [[shots.warn, /Colvane is coming[^]*will buy \d+ hotels in \d+ weeks?/], [shots.here, /Vivian Colvane/]]) {
    const p = await (await b.newContext({ viewport: { width, height: 800 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
    await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
    await p.click('#goto'); await p.click('#body .tile[data-v=stocks]'); await p.click('#subs [data-v=rivals]'); assert.match(await p.locator('#body').innerText(), words); assert.equal(await p.locator('#body').evaluate(e => e.scrollWidth > e.clientWidth), false); await p.close();
  }
  await b.close(); assert.deepEqual(errs, []);
}
