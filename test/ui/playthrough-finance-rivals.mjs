// Verify the changed screens at phone/tablet sizes in both themes.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errors = [];
const s = ready({ week: 160, hotels: 4, cash: 1e8, debt: 5e5 });
s.founder = { n: 'Ann Lee', co: 'Lee Hotels', p: 0, logo: 'bell', c: 'teal', set: 1 };
s.house.on = 1; s.co.cro.cash = -5e7;
s.fund.port.MRDN = { n: G.sharesOf(s, 'MRDN') * .8, cost: 1e7 }; assert.ok(G.takeControl(s, 'MRDN'));
const id = G.mine(s)[0].id;
for (const [width, colorScheme] of [360,820].flatMap(w => ['light','dark'].map(c => [w,c]))) {
  const p = await (await b.newContext({ viewport: { width, height: 850 }, colorScheme, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(10000); p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(save => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', save); } }, JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const body = () => p.locator('#body').innerText(), fits = async () => {
    assert.equal(await p.locator('#body').evaluate(e => e.scrollWidth > e.clientWidth), false);
    assert.doesNotMatch(await body(), /undefined|NaN/);
  }, go = async k => { await p.click('#goto'); await p.click(`#body .tile[data-v=${k}]`); };
  await go('public'); await p.click('#subs [data-v=buyouts]'); assert.match(await body(), /Includes \$50\.0M to clear the overdraft/);
  await p.click('[data-a=hpick][data-v="riv,cro"]'); assert.match(await p.locator('#hbidsum').innerText(), /Overdraft to clear\s+\$50\.0M/); assert.match(await p.locator('#hbidsum').innerText(), /Total price/); await fits();
  await p.click('#x'); await go('stocks'); await p.click('#subs [data-v=rivals]'); assert.match(await body(), /You run Meridian/); assert.doesNotMatch(await body(), /Runs Meridian/); await fits();
  await p.click('#subs [data-v=stocks]'); await p.click('[data-a=stk][data-v=MRDN]'); assert.match(await body(), /You run it/); assert.doesNotMatch(await body(), /Run by Helena Voss/); await fits();
  await p.click('#x'); await p.waitForSelector(`#city [data-a=sel][data-v="${id}"]`, { state: 'attached' }); await p.evaluate(id => document.querySelector(`#city [data-a=sel][data-v="${id}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), id);
  await p.click('[data-a=sub][data-v=num]'); assert.match(await body(), /At today's room rate it is forecast to (earn|lose)/); assert.doesNotMatch(await body(), /At this pace it earns/); await fits();
  await p.close();
}
await b.close(); assert.deepEqual(errors, []); console.log('Finance and rival playthrough screens agree with their rules.');
