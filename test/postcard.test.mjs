// The words on a postcard. The company, brand and hotel names are typed by players, so none of them may carry markup, and a card is never blank.
import test from 'node:test'; import assert from 'node:assert/strict'; import { readFileSync } from 'node:fs'; import { game as G } from './load.mjs';
const read = f => readFileSync(new URL('../public/js/' + f + '.js', import.meta.url), 'utf8'), { CARD, CITY } = new Function(read('engine') + read('cities') + read('founder') + read('postcard') + ';return { CARD, CITY };')();
const game = (co, more = {}) => { const s = G.newGame(12, 'normal', 'starlite'); s.founder = { ...s.founder, co }; return Object.assign(s, more); }, mine = s => s.hotels.find(h => h.o === 'you');
test('a card says the city, the company and the game', () => assert.deepEqual(CARD.words(game('Lee Hotels'), 0), { city: 'Port Avalon', co: 'Lee Hotels', by: 'Inn Charge' }));
test('markup never reaches the card, whichever name it was typed in', () => {
  const bad = '<img src=x onerror=alert(1)>"Fox" & `Co`', clean = t => { assert.ok(t); assert.doesNotMatch(t, /[<>"`&]/); assert.ok(t.length <= 24); };
  clean(CARD.words(game(bad), 0).co); clean(CARD.words(game('', { brand: { n: bad } }), 0).co); const s = game('', { brand: null }); mine(s).name = bad; clean(CARD.words(s, 0).co);
  for (const co of [null, 7, {}, ['<b>'], '<>', '   ']) clean(CARD.words(game(co, { brand: null }), 0).co);
});
test('with no company yet the card comes from the brand, then from your hotel in that city', () => {
  const s = game('', { brand: { n: 'Lantern' } }); assert.equal(CARD.words(s, 0).co, 'Lantern'); s.brand = null; assert.equal(CARD.words(s, 0).co, mine(s).name);
  s.hotels.push({ ...mine(s), id: 999, d: 4, name: 'Antler Inn' }); assert.equal(CARD.words(s, 1).co, 'Antler Inn'); assert.equal(CARD.words(s, 0).co, mine(s).name); assert.equal(CARD.words(s, 9).co, mine(s).name, 'a city you own nothing in');
});
test('every city has a file name of its own, in plain letters', () => { const f = CITY.map((_, c) => CARD.fileName(c)); assert.equal(new Set(f).size, CITY.length); for (const n of f) assert.match(n, /^inn-charge-[a-z]+(-[a-z]+)*\.png$/); });
test('looking at a game for its card changes nothing in it', () => { const s = game('Lee Hotels'), was = JSON.stringify(s); CARD.words(s, 0); assert.equal(JSON.stringify(s), was); });
