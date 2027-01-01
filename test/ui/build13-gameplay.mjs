// Build 13 gameplay: multi-lender contracts, office hiring, and inspected purchase options.
// Use real screens at phone and tablet sizes in both themes, with reduced motion.
import { yes } from '../tools/yes.mjs';
import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const s=ready({week:160,hotels:4,cash:15e6,debt:0,cond:85,rep:75});
s.founder={...s.founder,n:'Ann Lee',co:'Lee Hotels',set:1};s.fresh=[];s.ev=s.report=null;
s.hq.lv=1;G.newExecs(s);
for(const r of ['coo','cfo']) assert.ok(G.hireExec(s,s.hq.pool.findIndex(p=>p.r===r)));
const h=s.hotels.find(h=>h.o==='ind'&&!h.work&&s.cities.includes(G.cityOf(h)));h.flaw={k:'roof',known:false};h.seen=false;h.cool=0;s.fresh=[];
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']}),errors=[];
for(const width of [360,820])for(const colorScheme of ['light','dark']){
 const ctx=await b.newContext({viewport:{width,height:850},colorScheme,reducedMotion:'reduce'}),p=await ctx.newPage();
 p.setDefaultTimeout(12000);p.on('pageerror',e=>errors.push(e.message));
 await p.addInitScript(x=>localStorage.setItem('roomtogrow1',x),JSON.stringify(s));
 await p.goto(process.env.URL||'http://localhost:8787/');await p.click('[data-a=play]');
 const saved=()=>p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
 const fits=()=>p.evaluate(()=>document.querySelector('#body').scrollWidth<=document.querySelector('#body').clientWidth+1);
 const shot=async k=>{if(process.env.SHOT)await p.screenshot({path:`${process.env.SHOT}build13-${k}-${width}-${colorScheme}.png`});};
 await p.click('#goto');await p.click('#body .tile[data-v=bank]');
 for(const k of ['vale','moss']){
  await p.click(`[data-a=termbank][data-v=${k}]`);
  await p.locator('#money-exact-term-borrow').fill('12345');
  await p.click('[data-a=termborrow]'); await yes(p);
 }
 let x=await saved();assert.deepEqual(x.termLoans.map(l=>l.bank),['vale','moss']);assert.equal(x.bank.k,'vale');assert.equal(x.termLoans[1].amt,12345);assert.ok(await fits());await shot('bank');
 await p.click('#subs [data-v=repay]');assert.match(await p.locator('#body').innerText(),/Vale Savings.*Mossgate Mutual/s);assert.ok(await fits());
 await p.click('#x');await p.click('#goto');await p.click('#body .tile[data-v=money]');await p.click('#subs [data-v=hq]');
 assert.match(await p.locator('[data-a=hqin][data-v=top]').innerText(),/Hire and manage executives/);
 await p.click('[data-a=hqin][data-v=top]');assert.match(await p.locator('#body').innerText(),/2 of 8 seats/);await shot('executives');
 const idx=(await saved()).hq.pool.findIndex(p=>p.r==='cmo');await p.click(`[data-a=exhire][data-v="${idx}"]`);await p.locator("[data-a=exhireok]").first().click();assert.ok((await saved()).hq.exec.cmo);assert.ok(await fits());
 await p.click('#x');await p.click(`#city [data-a=sel][data-v="${h.id}"]`);
 await p.click('[data-a=inspect]');await p.click('[data-a=talk]');await p.click('[data-a=term][data-v=asis]');
 const cheaper=+await p.locator('#offer').inputValue();await p.click('[data-a=term][data-v=repair]');
 assert.ok(+await p.locator('#offer').inputValue()>cheaper);assert.match(await p.locator('#body').innerText(),/Seller completes work before closing/);assert.ok(await fits());await shot('inspection');
 await ctx.close();
}
await b.close();assert.deepEqual(errors,[]);
