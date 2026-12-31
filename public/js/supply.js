// Room to Grow: the farm store, selling what is left over, better crop varieties, and the farm manager. Rules only, no drawing.
// Everything here waits until the player opens the store or starts a variety. Until then the farm is ventures.js and nothing else.
// ---------- the store ----------
// b.st is what is in the store, or null while there is none. It counts weeks of supply for a level 1 farm, so a level 3 farm fills it and empties it three times as fast.
// b.fed is the part of this week that the store could cover. Hotels always eat first, and only what they will not need before the next harvest is spare
const SHELF = 26, SPOIL = .03, SEASONWK = 13, storeOn = b => !!b && b.st != null;
const weeksLeft = s => SEASONWK - (s.week - 1) % SEASONWK; // to the next harvest, this week included
const storeWeeks = b => storeOn(b) ? b.st / b.lv : 0, spareOf = (s, b) => storeOn(b) ? Math.max(0, b.st - b.lv * (weeksLeft(s) - 1)) : 0, spareWeeks = (s, b) => spareOf(s, b) / b.lv;
const spoilOf = b => SPOIL * (1 - .3 * b.gene.hardy);
function openStore(s) {
  const b = cfg(s, 'farm'); if (!b || storeOn(b)) return false;
  b.st = b.hv * b.lv * weeksLeft(s); b.slv = b.lv; b.die = { seed: s.seed ^ 0x3fa91c }; b.px = FOODPX[quarterOf(s.week)]; eatWeek(b); return true; // the rest of this season's crop, and nothing more
}
function eatWeek(b) { const x = Math.min(b.st, b.lv); b.fed = x / b.lv; b.st -= x; }
// ---------- selling ----------
// FOODPX: winter, spring, summer and fall, against what the same food saves at your own hotels. Over a year it averages 1, so selling is never better than eating
const FOODPX = [1.2, 1.05, .85, .9], PXMIN = .5, PXMAX = 1.6;
const foodBill = s => mine(s).filter(h => !shut(h)).reduce((a, h) => a + amSum(h, m => m.w) * h.rooms * townX(s, cityOf(h), 'amen'), 0);
const sellPrice = (s, b) => foodBill(s) * .25 * b.px * (1 + .06 * b.gene.taste); // for one unit in the store
const sellWorth = (s, part = 1) => { const b = cfg(s, 'farm'); return b ? Math.round(spareOf(s, b) * part * sellPrice(s, b)) : 0; };
function sellSpare(s, part = 1) {
  const b = cfg(s, 'farm'), x = sellWorth(s, part); if (!(part > 0 && part <= 1) || x < 1) return 0;
  b.st -= spareOf(s, b) * part; b.sold += x; s.co.you.cash += x; return x;
}
// ---------- better varieties ----------
const GENE = {
  yield: { n: 'Bigger harvests', fx: l => `Harvests are ${l * 8}% bigger.` },
  hardy: { n: 'Hardier plants', fx: l => `Bad weather hurts ${l * 30}% less, and spare food spoils ${l * 30}% slower.` },
  taste: { n: 'Better taste', fx: l => `Reputation drifts up ${l * .5} where you serve food, and buyers pay ${l * 6}% more.` } };
