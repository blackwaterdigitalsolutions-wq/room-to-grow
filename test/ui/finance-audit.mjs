// #547: the real cash movement is visible without changing operating result.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] });
const s = ready({ week: 100, hotels: 1, cash: 85000 });
s.notes.push({ to: 'Seller', h: 'Inn', amt: 19000, due: s.week });
G.step(s); Object.assign(s, { ev: null, report: null, fresh: [], over: null }); s.founder.set = 1;
for (const [width, height, colorScheme] of [[360, 740, 'light'], [390, 844, 'light'], [390, 844, 'dark'], [820, 1180, 'light'], [820, 1180, 'dark']]) {
  const c = await b.newContext({ viewport: { width, height }, colorScheme, reducedMotion: 'reduce' }), p = await c.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.message));
  await p.addInitScript(x => { localStorage.setItem('roomtogrow1', x); localStorage.setItem('rtg-3d', 'off'); }, JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]'); await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=money]');
  const check = async (where) => {
    const flow = p.locator(where + ' .cash-flow'); assert.equal(await flow.count(), 1);
    assert.match(await flow.innerText(), /Term, seller and rescue loan principal\s+-\$19k/);
    const f = s.led.cashFlow, actual = [f.start, Math.round(s.led.net), f.notes, f.executives, f.training || 0, f.fines, f.credit, f.rewards, f.other, f.end].filter((v,i)=>v || i===0 || i===1 || i===9);
    assert.deepEqual(await flow.locator('.lab b').allInnerTexts(), actual.map(G.usd));
    assert.equal(actual.slice(0, -1).reduce((a,v)=>a+v,0),actual.at(-1));
    assert.ok(await flow.evaluate(e => e.scrollWidth <= e.clientWidth + 1));
    if (process.env.SHOT && width !== 360) { await flow.evaluate(e => e.scrollIntoView({ block: 'center' })); await p.screenshot({ path: process.env.SHOT + 'cash-flow-' + width + '-' + colorScheme + '.png' }); }
  };
  await check('#body');
  await p.click('[data-a=weekdetail]'); await check('#dlg');
  assert.deepEqual(errors, []); await c.close();
}
await b.close(); console.log('Cash flow reconciles on phone and tablet, light and dark.');
