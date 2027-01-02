// TestFlight reports #521, #526, #528, #529, #530: real controls on phones and tablets.
import assert from 'node:assert/strict';
import {chromium} from 'playwright-core';
import {game as G} from '../load.mjs';
import {ready} from '../tools/ready.mjs';
import { mapTools } from '../tools/pick.mjs';
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const errors=[], URL_=process.env.URL||'http://localhost:8787/';
const fixture=seed=>{
  const s=ready({seed,week:20,hotels:1,cash:118000,debt:250000,doneAll:false,cond:88,rep:72});
  s.mode='story';s.done=[0,1,2,...G.STEPGOALS];s.heard=0;s.ev=s.report=s.page=null;s.fresh=[];
  G.setFounder(s,{n:'Ann Lee',co:'Lee Hotels'});return s;
};
// Find a fixture in which the first three turns do not legitimately stop auto-play.
let s;
for(let seed=1;seed<200;seed++){
  const f=fixture(seed), copy=G.migrate(JSON.parse(JSON.stringify(f)));
  for(let i=0;i<3&&!copy.ev&&!copy.over&&!copy.report&&!copy.page;i++)G.step(copy);
  if(copy.week===23&&!copy.ev&&!copy.over&&!copy.report&&!copy.page&&!copy.late){s=f;break;}
}
assert.ok(s);
const sizes=[[360,740,'light'],[390,844,'dark'],[820,1180,'light'],[820,1180,'dark'],[740,360,'light']];
for(const [width,height,colorScheme] of sizes){
  const ctx=await b.newContext({viewport:{width,height},colorScheme,reducedMotion:'reduce'}),p=await ctx.newPage();
  p.setDefaultTimeout(10000);p.on('pageerror',e=>errors.push(e.message));
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
  const fits=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth && [...document.querySelectorAll('#body,#stats,#goal')].every(e=>e.scrollWidth<=e.clientWidth+1)));
  await p.goto(URL_);await p.evaluate(x=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);},JSON.stringify(s));await p.reload();await p.click('[data-a=play]');
  await mapTools(p);await p.click('#auto');assert.equal(await p.locator('#auto').getAttribute('aria-pressed'),'true');
  assert.match(await p.locator('#next').innerText(),/Stop auto-play/);
  await p.waitForFunction(w=>JSON.parse(localStorage.getItem('roomtogrow1')).week>=w,22);
  // Stop with the actual pointer while a fresh weekly message is visible.
  await p.click('#next');const stopped=(await saved()).week;
  assert.equal(await p.locator('#auto').getAttribute('aria-pressed'),'false');
  await p.waitForTimeout(1500);assert.equal((await saved()).week,stopped);
  assert.ok(await p.locator('#report-map').isVisible());await fits();
  if(width===360)await p.waitForTimeout(12500);
  await p.click('#report-map');assert.match(await p.locator('#dlgt').innerText(),/Week \d+ report/);assert.match(await p.locator('#dlg').innerText(),/Hotel forecast vs actual/);
  await p.click('#dlg [data-a=x]');
  // The report also persists in a page header; the goal offers real shortfall guidance.
  await p.click('#goal');assert.match(await p.locator('#body').innerText(),/company cash at today's opening terms/);assert.ok(await p.locator('#report-page').isVisible());
  await p.click('#subs [data-v=lots]');await p.locator('#body [data-a=lot]').first().click();assert.match(await p.locator('#head').innerText(),/lot/i);
  await p.click('#x');assert.equal(await p.locator('#head').innerText(),'Property office');assert.equal(await p.locator('#subs [data-v=lots]').getAttribute('aria-current'),'page');assert.ok(await p.locator('#body [data-a=lot]').first().isVisible());await p.click('#x');
  await p.click('#goto');await p.locator('#body [data-a=sel][data-v='+JSON.stringify(String(G.mine(s)[0].id))+']').first().click(); // the owned hotel on Go to
  if(!await p.locator('#rate').count())await p.click('#subs [data-v=run]');
  const r=p.locator('#rate'), target=await r.evaluate(e=>e.value===e.max?e.min:e.max);
  await r.fill(target);
  assert.equal(await p.locator('#rate-neighbors .me b').innerText(),'$'+target);
  assert.equal(await p.locator('#ratelab').innerText(),'$'+target+' a night');
  assert.ok(await p.locator('#promo-live .levels').count());await fits();
  await p.click('#subs [data-v=fix]');await fits();
  const last=p.locator('#body').locator('.item').last();await last.scrollIntoViewIfNeeded();await fits();
  if(process.env.SHOT)await p.screenshot({path:process.env.SHOT+'testflight-'+width+'-'+colorScheme+'.png'});
  await ctx.close();
}
await b.close();assert.deepEqual(errors,[]);
