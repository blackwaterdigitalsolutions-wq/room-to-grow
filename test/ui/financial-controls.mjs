// Regression: quoted large transactions must wait for a second tap, and cancel must leave both accounts untouched.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const s = ready({week:331,hotels:8,cash:1e9,debt:1e6,mgrs:true,cond:85,rep:80,doneAll:true});
s.me.cash=2e7; s.fresh=[]; s.ev=null; s.report=null; s.over=null; s.founder={...s.founder,n:'Ann Lee',co:'Lee Hotels',set:1}; s.hq.lv=3; G.newExecs(s); G.hireExec(s,s.hq.pool.findIndex(p=>p.r==='cre'));
const browser=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
for(const [width,colorScheme] of [[360,'light'],[390,'light'],[390,'dark'],[820,'light'],[820,'dark']]){
 const ctx=await browser.newContext({viewport:{width,height:850},colorScheme,reducedMotion:'reduce'}),p=await ctx.newPage();p.setDefaultTimeout(10000);
 await p.addInitScript(s=>{if(!localStorage.getItem('roomtogrow1'))localStorage.setItem('roomtogrow1',s);},JSON.stringify(s)); await p.goto(process.env.URL||'http://localhost:8787/'); await p.click('[data-a=play]');
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1'))),go=async(a,v)=>p.evaluate(([a,v])=>{const b=document.createElement('button');b.dataset.a=a;b.dataset.v=v;document.querySelector('#body').append(b);b.click();},[a,v]);
 const shot=async name=>{if(process.env.SHOT && width!==360)await p.screenshot({path:process.env.SHOT+name+'-'+width+'-'+colorScheme+'.png'});};
 await go('hqgo','top'); await p.click('[data-a=bigline][data-v="6"]'); assert.equal((await saved()).hq.bigAuto,true); assert.match(await p.locator('#body').innerText(),/2% of the lower/); await shot('executive-limit');
 await go('go','shop');const yacht=p.locator('[data-a=buything][data-v=yacht]');const before=await saved(),cost=Number(await yacht.getAttribute('data-cost'));await yacht.click();assert.match(await p.locator('#dlg').innerText(),/Yacht.*personal cash/s);assert.equal((await saved()).me.cash,before.me.cash);await shot('yacht-confirm');await p.click('#dlg [data-a=x]');assert.equal((await saved()).me.cash,before.me.cash);await yacht.click();await p.click('#dlg [data-a=sure]');const after=await saved();assert.equal(after.me.cash,before.me.cash-cost);assert.equal(after.co.you.cash,before.co.you.cash);if(await p.locator('#dlg[open] [data-a=x]').count())await p.locator('#dlg[open] [data-a=x]').first().click();
 await go('go','repay'); const clear=p.locator('[data-a=repay]').last();const debt=await saved();await clear.click();assert.match(await p.locator('#dlg').innerText(),/company cash/);assert.equal((await saved()).co.you.debt,debt.co.you.debt);await shot('repay-confirm');await p.click('#dlg [data-a=sure]');assert.equal((await saved()).co.you.debt,0);
 await go('go','stocks');await p.click('#subs [data-v=securities]');await p.click('[data-a=secowner][data-v=co]');await p.locator('[data-a=secbuy]').click();assert.match(await p.locator('#dlg').innerText(),/company cash/);await shot('bond-confirm');await p.click('#dlg [data-a=x]');assert.equal((await saved()).securities.co.length,0);
 assert.equal(await p.locator('#body').evaluate(e=>e.scrollWidth>e.clientWidth+1),false);await ctx.close();
}
await browser.close();
