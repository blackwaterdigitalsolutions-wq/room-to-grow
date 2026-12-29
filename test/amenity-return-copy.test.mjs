import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const src = ui.slice(ui.indexOf('  const amenityReturn ='),ui.indexOf('  const workNote ='));
const text = new Function('usd','wks',src+'return amenityReturn;')(G.usd,n=>n+' weeks');
test('amenity breakdown adds up to existing net estimate and leaves rules and state alone',()=>{
 const s=ready({week:25,hotels:1,cond:65,rep:55}),h=G.mine(s)[0];
 for(const k of Object.keys(G.AM).filter(k=>G.AM[k].t<=h.t&&!h.am.includes(k))){
  const before=JSON.stringify(s), a=G.workGain(s,h,'amen',k,true);assert.equal(JSON.stringify(s),before);
  assert.equal(a.gross-a.cost,a.net);
  assert.equal(a.net,G.workGain(s,h,'amen',k));
 }
 assert.match(text({gross:900,cost:520,net:380},20000),/\$380 more a week.*Pays back in about 53 weeks.*Sales \+\$900, running costs \+\$520 a week/);
 assert.match(text({gross:640,cost:790,net:-150},20000),/\$150 less a week.*No payback at this forecast.*Sales \+\$640, running costs \+\$790 a week/);
 assert.match(text({gross:100,cost:100,net:0},20000),/No extra profit.*No payback at this forecast/);
 const promo=readFileSync(new URL('../public/js/tab-promo.js',import.meta.url),'utf8');
 assert.match(promo,/Before ads:/);assert.match(promo,/Net subtracts the campaign price/);
});
