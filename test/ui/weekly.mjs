// Weekly challenge: no normal slot, badge, hall or sync changes, and local retry/resume.
import assert from 'node:assert/strict'; import { chromium } from 'playwright-core'; import { game as G } from '../load.mjs'; import { ready } from '../tools/ready.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const date = Date.UTC(2026, 11, 26, 12), spec = G.weeklySpec(date), key = 'rtg-weekly-v1', own = [1,2,3].map(seed => JSON.stringify(ready({seed,week:100+seed})));
const complete = G.weeklyGame(spec); complete.co.you.cash += 2e7;
for (let w=1;w<=52;w++) { if (complete.ev) G.resolve(complete,0); G.weeklyTurn(complete); }
assert.equal(complete.over,'challenge');
const normal = p => p.evaluate(() => ['roomtogrow1','roomtogrow2','roomtogrow3','roomtogrow-slot','roomtogrow-badges','roomtogrow-hall','rtg-sync-code'].map(k => localStorage.getItem(k)));
const read = p => p.evaluate(k => JSON.parse(localStorage.getItem(k)),key);
for (const [width,height,colorScheme] of [[360,740,'light'],[390,844,'dark'],[390,844,'light'],[820,1180,'light'],[820,1180,'dark']]) {
  const p = await (await b.newContext({viewport:{width,height},colorScheme,reducedMotion:'reduce'})).newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e=>errs.push(e.message)); const calls = [];
  await p.route('**/api/**', async r => { calls.push(r.request().url()); await r.fulfill({status:200,body:'{}',contentType:'application/json'}); });
  await p.clock.setFixedTime(new Date(date));
  await p.addInitScript(own => { if (!localStorage.getItem('roomtogrow1')) { own.forEach((s,i)=>localStorage.setItem('roomtogrow'+(i+1),s)); localStorage.setItem('roomtogrow-slot','2'); localStorage.setItem('rtg-sync-code','RTG-ABCD-EFGH-JKLM'); localStorage.setItem('roomtogrow-badges','[]'); localStorage.setItem('roomtogrow-hall','[]'); } },own);
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.waitForSelector('#title [data-a=weeklyopen]'); const slots = await normal(p), before = calls.length;
  await p.click('#title [data-a=weeklyopen]'); assert.match(await p.locator('#title').innerText(),new RegExp(spec.date)); assert.match(await p.locator('#title').innerText(),new RegExp(G.CITY[spec.city].n));
  const start = await read(p); assert.equal(start.id,spec.id); assert.equal(start.game.seed,G.weeklyGame(spec).seed); assert.equal(start.game.week,1); assert.deepEqual(await normal(p),slots);
  assert.ok(await p.locator('#title').evaluate(e=>e.scrollWidth<=e.clientWidth+1)); if(process.env.SHOT) await p.screenshot({path:`${process.env.SHOT}weekly-title-${width}-${colorScheme}.png`});
  assert.equal(await p.locator('#title [data-a=weeklyrestart]').count(),0,'nothing to restart yet');
  await p.click('[data-a=weeklyplay]'); await p.click('#next'); assert.equal((await read(p)).game.week,2); assert.deepEqual(await normal(p),slots);
  // If an event opens, answer it before opening the menu.
  for(let i=0;i<4 && await p.locator('#dlg[open]').count();i++){const q=p.locator('#dlg [data-a=ev], #dlg [data-a=rok]');if(!await q.count())break;await q.first().click();}
  await p.click('#menu'); assert.match(await p.locator('#body').innerText(),/Your three games and sync code are untouched/); assert.equal(await p.locator('#body [data-a=savecode]').count(),0); assert.equal(await p.locator('#body [data-a=syncnow]').count(),0);
  await p.click('#body [data-a=weeklyleave]'); assert.deepEqual(await normal(p),slots); assert.equal(calls.length,before);
  await p.click('#title [data-a=weeklyopen]'); assert.equal((await read(p)).game.week,2); if(process.env.SHOT) await p.screenshot({path:`${process.env.SHOT}weekly-begun-${width}-${colorScheme}.png`}); await p.click('[data-a=weeklyrestart]'); await p.click('[data-a=weeklyreset]'); assert.equal((await read(p)).game.week,1); assert.deepEqual(await normal(p),slots);
  await p.click('#title [data-a=weeklyleave]'); await p.evaluate(([key,value])=>localStorage.setItem(key,value),[key,G.weeklyEnvelope(spec,complete)]);
  await p.click('#title [data-a=weeklyopen]'); await p.click('[data-a=weeklyplay]'); assert.match(await p.locator('#dlg').innerText(),/Challenge complete/); assert.equal(await p.locator('#weeklyscore').inputValue(),G.weeklyScoreText(spec,complete)); assert.match(await p.locator('#stats').innerText(), /Year 1, fall[\s\S]*Week 52/); assert.ok(await p.locator('#soon').isHidden());
  if(process.env.SHOT) await p.screenshot({path:`${process.env.SHOT}weekly-result-${width}-${colorScheme}.png`}); await p.click('#dlg [data-a=weeklyleave]'); assert.deepEqual(await normal(p),slots); assert.equal(calls.length,before);
  await p.context().close();
}
// what one game says never shows in the other, however fast the player moves between them (#321)
{ const p = await (await b.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'})).newPage(); p.setDefaultTimeout(60000); p.on('pageerror', e=>errs.push(e.message)); await p.clock.install({time:new Date(date)});
  await p.addInitScript(s => { localStorage.setItem('roomtogrow1',s); },own[0]); await p.goto(process.env.URL || 'http://localhost:8787/');
  const said = () => p.evaluate(() => [document.getElementById('toast').textContent, document.querySelectorAll('#toast.on, #banner.on').length]), calm = async () => { for(let i=0;i<5 && await p.locator('#dlg[open]').count();i++) await p.locator('#dlg .col button').first().click(); };
  await p.click('#title [data-a=play]'); await calm(); await p.click('#next'); await calm(); assert.ok((await said())[0]); await p.click('#menu'); await p.click('#body [data-a=title]');
  await p.click('[data-a=weeklyopen]'); await p.click('[data-a=weeklyplay]'); assert.deepEqual(await said(),['',0],'own game heard in the challenge'); await p.clock.runFor(3000); assert.deepEqual(await said(),['',0]);
  await p.click('#next'); await calm(); assert.ok((await said())[0]); await p.click('#menu'); await p.click('#body [data-a=weeklyleave]'); await p.click('#title [data-a=play]'); assert.deepEqual(await said(),['',0],'challenge heard in the own game'); await p.clock.runFor(3000); assert.deepEqual(await said(),['',0]);
  await p.context().close(); }
await b.close(); assert.deepEqual(errs,[]); console.log('Weekly challenge: deterministic start, isolated save/resume/restart and shareable score at phone/tablet widths.');
