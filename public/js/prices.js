// Room to Grow: prices that move, and the central bank that answers them (#449). Rules only, no drawing.
// s.infl = { seed: its own dice, p: the price level, 1 for the first two years, y: how fast prices move, as a yearly rate, short: a shortage pushing them up,
//   k: the last phase of the economy seen here, was: the price level at the end of each of the last 52 weeks, last: how far prices moved in the last full year }
// priceNow is the level of the game being played, kept in step by econ() as mood is. The tables listed at the end read it, so every dollar in them is a dollar of today, on every screen too.
const PRICES = { from: 105, usual: .03, low: -.02, high: .08, pull: .06, jitter: .006, fade: .975,
  phase: [.003, .01, -.01, -.07],    // what steady times, a boom, a slowdown and a recession do to the yearly rate
  short: [.05, .07, .1, .3], size: [.03, .11] }; // the chance that a phase brings a shortage, and how strong it starts
const RESERVE = { n: 'The Kingsbridge Reserve', every: 13, at: 7, real: .03, extra: .4, phase: [0, .01, -.005, -.03], low: .025, high: .1, up: .005, down: .0075, step: .0025 };
let priceNow = 1;
const pricesMove = s => !!s.infl && s.week >= PRICES.from, inflation = s => pricesMove(s) ? s.infl.y : 0;
const yearAgo = s => s.infl && s.infl.was[0] || 1; // the price level 52 weeks back
const pctSay = x => `${(Math.abs(x) * 100).toFixed(1)}%`;
// ---------- each week ----------
function pricesWeek(s) {
  const f = s.infl, k = s.econ.k, on = pricesMove(s);
  if (f.k !== k) { f.k = k; const r = rnd(f), x = rnd(f); if (r < PRICES.short[k]) { f.short = PRICES.size[0] + x * (PRICES.size[1] - PRICES.size[0]); if (on) say(s, 'Fuel and food are running short. Prices are climbing faster.', 'bad', 2); } }
  f.short = f.short < .002 ? 0 : f.short * PRICES.fade;
  // dear loans slow prices down, and cheap ones let them climb
  const aim = PRICES.usual + PRICES.phase[k] + f.short - (s.base - PRICES.usual - RESERVE.real) * .3;
  f.y = clamp(f.y + (aim - f.y) * PRICES.pull + (rnd(f) - .5) * PRICES.jitter, PRICES.low, PRICES.high);
  if (s.week === PRICES.from) say(s, 'Prices have started to move. Wages, supplies, building work, room rates and property will rise and fall with them.', '', 2);
  if (on && (s.week - 1) % 52 === 0 && f.was.length > 51) yearEnd(s);
  if (on) { f.was.push(f.p); if (f.was.length > 52) f.was.shift(); repriceAll(s, (1 + f.y) ** (1 / 52)); }
  if (s.week % RESERVE.every === RESERVE.at) reserveMeets(s);
}
// Money that was agreed in dollars follows prices a little every week: pay, the land under a hotel, and what owners of private homes pay
function repriceAll(s, x) {
  s.infl.p *= x; priceNow = s.infl.p; const up = p => { if (p && p.pay) p.pay *= x; };
  for (const h of s.hotels) { if (h.land) h.land *= x; if (h.shop) h.shop.c *= x; if (h.homes) h.homes.fee *= x; if (h.o === 'you') { up(h.gm); leads(h).forEach(up); } }
  Object.values(s.team).forEach(up); for (const a of [s.pool, s.gms, s.crew.pool, s.hq.pool, Object.values(s.hq.exec)]) if (a) a.forEach(up);
  for (const k in s.me.things) if (s.me.things[k].add) s.me.things[k].add *= x;
}
// once a year the news has the number, and long rents catch up
function yearEnd(s) {
  const f = s.infl, x = f.last = f.p / f.was[0] - 1, flat = Math.abs(x) < .0005;
  say(s, flat ? 'Prices stood still last year.' : `Prices ${x > 0 ? 'rose' : 'fell'} ${pctSay(x)} last year. ${x > .05 ? 'Wages, supplies and building work all cost a lot more.' : x > 0 ? 'Wages, supplies and property went up with them.' : 'Room rates and property slipped with them.'}`, x > .05 || x < 0 ? 'bad' : '', 2);
  for (const h of s.hotels) if (h.trustLease) h.trustLease.rent = Math.max(1, Math.round(h.trustLease.rent * (1 + x)));
}
// ---------- the central bank ----------
// where it wants the rate: a normal return on top of inflation, a bit more when prices run hot, and less when business is slow
const reserveAim = s => { const y = pricesMove(s) ? s.infl.y : PRICES.usual; return clamp(RESERVE.real + y + (y - PRICES.usual) * RESERVE.extra + RESERVE.phase[s.econ.k], RESERVE.low, RESERVE.high); };
function reserveMeets(s) {
  const was = s.base, to = Math.round((was + clamp(reserveAim(s) - was, -RESERVE.down, RESERVE.up)) / RESERVE.step) * RESERVE.step, x = +clamp(to, RESERVE.low, RESERVE.high).toFixed(4); if (Math.abs(x - was) < 1e-9) return;
  s.base = x; const k = s.econ.k, y = inflation(s), up = x > was;
  const why = up ? y > PRICES.usual + .005 ? 'to slow down prices' : k === 1 ? 'because business is running hot' : 'now that business is steadier' : k > 1 ? 'to help a slow economy' : y && y < PRICES.usual ? 'because prices are calm' : 'as things calm down';
  say(s, `${RESERVE.n} ${up ? 'raised' : 'cut'} its rate to ${(x * 100).toFixed(2)}% ${why}.`, up ? 'bad' : 'good');
}
const reserveNext = s => { const n = (RESERVE.at - s.week % RESERVE.every + RESERVE.every) % RESERVE.every; return n || RESERVE.every; }; // weeks to the next meeting
// what the loan and economy screens show
const pricesView = s => ({ on: pricesMove(s), y: inflation(s), last: s.infl.last, base: s.base, next: reserveNext(s), bank: RESERVE.n });
// ---------- older and imported saves ----------
function pricesStart(s) {
  const f = s.infl && typeof s.infl === 'object' ? s.infl : {}, num = (x, lo, hi, d) => Number.isFinite(x) && x >= lo && x <= hi ? x : d;
  s.infl = { seed: Number.isInteger(f.seed) ? f.seed : s.seed ^ 0x1f7a35, p: num(f.p, .1, 1e3, 1), y: num(f.y, PRICES.low, PRICES.high, PRICES.usual), short: num(f.short, 0, .2, 0), k: Number.isInteger(f.k) && ECON[f.k] ? f.k : s.econ && ECON[s.econ.k] ? s.econ.k : 0, was: Array.isArray(f.was) && f.was.every(x => num(x, .1, 1e3, 0)) ? f.was.slice(-52) : [], last: num(f.last, -.5, .5, null) };
  priceNow = s.infl.p;
}
// ---------- the tables that follow prices ----------
// each number reads as its first price times the level of today. Lists of numbers, such as a price for each size, work the same way
const listOf_ = v => { let at = 1, now = v; return () => { if (at !== priceNow) { at = priceNow; now = v.map(x => x * at); } return now; }; }; // the same list until prices move, because the week reads these often
function priced(table, ...keys) {
  for (const o of Object.values(table)) for (const k of keys) { if (!o || o[k] === undefined) continue; const v = o[k]; Object.defineProperty(o, k, { enumerable: true, configurable: true, get: Array.isArray(v) ? listOf_(v) : () => v * priceNow }); }
}
priced(D, 'ref'); priced(CITY, 'fee'); priced(BYLAW, 'fee', 'once'); priced(BOOKFEE, 'x'); priced({ LAWS }, 'least'); priced([SITE.c], 'farm', 'laundry'); priced([SITE], 'run'); priced(T, 'fix', 'staff', 'v', 'repl', 'ref', 'up'); priced(AM, 'c', 'w', 'inc'); priced(ADS, 'c'); priced(HQ, 'c', 'up'); priced(PLOT, 'c'); priced(OUTFIT, 'c'); priced(BIZ, 'c'); priced(LOYAL, 'c');
priced(EXTRA, 'p', 'c', 'setup'); priced(ACA, 'c'); priced(BRAND_TIERS, 'cost', 'sup'); priced(DEST, 'cost'); priced(ESTATE_ROOMS, 'c', 'up'); priced(GIFTS, 'c'); priced(REG_CAST, 'bud');
priced(Object.fromEntries(Object.entries(THING).filter(([, t]) => t.cat !== 'team')), 'c', 'up');
