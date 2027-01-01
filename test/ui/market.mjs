// Market directory and portfolio trade on real phone and tablet screens, in both themes.
import { yes } from '../tools/yes.mjs'; import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
const s=ready({week:300,cash:100e6,rivals:4});s.house.on=1;s.me.cash=1e6;s.fresh=[];
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const errors=[];
for (const width of [360,390,820]) for(const colorScheme of ['light','dark']) {
  const ctx=await b.newContext({viewport:{width,height:820},colorScheme,reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
  const body=()=>p.locator('#body').innerText(), fits=async()=>assert.equal(await p.locator('#body').evaluate(e=>e.scrollWidth>e.clientWidth),false);
  await p.goto(process.env.URL||'http://localhost:8787/');await p.evaluate(x=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);},JSON.stringify(s));await p.reload();await p.click('[data-a=play]');
  await p.click('#goto');await p.click('#body .tile[data-v=stocks]');
  for(let i=1;i<=6;i++){await p.click(`[data-a=marketsector][data-v="${i}"]`);assert.equal(await p.locator('[data-a=stk]').count(),8);await fits();}
  await p.click('[data-a=marketsector][data-v="3"]');assert.match(await body(),/Fennimarsh Motors/);
  if(process.env.SHOT&&width!==360)await p.screenshot({path:`${process.env.SHOT}market-${width}-${colorScheme}.png`});
  await p.click('[data-a=stk][data-v=FNMR]');await fits();
  for(const label of ['All its shares','Year high','Year low','Price to profit','Dividend','Who owns it','Trade'])assert.ok((await body()).includes(label),label);
  await p.locator('#rtrade').evaluate(e=>{e.value=10;e.dispatchEvent(new Event('input',{bubbles:true}));});await p.click('[data-a=rgo]'); await yes(p);
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
  assert.ok((await saved()).me.port.FNMR.n>0);
  if(process.env.SHOT&&width!==360)await p.screenshot({path:`${process.env.SHOT}quote-${width}-${colorScheme}.png`});
  await p.click('[data-a=purse][data-v=co]');await p.locator('#rtrade').evaluate(e=>{e.value=1;e.dispatchEvent(new Event('input',{bubbles:true}));});await p.click('[data-a=rgo]'); await yes(p);
  assert.ok((await saved()).fund.port.FNMR.n>0);assert.ok((await saved()).me.port.FNMR.n>0);await fits();
  await ctx.close();
}
await b.close();assert.deepEqual(errors,[]);
