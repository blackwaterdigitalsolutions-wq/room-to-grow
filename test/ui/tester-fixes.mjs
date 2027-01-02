// Tester #599/#600: real Improve and Rooms screens, phone/tablet, both themes.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
const b = await chromium.launch({ channel: process.env.CI ? undefined : 'chrome', executablePath: process.env.CHROME, args: ['--no-sandbox', '--disable-3d-apis'] }), errs = [];
const s = G.newGame(1, 'normal', 'starlite', 2, 'tycoon'), h = G.mine(s)[0];
s.co.you.cash = 2e6; s.founder = {...s.founder, n: 'Ann Lee', co: 'Lee Hotels', set: 1}; s.ev = null; s.fresh = [];
assert.ok(G.fits(h,'wing',40)); assert.ok(G.workGain(s,h,'wing',40)<0);
for(const [width, colorScheme] of [[360,'light'],[390,'dark'],[820,'light'],[820,'dark']]){
  const ctx = await b.newContext({ viewport: {width, height: 850}, colorScheme, reducedMotion: 'reduce'}), p=await ctx.newPage();
  p.setDefaultTimeout(12000); p.on('pageerror',e=>errs.push(e.message));
  await p.addInitScript(save=>{localStorage.setItem('roomtogrow1',save);},JSON.stringify(s));
  await p.goto(process.env.URL || 'http://localhost:8787/'); await p.click('[data-a=play]');
  await p.click('#stats [data-a=hudsummary]'); assert.match(await p.locator('#dlg').innerText(),/Company debt[\s\S]*Net worth/); await p.click('#dlg .report-close button');
  const sel=`[data-a=sel][data-v="${h.id}"]`;
  await p.waitForSelector(sel,{state:'attached'}); await p.locator(sel).first().dispatchEvent('click');
  await p.click('#subs [data-v=fix]');
  for(const v of ['wing,40','amen,pool']){
    const button=p.locator(`[data-a=work][data-v="${v}"]`);
    assert.equal(await button.isEnabled(),true);
    assert.match(await button.getAttribute('class'),/caution/);
    await button.click();
    if(v==='amen,pool'&&!await p.locator('#dlg[open]').count())continue;
    assert.doesNotMatch(await p.locator('#dlg [data-a=sure]').getAttribute('class'),/\bgo\b/);
    await p.click('#dlg [data-a=x]');
  }
  if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}tester-improve-${width}-${colorScheme}.png`});
  await p.click('#subs [data-v=rooms]');
  assert.equal(await p.locator('.rm').count(),1);
  const fill=await p.locator('.rms').evaluate(e=>e.querySelector('.rm').getBoundingClientRect().width/e.clientWidth);
  assert.ok(fill>.93,`single room card fills ${fill} of row at ${width}`);
  assert.equal(await p.evaluate(()=>document.querySelector('#body').scrollWidth>document.querySelector('#body').clientWidth+1),false);
  if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}tester-rooms-${width}-${colorScheme}.png`});
  await ctx.close();
}
await b.close(); assert.deepEqual(errs,[]);
