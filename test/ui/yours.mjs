// Owning a whole street: progress on the Run tab, naming it, the arch in the drawn view, and a name that cannot carry markup. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = G.newGame(5); Object.assign(s, { ev: null, report: null, fresh: [], told: 1, done: [...G.GO.keys()] }); s.founder = { n: 'Ann Lee', co: 'Blackwater', p: 0, logo: 'bell', c: 'teal', set: 1 }; const on = s.hotels.filter(h => h.d === 1); for (const h of on) { h.o = 'you'; h.work = null; h.ask = 0; } on[0].o = 'ind';
const id = on[1].id;
for (const [width, height, colorScheme] of [[360, 740, 'light'], [740, 360, 'dark'], [1280, 800, 'dark']]) {
  const p = await (await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(s => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); } }, JSON.stringify(s)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const go = async () => { await p.click('#goto'); await p.click(`#body [data-a=sel][data-v="${id}"]`); if (await p.locator('[data-a=sub][data-v=run]').count()) await p.click('[data-a=sub][data-v=run]'); }, shot = async n => { if (process.env.SHOT) await p.locator('.yours-board').scrollIntoViewIfNeeded().then(() => p.screenshot({ path: `${process.env.SHOT}yours-${n}-${width}.png` })); };
  await go(); assert.match(await p.locator('.yours-board').innerText(), new RegExp(`buy ${on[0].name}`)); await shot('part');
  await p.evaluate(id => { const s = JSON.parse(localStorage.getItem('roomtogrow1')); s.hotels.find(h => h.id === id).o = 'you'; sessionStorage.setItem('x', JSON.stringify(s)); }, on[0].id); await p.addInitScript(() => { const x = sessionStorage.getItem('x'); if (x) { localStorage.setItem('roomtogrow1', x); sessionStorage.removeItem('x'); } }); await p.reload(); await p.click('[data-a=play]'); await go();
  assert.match(await p.locator('.yours-board').innerText(), /is yours/); await p.fill('#streetname', 'Lantern <b>Row'); await p.click('[data-a=streetname]'); assert.equal(await p.inputValue('#streetname'), 'Lantern bRow'); await shot('all');
  assert.ok(await p.evaluate(() => { const r = document.querySelector('[data-a=streetname]').getBoundingClientRect(), i = document.querySelector('#streetname').getBoundingClientRect(), y = document.querySelector('#body'); return r.height >= 44 && i.height >= 44 && r.right <= innerWidth && i.width > 90 && y.scrollWidth <= y.clientWidth + 1; })); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('A whole street can be owned, named and seen.');
