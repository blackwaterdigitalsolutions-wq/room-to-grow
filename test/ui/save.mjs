// Moves a real game between two separate phone browsers with a save code. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
const phone = async width => { const c = await b.newContext({ reducedMotion: 'reduce', viewport: { width, height: 740 }, hasTouch: true, isMobile: true, permissions: ['clipboard-read', 'clipboard-write'] }), p = await c.newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_); return p; };
const clear = async p => { while (await p.locator('dialog[open]').count()) await p.locator('dialog[open] button').last().click(); };
const stats = async p => (await p.locator('#stats').innerText()).replace(/\n/g, ' ');
const one = await phone(360); await one.click('[data-a=play]'); for (let i = 0; i < 9; i++) { await clear(one); await one.click('#next'); } await clear(one);
const before = await stats(one); await one.click('#menu'); await one.click('[data-a=savecode]'); await one.locator('#codemsg').filter({ hasText: 'Copied' }).waitFor();
const code = await one.evaluate(() => navigator.clipboard.readText()); assert.ok(code.startsWith('RTG1.'));
const two = await phone(390); await two.click('#title [data-a=menu]'); await two.evaluate(t => navigator.clipboard.writeText(t), code); await two.focus('#code'); await two.keyboard.press('Control+V'); await two.click('[data-a=loadcode]'); await two.click('[data-a=loadyes]'); await clear(two);
assert.equal(await stats(two), before); await two.reload(); await two.click('[data-a=play]'); assert.equal(await stats(two), before);
for (const p of [one, two]) assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'page scrolls sideways');
await two.click('#menu'); await two.fill('#code', 'RTG1.nope'); await two.click('[data-a=loadcode]'); await two.locator('#codemsg').filter({ hasText: 'did not work' }).waitFor(); assert.equal(await stats(two), before);
await b.close(); assert.deepEqual(errs, []); console.log('Save code moved a game between two phones:', before);
