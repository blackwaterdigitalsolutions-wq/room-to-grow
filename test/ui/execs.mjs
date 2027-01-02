// An executive's page: portrait, bars, the salary stepper, jobs, and the way back to the office. Needs Chrome and a running "npm run dev".
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { ready } from '../tools/ready.mjs'; import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = ready({ seed: 7922, week: 161, hotels: 3, away: 1, debt: 3e6, mgrs: true }); Object.assign(s, { ev: null, report: null, over: null, fresh: [], told: 1 }); s.founder = { n: 'Ann Lee', co: 'Blackwater', p: 0, logo: 'bell', c: 'teal', set: 1 }; s.co.you.cash = 2e7; s.hq.lv = 3; s.hq.floors = Array(8).fill(null); G.newExecs(s); for (const r of Object.keys(G.EXEC)) G.hireExec(s, s.hq.pool.findIndex(p => p.r === r)); for (let i = 0; i < 12; i++) { s.week++; G.hqWeek(s); }
for (const [width, colorScheme] of [[360, 'light'], [820, 'dark']]) {
  const p = await (await b.newContext({ viewport: { width, height: 800 }, colorScheme, reducedMotion: 'reduce' })).newPage(); p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message)); await p.addInitScript(s => { if (!localStorage.getItem('roomtogrow1')) { localStorage.setItem('roomtogrow1', s); } }, JSON.stringify(s)); await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1'))), fits = async () => assert.equal(await p.evaluate(() => { const b = document.querySelector('#body'); return b.scrollWidth > b.clientWidth; }), false);
  await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=hq]'); await p.click('[data-a=hqin][data-v=top]'); assert.equal(await p.locator('[data-a=exshow]').count(), 8, 'eight seats in the tower'); assert.equal(await p.locator('.exec-vacant').count(), 0, 'no vacancies with all roles filled');
  await p.click('[data-a=exshow][data-v=chro]'); assert.equal(await p.locator('#head').innerText(), 'Chief human resources officer'); assert.equal(await p.locator('.xbar').count(), 3); assert.equal(await p.locator('.xbar .meter').count(), 3); assert.match(await p.locator('.xdoor').innerText(), /Joined year \d+, week \d+/); await fits(); if (process.env.SHOT) await p.screenshot({ path: `${process.env.SHOT}exec-${width}.png` });
  const pay = (await saved()).hq.exec.chro.pay; await p.click('[data-a=expay][data-v="chro,1"]'); assert.ok((await saved()).hq.exec.chro.pay > pay); await p.click('[data-a=expay][data-v="chro,-1"]'); await p.click('[data-a=expay][data-v="chro,-1"]'); assert.ok((await saved()).hq.exec.chro.pay < pay);
  await p.click('[data-a=exjob][data-v="chro,grow"]'); assert.equal((await saved()).hq.exec.chro.on.grow, 0); assert.deepEqual(await p.locator('#body button').evaluateAll(a => a.filter(x => x.offsetParent && x.getBoundingClientRect().height < 44).map(x => x.innerText)), []);
  assert.equal(await p.locator('[data-a=exall]').count(), 0, 'one job left has its own switch'); await p.click('[data-a=exjob][data-v="chro,school"]'); await p.click('[data-a=exall]'); assert.ok(Object.values((await saved()).hq.exec.chro.on).every(Boolean)); await fits();
  await p.click('[data-a=exoff]'); await p.click('dialog [data-a=exoffok]'); assert.equal(await p.locator('[data-a=exshow][data-v=chro]').count(), 0); assert.equal(await p.locator('#head').innerText(), 'Executives'); await p.click('[data-a=exshow][data-v=coo]'); await p.click('.back'); assert.equal(await p.locator('.xdoor').count(), 0); await fits(); await p.close();
}
// Four hired roles, three available candidates and one vacancy waiting for the next intake.
const vacant = structuredClone(s); for (const r of ['chro', 'cdo', 'cio', 'cre']) vacant.hq.exec[r] = null;
G.newExecs(vacant); vacant.hq.pool = vacant.hq.pool.filter(x => x.r !== 'cre');
for (const [width, colorScheme] of [[360, 'light'], [390, 'light'], [390, 'dark'], [820, 'light'], [820, 'dark']]) {
  const p = await (await b.newContext({ viewport: { width, height: width < 600 ? 844 : 1180 }, colorScheme, reducedMotion: 'reduce' })).newPage();
  p.setDefaultTimeout(8000); p.on('pageerror', e => errs.push(e.message));
  await p.addInitScript(x => { localStorage.setItem('roomtogrow1', x); }, JSON.stringify(vacant));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  await p.click('#goto'); await p.click('#body .tile[data-k=office]'); await p.click('#subs [data-v=hq]'); await p.click('[data-a=hqin][data-v=top]');
  assert.equal(await p.locator('[data-a=exshow]').count(), 4);
  assert.deepEqual((await p.locator('.exec-vacant').evaluateAll(a => a.map(x => x.dataset.role))).sort(), ['cdo', 'chro', 'cio']);
  for (const r of ['chro', 'cdo', 'cio']) assert.match(await p.locator(`.exec-vacant[data-role=${r}]`).textContent(), new RegExp(G.EXEC[r].n));
  assert.match(await p.locator('#body').innerText(), /Nobody is looking to be chief real estate officer right now/);
  assert.ok(await p.locator('#body').evaluate(e => e.scrollWidth <= e.clientWidth + 1));
  if (process.env.SHOT && width !== 360) {
    await p.locator('h3', { hasText: 'Open roles' }).evaluate(e => e.scrollIntoView({ block: 'start', behavior: 'instant' }));
    await p.screenshot({ path: `${process.env.SHOT}vacancies-${width}-${colorScheme}.png` });
  }
  await p.locator('#body details').evaluateAll(l => l.forEach(e => { e.open = true; })); // the roles with no work piling up wait behind More roles (#860)
  const who = vacant.hq.pool.find(x => x.r === 'chro'); await p.click('[data-a=exvacant][data-v=chro]');
  assert.match(await p.locator('#dlgt').innerText(), new RegExp(who.name));
  await p.locator('#dlg [data-a=exhireok]').first().click();
  assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem('roomtogrow1')).hq.exec.chro.name), who.name);
  await p.click('.back');
  assert.equal(await p.locator('.exec-vacant').count(), 2);
  assert.equal(await p.locator('[data-a=exshow][data-v=chro]').count(), 1);
  await p.context().close();
}
await b.close(); assert.deepEqual(errs, []); console.log('Every executive has a page of their own.');
