// #632: render actual hotel tabs, in both themes, at phone and tablet sizes.
// SHOT=/path/to/folder/ saves the 390px and 820px review images outside main.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';

const s = ready({ seed: 632, week: 24, hotels: 1, cash: 850000, debt: 300000, cond: 66, rep: 64, mgrs: true });
const h = G.mine(s)[0];
h.mgr = false;
G.step(s);
Object.assign(s, { ev: null, report: null, over: null, fresh: [], told: 1 });
s.founder = { ...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1 };
const bill = G.lastBill(s, h);
assert.ok(bill, 'real completed week for the ledger');
const l = G.loanPart(s, h), net = G.income(bill) - G.outgo(bill) - (l.wait ? 0 : l.int);
const SHOT = process.env.SHOT;
if (SHOT) mkdirSync(SHOT, { recursive: true });
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const errors = [];
for (const width of [360, 390, 820]) for (const colorScheme of ['light', 'dark']) {
  const ctx = await b.newContext({ viewport: { width, height: width === 820 ? 1180 : 844 }, colorScheme, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  p.setDefaultTimeout(12000);
  p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(x => localStorage.setItem('roomtogrow1', x), JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/');
  await p.click('[data-a=play]');
  await p.waitForSelector(`#city [data-a=sel][data-v="${h.id}"]`, { state: 'attached' });
  await p.evaluate(id => document.querySelector(`#city [data-a=sel][data-v="${id}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), h.id);
  for (const [tab, title] of [['run', 'Set your room rate'], ['num', 'Profit and loss'], ['fix', 'The building'], ['crew', 'General manager']]) {
    await p.click(`#subs [data-v=${tab}]`);
    assert.equal(await p.locator('#app').getAttribute('data-world'), tab);
    assert.ok((await p.locator('#body h3').allTextContents()).some(t => t.includes(title)), title);
    const bad = await p.evaluate(() => {
      const body = document.querySelector('#body');
      return [body.scrollWidth > body.clientWidth + 1, ...[...body.querySelectorAll('.board>h3, .ratehead, .acct-result')].filter(e => e.scrollWidth > e.clientWidth + 1).map(e => e.textContent)];
    });
    assert.deepEqual(bad, [false], `${width} ${colorScheme} ${tab}: no clipping`);
    if (tab === 'run') {
      assert.equal(await p.locator('#rate').count(), 1);
      assert.ok(await p.evaluate(() => document.querySelector('#rate').getBoundingClientRect().bottom < document.querySelector('#body').getBoundingClientRect().bottom), 'rate decision visible without scrolling');
      assert.ok(await p.locator('.board').first().innerText().then(t => t.includes('Set your room rate')));
    }
    if (tab === 'num') {
      assert.match(await p.locator('.acct-result').innerText(), new RegExp(String(Math.abs(Math.round(net)).toLocaleString('en-US')).replace(/,/g, ',')));
      const row = p.locator('.acct button.ln').first();
      await row.click(); assert.equal(await row.getAttribute('aria-expanded'), 'true');
      await row.click(); assert.equal(await row.getAttribute('aria-expanded'), 'false');
    }
    if (SHOT && width !== 360) {
      await p.evaluate(() => document.querySelector('#body').scrollTop = 0);
      await p.evaluate(() => document.fonts.ready);
      await p.screenshot({ path: `${SHOT}/${tab}-${width}-${colorScheme}.png`, animations: 'disabled' });
    }
  }
  await ctx.close();
}
await b.close();
assert.deepEqual(errors, []);
console.log('Run, Numbers, Improve and Staff fit 360/390/820px in light and dark.');
