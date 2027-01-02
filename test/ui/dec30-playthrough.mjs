// Real pages for the December 30 playthrough fixes, plus optional design shots.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const s = ready({week: 11, hotels: 2, cond: 93, cash: 2e6, debt: 5e5});
Object.assign(s, {ev: null, report: null, fresh: [], notes: [{to: 'Previous owner', h: 'Hotel', amt: 250000, due: 80}]});
s.founder = {...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1};
const [mine] = G.mine(s), seller = s.hotels.find(h => h.o === 'ind' && G.cityOf(h) === 0);
assert.ok(G.talkOpen(s, seller));
const out = process.env.SHOT; if (out) mkdirSync(out, {recursive: true});
const browser = await chromium.launch({channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox','--disable-3d-apis']});
try {
  for (const width of [360,390,820]) for (const colorScheme of ['light','dark']) {
    const ctx = await browser.newContext({viewport: {width, height: width === 820 ? 1180 : 844}, colorScheme, reducedMotion: 'reduce'}), p = await ctx.newPage(), errors = [];
    p.setDefaultTimeout(15000); p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.URL || 'http://localhost:8787/');
    await p.evaluate(x => {localStorage.clear(); localStorage.setItem('roomtogrow1', x);}, JSON.stringify(s));
    await p.reload(); await p.click('[data-a=play]');
    if (await p.locator('#app.open').count()) await p.click('#x');
    const body = p.locator('#body'), shot = async n => {
      assert.ok(await body.evaluate(e => e.scrollWidth <= e.clientWidth + 1), n + ' overflow');
      if (out && width !== 360) { await p.evaluate(() => document.fonts.ready); await p.screenshot({path: `${out}/${n}-${width}-${colorScheme}.png`, animations: 'disabled'}); }
    };
    await p.click('#stats [data-v=cash]'); assert.match(await p.locator('#dlg').innerText(), /Company debt\s+\$750k/); await p.locator('#dlg [data-a=x]').first().click(); await p.click('#goto'); const company = await body.innerText();
    assert.ok(company.indexOf('Needs you') < company.indexOf('Around town')); await shot('company-needs');
    await p.click(`#body [data-a=sel][data-v="${mine.id}"]`);
    assert.equal(await p.locator('#subs [data-v=run]').count(), 1); await p.click('#subs [data-v=run]'); await shot('hotel-run');
    await body.evaluate(e => e.scrollTop = e.scrollHeight); assert.ok(await body.evaluate(e => e.scrollTop > 0));
    await p.click('#x'); await p.click('#goto'); await p.click(`#body [data-a=sel][data-v="${mine.id}"]`);
    assert.equal(await body.evaluate(e => e.scrollTop), 0); await p.click('#subs [data-v=fix]');
    assert.match(await body.innerText(), /Not needed yet\. Condition is 93/); await shot('hotel-improve');
    await p.click('#subs [data-v=crew]'); assert.match(await body.innerText(), /Change level/); await shot('hotel-staff');
    await p.click('#x'); await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=money]');
    assert.match(await body.innerText(), /Company debt\s+\$750k/); await shot('office-money');
    await p.click('#x'); await p.click('#goto'); await p.click(`#body [data-a=sel][data-v="${seller.id}"]`); assert.match(await body.innerText(), /Closing this page keeps talks open/); await shot('negotiation');
    assert.deepEqual(errors, []); await ctx.close();
  }
} finally { await browser.close(); }
console.log('Dec 30: company debt and attention, navigation, scroll, refresh, staffing and negotiation.');
