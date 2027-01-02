// Private fundraising, ownership separation and trading the resulting listing.
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const s=ready({week:300,cash:100e6});s.me.cash=1e6;s.fresh=[];
const c=G.startupNew(s),ipo=G.startupNew(s), y=G.startupTicker(ipo.id);
G.startupInvest(s,ipo.id,'me',0);G.startupFinish(s,ipo,'ipo',10);
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const errors=[];
for(const width of [360,390,820])for(const colorScheme of ['light','dark']){
  const ctx=await b.newContext({viewport:{width,height:820},colorScheme,reducedMotion:'reduce'});
  const p=await ctx.newPage();p.setDefaultTimeout(8000);p.on('pageerror',e=>errors.push(e.message));
  const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
  const fits=async()=>assert.equal(await p.locator('#body').evaluate(e=>e.scrollWidth>e.clientWidth),false);
  await p.goto(process.env.URL||'http://localhost:8787/');await p.evaluate(x=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);},JSON.stringify(s));await p.reload();await p.click('[data-a=play]');
  await p.click('#goto');await p.click('#body .tile[data-v=stocks]');await p.click('#subs [data-v=vc]');
  await p.click('[data-a=ventureopen][data-v="'+c.id+'"]');
  assert.match(await p.locator('#body').innerText(),/Worth before this round/);await fits();
  await p.click('[data-a=venturebuy][data-v="0"]');
  assert.ok((await saved()).startups.active[0].me.n>0);
  await p.click('[data-a=ventureowner][data-v=co]');await p.click('[data-a=venturebuy][data-v="0"]');await fits();
  const a=(await saved()).startups.active[0];assert.ok(a.me.n>0&&a.co.n>0);
  await p.click('[data-a=ventureback]');await p.click('#subs [data-v=stocks]');
  await p.click('[data-a=stk][data-v="'+y+'"]');await p.click('[data-a=purse][data-v=me]');await fits();
  await p.locator('#rtrade').fill('-100');await p.click('[data-a=rgo]');assert.equal((await saved()).me.port[y],undefined);
  await ctx.close();
}
await b.close();assert.deepEqual(errors,[]);
