// ---------- the market ----------
// b: how much it follows the economy, v: weekly swing, g: yearly growth, d: yearly dividend
const STOCK = {
  TOWN: { n: 'Main Street Fund', d0: 'A bit of everything', p: 50, b: 1, v: .016, g: .067, d: .02, fee: .002, sec: 'Fund' }, BOND: { n: 'City Bonds', d0: 'Slow, safe and dull', p: 100, b: -.25, v: .004, g: .005, d: .042, fee: .002, sec: 'Fund' },
  WING: { n: 'Tern Airways', d0: 'Flies your guests in', p: 38, b: 2.4, v: .042, g: .09, d: .01, sec: 'Hotels and travel' }, SNAX: { n: 'Pebble Foods', d0: 'Vending machines and granola', p: 64, b: .3, v: .018, g: .045, d: .034, sec: 'Hotels and travel' }, VOLT: { n: 'Everlight Power', d0: 'Keeps the signs on', p: 72, b: .1, v: .014, g: .03, d: .046, sec: 'Energy' },
  CHIP: { n: 'Quillon Systems', d0: 'Makes the chips in everything', p: 120, b: 1.7, v: .046, g: .11, d: 0, sec: 'Technology' }, BOTS: { n: 'Tidy Robotics', d0: 'Robots that fold towels, mostly', p: 21, b: 1.5, v: .075, g: .13, d: 0, sec: 'Technology' }, BLDR: { n: 'Barrow and Sons', d0: 'Builds half the city', p: 44, b: 2, v: .034, g: .08, d: .02, sec: 'Hotels and travel' }, PILL: { n: 'Sable Health', d0: 'Medicine and patience', p: 88, b: .2, v: .028, g: .075, d: .014, sec: 'Biotech' }, BANK: { n: 'Vale National', d0: 'Yes, that Marguerite Vale', p: 57, b: 1.6, v: .03, g: .06, d: .03, sec: 'Finance' },
  GULL: { n: 'Gullwick Ferries', d0: 'Island ferries', p: 32, b: 2.0, v: 0.035, g: 0.075, d: 0.023, sec: 'Hotels and travel', sh: 2.8e6, pe: 16 },
  LNTN: { n: 'Lanternfish Software', d0: 'Business software', p: 78, b: 1.4, v: 0.045, g: 0.1, d: 0, sec: 'Technology', sh: 5.2e6, pe: 27 },
  HUSH: { n: 'Hushwire', d0: 'Headphones', p: 44, b: 1.4, v: 0.043, g: 0.068, d: 0.012, sec: 'Technology', sh: 2.1e6, pe: 18 },
  SLOW: { n: 'Snailpost', d0: 'Email services', p: 28, b: 1.2, v: 0.05, g: 0.095, d: 0, sec: 'Technology', sh: 3.4e6, pe: 29 },
  GLIM: { n: 'Glimmet Screens', d0: 'Display panels', p: 59, b: 1.8, v: 0.048, g: 0.078, d: 0.012, sec: 'Technology', sh: 4.6e6, pe: 20 },
  TIDL: { n: 'Tidlock Security', d0: 'Network security', p: 94, b: 1.1, v: 0.043, g: 0.1, d: 0, sec: 'Technology', sh: 6.1e6, pe: 31 },
  BTNH: { n: 'Buttonhook Games', d0: 'Video games', p: 36, b: 1.6, v: 0.067, g: 0.1, d: 0, sec: 'Technology', sh: 2.7e6, pe: 25 },
  FNMR: { n: 'Fennimarsh Motors', d0: 'Family cars', p: 52, b: 1.8, v: 0.037, g: 0.063, d: 0.026, sec: 'Auto', sh: 8.2e6, pe: 13 },
  BRMB: { n: 'Bramblecote Motors', d0: 'Luxury cars', p: 108, b: 1.8, v: 0.044, g: 0.08, d: 0.018, sec: 'Auto', sh: 3.5e6, pe: 19 },
  VAMB: { n: 'Voltamber Electric', d0: 'Electric cars', p: 42, b: 2.0, v: 0.065, g: 0.11, d: 0, sec: 'Auto', sh: 6.8e6, pe: 35 },
  KETT: { n: 'Ketteridge Trucks', d0: 'Heavy trucks', p: 64, b: 1.9, v: 0.035, g: 0.066, d: 0.028, sec: 'Auto', sh: 4.1e6, pe: 14 },
  OTBY: { n: 'Otterby Vans', d0: 'Delivery vans', p: 33, b: 1.6, v: 0.038, g: 0.065, d: 0.022, sec: 'Auto', sh: 2.9e6, pe: 16 },
  BTLE: { n: 'Stagbeetle Motorcycles', d0: 'Motorcycles', p: 21, b: 2.0, v: 0.05, g: 0.076, d: 0.01, sec: 'Auto', sh: 1.9e6, pe: 18 },
  GRDL: { n: 'Grindlestone Tires', d0: 'Tires', p: 48, b: 1.0, v: 0.028, g: 0.048, d: 0.031, sec: 'Auto', sh: 3.7e6, pe: 12 },
  GASK: { n: 'Gaskin and Rudd', d0: 'Engines', p: 71, b: 1.3, v: 0.034, g: 0.064, d: 0.024, sec: 'Auto', sh: 2.4e6, pe: 15 },
  CPKT: { n: 'Copperkettle Savings', d0: 'Savings bank', p: 42, b: 1.6, v: 0.027, g: 0.048, d: 0.038, sec: 'Finance', sh: 4.6e6, pe: 11 },
  HNEY: { n: 'Honeyguide Insurance', d0: 'Property insurance', p: 68, b: 1.1, v: 0.027, g: 0.06, d: 0.034, sec: 'Finance', sh: 6.8e6, pe: 13 },
  DOVE: { n: 'Dovecote Life', d0: 'Life insurance', p: 56, b: 1.2, v: 0.026, g: 0.051, d: 0.04, sec: 'Finance', sh: 5.4e6, pe: 11 },
  TALY: { n: 'Tallystick Payments', d0: 'Payments', p: 86, b: 1.3, v: 0.04, g: 0.088, d: 0.01, sec: 'Finance', sh: 8.1e6, pe: 24 },
  WHIS: { n: 'Pennywhistle Cards', d0: 'Credit cards', p: 62, b: 1.7, v: 0.035, g: 0.07, d: 0.021, sec: 'Finance', sh: 5.8e6, pe: 16 },
  BRSW: { n: 'Brasswick Exchange', d0: 'Trading exchange', p: 96, b: 0.9, v: 0.033, g: 0.072, d: 0.025, sec: 'Finance', sh: 3.9e6, pe: 20 },
  NETL: { n: 'Nettlecombe Capital', d0: 'Asset management', p: 73, b: 2.0, v: 0.043, g: 0.073, d: 0.034, sec: 'Finance', sh: 4.3e6, pe: 15 },
  FEVR: { n: 'Feverfew Labs', d0: 'Drug research', p: 26, b: 0.5, v: 0.075, g: 0.115, d: 0, sec: 'Biotech', sh: 2.6e6, pe: 36 },
  LWRT: { n: 'Lumenwort', d0: 'Medicines', p: 54, b: 0.4, v: 0.037, g: 0.078, d: 0.012, sec: 'Biotech', sh: 4.9e6, pe: 22 },
  TNSY: { n: 'Tansy Genetics', d0: 'Gene therapy', p: 34, b: 0.5, v: 0.077, g: 0.12, d: 0, sec: 'Biotech', sh: 2.3e6, pe: 39 },
  PIPK: { n: 'Pipkin Diagnostics', d0: 'Medical testing', p: 64, b: 0.55, v: 0.038, g: 0.074, d: 0.015, sec: 'Biotech', sh: 3.5e6, pe: 21 },
  KELP: { n: 'Kelpworth Marine', d0: 'Marine medicines', p: 19, b: 0.4, v: 0.079, g: 0.12, d: 0, sec: 'Biotech', sh: 1.9e6, pe: 37 },
  HOBN: { n: 'Hobnail Bionics', d0: 'Prosthetics', p: 82, b: 0.6, v: 0.052, g: 0.09, d: 0, sec: 'Biotech', sh: 3.7e6, pe: 30 },
  ZZZZ: { n: 'Drowsley Sleep', d0: 'Sleep research', p: 24, b: 0.4, v: 0.067, g: 0.1, d: 0, sec: 'Biotech', sh: 2.2e6, pe: 33 },
  GUST: { n: 'Blusterworth Wind', d0: 'Wind farms', p: 46, b: 0.8, v: 0.037, g: 0.065, d: 0.025, sec: 'Energy', sh: 4.7e6, pe: 19 },
  BRWE: { n: 'Brightwether Solar', d0: 'Solar power', p: 38, b: 1.1, v: 0.052, g: 0.085, d: 0.01, sec: 'Energy', sh: 3.8e6, pe: 24 },
  SLUI: { n: 'Sluicegate Hydro', d0: 'Hydroelectric power', p: 65, b: 0.3, v: 0.022, g: 0.043, d: 0.041, sec: 'Energy', sh: 5.1e6, pe: 15 },
  GUDG: { n: 'Gudgeon Oil', d0: 'Oil fields', p: 91, b: 1.6, v: 0.046, g: 0.055, d: 0.049, sec: 'Energy', sh: 8.8e6, pe: 12 },
  KTLW: { n: 'Kettlewick Gas', d0: 'Natural gas', p: 72, b: 1.2, v: 0.04, g: 0.051, d: 0.045, sec: 'Energy', sh: 6.6e6, pe: 13 },
  CNDR: { n: 'Cinderhall Coal', d0: 'Coal mines', p: 27, b: 1.8, v: 0.052, g: 0.02, d: 0.064, sec: 'Energy', sh: 3.3e6, pe: 9 },
  RIDG: { n: 'Ridgepole Pipelines', d0: 'Pipelines', p: 58, b: 0.6, v: 0.025, g: 0.043, d: 0.048, sec: 'Energy', sh: 5.9e6, pe: 14 },
};
Object.assign(STOCK, {
  LARG: { n: 'Crown Large Company Fund', d0: 'Large companies', p: 80, b: .9, v: .016, g: .071, d: .018, fee: .002, sec: 'Fund', alt: true },
  SMAL: { n: 'Foundry Small Company Fund', d0: 'Small companies', p: 42, b: 1.2, v: .023, g: .085, d: .012, fee: .002, sec: 'Fund', alt: true },
  YILD: { n: 'Harbor Income Fund', d0: 'Dividend-paying shares', p: 65, b: .8, v: .013, g: .048, d: .04, fee: .002, sec: 'Fund', alt: true },
  GOLD: { n: 'Gold', d0: 'No income; defensive holding', p: 100, b: -.2, v: .019, g: .036, d: 0, fee: .001, sec: 'Other assets', alt: true },
  PROP: { n: 'Alder Property Trust', d0: 'Diversified rental buildings', p: 55, b: .8, v: .017, g: .036, d: .045, sec: 'Other assets', alt: true },
});
const SECTORS = ['Hotels and travel', 'Technology', 'Auto', 'Finance', 'Biotech', 'Energy', 'Fund', 'Other assets'];
const OLD_MARKET = ['TOWN', 'BOND', 'WING', 'SNAX', 'VOLT', 'CHIP', 'BOTS', 'BLDR', 'PILL', 'BANK'];
const RSYM = { MRDN: 'mer', CRWN: 'cro', PIKE: 'pik', MROW: 'mar', VNTY: 'van', OSTR: 'ost', DUNM: 'dun', TALL: 'tal', COLV: 'col' }, SHARES = 1e7, FEE = .004;
const symOf = o => Object.keys(RSYM).find(y => RSYM[y] === o);
const bell = s => (rnd(s) + rnd(s) + rnd(s) + rnd(s) - 2) * 1.73;
const stockOf = (s,y) => Object.hasOwn(STOCK,y)?STOCK[y]:startupStock(s,y);
const marketSector = (y,s) => RSYM[y] ? SECTORS[0] : stockOf(s,y).sec;
const marketNames = (sector,s) => [...Object.keys(RSYM), ...Object.keys(STOCK), ...startupSymbols(s)].filter(y => marketSector(y,s) === sector && (RIV.indexOf(RSYM[y]) < 4 || !!s && s.co[RSYM[y]].gone !== 'none')); // a group that has not come to town yet is not listed
const marketStock = (y,s) => Object.hasOwn(RSYM, y) || !!stockOf(s,y) && SECTORS.slice(0,6).includes(stockOf(s,y).sec);
const portfolioStock = (y,s) => !!stockOf(s,y)?.sh; // new names are open-market stakes; no invented takeover perks
const quoteStart = y => ({ p: STOCK[y].p, f: STOCK[y].p, h: [STOCK[y].p] });
function marketStart(s) {
  const k = s.mkt ||= { q: {}, hot: null, phase: s.econ ? s.econ.k : 0 };
  k.q ||= {};
  if (!Number.isInteger(k.seed)) k.seed = (s.seed ^ 0x54524b31) | 0;
  if (!Number.isInteger(k.alt?.seed)) k.alt = {seed:(s.seed ^ 0x464e4431)|0};
  if (!Number.isFinite(k.bondRate) || k.bondRate < .005 || k.bondRate > .5) k.bondRate = s.base;
  if (!Number.isFinite(k.mult) || k.mult < .45 || k.mult > 1) k.mult = 1;
  if (!Number.isFinite(k.target) || k.target < .6 || k.target > 1) k.target = 1;
  if (!Number.isInteger(k.crashAt) || k.crashAt < 0 || k.crashAt > s.week) k.crashAt = s.week;
  if (!Number.isInteger(k.phase) || k.phase < 0 || k.phase > 3) k.phase = s.econ ? s.econ.k : 0;
  for (const y in STOCK) if (!k.q[y]) k.q[y] = quoteStart(y);
  for (const y of startupSymbols(s)) if (!k.q[y]) {const p=startupPublic(s,y).p;k.q[y]={p,f:p,h:[p]};}
  for (const y in RSYM) if (!k.q[y]) { const p = rivalPrice(s, y, 1); k.q[y] = { p, f: 1, h: [p] }; }
  if (k.hot && (!Object.hasOwn(STOCK, k.hot.y) || typeof k.hot.t !== 'string' || !Number.isFinite(k.hot.to))) k.hot = null;
}
function newMarket(s) { s.mkt = null; marketStart(s); }
const stockDividend = (s, y, rate) => s.econ.k === 3 && STOCK[y] && marketStock(y) && STOCK[y].b >= 1 ? rate * .6 : rate;