const GENEMAX = 3, BREEDWK = 52, breedCost = (b, k) => Math.round(3e4 * (b.gene[k] + 1) * priceNow);
const yieldX = b => 1 + .08 * b.gene.yield, weather = (b, r) => { const x = (r - .5) * 2 * LUCK; return x < 0 ? x * (1 - .3 * b.gene.hardy) : x; }; // r is the roll. Hardier plants soften the bad half only
function startBreed(s, k) { const b = cfg(s, 'farm'); if (!b || b.breed || !Object.hasOwn(GENE, k) || b.gene[k] >= GENEMAX) return false; const c = breedCost(b, k); if (s.co.you.cash < c) return false; s.co.you.cash -= c; book(s, 'biz', -c); b.paid += c; b.breed = { k, w: BREEDWK }; return true; }
// what one more step brings in a week, before what it costs. For hardier plants it is only a rough guess (4% of the harvest), so the screen does not show it
function breedGain(s, k) {
  const b = cfg(s, 'farm'); if (!b) return 0; if (k === 'hardy') return .04 * b.lv * foodBill(s) * .25;
  if (k === 'taste') return .5 * repWorth(s);
  return storeOn(b) ? .08 * b.lv * foodBill(s) * .25 : ventureGain(s, z => { z.farm.hv += .08; });
}
// ---------- the farm manager ----------
// they earn more as the farm feeds more, so a small company can afford one too
const bossPay = (s, b) => Math.round((60 * priceNow + foodBill(s) * .25 * b.lv * .05) / 10) * 10, PAYBACK = 156;
function setBoss(s) { const b = cfg(s, 'farm'); if (!storeOn(b)) return false; b.boss = b.boss ? 0 : 1; return true; }
// the best crop for a season, or mixed when a single crop would not cover its seed
function bestCrop(s, b, q) {
  const unit = foodBill(s) * .25 * SEASONWK, most = storeOn(b) ? Infinity : .9 / (b.lv * .25), get = c => Math.min(most, CROP[c].y[q] * yieldX(b)) * unit * b.lv - (c === 'mix' ? 0 : SEED * priceNow * b.lv * 1.2);
  return Object.keys(CROP).reduce((a, c) => get(c) > get(a) ? c : a, 'mix');
}
// wait only when a dearer season is close enough to beat what would spoil
function goodTime(s, b) { let best = 0; for (let t = 1; t <= SEASONWK; t++) best = Math.max(best, FOODPX[quarterOf(s.week + t)] * (1 - spoilOf(b)) ** t); return b.px >= best || storeWeeks(b) > SHELF * .8; }
// one week of running the farm. Whoever runs it brings their own limits: may(cost) says if they can spend it, note(text, cost) writes it down
function farmRun(s, may, note) {
  const b = cfg(s, 'farm'); if (!b) return; if (!storeOn(b)) { openStore(s); note('opened the farm store', 0); }
  if (!b.next) { const c = bestCrop(s, b, (quarterOf(s.week) + 1) % 4); if (c !== 'mix') b.next = c; } // a crop you picked yourself stays
  if (spareWeeks(s, b) >= 1 && goodTime(s, b)) { const w = spareWeeks(s, b), x = sellSpare(s); if (x) note(`sold ${supWks(w)} of spare food for ${usd(x)}`, 0); }
  if (!b.breed && s.week % 4 === 0) { // whichever pays back soonest, and only if that is within three years
    const [k, t] = Object.keys(GENE).filter(k => b.gene[k] < GENEMAX && may(breedCost(b, k))).map(k => [k, breedCost(b, k) / Math.max(.01, breedGain(s, k))]).sort((x, y) => x[1] - y[1])[0] || []; if (t < PAYBACK) { const c = breedCost(b, k); if (startBreed(s, k)) note(`started on a new variety: ${GENE[k].n.toLowerCase()}`, c); } }
}
const supWks = w => { const n = Math.max(1, Math.round(w)); return `${n} week${n === 1 ? '' : 's'}`; };
// ---------- each week, after the harvest in ventures.js ----------
function supplyWeek(s, b, harvest) {
  if (b.breed && !--b.breed.w) { const k = b.breed.k; b.gene[k]++; b.breed = null; say(s, `A new variety is ready at the farm. ${GENE[k].fx(b.gene[k])}`, 'good'); }
  if (!storeOn(b)) return;
  if (harvest) { b.st += SEASONWK * b.hv * b.lv; say(s, `The harvest is in. The farm store holds ${supWks(storeWeeks(b))} of supply.`, b.hv >= 1 ? 'good' : 'bad'); }
  else if (b.lv > b.slv) b.st += (b.lv - b.slv) * b.hv * weeksLeft(s); // new fields bring in their part of this season
  b.slv = b.lv; const had = b.fed; eatWeek(b);
  if (b.fed < 1 && had >= 1) say(s, 'The farm store is empty. Your hotels buy food at full price until the next harvest.', 'bad');
  b.st -= spareOf(s, b) * spoilOf(b);
  if (b.st > SHELF * b.lv) { b.st = SHELF * b.lv; say(s, 'The farm store is full, and some food went to waste.', 'bad'); }
  b.px = +clamp(b.px + (FOODPX[quarterOf(s.week)] - b.px) * .25 + (rnd(b.die) - .5) * .16, PXMIN, PXMAX).toFixed(3);
  if (b.boss) farmRun(s, c => c <= s.co.you.cash * .2, t => say(s, `Your farm manager ${t}.`, 'good'));
}
// ---------- older saves, and saves that were tampered with ----------
function tidyFarm(b) {
  const num = (x, lo, hi, d) => Number.isFinite(x) ? clamp(x, lo, hi) : d, g = b.gene && typeof b.gene === 'object' ? b.gene : {};
  b.gene = Object.fromEntries(Object.keys(GENE).map(k => [k, Number.isInteger(g[k]) ? clamp(g[k], 0, GENEMAX) : 0]));
  b.breed = b.breed && Object.hasOwn(GENE, String(b.breed.k)) && b.gene[b.breed.k] < GENEMAX && Number.isInteger(b.breed.w) && b.breed.w > 0 ? { k: b.breed.k, w: Math.min(b.breed.w, BREEDWK) } : null;
  b.st = b.lv && Number.isFinite(b.st) ? clamp(b.st, 0, SHELF * b.lv) : null; b.fed = num(b.fed, 0, 1, 1); b.px = num(b.px, PXMIN, PXMAX, 1); b.sold = num(b.sold, 0, 1e12, 0);
  b.slv = Number.isInteger(b.slv) ? clamp(b.slv, 0, b.lv) : b.lv; b.die = { seed: b.die && Number.isInteger(b.die.seed) ? b.die.seed : 7 }; b.boss = b.st != null && b.boss ? 1 : 0;
}
// ---------- for the screen ----------
function farmView(s) {
  const b = cfg(s, 'farm'); if (!b) return null; const q = quarterOf(s.week), next = (q + 1) % 4, left = weeksLeft(s), w = storeWeeks(b), spare = spareWeeks(s, b);
  return { on: storeOn(b), weeks: w, spare, need: w - spare, left, next: SEASON[next], season: SEASON[q], empty: storeOn(b) && b.fed < 1, all: sellWorth(s), half: sellWorth(s, .5), sold: b.sold,
    price: Math.round(sellPrice(s, b) * b.lv), over: Math.round((b.px * (1 + .06 * b.gene.taste) - 1) * 100), ahead: FOODPX[next] > FOODPX[q] ? 1 : -1, spoil: spoilOf(b) * 100,
    genes: Object.keys(GENE).map(k => { const l = b.gene[k], c = breedCost(b, k), on = b.breed && b.breed.k === k ? b.breed.w : 0; return { k, n: GENE[k].n, l, on, now: l ? GENE[k].fx(l) : '', then: l < GENEMAX ? GENE[k].fx(l + 1) : '', cost: c, gain: l < GENEMAX && !b.breed && k !== 'hardy' ? breedGain(s, k) : 0 }; }), busy: !!b.breed, boss: b.boss, pay: bossPay(s, b), chief: (x => x && x.on.side && !b.boss ? x.name : '')(s.hq && s.hq.exec && s.hq.exec.coo) };
}
