// The public package replaces the private picker and fits both phone themes.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] });
const s = ready({ week: 100, hotels: 5, cash: 2e7 }); assert.ok(G.goPublic(s, .2)); s.comp.askAt = s.week; s.comp.last = { w: s.week, profit: 1e8, price: G.sharePrice(s), hit: true, bonus: 12000, exec: 10000, reviewed: true }; s.comp.salary = Math.round(G.compPeer(s) * .5 / 100) * 100; s.board.seats.forEach(x => x.t = 100);
const errs = [];
try {
  for (const width of [360, 820]) for (const colorScheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width, height: 800 }, colorScheme, reducedMotion: 'reduce' }), p = await ctx.newPage();
    p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message));
    await p.goto(process.env.URL || 'http://localhost:8787/');
    await p.evaluate(state => localStorage.setItem('roomtogrow1', state), JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-v=you]');
    const body = p.locator('#body'), text = await body.innerText();
    for (const label of ['CEO compensation', 'Weekly salary', 'Target yearly bonus', 'Annual bonus targets', 'Shares earned over four years', 'Still to come', 'Last yearly bonus']) assert.ok(text.includes(label), text);
    assert.equal(await p.locator('[data-a=pay]').count(), 0);
    assert.ok(await body.evaluate(e => e.scrollWidth <= e.clientWidth + 1));
    const raise = p.locator('[data-a=ceoraise]'); assert.ok(await raise.isEnabled()); await raise.click();
    const state = await p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')));
    assert.ok(state.comp.salary > s.comp.salary); assert.ok(await raise.isDisabled()); assert.equal(state.comp.askAt, s.week + 52);
    if (process.env.SHOT) { await p.getByText('CEO compensation', { exact: true }).scrollIntoViewIfNeeded(); await p.screenshot({ path: `${process.env.SHOT}-${width}-${colorScheme}.png` }); }
    await ctx.close();
  }
} finally { await b.close(); }
assert.deepEqual(errs, []); console.log('CEO package fits at phone and tablet widths in both themes.');
