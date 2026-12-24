// Manager budgets can be set for the company or one hotel, and survive a reload. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { run } from '../tools/bots.mjs'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox'] }), errs = [];
let s; for (let i = 1; i < 40; i++) { s = run('full', i * 7919 + 3, 'normal', 'starlite', 110).s; if (!s.over && G.mine(s).filter(h => h.gm).length > 1) break; } Object.assign(s, { ev: null, report: null, over: null });
const h = G.mine(s).find(h => h.gm), p = await (await b.newContext({ reducedMotion: 'reduce', viewport: { width: 360, height: 740 } })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message));
await p.goto(process.env.URL || 'http://localhost:8787/'); await p.evaluate(x => { localStorage.clear(); localStorage.setItem('roomtogrow1', x); }, JSON.stringify(s)); await p.reload(); await p.click('[data-a=play]');
const people = async () => { await p.click('#nav [data-v=money]'); await p.click('#subs [data-v=people]'); }; await people();
await p.focus('#bud-all'); await p.selectOption('#bud-all', '2'); assert.equal(await p.evaluate(() => document.activeElement.id), 'bud-all', 'focus stays on the list'); assert.match(await p.locator(`#bud-${h.id} option`).first().innerText(), /\$250k/);
await p.selectOption(`#bud-${h.id}`, '4'); assert.ok(await p.evaluate(() => document.getElementById('body').scrollWidth <= document.getElementById('body').clientWidth));
if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT });
await p.reload(); await p.click('[data-a=play]'); await people(); assert.equal(await p.inputValue('#bud-all'), '2'); assert.equal(await p.inputValue(`#bud-${h.id}`), '4');
await b.close(); assert.deepEqual(errs, []); console.log('Manager budgets are set, kept and readable.');
