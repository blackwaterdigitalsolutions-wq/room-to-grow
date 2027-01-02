// Tester reports: presentation only, no new economic thresholds or game state.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
const file = n => readFileSync(new URL('../public/' + n, import.meta.url), 'utf8');
const ui = file('js/ui.js');
const extract = (start, end) => ui.slice(ui.indexOf(start), ui.indexOf(end));
const pays = new Function(extract('  const paysInTenYears =', '  const amenityReturn =') + 'return paysInTenYears;')();
const priceBtn = new Function('usd', 'exact', extract('  const moneyAttrs =', '  const moneyBtn =') + extract('  const priceBtn =', '  // why a price') + 'return priceBtn;')(G.usd, G.usd);
test('negative, zero and ten-year-plus returns are not recommended', () => {
  for (const [gain, cost, good] of [[-880,220000,false],[-830,736000,false],[3,81000,false],[0,100,false],[1000,520000,true],[1000,520001,false],[NaN,100,false]]) {
    assert.equal(pays(gain,cost),good);
    const b=priceBtn(cost,'work','wing,10',1e8,false,'',!pays(gain,cost));
    assert.equal(b.includes('class="price caution"'),!good);
    assert.ok(!b.includes('disabled'),'still a choice');
  }
  const s=G.newGame(1,'normal','starlite',2,'tycoon'),h=G.mine(s)[0],before=JSON.stringify(s);
  const wing=G.workGain(s,h,'wing',40), pool=G.workGain(s,h,'amen','pool',true);
  assert.ok(wing<0); assert.equal(pays(wing,G.workBill(s,h,'wing',40)),false);
  assert.ok(pool.net>0); assert.equal(pays(pool.net,G.workBill(s,h,'amen','pool')),false);
  assert.equal(JSON.stringify(s),before);
});
test('negative zero is formatted as zero, not as a loss', () => {
  for(const x of [-0,-.0001,-.49,0,.49])assert.equal(G.usd(x),'$0');
  assert.equal(G.usd(-.5),'-$1');
  assert.equal(G.usd(-1),'-$1');
});
test('Millbrook guest share waits for actual nights; room share is correct from the start', () => {
  const c=G.CITY.findIndex(x=>x.n==='Millbrook');
  for(const seed of [1,2,3,4,5,42,101]){
    const s=G.newGame(seed,'normal','starlite',2,'tycoon',c);
    const a=G.cityPart(s,c), you=a.find(x=>x.o==='you');
    assert.equal(you.guests,0); assert.equal(G.wholePcts(a.map(x=>x.rooms))[a.indexOf(you)],11);
    assert.ok(a.every(x=>x.guests===0));
    G.step(s); const b=G.cityPart(s,c), player=b.find(x=>x.o==='you');
    const hotels=s.hotels.filter(h=>G.cityOf(h)===c), all=hotels.reduce((n,h)=>n+h.nights,0);
    assert.ok(player.guests>0.08&&player.guests<0.12);
    assert.equal(player.guests,hotels.filter(h=>h.o==='you').reduce((n,h)=>n+h.nights,0)/all);
    assert.equal(G.wholePcts(b.map(x=>x.guests)).reduce((n,v)=>n+v,0),100);
  }
});
test('starting net worth reconciles with assets and debt, and a tap on cash explains the difference', () => {
  const s=G.newGame(1,'normal','starlite',2,'story');
  assert.equal(s.co.you.cash,240000);assert.equal(G.stake(s),58374);
  assert.equal(G.stake(s),s.co.you.cash+G.port(s)-s.co.you.debt);
  assert.match(extract('hudsummary: () =>','weekdetail: () =>'),/Company debt[\s\S]*Net worth/); // the bar shows cash, and a tap on it sets cash, debt and net worth side by side (#859)
});
test('bell has no empty sun circle; confetti only runs with an active visible banner', () => {
  const bell=extract('  const bell =','  function show(');
  assert.doesNotMatch(bell,/<circle cx="330"/);
  assert.match(bell,/<circle cx="215"/);
  assert.match(ui,/function party\(n = 70\) \{ if \(calm \|\| open \|\| \$\('dlg'\)\.open \|\| !\$\('banner'\)\.classList\.contains\('on'\)\) return/);
  assert.doesNotMatch(file('js/tab-moments.js'),/U\.party\(/);
  assert.match(file('world-rooms.css'),/\.rms\{[^}]*repeat\(auto-fit,/);
});
