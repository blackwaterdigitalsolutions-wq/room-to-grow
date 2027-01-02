// Evidence for the numbers-trust bundle, using real screens and deterministic saves.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { game as G } from '../load.mjs';
import { ready } from '../tools/ready.mjs';
const out=process.env.TRUST_SHOT;
if(out) mkdirSync(out,{recursive:true});
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
try {
 for(const [width,height,colorScheme,textSize] of [[360,740,'light'],[360,740,'dark','larger'],[390,844,'light'],[390,844,'dark'],[820,1180,'light'],[820,1180,'dark']]) {
  const ctx=await b.newContext({viewport:{width,height},colorScheme,reducedMotion:'reduce'}),p=await ctx.newPage(),errors=[];
  p.setDefaultTimeout(15000);p.on('pageerror',e=>errors.push(e.message));
  const load=async s=>{G.setFounder(s,{n:'Ann Lee',co:'Lee Hotels'});await p.goto(process.env.URL||'http://localhost:8787/');await p.evaluate(([x,t])=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);localStorage.setItem('rtg-turn-tip','1');localStorage.setItem('rtg-3d','off');if(t)localStorage.setItem('rtg-text',t);},[JSON.stringify(s),textSize]);await p.reload();await p.click('[data-a=play]');};
  const shot=async(name,sel)=>{if(sel){const el=p.locator(sel).first();await el.waitFor({state:'visible'});await el.scrollIntoViewIfNeeded();}assert.ok(await p.evaluate(()=>[...document.querySelectorAll('#body, #hud, dialog[open]')].every(e=>e.scrollWidth<=e.clientWidth+1)),name+' overflow');if(out&&width!==360){await p.evaluate(()=>document.fonts.ready);await p.screenshot({path:out+'/'+name+'-'+width+'-'+colorScheme+'.png',animations:'disabled'});}};
  const go=(a,v='')=>p.evaluate(([a,v])=>{const e=document.createElement('button');e.dataset.a=a;e.dataset.v=v;document.querySelector('#body').append(e);e.click();},[a,v]);
  const s=ready({seed:1,week:6,hotels:1,cash:85000,debt:250000,doneAll:false});s.mode='story';s.heard=0;s.done=[0,1,2];s.ch=99;G.step(s);s.ev=s.report=null;assert.ok(s.led.net>0);
  const g=JSON.parse(JSON.stringify(s));g.heard=2;g.done=[0,1,2,3,14,7];assert.equal(G.nextGoal(g),5);await load(g);await shot('goal','#goal');assert.ok(await p.locator('#goal .gh').isVisible());assert.match(await p.locator('#goal .gp').innerText(),/last week after company costs/);await load(s);await go('go','deals');const hint=p.locator('#body .nudge').filter({hasText:'short'});assert.ok(await hint.count());assert.doesNotMatch(await hint.innerText(),/Get weekly company cash flow positive/);await hint.scrollIntoViewIfNeeded();await shot('second-hotel');
  await go('sel',G.mine(s)[0].id);if(await p.locator('#subs [data-v=run]').count())await p.click('#subs [data-v=run]');await shot('run-forecast','#ratefc');
  await go('go','bank');await shot('money','#body');
  await load(s);await p.click('#next');await shot('week-result','.week-result');
  const q=ready({week:13,hotels:1,cash:1e6,debt:0,scen:'mess'});q.qtr.nw=-294000;G.step(q);q.ev=null;await load(q);await shot('quarter-review','#dlg[open] [data-a=rok]');assert.equal(await p.locator('#dlg .grade b').innerText(),'A');
  if(width===390&&colorScheme==='light'){
   // Exercise a real generated no-choice letter, not just a seed with no event.
   let letter=null;
   for(let seed=1;seed<200&&!letter;seed++){
    const before=ready({seed,week:30,hotels:2,cash:3e6}), after=JSON.parse(JSON.stringify(before)); G.step(after);
    if(after.ev&&G.evView(after).t==='A letter from Uncle Walt'&&!after.report&&!after.page&&!after.over)letter=before;
   }
   assert.ok(letter,'a real Walt-letter turn');
   await load(letter);await p.click('#next');await shot('letter-result','.week-result');
   assert.equal(await p.locator('#dlg[open]').count(),0,'no trivial letter modal');
   const after=await p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')));
   assert.equal(after.ev,null);assert.ok(after.feed.some(f=>f.t.includes('Uncle Walt:')),'letter in news');
   const fresh=G.newGame(3,'normal','starlite',2,'story');
   await load(fresh);
   for(let turn=0;turn<6;turn++){
    await p.click('#next');
    for(let n=0;n<3&&await p.locator('#dlg[open]').count();n++){
     const d=p.locator('#dlg[open]');
     assert.doesNotMatch(await d.innerText(),/A letter from Uncle Walt/);
     const action=d.locator('[data-a=ev], [data-a=rok]').first();
     if(!await action.count())break;
     await action.click();
    }
    assert.equal(await p.evaluate(()=>JSON.parse(localStorage.getItem('roomtogrow1')).week),turn+2);
   }
  }
  assert.deepEqual(errors,[]);await ctx.close();
 }
} finally {await b.close();}
