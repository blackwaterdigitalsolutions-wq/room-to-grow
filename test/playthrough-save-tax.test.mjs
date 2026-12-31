import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const copy = s => JSON.parse(JSON.stringify(s));
const fixture = () => {
  const s = ready({week:104,hotels:4,cash:5e6,rep:80}); G.launch(s,'Harbor');
  for (const r of ['ops','fin','mkt','dev']) {const i=s.pool.findIndex(p=>p.r===r); if(i>=0) G.hire(s,i);}
  s.hq.lv=2; for(const r of ['coo','cfo','cmo']) s.hq.exec[r]={r,name:'Ada Bell',k:4,pay:2560,mood:75,face:1,since:100,on:{},lim:1,used:{w:104,x:0},log:[],lead:5,loy:80};
  G.mine(s)[0].con={n:'Harbor Rail',w:'crew rooms',rooms:5,rate:100,until:118,rep:60};
  return s;
};
test('damaged saved fields repair before they can poison weekly company cash and worth',()=>{
  for(const [path,values] of [
    ['wage',[undefined,'bad']],['brand',['bad']],['brand.str',[undefined,'bad']],['awards',['bad']],['team',['bad']],['team.ops',['bad']],['team.mkt',['bad']],['team.dev',['bad']],['team.fin.pay',[undefined,'bad']],['hold',['bad']],['hq.exec.cmo',['bad']],['hq.exec.cfo.pay',[undefined,'bad']],['hq.exec.cfo.k',[undefined,'bad']],['hotel.more',['bad']],['hotel.px',['bad']],['hotel.con',['bad']],['hotel.con.rooms',[undefined,'bad']],['hotel.con.rate',[undefined,'bad']]
  ]) for(const value of values){
    const s=copy(fixture()),parts=path.split('.');let o=parts[0]==='hotel'?(parts.shift(),G.mine(s)[0]):s;
    for(const k of parts.slice(0,-1)) o=o[k];
    if(value===undefined) delete o[parts.at(-1)];else o[parts.at(-1)]=value;
    const t=G.migrate(s);assert.ok(Number.isFinite(t.co.you.cash)&&Number.isFinite(G.stake(t)),path);
    for(let i=0;i<2;i++){t.ev=null;t.report=null;G.step(t);assert.ok(Number.isFinite(t.co.you.cash)&&Number.isFinite(G.stake(t)),path);}
  }
});
test('tax explanation appears once before a known bill, survives reload and leaves cash in the company',()=>{
  const s=ready({week:20,hotels:4,cash:5e6});s.tax.free=0;s.bk.cur.rev=1e5;s.led={net:1e5};
  const cash=s.co.you.cash; G.taxWeek(s); assert.equal(s.tax.acc,21000);assert.equal(s.co.you.cash,cash);assert.equal(s.tax.explained,1);
  assert.equal(s.feed.filter(f=>f.t.includes('first $250k of company profit')).length,1);
  const t=G.migrate(copy(s));t.week++;G.taxWeek(t);assert.equal(t.feed.filter(f=>f.t.includes('first $250k of company profit')).length,1);
  t.week=26;G.taxWeek(t);assert.equal(t.led.tax,21000);assert.equal(t.co.you.cash,cash-21000);
});
test('pre-save guard does not overwrite the last good bytes if financial values are invalid',()=>{
  const src=readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8');
  const guard=src.slice(src.indexOf('  const finiteCompany ='),src.indexOf('  const loads ='));
  const save=src.slice(src.indexOf('  const save ='),src.indexOf('  // another tab'));
  const keep='const BACK=[],keepBack=()=>{};'; const run=new Function('S','put','damagedGame','num','stake','quiet','skipNormalSave','challenge','slotKey','slot','unsaved','warned',keep+guard+save+'save();');
  const s=fixture();let raw='last good',warn=0;const put=(k,v)=>{raw=v;return true;};
  run(s,put,()=>warn++,(...a)=>a.every(Number.isFinite),G.stake,false,false,null,()=> 'roomtogrow1',1,false,-99);
  assert.notEqual(raw,'last good');const good=raw;s.co.you.cash=NaN;
  run(s,put,()=>warn++,(...a)=>a.every(Number.isFinite),G.stake,false,false,null,()=> 'roomtogrow1',1,false,-99);
  assert.equal(raw,good);assert.equal(warn,1);
});
test('quarter-to-date tax view consumes losses and lifetime allowance before the actual bill',()=>{
  const s=ready({week:104,hotels:4,cash:5e6});s.tax.loss=4542;s.tax.free=250000;s.bk.cur.rev=268542;
  assert.deepEqual(G.taxPosition(s),{estimate:2940,lossLeft:0,freeLeft:0,nextBill:1});
  assert.equal(s.tax.free,250000);assert.equal(s.tax.loss,4542);
  s.bk.cur.rev=0;s.bk.cur.hq=10000;
  assert.equal(G.taxPosition(s).lossLeft,14542);
});
