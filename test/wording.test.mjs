import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { game } from './load.mjs';
import { ready } from './tools/ready.mjs';

const read = f => readFileSync(new URL('../public/js/' + f, import.meta.url), 'utf8');

test('tab-execs pts() says 1 point when rounded value is 1 (not 1 points) and served() handles 1 year', () => {
  const src = read('tab-execs.js');
  const ptsLine = src.match(/pts = n => \{[\s\S]*?\};/)?.[0];
  assert.ok(ptsLine, 'pts formatter should exist');
  const pts = new Function(`const ${ptsLine} return pts;`)();
  assert.equal(pts(1), '1 point');
  assert.equal(pts(1.02), '1 point');
  assert.equal(pts(-0.98), '1 point');
  assert.equal(pts(1.5), '1.5 points');
  assert.equal(pts(2), '2 points');
  assert.equal(pts(0), '0 points');

  const servedLine = src.match(/served = n => \{[\s\S]*?\};/)?.[0];
  assert.ok(servedLine, 'served formatter should exist');
  const served = new Function(`const ${servedLine} return served;`)();
  assert.equal(served(0), 'less than a week');
  assert.equal(served(1), '1 week');
  assert.equal(served(2), '2 weeks');
  assert.equal(served(52), '1 year');
  assert.equal(served(104), '2 years');
});

test('ui.js sgn() never prints -0.0% in red for tiny moves', () => {
  const src = read('ui.js');
  const sgnLine = src.match(/sgn = x => \{[\s\S]*?\};/)?.[0];
  assert.ok(sgnLine, 'sgn formatter should exist');
  const sgn = new Function(`const ${sgnLine} return sgn;`)();
  assert.equal(sgn(0), '<b class="">0.0%</b>');
  assert.equal(sgn(-0.0001), '<b class="">0.0%</b>');
  assert.equal(sgn(0.0001), '<b class="">0.0%</b>');
  assert.equal(sgn(0.012), '<b class="good">+1.2%</b>');
  assert.equal(sgn(-0.012), '<b class="bad">-1.2%</b>');
});

test('tab-raid move() never prints Down 0.0% or Up 0.0% for tiny moves', () => {
  const src = read('tab-raid.js');
  const moveLine = src.match(/move = x => \{[\s\S]*?\};/)?.[0];
  assert.ok(moveLine, 'move formatter should exist');
  const move = new Function(`const ${moveLine} return move;`)();
  assert.equal(move(0), '<em>0.0%</em>');
  assert.equal(move(-0.0001), '<em>0.0%</em>');
  assert.equal(move(0.0001), '<em>0.0%</em>');
  assert.equal(move(0.025), '<em class="up">Up 2.5%</em>');
  assert.equal(move(-0.025), '<em class="dn">Down 2.5%</em>');
});

test('crew.js POST fx() uses singular point when value rounds to 1.0', () => {
  assert.equal(game.POST.chef.fx(4), 'Food and bar income up 16%, reputation 1.0 point higher');
  assert.equal(game.POST.chef.fx(2), 'Food and bar income up 8%, reputation 0.5 points higher');
  assert.equal(game.POST.desk.fx(1 / 0.6), 'Reputation 1.0 point higher');
  assert.equal(game.POST.desk.fx(3), 'Reputation 1.8 points higher');
});

test('tab-staff.js uses singular point when rounded reputation gain is 1.0', () => {
  const src = read('tab-staff.js');
  assert.ok(src.includes("d.rep.toFixed(1)} point${+d.rep.toFixed(1) === 1 ? '' : 's'} higher"));
});

test('usd() never rounds a thousand up to $1000k, or a million up to $1000M', () => {
  assert.equal(game.usd(999499), '$999k');
  assert.equal(game.usd(999500), '$1.00M');
  assert.equal(game.usd(999999), '$1.00M');
  assert.equal(game.usd(-999600), '-$1.00M');
  assert.equal(game.usd(1e6), '$1.00M');
  assert.equal(game.usd(999.6e6), '$1.00B');
  for (let x = 1; x < 9e11; x *= 1.0007) assert.doesNotMatch(game.usd(x), /\d{4}[kMB]/, String(x));
});

test('the brand box holds a whole company name', () => {
  assert.ok(read('ui.js').includes('id="brandname" maxlength="${COLEN}" value="${esc(brandName) || S.founder.co'));
});

test('departments and city rules read well inside their messages', () => {
  const said = [], s = ready({ cash: 5e7, hotels: 4 }); s.hq.lv = 4;
  for (const k of Object.keys(game.DEPT)) for (let i = 0; i < 2; i++) { s.fresh = []; assert.ok(game.growDept(s, k), k); said.push(s.fresh[0]); }
  assert.ok(said.includes('Your engineering team is up and running.') && said.includes('Your engineering team got bigger.'));
  for (const t of said) assert.match(t, /^Your [a-z ]+ (team|lab|desk) (is up and running|got bigger)\.$/);
  const t = ready({}); game.hallOpen(t); const c = t.cities[0], h = game.hallOf(t, c); h.vote = h.race = null; h.next = h.elect = t.week + 50;
  h.laws = Object.keys(game.BYLAW).map(k => ({ k, from: 1, until: t.week })); t.fresh = []; game.hallWeek(t);
  assert.ok(t.fresh.includes(`The two years are up for local breakfasts in ${game.CITY[c].n}.`), t.fresh.join(' '));
  assert.equal(t.fresh.filter(x => /^The two years are up for (a |quicker|quiet|striped|local|building)/.test(x)).length, Object.keys(game.BYLAW).length);
});
