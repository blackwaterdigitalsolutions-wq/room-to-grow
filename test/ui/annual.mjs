// The annual magazine opens from Money and from the museum; all editions remain readable.
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), errors = [];
const s = ready({ week: 1, seed: 16, hotels: 4, mgrs: true });
for (let i = 0; i < 104; i++) { if (s.ev) G.resolve(s, 0); s.over = null; G.step(s); }
Object.assign(s.hq, { lv: 1, w: 0, how: 'own', next: null }); Object.assign(s, { ev: null, report: null, fresh: [], over: null });
for (const [w, h, scheme] of [[360, 740, 'light'], [390, 844, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark'], [390, 844, 'light']]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, colorScheme: scheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(s => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); localStorage.setItem('rtg-3d', 'off'); } }, JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-v=money]'); await p.click('[data-a=annualopen]');
  assert.equal(await p.locator('#annualyear').inputValue(), '2'); assert.match(await p.locator('.annual-mag').innerText(), /The year in numbers/); await p.selectOption('#annualyear', '1');
  const annual = p.locator('.annual-mag'), r = s.annual.issues[0]; assert.match(await annual.innerText(), /Year 1/); assert.equal(await annual.locator('dd').first().innerText(), G.usd(r.rev)); assert.doesNotMatch(await annual.innerText(), /undefined|NaN|\[object/);
  assert.ok(await p.evaluate(() => { const a = document.querySelector('.annual-mag'), body = document.querySelector('#body'); return a.scrollWidth <= a.clientWidth + 1 && body.scrollWidth <= body.clientWidth + 1; }), 'fits viewport');
  if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}annual-${w}-${scheme}.png` });
  await p.click('[data-a=annualback]'); await p.click('#subs [data-v=hq]'); await p.click('[data-a=hqin][data-v=mus]'); await p.click('[data-a=annualopen][data-v=museum]'); assert.equal(await annual.count(), 1); await p.click('[data-a=annualback]'); assert.equal(await p.locator('.mhall').count(), 1); await p.close();
}
await b.close(); assert.deepEqual(errors, []); console.log('Annual reports: figures, edition selection, return to museum, phone and tablet in both themes.');
