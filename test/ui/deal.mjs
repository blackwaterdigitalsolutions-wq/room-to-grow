// The first deal: the cash you need and the loan add up to the price, and messages stay off the page on a computer. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [], s = G.newGame(1); for (let i = 0; i < 9; i++) { while (s.ev) G.resolve(s, G.evView(s).c.length - 1); s.report = null; G.step(s); } Object.assign(s, { ev: null, report: null, told: 1, fresh: [] }); assert.ok(G.firstDeal(s));
const num = t => { const m = t.match(/\$([\d,.]+)([kMB]?)/); return +m[1].replace(/,/g, '') * ({ k: 1e3, M: 1e6, B: 1e9 }[m[2]] || 1); };
for (const [width, height] of [[360, 740], [1280, 800], [1920, 1000]]) {
  const p = await (await b.newContext({ reducedMotion: 'reduce', colorScheme: process.env.DARK ? 'dark' : 'light', viewport: { width, height } })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body [data-v=deals]');
  await p.waitForSelector('#body .sale'); const t = await p.locator('#body').innerText(); assert.match(t, /as little as 12%/); assert.match(t, /against hotels you already own/);
  for (const c of await p.locator('#body .sale .buy').all()) { const price = num(await c.locator('b').innerText()), say = await c.locator('.soft').innerText(), [cash, loan] = say.split('. '), lent = /nothing/.test(loan) ? 0 : num(loan); assert.ok(Math.abs(cash && num(cash) + lent - price) < price * .02, say); }
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth > innerWidth || document.querySelector('#body').scrollWidth > document.querySelector('#body').clientWidth), false);
  await p.evaluate(() => { const e = document.querySelector('#toast'); e.textContent = 'Book Fair started on Downtown. Tide Vase sold to someone else.'; e.classList.add('on'); }); await p.waitForTimeout(300);
  if (width >= 1200) assert.ok(await p.evaluate(() => { const t = document.querySelector('#toast').getBoundingClientRect(), col = document.querySelector('#body .sales').getBoundingClientRect(); return t.width > 150 && t.right <= col.left && t.left >= 0; }), `the message covers the page at ${width}`);
  if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}deal${width}.png` });
}
await b.close(); assert.deepEqual(errs, []); console.log('First deal numbers add up, and messages stay off the page.');
