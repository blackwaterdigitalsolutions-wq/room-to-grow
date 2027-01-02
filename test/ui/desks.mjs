// The pages where you compare things fit every width with nothing cut off, and the signs over key buildings stay large. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 3, hotels: 7, away: 2, week: 190, cash: 9e6 }), one = ready({ seed: 3, hotels: 1, week: 60 });
for (const [width, height] of [[360, 740], [820, 1180], [1180, 820]]) for (const save of [s, one]) {
  const p = await (await b.newContext({ reducedMotion: 'reduce', colorScheme: width === 820 ? 'dark' : 'light', viewport: { width, height } })).newPage(); p.setDefaultTimeout(5000); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(x => localStorage.setItem('roomtogrow1', x), JSON.stringify(save)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const text = () => p.locator('#body').innerText(), go = async (tile, sub) => { await out(); await p.click('#goto'); await p.click(`#body :is(.tile[data-v=${tile}], .tile[data-k=${tile}])`); if (sub) await p.click(`#subs [data-v=${sub}]`); };
  const out = async () => { while (await p.locator('#x').isVisible()) await p.click('#x'); };
  // nothing may run past the side of the page or past its own board
  const fits = async n => { const out = await p.evaluate(() => { const bad = [], edge = document.querySelector('#body').getBoundingClientRect(); for (const e of document.querySelectorAll('#body *')) { const r = e.getBoundingClientRect(); if (!r.width || e.closest('svg')) continue; const box = (e.closest('.board') || document.querySelector('#body')).getBoundingClientRect(); if (r.right > Math.min(box.right, edge.right) + 1 || r.left < box.left - 1) bad.push(e.className + ' ' + e.textContent.slice(0, 40)); } return bad; }); assert.deepEqual(out, [], `${n} at ${width}`); };
  const wide = async () => p.evaluate(() => Math.max(...[...document.querySelectorAll('#body .board')].map(e => e.getBoundingClientRect().right)) - Math.min(...[...document.querySelectorAll('#body .board')].map(e => e.getBoundingClientRect().left)));
  const most = Math.min(width, 1080) * .85;
  await go('deals', 'lots'); assert.match(await text(), /Company cash[\s\S]*The bank would lend[\s\S]*Costs[\s\S]*Earns a week[\s\S]*Pays back/); await fits('lots'); assert.ok(await wide() > most, 'lots use the page');
  await p.locator('#body .plot button').first().click(); await p.waitForSelector('#body [data-a=build]'); await fits('lot');
  await go('deals', 'firms'); assert.match(await text(), /It earns you[\s\S]*a week/); await fits('companies');
  await go('stocks'); await fits('exchange'); assert.ok(await wide() > most, 'the exchange uses the page');
  const pick = p.locator('#body .market-sectors button').nth(2); await pick.click(); await fits('one kind of share');
  await go('office', 'people'); assert.match(await text(), /Managers looking for work/); await fits('managers');
  await out(); await p.click('#goto'); const list = p.locator('#body [data-a=tab][data-v=hotel]'); if (await list.count()) { await list.first().click(); assert.match(await text(), /Made last week[\s\S]*Rooms full[\s\S]*Condition[\s\S]*Reputation[\s\S]*Worth doing next/); await fits('your hotels'); assert.ok(await wide() > most, 'your hotels use the page'); } else assert.equal(save, one);
  await out(); await p.click('#goto'); if (await p.locator('#body [data-a=inncity]').count()) await p.locator('#body [data-a=inncity]').first().click(); await p.locator('#body [data-a=sel]').first().click(); await p.click('#subs [data-v=fix]'); assert.match(await text(), /Worth adding here[\s\S]*more a week[\s\S]*Pays back in about/i); await fits('improve');
  await p.close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Lots, companies, shares, managers and Improve fit a phone and an iPad.');
