import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game as G } from './load.mjs';
import { ready } from './tools/ready.mjs';
const ui = readFileSync(new URL('../public/js/ui.js', import.meta.url), 'utf8');

const src = ui.slice(ui.indexOf('  const salaryText ='),ui.indexOf('  function pYou'));
const salaryText = new Function('salaryAt','TAX','usd','pc',src+'return salaryText;')(G.salaryAt,.3,G.usd,x=>Math.round(x*100)+'%');
test('salary explanation reconciles company pay, tax and personal receipt',()=>{
 const s=ready({week:20,hotels:1});
 s.me.pay=0;assert.match(salaryText(s),/No salary/);
 const office=G.office(s);s.me.pay=1;assert.equal(G.office(s)-office,G.PAYS[1]);assert.match(salaryText(s),/company pays \$1,000.*\$300.*\$700/);
 s.infl.p=1.5; G.econ(s); assert.match(salaryText(s),/company pays \$1,500.*\$450.*\$1,050/);
 assert.match(ui,/The company buys hotels with its own cash, never with yours/);assert.match(ui,/Auction bids use your own cash/);
});
