// Keyboard players keep their place when the page redraws, and pop-ups have names. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
// A new game takes its seed from the clock, so stop the clock. Game 2 has no pop-up in its first weeks. Game 42 has one in week 3
const open = async (width, seed) => { const p = await (await b.newContext({ viewport: { width, height: 740 }, reducedMotion: 'reduce' })).newPage(); await p.addInitScript(n => { Date.now = () => n; }, seed); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_);
  const at = () => p.evaluate(() => { const e = document.activeElement; return e.id || [e.dataset.a, e.dataset.v].join(' '); }), press = async (sel, want) => { await p.focus(sel); await p.keyboard.press('Enter'); assert.equal(await at(), want, `${width} ${sel}`); };
  await press('#title [data-a=play]', 'dlgt'); await press('dialog [data-a=fdok]', 'stats'); return { p, at, press };
};
for (const width of [360, 1280]) {
  const { p, at, press } = await open(width, 2);
  await press('#city [data-a=sel][data-v="1"]', 'head'); await press('[data-a=sub][data-v=fix]', 'sub fix'); await press('[data-a=sub][data-v=run]', 'sub run');
  await press('#body [data-a=sell]', 'dlgt'); await p.keyboard.press('Tab');
  assert.ok(await p.evaluate(() => { const d = document.getElementById('dlg'); return d.open && document.getElementById(d.getAttribute('aria-labelledby')).textContent.length > 3 && document.getElementById(d.getAttribute('aria-describedby')).textContent.length > 3; }));
  await p.keyboard.press('Enter'); assert.equal(await at(), 'sell ', width + ' back to Sell after the pop-up');
  await press('#next2', 'next2'); await press('#x', 'sel 1');
  await press('#goto', 'head'); await press('#x', 'goto'); await press('#next', 'next'); await press('#auto', 'auto'); await press('#auto', 'auto');
  await p.close();
  // a pop-up during Auto-play takes the keyboard, stops the weeks, and gives the keyboard back once it is answered
  { const { p, at, press } = await open(width, 42), week = () => p.locator('#stats').innerText().then(t => +t.match(/Week (\d+)/)[1]); await press('#next', 'next'); await press('#next', 'next'); await press('#auto', 'dlgt'); const w = await week(); await p.waitForTimeout(1600); assert.equal(await week(), w, 'no weeks pass behind a pop-up'); for (let i = 0; i < 3 && await p.locator('#dlg[open]').count(); i++) await p.keyboard.press('Tab'), await p.keyboard.press('Enter'); assert.equal(await p.locator('#dlg[open]').count(), 0); assert.equal(await at(), 'auto', width + ' back to Auto-play after the pop-up'); await p.close(); }
}
await b.close(); assert.deepEqual(errs, []); console.log('Keyboard focus survives redraws.');
