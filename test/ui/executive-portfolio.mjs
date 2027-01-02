// The executive/business overview works on a narrow phone and tablet in both themes.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const s=ready({hotels:6,cash:8e7,week:100,mgrs:true}); s.hq.lv=1; G.newExecs(s); G.hireExec(s,0); G.goPublic(s,.3); s.fresh=[]; s.ev=null; s.report=null; s.over=null; s.founder={n:'Ann Lee',co:'Blackwater',p:0,logo:'bell',c:'teal',set:1};
const errors=[];
try {
  for(const width of [360,820]) for(const colorScheme of ['light','dark']) {
    const ctx=await b.newContext({viewport:{width,height:width===360?780:1100},colorScheme,reducedMotion:'reduce'});
    const p=await ctx.newPage();p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
    await p.goto(process.env.URL||'http://localhost:8787/');await p.evaluate(s=>{localStorage.clear();localStorage.setItem('roomtogrow1',JSON.stringify(s));},s);await p.reload();await p.click('[data-a=play]');
    const shot=async name=>{if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+name+'-'+width+'-'+colorScheme+'.png'});};
    const fits=async()=>assert.ok(await p.locator('#body').evaluate(e=>e.scrollWidth<=e.clientWidth+2));
    await p.click('#stats [data-v=cash]');assert.match(await p.locator('#dlgt').innerText(),/Company snapshot/);await shot('hud');await p.click('#dlg [data-a=x]');
    await p.click('#goto');await fits();await shot('company');
    await p.click('#body .tile[data-k=office]');await p.click('#subs [data-v=money]');await p.locator('#body [data-a=go][data-v=portfolio]').first().click();assert.match(await p.locator('#body').innerText(),/Company investments/);assert.match(await p.locator('#body').innerText(),/Personal investments/);await fits();await shot('portfolio');
    await ctx.close();
  }
} finally {await b.close();}
assert.deepEqual(errors,[]); console.log('Executive portfolio and HUD fit the phone and tablet in both themes.');
