// Listed sellers, financing and the owner's display-only market listing.
import assert from 'node:assert/strict';
import { mkdirSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { ready } from '../tools/ready.mjs';
import { game as G } from '../load.mjs';
const s = ready({week:300, hotels:4, cash:50e6, rivals:4});
s.house.on=1; s.me.cash=1e6; s.founder={...s.founder,n:'Ann Lee',co:'Lee Hotels',set:1}; s.fresh=[];
assert.ok(G.goPublic(s,.3)); s.fresh=[];
const near = structuredClone(s); near.pub.own=.4995; near.pub.cool=0; near.pub.sh=11111111.11;
const priv = JSON.parse(JSON.stringify(s)); priv.pub.own=1; priv.pub.sent=1.2;
assert.ok(G.goPrivate(priv)); priv.fresh=[];
const rival = s.hotels.find(h=>h.o!=='you'&&h.o!=='ind'&&G.cityOf(h)===0&&!h.work);
assert.ok(rival); rival.ask=.95; rival.cool=0;
const listed = JSON.parse(JSON.stringify(s)); listed.co.you.cash=100; assert.ok(G.talkOpen(listed,listed.hotels.find(h=>h.id===rival.id)));
const unlisted=JSON.parse(JSON.stringify(listed)); const other=unlisted.hotels.find(h=>h.id===rival.id); other.ask=0; assert.ok(G.talkOpen(unlisted,other));
const b=await chromium.launch({channel:process.env.CI?undefined:'chrome',executablePath:process.env.CHROME,args:['--no-sandbox','--disable-3d-apis']});
const out=process.env.SHOT; if(out) mkdirSync(out,{recursive:true});
try {
  for(const width of [360,390,820]) for(const colorScheme of ['light','dark']){
    const ctx=await b.newContext({viewport:{width,height:width===820?1180:844},colorScheme,reducedMotion:'reduce'}), p=await ctx.newPage(), errors=[];
    p.setDefaultTimeout(15000); p.on('pageerror',e=>errors.push(e.message));
    await p.goto(process.env.URL||'http://localhost:8787/');
    const load=async x=>{await p.evaluate(x=>{localStorage.clear();localStorage.setItem('roomtogrow1',x);},JSON.stringify(x));await p.reload();await p.click('[data-a=play]'); if(await p.locator('#app.open').count())await p.click('#x');await p.click('#goto');};
    const body=p.locator('#body'), own=body.locator('[data-a=tab][data-v=public].stk'), shot=async n=>{assert.ok(await body.evaluate(e=>e.scrollWidth<=e.clientWidth+1));if(out&&width!==360)await p.screenshot({path:`${out}/${n}-${width}-${colorScheme}.png`});};
    await load(s); await body.locator('.tile[data-v=stocks]').click();
    await p.click('[data-a=marketsector][data-v="0"]'); assert.match(await own.innerText(),/Lee Hotels[\s\S]*You own 70%/); await own.scrollIntoViewIfNeeded(); await shot('exchange-all');
    await p.click('[data-a=marketsector][data-v="1"]'); assert.equal(await own.count(),1); await own.scrollIntoViewIfNeeded(); await shot('exchange-hotels');
    await own.click(); assert.match(await body.innerText(),/Your stake/);
    await load(near); await body.locator('.tile[data-v=stocks]').click(); await p.click('[data-a=marketsector][data-v="0"]'); assert.match(await own.innerText(),/You own 49.9%/); await own.click(); assert.match(await body.innerText(),/49.9%/); assert.match(await body.innerText(),/11,111,111/); await shot('ownership');
    await load(priv); await body.locator('.tile[data-v=stocks]').click(); for(const v of [0,1]){await p.click(`[data-a=marketsector][data-v="${v}"]`);assert.equal(await own.count(),0);}
    for(const [x,name] of [[listed,'listed'],[unlisted,'unlisted']]){
      await load(x); await body.locator(`[data-a=sel][data-v="${rival.id}"]`).click();
      assert.match(await body.innerText(),name==='listed'?/Listed for sale/:/Unsolicited approach/);
      assert.equal(await body.locator('.terms [data-v=carry]').count(),name==='listed'?1:0);
      assert.match(await p.locator('#split').innerText(),/Minimum cash at closing[\s\S]*Maximum loan on this purchase[\s\S]*Company cash needed/);
      if(name==='listed')assert.match(await body.locator('#carry-saving').innerText(),/cash needed today|No cash saving today/);
      await shot('table-'+name); await body.locator('#split').scrollIntoViewIfNeeded(); await shot('finance-'+name);
    }
    assert.deepEqual(errors,[]); await ctx.close();
  }
} finally {await b.close();}
console.log('Exchange own listing, listed and unsolicited talks, purchase financing.');
