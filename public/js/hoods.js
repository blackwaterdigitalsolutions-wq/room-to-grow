// Room to Grow: neighborhoods that change over the years. Rules only, no drawing.
// Each street has a score in s.hood.v[d] from HOOD_MIN (20) to HOOD_MAX (85), starting at 50 (steady, 1.0x demand).
// Good hotels lift a street slowly; neglected ones drag it down. Soft bounds keep no street stuck at the bottom
// or running away at the top. Demand and visual tier always read from hoodTier(s, d).
const HOOD_MID = 50, HOOD_MIN = 20, HOOD_MAX = 85, HOOD_STEP = .008, HOOD_DEM = .0024, HOOD_PRICE = .0018;
const HOOD_TIERS = [
  { k: 'rough', n: 'Rough patch', min: 0, d: 'Tired storefronts and quiet evenings.' },
  { k: 'tired', n: 'Fading', min: 35, d: 'A few worn corners, fewer passers-by.' },
  { k: 'steady', n: 'Steady', min: 45, d: 'An ordinary, reliable street.' },
  { k: 'rising', n: 'On the up', min: 56, d: 'Fresh awnings and busier sidewalks.' },
  { k: 'prime', n: 'Thriving', min: 70, d: 'Lively every night and sought after.' },
];

function hoodStart(s) {
  const n = Math.max(BASE, s.towns || BASE) * 3;
  const h = s.hood;
  const v = Array.isArray(h && h.v) ? h.v.slice(0, n).map(x => Number.isFinite(x) ? clamp(x, HOOD_MIN, HOOD_MAX) : HOOD_MID) : [];
  while (v.length < n) v.push(HOOD_MID);
  const t = Array.isArray(h && h.t) ? h.t.slice(0, n).map(x => Number.isInteger(x) && x >= 0 && x < HOOD_TIERS.length ? x : 2) : [];
  while (t.length < n) t.push(hoodTierAt(v[t.length]).i);
  s.hood = { v, t };
}
function hoodScore(s, d) {
  if (!s || !s.hood || !Array.isArray(s.hood.v)) return HOOD_MID;
  const x = s.hood.v[d];
  return Number.isFinite(x) ? clamp(x, HOOD_MIN, HOOD_MAX) : HOOD_MID;
}
function hoodTierAt(score) {
  let i = 0;
  for (let j = 1; j < HOOD_TIERS.length; j++) if (score >= HOOD_TIERS[j].min) i = j;
  return { i, ...HOOD_TIERS[i] };
}
const hoodTier = (s, d) => hoodTierAt(hoodScore(s, d));
// Demand multiplier (0.928 at 20, 1.0 at 50, 1.084 at 85)
const hoodDem = (s, d) => 1 + (hoodScore(s, d) - HOOD_MID) * HOOD_DEM;
// What land costs when you build (0.946 at 20, 1.0 at 50, 1.063 at 85), see buildCost. Hotels follow by themselves, since their value follows their profit
const hoodPrice = (s, d) => 1 + (hoodScore(s, d) - HOOD_MID) * HOOD_PRICE;

