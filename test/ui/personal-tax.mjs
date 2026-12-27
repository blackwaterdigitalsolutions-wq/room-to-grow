// The personal tax ledger uses actual withholding and resets at the next year.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const s = G.newGame(4); s.week = 52; s.done = [0]; s.me.cash = 1e6; s.co.you.cash = 1e7; s.co.you.debt = 0; s.base = .025; s.me.pay = 3;
G.meWeek(s); G.dividend(s, 100000); G.personalSale(s, 0, 1000);
const errs = [];
try {
  for (const colorScheme of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 360, height: 740 }, colorScheme, reducedMotion: 'reduce' }), p = await ctx.newPage();
    p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message));
    await p.goto(process.env.URL || 'http://localhost:8787/');
    const load = async state => {
      await p.evaluate(x => localStorage.setItem('roomtogrow1', x), JSON.stringify(state)); await p.reload();
      await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-v=you]');
      return p.locator('#body').innerText();
    };
    const first = await load(s);
    assert.match(first, /Personal tax/); assert.match(first, /Year 1/);
    for (const label of ['Paid this year', 'Losses carried forward', 'Salary (30%)', 'Rent (30%)', 'Interest (30%)', 'Dividends and payouts (15%)', 'Investment gains (15%)']) assert.ok(first.includes(label), first);
    for (const value of [17400, 2400, 15000, 1000]) assert.ok(first.includes(G.usd(value)), first);
    assert.ok(await p.locator('#body').evaluate(e => e.scrollWidth <= e.clientWidth + 1));
    const next = JSON.parse(JSON.stringify(s)); next.week = 53;
    const second = await load(next); assert.match(second, /Year 2/); assert.ok(second.includes(G.usd(1000))); assert.ok(!second.includes(G.usd(17400)));
    await ctx.close();
  }
} finally { await b.close(); }
assert.deepEqual(errs, []); console.log('Personal tax ledger fits and shows the correct year on a 360px phone in both themes.');
