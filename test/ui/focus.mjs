// Keyboard players keep their place when the page redraws, and pop-ups have names. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core';
const URL_ = process.env.URL || 'http://localhost:8787/', b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
for (const width of [360, 1280]) {
  const p = await (await b.newContext({ viewport: { width, height: 740 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message)); await p.goto(URL_);
  const at = () => p.evaluate(() => { const e = document.activeElement; return e.id || [e.dataset.a, e.dataset.v].join(' '); }), press = async (sel, want) => { await p.focus(sel); await p.keyboard.press('Enter'); assert.equal(await at(), want, `${width} ${sel}`); };
  await press('#title [data-a=play]', 'dlgt'); await press('dialog [data-a=fdok]', 'goal');
  await press('#city [data-a=sel][data-v="1"]', width < 900 ? 'head' : 'sel 1'); await press('[data-a=sub][data-v=fix]', 'sub fix');
  await press('#body [data-a=sell]', 'x ');
  assert.ok(await p.evaluate(() => { const d = document.getElementById('dlg'); return d.open && document.getElementById(d.getAttribute('aria-labelledby')).textContent.length > 3 && document.getElementById(d.getAttribute('aria-describedby')).textContent.length > 3; }));
  await p.keyboard.press('Enter'); assert.equal(await at(), 'sell ', width + ' back to Sell after the pop-up');
  if (width < 900) { await press('#next2', 'next2'); await press('#x', 'sel 1'); }
  await press('#goto', width < 900 ? 'head' : 'goto'); if (width < 900) await press('#x', 'goto'); await press('#next', 'next'); await press('#auto', 'auto'); await press('#auto', 'auto');
  await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Keyboard focus survives redraws.');
