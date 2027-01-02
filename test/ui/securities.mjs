// Fixed income trading at the Exchange, including separate ownership and renewals.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
const s=ready({week:300,cash:100e6});s.me.cash=1e6;s.fresh=[];
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const errors=[];
for(const width of [360,390,820])for(const colorScheme of ['light','dark']){
  const ctx=await b.newContext({viewport:{width,height:820},colorScheme,reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
  const fits=async()=>assert.equal(await p.locator('#body').evaluate(e=>e.scrollWidth>e.clientWidth),false);
  await p.goto(process.env.URL||'http://localhost:8787/');await p.evaluate(x=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);},JSON.stringify(s));await p.reload();await p.click('[data-a=play]');
  await p.click('#goto');await p.click('#body .tile[data-v=stocks]');
  await p.click('[data-a=marketsector][data-v="7"]');assert.equal(await p.locator('[data-a=stk]').count(),5);
  await p.click('[data-a=marketsector][data-v="8"]');assert.equal(await p.locator('[data-a=stk]').count(),2);
  await p.click('#subs [data-v=securities]');
  await p.click('[data-a=secsel][data-v=n2]');await p.click('[data-a=secbuy]'); if (await p.locator('#dlg[open] [data-a=sure]').count()) await p.click('#dlg [data-a=sure]');await fits();
  assert.equal((await saved()).securities.me[0].k,'n2');
  await p.click('[data-a=secroll]');assert.equal((await saved()).securities.me[0].roll,true);
  await p.click('[data-a=secowner][data-v=co]');await p.click('[data-a=secsel][data-v=ca]');await p.locator('.money-picker input[type=text]').fill('1000');await p.click('[data-a=secbuy]'); if (await p.locator('#dlg[open] [data-a=sure]').count()) await p.click('#dlg [data-a=sure]');await fits();
  assert.equal((await saved()).securities.co[0].k,'ca');assert.equal((await saved()).securities.me.length,1);
  await p.click('[data-a=secsell]');assert.equal((await saved()).securities.co.length,0);
  await p.click('[data-a=secowner][data-v=me]');await p.click('[data-a=secsell]');assert.equal((await saved()).securities.me.length,0);
  await ctx.close();
}
await b.close();assert.deepEqual(errors,[]);
