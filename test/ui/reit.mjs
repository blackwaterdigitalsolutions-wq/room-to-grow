// The investment house property trust: quote, cancel, confirm, reload, and screen fit.
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CHROME || process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
const s = ready({ week: 160, hotels: 4, cash: 20e6, debt: 5e5, mgrs: true }); s.house.on = 100; s.founder = { n: 'Ann Lee', co: 'Avalon Inns', p: 0, logo: 'bell', c: 'teal', set: 1 }; s.fresh = [];
const h = G.mine(s).find(h => !G.trustWhy(s, h)), q = G.trustPlan(s, h);
for (const [width, colorScheme] of [[360, 'light'], [390, 'light'], [390, 'dark'], [820, 'light'], [820, 'dark']]) {
  const context = await b.newContext({ viewport: { width, height: 850 }, colorScheme, reducedMotion: 'reduce' });
  const p = await context.newPage(); p.setDefaultTimeout(10000); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(x => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', x); localStorage.setItem('rtg-3d', 'off'); } }, JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-v=public]'); await p.click('#subs [data-v=reit]');
  const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1'))), quote = p.locator(`[data-a=reitask][data-v="${h.id}"]`);
  assert.equal(await quote.isEnabled(), true);
  assert.equal(await p.evaluate(() => { const x = document.querySelector('#body'); return x.scrollWidth > x.clientWidth; }), false);
  await quote.click(); const modal = p.locator('#dlg'); const text = await modal.innerText();
  for (const v of [q.rent, q.dividend, q.bank, q.cash]) assert.ok(text.includes(G.usd(v)), text);
  assert.match(text, /cannot be undone/); await modal.locator('[data-a=x]').click(); assert.equal((await saved()).co.you.cash, s.co.you.cash);
  await quote.click(); await modal.locator('[data-a=reitgo]').click();
  const x = await saved(); assert.equal(x.co.you.cash, s.co.you.cash + q.cash); assert.equal(x.hotels.find(y => y.id === h.id).o, 'you');
  assert.equal(x.fund.reit.length, 1); assert.equal(await quote.count(), 0); assert.match(await p.locator('#body').innerText(), /Weekly dividend/);
  if (process.env.SHOT && width !== 360) await p.screenshot({ path: `${process.env.SHOT}reit-${width}-${colorScheme}.png` });
  await p.reload(); assert.equal((await saved()).fund.reit[0], h.id); assert.equal((await saved()).hotels.find(y => y.id === h.id).trustLease.rent, q.rent);
  await context.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Property trust terms, confirmation and saved title passed at phone and iPad widths.');
