import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';

test('reputation goal has a canonical explicit scale without changing the target', () => {
  const s = ready({week: 1, hotels: 1});
  G.mine(s).forEach(h=>h.rep=65);
  assert.equal(G.GO[1].p(s),1);
  assert.equal(G.goalName(s,1),'Earn a reputation of 65 out of 100');
  const ui = readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8');
  assert.match(ui,/banner\('Goal done', `\$\{goalName\(S, i\)\}/);
});
test('a high net worth grade explains negative cash separately and labels change', () => {
  const s = ready({week: 14, hotels: 1}); s.report = {w:13, net:-14000, rev:100000, now:1200000, was:800000, grade:'A', best:null, worst:null, riv:[null,null,null,null]};
  let message, rows;
  const ui = readFileSync(new URL('../public/js/ui.js',import.meta.url),'utf8'), code=ui.slice(ui.indexOf('  function report()'),ui.indexOf('  function report()')+ui.slice(ui.indexOf('  function report()')).indexOf('\n  }')+4);
  const d={querySelector:sel=>sel==='.figs'?null:{after:()=>{}}};
  const f=new Function('S','$','show','figs','usd','RIV','CO','document',code+'; return report;');
  // Report uses only its snapshot for the grade and displayed change.
  f(s,()=>d,(_t,b)=>{message=b;},r=>{rows=r;return '';},G.usd,G.RIV,G.CO,{createElement:()=>({})})();
  assert.match(message,/grade measures net worth growth, not cash earned/);
  assert.match(message,/lost cash this quarter/);
  assert.deepEqual(rows.find(r=>r[0]==='Net worth change').slice(0,2),['Net worth change','+'+G.usd(400000)]);
});