function hoodQuality(s, d) {
  const hs = s.hotels.filter(h => h.d === d && !shut(h));
  if (!hs.length) return 62; // reverts gently toward steady (50)
  let sum = 0, wt = 0;
  for (const h of hs) {
    const w = Math.max(10, h.rooms || 40);
    sum += (0.55 * h.cond + 0.45 * h.rep) * w;
    wt += w;
  }
  return wt ? sum / wt : 62;
}
function hoodAim(s, d) {
  const q = hoodQuality(s, d);
  return clamp(HOOD_MID + (q - 62) * .9, 22, 82);
}
function hoodWeek(s) {
  if (!s.hood || s.hood.v.length < s.towns * 3) hoodStart(s);
  const v = s.hood.v, t = s.hood.t;
  for (let d = 0; d < s.towns * 3; d++) {
    const aim = hoodAim(s, d);
    const next = clamp(v[d] + (aim - v[d]) * HOOD_STEP, HOOD_MIN, HOOD_MAX);
    v[d] = next;
    const nt = hoodTierAt(next);
    if (nt.i !== t[d]) {
      const up = nt.i > t[d];
      t[d] = nt.i;
      // Only print to the newspaper for cities the player has opened
      if (s.cities && s.cities.includes(Math.floor(d / 3))) {
        const name = D[d] ? D[d].name : 'A street';
        say(s, up
          ? `${name} is looking brighter: now ${nt.n.toLowerCase()}.`
          : `${name} has slipped: now ${nt.n.toLowerCase()}.`, up ? 'good' : '');
      }
    }
  }
}
function hoodView(s, d) {
  if (!s.hood || s.hood.v.length < s.towns * 3) hoodStart(s);
  const score = hoodScore(s, d), tier = hoodTierAt(score), aim = hoodAim(s, d);
  const delta = aim - score;
  const trend = delta > 2 ? 'rising' : delta < -2 ? 'fading' : 'steady';
  const demPct = Math.round((hoodDem(s, d) - 1) * 1000) / 10;
  const pricePct = Math.round((hoodPrice(s, d) - 1) * 1000) / 10;
  return {
    d,
    name: D[d] ? D[d].name : '',
    score: Math.round(score),
    tier,
    trend,
    quality: Math.round(hoodQuality(s, d)),
    demPct,
    pricePct,
  };
}
function valueWhy(s, h) {
  const parts = [], hp = hoodPrice(s, h.d), e = s.econ ? s.econ.k : 0;
  if (pricesMove(s)) { const y = inflation(s); parts.push(y > .001 ? `prices up ${pctSay(y)} a year` : y < -.001 ? `prices down ${pctSay(y)} a year` : 'prices flat'); }
  if (hp > 1.005) parts.push(`${D[h.d].name} growing (+${Math.round((hp - 1) * 100)}%)`);
  else if (hp < .995) parts.push(`${D[h.d].name} fading (-${Math.round((1 - hp) * 100)}%)`);
  if (h.cond < 55) parts.push('run-down condition drags value');
  else if (h.cond >= 80) parts.push('strong condition supports value');
  if (e === 3) parts.push('recession cuts value sharply');
  else if (e === 1) parts.push('boom lifts value');
  // the bank moves its figure a little each week toward this, so one good week can come with a lower value
  const now = value(h), goal = h.o === 'you' && !h.work ? target(h, s) - trustBuilding(h) : now, way = goal < now * .97 ? 'down' : goal > now * 1.03 ? 'up' : '';
  const says = parts.length ? `Value drivers: ${parts.join(', ')}.` : way ? '' : 'Value is steady on a quiet street.';
  return says + (way ? `${says && ' '}Bank value is on its way ${way} toward about ${usd(goal)}. It follows the last 13 weeks of profit, the condition (${Math.round(h.cond)}) and the economy, a little each week.` : '');
}
function plotValWhy(s, b) {
  const parts = [], hp = hoodPrice(s, b.d), e = s.econ ? s.econ.k : 0, p = b.pl ? priceNow / b.pl - 1 : 0;
  if (Math.abs(p) >= .005) parts.push(p > 0 ? `prices up ${pctSay(p)} since listed` : `prices down ${pctSay(p)} since listed`);
  if (hp > 1.005) parts.push(`${D[b.d].name} growing (+${Math.round((hp - 1) * 100)}%)`);
  else if (hp < .995) parts.push(`${D[b.d].name} fading (-${Math.round((1 - hp) * 100)}%)`);
  if (b.c < SHABBY) parts.push('falling apart drags value sharply');
  else if (b.c < 60) parts.push('worn condition drags value');
  else if (b.c >= 85) parts.push('good condition supports value');
  if (e === 3) parts.push('recession cuts value sharply');
  else if (e === 1) parts.push('boom lifts value');
  return parts.length ? `Value drivers: ${parts.join(', ')}.` : 'Value is steady on a quiet street.';
}
