// The estimate on the Run tab follows street events: while one is on, once it is over, and at the rate guests are really asked for (#332). Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const make = surge => { const s = ready({ hotels: 1, week: 102, cond: 80, rep: 60, cash: 1e6 }), h = G.mine(s)[0]; Object.assign(s, { ev: null, report: null, fresh: [], told: 1, cal: [{ w: 103, d: h.d, len: 1, n: 'Test Fair', up: 1.8 }] }); s.founder = { ...s.founder, set: 1, n: 'Ann Lee', co: 'Lee Hotels' }; Object.assign(h, { mgr: false, surge, rate: Math.round(G.fair(h) * 1.05) }); return s; };
// what the screen should say, worked out from the saved game with the event on or off
const say = (s, on) => { const c = JSON.parse(JSON.stringify(s)), h = G.mine(c)[0], r = on && h.surge ? h.rate * (1 + h.surge / 100) : h.rate; c.boost = c.boost.map((_, d) => on && d === h.d ? 1.8 : 1); return `about ${G.usd(Math.round(G.profitAt(c, h, r)))} a week`.toLowerCase(); };
for (const surge of [0, 20]) {
  const p = await (await b.newContext({ viewport: { width: 360, height: 740 }, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(15000); p.on('pageerror', e => errs.push(e.message)); const s = make(surge), id = G.mine(s)[0].id;
  await p.addInitScript(s => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); } }, JSON.stringify(s)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const next = async () => { await p.click('#next2'); for (let i = 0; i < 6 && await p.locator('#dlg[open]').count(); i++) await p.locator('#dlg button').last().click(); };
  const seen = async () => { if (!await p.locator('#ratefc').count()) { await p.waitForSelector(`#city [data-a=sel][data-v="${id}"]`, { state: 'attached' }); await p.evaluate(id => document.querySelector(`#city [data-a=sel][data-v="${id}"]`).dispatchEvent(new MouseEvent('click', { bubbles: true })), id); } return (await p.locator('#ratefc').innerText()).toLowerCase(); }, saved = async () => JSON.parse(await p.evaluate(() => localStorage.getItem('roomtogrow1')));
  assert.ok((await seen()).startsWith(say(await saved(), false)), 'a normal week');
  await next(); let g = await saved(); assert.equal(g.week, 103); assert.notEqual(say(g, true), say(g, false)); assert.ok((await seen()).startsWith(say(g, true)), `the event is on, with ${surge}% added`); assert.match(await p.locator('#body').innerText(), /Test Fair, next week/); assert.match(await seen(), /includes the street event/);
  await next(); g = await saved(); assert.ok((await seen()).startsWith(say(g, false)), 'the event is over'); await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('The estimate follows street events.');