const rivalPrice = (s, y, sent) => Math.max(.02, +(Math.max(0, group(s, RSYM[y]).eq) / sharesOf(s, y) * .92 * sent).toFixed(3)); // never below what their board would call the floor
const priceOf = (s, y) => s.mkt.q[y] ? s.mkt.q[y].p : 0;
const heldPct = (s, o) => stakeOf(s, symOf(o)); // your own shares and the company's, counted once. See raid.js
const live = (s, y) => !s.raid?.own[y] && (!RSYM[y] || !s.co[RSYM[y]].gone);
// the average price x dollars of shares would pay. A big order pushes it up, and it counts what you already hold, so slicing an order into small pieces saves nothing
const costOf = (s, y, x) => { const q = x > 0 && order(s, y, x / (1 - FEE)); return q ? q.px : priceOf(s, y); };
function trade(s, y, x) { // x is dollars, negative sells
  const m = s.me, p = priceOf(s, y); if (!(p > 0) || !live(s, y) || !Number.isFinite(x) || !x) return false; const h = m.port[y];
  if (x > 0) { x = Math.min(x, m.cash); if (x < 100) return false; const q = order(s, y, x); if (!q) return false; const pay = Math.min(m.cash, q.pay); m.cash -= pay; m.port[y] = { n: (h ? h.n : 0) + q.n, cost: (h ? h.cost : 0) + pay }; return true; }
  if (!h) return false; const n = Math.min(h.n, -x / p); const left = h.n - n; m.cash += personalSale(s, n * p * (1 - FEE), h.cost * (left * p < 1 ? 1 : n / h.n)); if (left * p < 1) delete m.port[y]; else m.port[y] = { n: left, cost: h.cost * left / h.n }; return true;
}
const MNEWS = { up: ['beat every forecast', 'landed a huge contract', 'is the talk of the market', 'raised its outlook'], down: ['missed its numbers', 'lost its biggest customer', 'is under investigation', 'recalled its newest product'] };
function marketWeek(s) {
  const k = s.mkt, phase = s.econ.k, changed = k.phase !== phase;
  // The downturn reprices the whole market, apart from bonds. Stocks anticipate the
  // economy, but the depth and timing vary by seed. The underlying earnings compound
  // separately, so the temporary valuation discount cannot compound into permanent ruin.
  if (changed && phase === 3) { k.target = .66 + rnd(k) * .12; k.crashAt = s.week; }
  const prior = k.mult, age = s.week - k.crashAt;
  // The equity market can bottom and start recovering while hotel demand is
  // still weak. The recession card is not a reliable buy/sell signal.
  if (phase === 3 && age > 0 && age <= 5) k.mult += (k.target - k.mult) * (.38 + rnd(k) * .18);
  else if (phase === 3 && age > 5) k.mult += (1 - k.mult) / Math.max(1, s.econ.left) * (.85 + rnd(k) * .3);
  else if (phase !== 3) { k.target = 1; k.mult += (1 - k.mult) * .12; }
  k.mult = clamp(k.mult, .6, 1);
  k.phase = phase;
  if (prior > .8 && k.mult <= .8) say(s, 'The exchange has fallen a fifth from normal valuations. Investors are bracing for the recession.', 'bad', 3);
  if (k.hot && s.week > k.hot.to) k.hot = null;
  if (!k.hot && rnd(s) < .09) { const pick = rnd(s), up = rnd(s) < .54, news = rnd(s) * 4 | 0; const all = Object.keys(STOCK).filter(marketStock), y = all[Math.floor(pick * all.length)]; k.hot = { y, up, to: s.week + 3, t: `${STOCK[y].n} ${MNEWS[up ? 'up' : 'down'][news]}.` }; const j = up ? 1.07 : .92; k.q[y].f *= j; }
  const townRel = Math.max(1, k.q.TOWN.f / STOCK.TOWN.p);
  for (const y in STOCK) { const c = STOCK[y], q = k.q[y], die = c.alt ? k.alt : OLD_MARKET.includes(y) ? s : k, shock = bell(die), news = bell(die);
    const vol = c.v * (changed ? 1 + Math.abs(c.b) * .45 : 1);
    const pull = !c.alt && y !== 'TOWN' && y !== 'BOND' ? -Math.log(Math.max(.1, Math.min(10, q.f / (c.p * townRel * subShift(s, y))))) * .0012 : 0;
    q.f = Math.max(.5, +(q.f * Math.exp((c.g - (c.fee || 0) - c.v * c.v * 5) / 52 + pull + shock * vol * .45 + news * c.v * .25)).toFixed(3));
    q.p = Math.max(.5, +(q.f * (y === 'BOND' ? ((1+k.bondRate)/(1+s.base))**4 : y === 'GOLD' ? 1+(1-k.mult)*.25 : y === 'PROP' ? 1-(1-k.mult)*.8 : k.mult)).toFixed(3)); q.h.push(q.p); if (q.h.length > 105) q.h.shift(); }
  for (const y in RSYM) { const q = k.q[y]; if (!live(s, y)) continue; q.f = clamp(q.f + (1 - q.f) * .05 + bell(s) * .02, .7, 1.4); q.p = rivalPrice(s, y, q.f * k.mult); q.h.push(q.p); if (q.h.length > 105) q.h.shift(); }
  for (const y in RSYM) { const h = s.me.port[y]; if (!h || live(s, y)) continue; const c = s.co[RSYM[y]], x = Math.max(0, c.cash - c.debt) * h.n / sharesOf(s, y); const net = personalSale(s, x, h.cost); s.me.cash += net; delete s.me.port[y]; say(s, `${CO[RSYM[y]]} is gone. Your shares paid out ${usd(net)} after tax.`, x > 0 ? '' : 'bad'); }
  for (const y in RSYM) { const h = s.fund && s.fund.port[y]; if (!h || live(s, y)) continue; const c = s.co[RSYM[y]], x = Math.max(0, c.cash - c.debt) * h.n / sharesOf(s, y); s.co.you.cash += x; book(s, 'prop', x); realizedShares(s, x, h.cost); delete s.fund.port[y]; say(s, `${CO[RSYM[y]]} is gone. The company's shares paid out ${usd(x)}.`, x > 0 ? '' : 'bad'); }
  startupMarketWeek(s);
  securitiesPersonalWeek(s);
  if (s.week % 13 === 0) { let d = 0; for (const y in s.me.port) d += s.me.port[y].n * priceOf(s, y) * divOf(s, y) / 4; if (d > 1) { const net = personalIncome(s, 'dividends', d); s.me.cash += net; if (d > 500) say(s, `Your shares paid ${usd(net)} in dividends after tax.`, 'good'); } }
}
