// Room to Grow: game rules. No drawing here. State is one plain JSON object.
const CITY = [
  { n: 'Port Avalon', fee: 1e5, blurb: 'A seaside city. Busy in summer.' },
  { n: 'Pine Summit', fee: 260e3, blurb: 'A ski town. Winter pays for the whole year.' },
  { n: 'Kingsbridge', fee: 300e3, blurb: 'The capital. High rates and strong business travel.' }];
// Every city is in every game. Story opens them by chapter (modes.js); otherwise all are open from the start. The rest are in cities.js. s.towns is how many this save has met
const BASE = 3, towns = s => [...Array(s.towns || BASE).keys()], cityLook = c => CITY[c].look ?? c;
// mix is the share of business, leisure and group guests
const D = [
  { name: 'Airport Road', ref: 100, dem: 1120, amp: .05, pk: 20, mix: [.6, .2, .2], land: 1, motel: 1 },
  { name: 'Downtown', ref: 138, dem: 1540, amp: .12, pk: 40, mix: [.5, .25, .25], land: 1.4, motel: .8 },
  { name: 'Waterfront', ref: 170, dem: 1170, amp: .3, pk: 28, mix: [.1, .75, .15], land: 1.7, motel: .72 },
  { name: 'Highway Exit', ref: 108, dem: 760, amp: .15, pk: 3, mix: [.35, .5, .15], land: 1.3, motel: 1 },
  { name: 'Old Village', ref: 152, dem: 800, amp: .3, pk: 3, mix: [.1, .75, .15], land: 1.7, motel: .85 },
  { name: 'Slopeside', ref: 200, dem: 640, amp: .42, pk: 3, mix: [.05, .8, .15], land: 2.2, motel: .7 },
  { name: 'Station Quarter', ref: 142, dem: 1290, amp: .06, pk: 45, mix: [.5, .35, .15], land: 1.4, motel: .85 },
  { name: 'Financial District', ref: 192, dem: 1010, amp: .1, pk: 42, mix: [.75, .05, .2], land: 1.9, motel: .65 },
  { name: 'Embassy Park', ref: 222, dem: 730, amp: .12, pk: 24, mix: [.35, .4, .25], land: 2.1, motel: .6 }];
const T = [null,
  { n: 'Motel', m: .78, fix: 55, staff: 75, v: 12, repl: 40e3, cap: .1, ref: 4e3, up: 0, am: 2 },
  { n: 'Hotel', m: 1, fix: 110, staff: 150, v: 22, repl: 110e3, cap: .085, ref: 9e3, up: 42e3, am: 4 },
  { n: 'Grand hotel', m: 1.5, fix: 230, staff: 310, v: 42, repl: 230e3, cap: .075, ref: 18e3, up: 95e3, am: 6 }];
const SEG = ['Business', 'Leisure', 'Groups'], ELA = [2.3, 2.9, 3.1];
const AM = {
  bfast: { n: 'Breakfast room', c: 1200, w: 16, s: [.13, .13, .05], p: .02, t: 1, d: 'A little more of everyone' },
  pool: { n: 'Pool', c: 2600, w: 20, s: [0, .3, .06], p: .04, t: 1, d: 'Leisure guests' },
  conf: { n: 'Meeting rooms', c: 3000, w: 16, s: [.22, 0, .55], p: .03, t: 2, d: 'Business and groups' },
  dine: { n: 'Restaurant', c: 4200, w: 34, s: [.1, .14, .1], p: .04, inc: 6, t: 2, d: 'Extra income from every guest' },
  roof: { n: 'Rooftop bar', c: 3800, w: 24, s: [.14, .16, .1], p: .04, inc: 4, t: 2, d: 'Business, leisure and bar income' },
  spa: { n: 'Spa', c: 5500, w: 42, s: [0, .32, .06], p: .07, t: 3, d: 'Leisure guests who pay more' },
  gym: { n: 'Gym', c: 1500, w: 13, s: [.17, .05, .05], p: .02, t: 1, d: 'Business guests' },
  park: { n: 'Parking garage', c: 1700, w: 6, s: [.05, .05, .08], p: .01, inc: 2, t: 1, d: 'Parking fees from every guest' },
  kids: { n: 'Kids club', c: 2300, w: 22, s: [0, .27, .04], p: .02, t: 2, d: 'Leisure guests with families' },
  lounge: { n: 'Executive lounge', c: 4200, w: 32, s: [.32, 0, .05], p: .05, t: 3, d: 'Business guests who pay more' },
  ball: { n: 'Ballroom', c: 5200, w: 30, s: [.05, .05, .62], p: .03, inc: 4, t: 3, d: 'Groups, weddings and event income' },
  garden: { n: 'Garden terrace', c: 1900, w: 14, s: [.03, .19, .16], p: .03, t: 1, d: 'Leisure guests and small groups' },
  shop: { n: 'Gift shop', c: 1500, w: 11, s: [0, .06, .04], p: 0, inc: 3, t: 1, d: 'Sales to every guest' } };
// an improved amenity (its key is in h.plus) draws and earns half as much again
const BETTER = 1.5, amUp = (h, k) => h.plus && h.plus.includes(k) ? BETTER : 1, amSum = (h, f) => h.am.reduce((a, k) => a + f(AM[k]) * amUp(h, k), 0);
const amA = k => k === 'conf' ? AM[k].n.toLowerCase() : (k === 'lounge' ? 'an ' : 'a ') + AM[k].n.toLowerCase();
// New rooms: how many, weeks closed, and the price per room against a whole new hotel. They share the lobby and front desk
// that are already there, so rooms added this way (h.more) cost less to run and bring in more guests.
const ADD = { 10: { w: 7, c: .55 }, 20: { w: 10, c: .5 }, 40: { w: 15, c: .46 } }, SHARED = .4, DRAW = .4, runs = h => h.rooms - SHARED * (h.more || 0), addN = a => ADD[a] ? +a : 20;
// chosen once, at a reopening. Each draws 12% more of one kind of guest
const STYLE = { quiet: { n: 'Quiet and quick', s: 0 }, retro: { n: 'Roadside retro', s: 1 }, group: { n: 'Room for everyone', s: 2 } };
const STAFF = [{ n: 'Lean', c: .7, s: 8 }, { n: 'Standard', c: 1, s: 27 }, { n: 'Attentive', c: 1.35, s: 40 }];
const STAFFMOOD = [-14, 0, 6]; // what each level does to the mood of the managers and leads
const ADS = [{ n: 'None', c: 0, b: 0 }, { n: 'Local', c: 700, b: .14 }, { n: 'Citywide', c: 2200, b: .32 }];
const CO = { you: 'You', mer: 'Meridian', cro: 'Crownline', pik: 'Pikestaff', mar: 'Marrowby', van: 'Vantry', ost: 'Ostrander', dun: 'Dunmorrow', tal: 'Tallgrove', col: 'Colvane', ind: 'Independent' };
const ROLE = {
  ops: { n: 'Operations', d: k => `Staff costs ${k * 2}% lower` },
  fin: { n: 'Finance', d: k => `Loan rate ${(k * .12).toFixed(2)} points lower` },
  mkt: { n: 'Marketing', d: k => `Demand ${k * 2}% higher at every hotel` },
  dev: { n: 'Development', d: k => `Building work ${k * 3}% cheaper` } };
// riv: how often rivals act, slump: how much travel is left in a recession, first: how much more is left in the first one
const LEVEL = { easy: { n: 'Relaxed', cash: 380e3, debt: 7e5, riv: .5, slump: .8, first: .08 }, normal: { n: 'Standard', cash: 240e3, debt: 8e5, riv: 1, slump: .75, first: .09 }, hard: { n: 'Tough', cash: 190e3, debt: 85e4, riv: 1.7, slump: .72, first: .04 } };
const GOAL = 10e6, END = 208, RIV = ['mer', 'cro', 'pik', 'mar', 'van', 'ost', 'dun', 'tal', 'col']; // the first four are there on day one. The rest arrive later (entrants.js). Kept by place, so add new ones at the end
const FIRST = ['Nora', 'Desmond', 'Priya', 'Luca', 'Ines', 'Tobias', 'Amara', 'Wen', 'Odette', 'Ruben', 'Salma', 'Gideon', 'Mei', 'Callum', 'Yara', 'Felix'];
const LAST = ['Okafor', 'Lindqvist', 'Marsh', 'Delacroix', 'Tan', 'Whitlock', 'Romero', 'Haddad', 'Novak', 'Barrow', 'Ishii', 'Castellan', 'Pryce', 'Moreau'];
const NAMES = ['Palm Court', 'Harbor Light', 'The Juniper', 'Bluebird', 'Sandpiper', 'The Marlow', 'Lantern House', 'Seabright', 'The Linden', 'Foxglove', 'Copper Gate', 'The Ellery', 'Swan House', 'Northlight', 'The Quill'];

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const usd = x => { const a = Math.abs(x), g = x <= -.5 ? '-$' : '$'; return g + (a >= 9995e8 ? (a / 1e12).toFixed(a >= 1e14 ? 0 : a >= 1e13 ? 1 : 2) + 'T' : a >= 9995e5 ? (a / 1e9).toFixed(a >= 1e11 ? 0 : a >= 1e10 ? 1 : 2) + 'B' : a >= 999500 ? (a / 1e6).toFixed(a >= 1e8 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? Math.round(a / 1e3) + 'k' : Math.round(a).toLocaleString('en-US')); };
// Hypothetical event previews use isolated dice; real games never enter this map.
// whole percentages that always add up to 100, for the parts of one thing
const wholePcts = a => { const t = a.reduce((n, x) => n + x, 0) || 1, x = a.map(v => v / t * 100), out = x.map(Math.floor), left = Math.round(x.reduce((n, v) => n + v, 0)) - out.reduce((n, v) => n + v, 0); x.map((v, i) => [v - out[i], i]).sort((p, q) => q[0] - p[0] || p[1] - q[1]).slice(0, Math.max(0, left)).forEach(([, i]) => { out[i]++; }); return out; };
const eventPreviewDice = new WeakMap();
function rnd(s) { if (eventPreviewDice.has(s)) return eventPreviewDice.get(s); s.seed = (s.seed + 0x6D2B79F5) | 0; let t = Math.imul(s.seed ^ s.seed >>> 15, 1 | s.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const cityOf = h => Math.floor(h.d / 3);
// its own dice, so a new city never changes how the rest of a game plays out
// a hotel added to a city that was already in balance brings most of the guests it needs
function bringGuests(s, h) { s.pull = s.pull || []; while (s.pull.length < s.towns * 3) s.pull.push(1); s.pull[h.d] += h.rooms * 7 * .7 / D[h.d].dem; }
function addCity(s) {
  const c = s.towns, y = CITY[c], dice = { ...s, seed: s.seed ^ (0x51ed27 * (c + 1)) }; if (!y) return false; s.towns++; const had = s.nid;
  const first = y.start.length; [...y.start, ...y.more || []].forEach(([name, d, slot, t, rooms, cond, rep, am], i) => { dice.nid = s.nid; const h = mk(dice, name, 'ind', c * 3 + d, slot, t, rooms, cond, rep, am || []); s.nid = dice.nid; h.val = target(h); meet(dice, h); if (i >= first) bringGuests(s, h); });
  for (const k of ['boost', 'pull']) if (s[k]) while (s[k].length < s.towns * 3) s[k].push(1);
  for (const h of s.hotels) if (h.id >= had) h.occ = clamp(forecast(s, h, h.rate), 0, 1); return true;
}
// Late in a game the independents run out. When next to nothing is left to buy in your cities, a chain with hotels to spare lets its weakest one there go to a private owner, who offers it for sale (#349).
// It is a hotel that is already open, because a new one would only split the same guests between more rooms. A chain only bothers with a buyer who has money: a tenth of what the company is worth in cash. Never before the four years of the story are up, never for a company of one or two hotels, and it has its own dice
const SPARE = { from: 209, every: 8, own: 3, few: 2, keep: 3, cash: .1 };
function chainSells(s) {
  if (s.week < SPARE.from || s.week % SPARE.every || mine(s).length < SPARE.own || s.co.you.cash < worth(s) * SPARE.cash || s.hotels.filter(h => h.o === 'ind' && !h.flag && s.cities.includes(cityOf(h))).length >= SPARE.few) return null;
  const h = RIV.filter(o => rivalIndependent(s, o) && !rivalPending(s, o) && mine(s, o).length > SPARE.keep).flatMap(o => mine(s, o)).filter(h => s.cities.includes(cityOf(h)) && !h.work && !h.flag).sort((a, b) => a.last / value(a) - b.last / value(b))[0]; if (!h) return null;
  const o = h.o, c = s.co[o], x = value(h), pay = Math.min(c.debt, x * .7), dice = { ...s, seed: s.seed ^ Math.imul(s.week, 0x2c1b3c6d) }; c.cash += x - pay; c.debt -= pay;
  h.o = 'ind'; release(h); h.want = 1; meet(dice, h); h.cool = 0; h.ask = Math.max(1, h.want); h.listed = s.week; say(s, `${CO[o]} let ${h.name} ${onSt(h.d)} go. The new owner would sell it.`, 'deal'); return h;
}
const allCities = s => { while (s.towns < CITY.length) addCity(s); };
const mine = (s, o = 'you') => s.hotels.filter(h => h.o === o);
const skill = (s, r) => (s.team[r] ? s.team[r].k : 0) + boost(s, r);
// p: how much a line matters to the message after Next week, when that is not plain from its kind. See weekSays_ in press.js
const FEEDMAX = 40, FEEDTOP = 160; // the news keeps forty lines, and always the whole of this week, however busy it was
const say = (s, t, k = '', p = 0) => { s.feed.unshift({ w: s.week, e: s.ed, t, k, ...p ? { p } : {} }); while (s.feed.length > FEEDMAX && (s.feed.length > FEEDTOP || s.feed[s.feed.length - 1].e !== s.ed)) s.feed.pop(); s.fresh.push(t); };

function mk(s, name, o, d, slot, t, rooms, cond, rep, am = []) {
  const h = { id: s.nid++, name, o, d, slot, t, rooms, cond, rep, am: [...am], staff: 1, ads: 0, rate: 0, mgr: o !== 'you', occ: .6, hist: [], work: null, ask: 0, want: (o === 'ind' ? 1.02 : 1.1) + rnd(s) * .2, cool: 0, last: 0, rev: 0, war: 0, val: 0 };
  h.rate = Math.round(fair(h) * .85); s.hotels.push(h); return h;
}
// ---------- demand ----------
const fair = h => D[h.d].ref * T[h.t].m * (h.t === 1 ? D[h.d].motel : 1) * (.55 + .22 * h.cond / 100 + .33 * h.rep / 100) * (1 + amSum(h, m => m.p) + (h.px || 0)) * starPay(h);
// Every lot has a size, and the size says how big the hotel on it can get: the most rooms, the best type, and how much of the
// street's land price a new build pays. LANDS has one letter for each lot, three streets to a city. The redrawn cities (#448, #464) have more than five on a street.
// Saves store a lot by its position, so a new one goes at the end. A hotel that is
// already too big for its lot stays as it is. It just cannot grow there
const LAND = { S: { n: 'small', r: 60, t: 2, x: .7 }, M: { n: 'medium', r: 120, t: 2, x: 1 }, L: { n: 'large', r: 400, t: 3, x: 1.4 } };
const LANDS = [
  // Port Avalon
  'SLMMLM SLSSMM LSLSMS',
  // Pine Summit
  'MSSSLM LSSMMS MLLSSM',
  // Kingsbridge
  'MLMSMLSM SLLMMSLM MMLLSMSL',
  // Millbrook
  'MLMSLM MLMSS MSMLM',
  // Fort Calder
  'MLSMMSM MMMLSM SLSMMS',
  // Lake Merrin
  'MSSSLM SMSLM SSSML',
  // Red Mesa
  'SLMMLM MSLSS SSLSMS',
  // Halden Junction
  'MMLLSMS LSMMMSL LLMMSSM',
  // Frosthaven
  'LMSSS SLLMM SMMLS',
  // Vinehurst
  'MLSLSM MMSLMS LSSMM',
  // Santa Brisa
  'LSMLSMLM SMMLMSMS MSLLMS',
  // Old Carrow
  'SLSMLM LMMMSSM LMLSS',
  // Silver Bay
  'LLMMSMLM MMLMSMS SLMMMLM',
  // Coral Key
  'SLMMML MSLSS MMLMS',
  // Aurelia
  'LMSLSMLSLM MLMSMLSML LMLMSLMSL',
].join(' ').split(' ');
const lotsOn = d => LANDS[d].length, ALLLOTS = LANDS.reduce((n, x) => n + x.length, 0);
const landOf = (d, slot) => LAND[LANDS[d][slot]] || LAND.M, fits = (h, k, a) => k === 'upgrade' ? h.t < landAt(h).t : k !== 'wing' || h.rooms + soldRooms(h) + addN(a) <= landAt(h).r;
const shut = h => !!h.work && !['refresh', 'amen', 'better'].includes(h.work.k);
// what guests are really asked for a rate: more while an event is on, if you chose that
const askAt = (s, h, rate) => h.surge && s.boost[h.d] > 1 ? rate * (1 + h.surge / 100) : rate, rt = (s, h) => askAt(s, h, h.rate);
const full = h => shut(h) ? 0 : openRooms(h) * 7 * (h.work ? h.work.k === 'refresh' ? .5 : .85 : 1);
const conN = h => h.con && !shut(h) ? Math.min(h.con.rooms * 7, full(h) * .9) : 0; // nights promised to a contract
const cap = h => full(h) - conN(h);
const season = (d, w) => 1 + D[d].amp * Math.cos((w - D[d].pk) / 52 * 2 * Math.PI);
function segs(h, r) { const f = fair(h); return D[h.d].mix.map((m, i) => m * (h.style && STYLE[h.style].s === i ? 1.12 : 1) * (h.deco && !h.deco.old && DECO[h.deco.k].s === i ? 1.07 : 1) * roomPull(h, r, i, f) * (1 + amSum(h, m => m.s[i]))); }
const weight = (s, h, r) => cap(h) ? markSegs(s, h, segs(h, r)).reduce((a, b) => a + b, 0) * (.45 + h.rep / 100) * (1 + ADS[h.ads].b + promoPull(s, h)) * extraPull(h) * regPull(s, h) * Math.sqrt(h.rooms / 60) * (h.more ? (h.rooms / (h.rooms - h.more)) ** DRAW : 1) * (h.o === 'you' ? empOwn(s, h) * (1 + firmPull(s, cityOf(h)) + perk(s, 'pull')) * (1 + skill(s, 'mkt') * .02 + (s.brand ? s.brand.str * .0012 : 0) + brandPull(s, h) + appDraw(s) + (h.gm ? h.gm.k * .005 : 0) + (has(h, 'social') ? .04 : 0) + s.me.fame * .0004 + sportPull(s, cityOf(h))) : h.flag ? 1.06 + flagBrand(s, h).str * .001 : 1) : 0;
// guests looking on a street this week. year: the week its growth is counted to
const streetDem = (s, d, noise = 1, year = s.week) => D[d].dem * (1 + year * .0006) * season(d, s.week) * s.boost[d] * econ(s) ** (D[d].eco || 1) * noise * (s.pull ? s.pull[d] : 1) * empDem(s, d) * townDem(s, Math.floor(d / 3)) * hoodDem(s, d) * yoursDem(s, d);
// what every hotel on a street brings to the week, worked out once, so trying many rates for one hotel does not weigh all the others again (#796)
function streetPre(s, d, hs = s.hotels.filter(h => h.d === d), year = s.week) { const open = hs.filter(h => !shut(h)); return { hs: open, dem: streetDem(s, d, 1, year), caps: open.map(cap), w: open.map(h => weight(s, h, rt(s, h))), idx: -1 }; }
function alloc(s, d, noise, sub, pre) {
  const hs = pre ? pre.hs : s.hotels.filter(h => h.d === d && !shut(h)), out = 1.7, len = hs.length;
  let left = pre ? pre.dem : streetDem(s, d, noise);
  const caps = pre ? pre.caps : new Array(len), w = pre ? pre.w : new Array(len), n = new Array(len);
  for (let i = 0; i < len; i++) {
    const h = hs[i];
    if (!pre) { caps[i] = cap(h); w[i] = weight(s, h, sub && sub.id === h.id ? sub.rate : rt(s, h)); }
    n[i] = 0;
  }
  const subIdx = pre && sub ? pre.idx : -1, subOld = subIdx >= 0 ? w[subIdx] : 0;
  if (subIdx >= 0) w[subIdx] = weight(s, hs[subIdx], sub.rate);
  for (let p = 0; p < 3; p++) {
    let tot = out;
    for (let i = 0; i < len; i++) if (n[i] < caps[i]) tot += w[i];
    if (tot === out) break;
    let used = 0;
    for (let i = 0; i < len; i++) { if (n[i] >= caps[i]) continue; const g = Math.min(caps[i] - n[i], left * w[i] / tot); n[i] += g; used += g; }
    left = (left - used) * (p ? .4 : .6);
  }
  if (subIdx >= 0) w[subIdx] = subOld;
  const res = new Array(len);
  for (let i = 0; i < len; i++) res[i] = [hs[i], n[i]];
  return res;
}
const forecast = (s, h, rate, pre) => { const r = alloc(s, h.d, 1, { id: h.id, rate }, pre).find(x => x[0].id === h.id); return r && full(h) ? (r[1] + conN(h)) / full(h) : 0; };
// ---------- costs ----------
const AGENCY = 350; // a week for having the room rate set for you. Like every price here it is what it cost at the start: priceNow, see prices.js, makes it a price of today
function costs(s, h, n) {
  const t = T[h.t], you = h.o === 'you', c = shut(h);
  // Building work suspends running costs, not an existing property lease.
  if (h.work && h.work.k === 'build') return { building: trustRent(h), staff: 0, supplies: 0, extras: 0, amen: 0, ads: 0, mgr: 0, ben: 0, town: 0 };
  return {
    building: runs(h) * t.fix * D[h.d].land * (c ? .5 : 1) * (you ? 1 - perk(s, 'building') : 1) + (you && h.shop ? h.shop.c : 0) + trustRent(h),
    staff: runs(h) * t.staff * STAFF[h.staff].c * (c ? .35 : 1) * (you ? s.wage * (1 - .02 * hrSize(s) - .02 * skill(s, 'ops') - (h.gm ? h.gm.k * .01 : 0) - (has(h, 'thrifty') ? .05 : 0)) * empStaff(s) * (1 - perk(s, 'staff')) : h.o === 'ind' ? 1 : rivalStaffFactor(s)), // rivals develop productivity after the four-year race
    supplies: n * t.v * (you ? 1 - washOff(s, h) - dept(s, 'eng') * .04 : 1) * (you ? (1 - firmX(s, 'linen')) * (1 - perk(s, 'supplies')) * crewSupply(h) * roomWare(h) : 1) + (you ? n * sigNight(s, h) : 0), extras: you && !c ? extraCost(s, h, n) : 0, amen: (c ? 0 : amSum(h, m => m.w) * h.rooms) * (you ? 1 - farmOff(s, h) : 1) * townX(s, cityOf(h), 'amen'), town: c ? 0 : townCost(s, h, n) + codeCost(s, h, n),
    ads: c ? 0 : ADS[h.ads].c + promoCost(s, h), mgr: you ? (h.gm ? h.gm.pay : h.mgr ? AGENCY * priceNow : 0) + crewPay(h) : 0, ben: benCost(s, h) };
}
function sum(o) { let a = 0; for (const k in o) a += o[k]; return a; }
const perNight = (s, h) => extra(h) + (h.o === 'you' ? appNight(s) + crewFood(h) + extraNight(s, h) + sigBar(s, h) : 0); // bars, parking, a house drink, and what the booking app earns
const extra = h => amSum(h, m => m.inc || 0) * T[h.t].m;
const profitAt = (s, h, rate, pre) => { const q = conN(h), n = forecast(s, h, rate, pre) * full(h); return (n - q) * roomRate(s, h, rate, n - q) + (q ? q * h.con.rate : 0) + n * perNight(s, h) + sigLocal(s, h) - sum(costs(s, h, n)); };
// where a hotel's reputation is heading. It covers 8% of the way each week
const repAim = (s, h) => clamp(.45 * h.cond + STAFF[h.staff].s + 18 * clamp(fair(h) / rt(s, h), .5, 1.35) + Math.min(6, h.am.length * 1.5) + (h.flag ? 5 : 0) + (h.o === 'you' ? (h.gm ? (h.gm.k - 1) * 1.1 + (has(h, 'warm') ? 4 : 0) : 0) + lvl(s, 'club') * 3.5 + giftRep(s, cityOf(h)) + supplyRep(s, h) + empRep(s) + crewRep(h) + roomRep(h) + extraRep(h) + regRep(s, h) + benRep(s) + sigRep(s) : 0) + townSum(s, cityOf(h), 'rep') - (h.occ > .93 && !h.staff ? 10 : 0) - (h.work ? 6 : 0), 0, 100);
// a manager moves the room rate a little each week, going by how full the hotel was. Under EMPTYAT they cut it
const EMPTYAT = .64, deskRate = h => { if (h.occ > (has(h, 'sharp') ? .81 : .86)) h.rate *= 1.035; else if (h.occ < EMPTYAT) h.rate *= .965; h.rate = Math.round(clamp(h.rate, fair(h) * .6, fair(h) * 1.2)); };
function market(s, sd = .07) {
  for (let d = 0; d < s.towns * 3; d++) {
    const noise = 1 + (rnd(s) - .5) * 2 * sd;
    for (const [h, free] of alloc(s, d, noise)) {
      const q = conN(h), n = free + q; h.occ = full(h) ? n / full(h) : 0; h.nights = n; h.rev = free * roomRate(s, h, rt(s, h), free) + (q ? q * h.con.rate : 0) + n * perNight(s, h) + sigLocal(s, h); const cs = costs(s, h, n); h.last = Math.round(h.rev - sum(cs)); if (h.o === 'you') { tally(s, h, cs); billWeek(s, h, free, q, n, cs); }
      if (!h.work) { h.hist.push(h.last + trustRent(h)); if (h.hist.length > 52) h.hist.shift(); }
      const target = repAim(s, h);
      h.rep += (target - h.rep) * .08; if (h.d < BASE * 3 || h.o !== 'ind' || s.cities.includes(cityOf(h))) h.cond = clamp(h.cond - (.08 + .24 * h.occ) * (h.cheap ? 1.35 : 1) * (has(h, 'handy') ? .75 : 1) * (h.o === 'you' ? (1 - dept(s, 'eng') * .08) * crewWear(h) : 1), 5, 100);
      if (h.war) { h.war--; h.rate = Math.round(fair(h) * .62); }
      else if (h.mgr) deskRate(h);
    }
  }
  for (const h of s.hotels) {
    if (h.cool) h.cool--; if (h.party && s.week >= h.party) h.party = 0;
    if (h.work) {
      if (shut(h)) { const cs = costs(s, h, 0); h.last = -Math.round(sum(cs)); h.occ = 0; h.rev = 0; h.nights = 0; if (h.o === 'you') { if (trustRent(h)) book(s, 'building', trustRent(h)); billWeek(s, h, 0, 0, 0, cs); } }
      if (--h.work.w <= 0) finish(s, h);
    }
    if (h.work && h.work.k === 'build') h.val = target(h);
    else if (!h.work) {
      // A strong quarter is not immediate collateral. Paid work is credited separately.
      // Keep the existing response to losses, and the slower review for rival groups.
      h.val += appraisal(s, h);
    }
  }
}
// ---------- what other owners do about a worn-out hotel ----------
// Most independent owners close half the rooms and fix the place up once it gets bad, never to a player's standard. The rest let it go, then sell it cheap,
// and if nobody buys it the next owner does the work. They use dice of their own, so nothing else in the game rolls differently (#804)
const OWNERS = { care: .65, at: [12, 20], to: [44, 54], sell: 11, ask: .9, want: 1.2, luck: .04 };
function ownersWeek(s) {
  for (const h of s.hotels) {
    if (h.o !== 'ind' || h.work || h.cond > OWNERS.at[1] || !(h.d < BASE * 3 || s.cities.includes(cityOf(h))) || s.talk && s.talk.id === h.id || (s.talks || []).some(t => t.id === h.id)) continue;
    const own = { seed: s.seed ^ 0x51a7c3 ^ Math.imul(h.id + 1, 0x9e3779b1) }, keeps = rnd(own) < OWNERS.care, at = OWNERS.at[0] + rnd(own) * (OWNERS.at[1] - OWNERS.at[0]), to = Math.round(OWNERS.to[0] + rnd(own) * (OWNERS.to[1] - OWNERS.to[0]));
    const d = { seed: own.seed ^ Math.imul(s.week + 1, 0x85ebca6b) }; rnd(d); if (rnd(d) > OWNERS.luck) continue;
    const fix = () => { h.ask = 0; h.want = Math.max(h.want, OWNERS.want); /* who has just paid for new rooms wants it back */ h.work = { k: 'refresh', w: WEEKS.refresh, paid: 0, counted: 1, to }; };
    if (keeps) { if (h.cond < at && !h.ask) fix(); }
    else if (h.cond < OWNERS.sell && !h.ask) {
      if (h.worn && s.week - h.worn < 60) { h.worn = 0; meet(d, h); fix(); } // nobody wanted it at that price, so somebody new took it on
      else { h.ask = OWNERS.ask; h.listed = s.week; h.worn = s.week; h.cool = 0; if (s.cities.includes(cityOf(h))) say(s, `${h.name} ${onSt(h.d)} is worn out, and its owner will sell it cheap.`, 'deal'); }
    }
  }
}
// Money put into a hotel counts toward its value as soon as work starts, so net worth does not fall off a cliff.
// For a few weeks the street shows a ribbon cutting (grand) or your sign going up (hung). Both hold the week it ends.
const SHOWS = 3, GRAND = ['build', 'upgrade', 'wing'];
const KEEPS = { refresh: .8, upgrade: .9, wing: .9, amen: .5, better: .5 };
function finish(s, h) {
  const { k, a, paid, counted, to } = h.work; h.work = null; if (!counted && KEEPS[k]) h.val += paid * KEEPS[k]; // work begun in an older save
  if (k === 'refresh') { if (Number.isFinite(to)) { h.cond = Math.max(h.cond, to); h.rep = Math.min(100, h.rep + 3); } else { if (h.fixed) h.cheap = 0; h.fixed = 1; h.cond = 94; h.rep = Math.min(100, h.rep + 6); } }
  if (k === 'upgrade') { h.t++; h.cond = 97; h.rep = Math.max(h.rep, 62); h.hist = []; h.rate = Math.round(fair(h) * .85); }
  if (k === 'wing') { h.rooms += addN(a); h.more = (h.more || 0) + addN(a); }
  if (k === 'amen' && AM[a]) h.am.push(a); if (k === 'better' && h.am.includes(a)) h.plus = [...(h.plus || []), a];
  if (k === 'build') h.rate = Math.round(fair(h) * .82);
  if (k !== 'shut') h.party = s.week + 2; if (GRAND.includes(k)) h.grand = s.week + SHOWS;
  if (h.o === 'you') say(s, k === 'build' ? `${h.name} is open for business.` : k === 'amen' && AM[a] ? `${AM[a].n} now open at ${h.name}.` : k === 'better' && AM[a] ? `The better ${AM[a].n.toLowerCase()} at ${h.name} ${a === 'conf' ? 'are' : 'is'} open.` : k === 'wing' ? `${addN(a)} new rooms are open at ${h.name}.` : k === 'upgrade' ? `${h.name} is now a ${T[h.t].n.toLowerCase()}. Rooms start at $${h.rate} while word gets around.` : k === 'shut' ? `${h.name} is open again.` : `The work at ${h.name} is finished.`, 'good');
}
// ---------- value and lending ----------
const APPRAISE = .02, FIRST_APPRAISE = .03; // maximum weekly appraisal gain from trading, excluding paid improvements. The bank catches up faster with your first hotel, until you buy a second (#526)
// Appraise the whole property before rent; lenders see the operator's income after rent.
const grossNoi = h => { const a = h.hist.slice(-13); return a.length ? a.reduce((x, y) => x + y, 0) / a.length * 52 : h.val * T[h.t].cap * .8; };
const noi = h => grossNoi(h) - trustRent(h) * 52;
function target(h, s) {
  const t = T[h.t], loc = s ? hoodPrice(s, h.d) : 1, r = (h.rooms - .6 * (h.more || 0)) * (t.repl + amSum(h, m => m.c * .6)) * (.45 + .55 * h.cond / 100) * (.8 + .2 * D[h.d].land) * loc;
  if (h.work && h.work.k === 'build') return h.work.paid * .85 + (h.land || 0);
  if (!h.hist.length) return Math.max(h.val, r);
  return clamp(.35 * r + .65 * grossNoi(h) / t.cap, r * .45, r * 2.3) * mood + (h.land || 0);
}
// what one week adds to or takes off a hotel's value
const appraisal = (s, h) => Math.min(h.val * (h.o === 'you' && firstDeal(s) ? FIRST_APPRAISE : APPRAISE), (target(h, s) - h.val) * (s.co[h.o] && h.o !== 'you' ? .045 : .1));
const value = h => Math.round(h.val) - trustBuilding(h);
const port = (s, o = 'you') => mine(s, o).reduce((a, h) => a + value(h), 0);
const worth = (s, o = 'you') => s.co[o].cash + port(s, o) - s.co[o].debt + (o === 'you' ? feeValue(s) + bizValue(s) + hqValue(s) + fundValue(s) + firmValue(s) + raidValue(s) + destValue(s) - owed(s) : owedTo(s, o));
// notes you still owe a rival for a hotel are money it has coming
const owedTo = (s, o) => (s.notes || []).reduce((a, n) => a + (n.o === o ? n.amt : 0), 0);
const mcap = s => worth(s) * s.pub.sent;
const firm = s => s.pub.on ? Math.round(mcap(s) * s.pub.own) : s.bond && s.bond.eq ? Math.round(worth(s) * (1 - s.bond.eq)) : worth(s); // your share of the company. Bondholders can own a part of a private one
const stake = s => firm(s) + meWorth(s); // everything you own
// what you still owe sellers is debt too: it counts in loan to value, coverage and how much more you can borrow
const owed = s => (s.notes || []).reduce((a, n) => a + n.amt, 0) + (s.cl ? s.cl.used : 0) + bondOwed(s) + termDebt(s);
const DOWN = .25, FIRST_DOWN = .12; // the part of every purchase that must be your own cash at Vale Savings. Other banks have their own, see banks.js. Every bank asks for less on the first one, and in Story on the first one out of town
const firstDeal = s => !s.grew && mine(s).length === 1, downOf = (s, h) => firstDeal(s) || h && farDeal(s, h) ? FIRST_DOWN : bankOf(s).down;
const ltv = (s, o = 'you') => (s.co[o].debt + (o === 'you' ? owed(s) : 0)) / (port(s, o) || 1);
// a company with two hotels or more pays extra on debt past 55% of what they are worth. It fades out while its hotels go from $15M to $30M, and each bank adds as much as it is steep. Never in the first year, because the mess starts with three hotels and more debt than they are worth (#348)
const HEAVY = { from: .55, room: .3, x: 1.5, small: 15e6, big: 3e7, after: 52 };
const heavyRate = s => s.week <= HEAVY.after || mine(s).length < 2 ? 0 : clamp(ltv(s) - HEAVY.from, 0, HEAVY.room) * bankOf(s).steep * HEAVY.x * clamp((HEAVY.big - port(s)) / (HEAVY.big - HEAVY.small), 0, 1);
// in a recession the bank also charges more when company cash is under a small part of the loan. It climbs to the full rate at no cash, and fades out while your hotels go from $30M to $60M (#746)
const THIN = { part: .08, rate: .2, small: 3e7, big: 6e7 };
const thinCash = s => Math.round(s.co.you.debt * THIN.part), thinRate = s => s.econ.k !== 3 || s.week <= HEAVY.after || mine(s).length < 2 || s.co.you.debt < 1 ? 0 : THIN.rate * clamp(1 - Math.max(0, s.co.you.cash) / (THIN.part * s.co.you.debt), 0, 1) * clamp((THIN.big - port(s)) / (THIN.big - THIN.small), 0, 1);
// The rate before the low-cash extra. While the bank waits (s.hold) you pay s.holdRate, the usual rate on the day you asked, so the offer holds until the wait ends (#834)
const usualRate = s => (s.lock ? s.lock.rate : s.base) + (s.sur || 0) + .008 - (s.fixed ? .0025 : 0) + clamp(ltv(s) - .4, 0, .45) * bankOf(s).steep + heavyRate(s) - skill(s, 'fin') * .0012 - (owns(s, 'yacht') ? .0025 : 0) + empRate(s) + bankRate(s) + gradeRate(s) - perk(s, 'rate'), rateOf = s => s.hold && s.holdRate > 0 ? s.holdRate : usualRate(s) + thinRate(s);
// xs: what you are buying, at its average over a year. extra: what a strong hotel adds to the part backed by property, see loanTerms
const line = (s, xs = [], extra = 0) => { const all = mine(s), v = all.concat(xs).reduce((a, h) => a + value(h), 0), n = all.reduce((a, h) => a + noi(h), 0) + xs.reduce((a, h) => a + cashAvg(h) * 52, 0) + fees(s) * 52; return Math.max(0, Math.round(Math.min(v * bankOf(s).ltv + extra, n / (bankOf(s).cover * (rateOf(s) + .026)) - Math.max(0, termAnnual(s) / (rateOf(s) + .026) - termDebt(s))))); };
const room = (s, xs = [], more = 0, extra = 0) => s.hold ? 0 : Math.max(0, line(s, xs, extra) - s.co.you.debt - owed(s) - more);
// ---------- deals ----------
const lowest = (s, h) => h.o === 'ind' ? h.ask || h.want + .05 : Math.max(.9, h.ask || h.want - (s.co[h.o].cash < 2e5 ? .15 : 0));
// a hotel that leaves you takes nothing of yours along: no manager or leads, no contract, no interior, no promises
function release(h) { delete h.acquiredBrand; delete h.brandK; h.ask = 0; h.war = 0; h.pledge = 0; h.keep = false; delete h.prot; h.surge = 0; h.flaw = null; h.con = null; h.gm = null; h.crew = null; h.shop = null; h.deco = null; h.px = 0; h.care = null; h.kept = null; h.mgr = true; }
function give(s, h, to, price) { if (to === 'you') { moodDeal(s, h); hangHotel(s, 'buy', h, { x: Math.round(price) }); } delete h.acquiredBrand; delete h.brandK; if (to === 'you') s.grew = 1; if (s.co[h.o]) s.co[h.o].cash += price; if (h.o === 'you') book(s, 'hotels', price); h.o = to; h.grand = 0; h.hung = to === 'you' ? s.week + SHOWS : 0; h.ask = 0; h.war = 0; h.mgr = to !== 'you'; h.cool = 12; h.want = 1.08 + rnd(s) * .2; h.flag = null; h.surge = 0; h.con = null; h.gm = null; h.crew = null; h.shop = null; h.deco = null; h.px = 0; h.care = null; h.kept = null; }
function offer(s, h, pct, fin) {
  if (!s.cities.includes(cityOf(h))) return { ok: 0, msg: `Open an office in ${CITY[cityOf(h)].n} first.` };
  const price = Math.round(value(h) * pct), loan = Math.min(Math.round(price * fin), loanTerms(s, [h], price, 0, 0, downOf(s, h)).most), c = s.co.you;
  if (price - loan > c.cash) return { ok: 0, msg: `You are ${usd(price - loan - c.cash)} short in cash.` };
  if (!buyOk(s, price)) return { ok: 0, msg: boardNo(s) };
  const need = lowest(s, h);
  if (pct >= need - .005) { c.cash -= price - loan; c.debt += loan; book(s, 'hotels', -price); give(s, h, 'you', price); armFlaw(s, h); say(s, `You bought ${h.name} for ${usd(price)}.`, 'good'); return { ok: 1 }; }
  h.cool = 6;
  return { ok: 0, msg: pct < need - .2 ? 'They laughed it off. No talks for 6 weeks.' : `They said no, but hinted at around ${Math.round(need * 100 + (rnd(s) - .5) * 6)}% of value. No talks for 6 weeks.` };
}
const group = (s, o) => ({ eq: Math.max(worth(s, o), port(s, o) * .1), hs: mine(s, o) });
const groupNeed = (s, o) => runs_(s, symOf(o)) ? 1 : Math.max(rivalBidFloor(s, o), s.co[o].want * moodTakeX(s, o) - (heldPct(s, o) >= .25 ? .1 : 0) - moodCut(s, symOf(o)) - (s.co[o].cash < 2e5 ? .12 : 0));
// The owners of a group can leave part of the price for later, on the terms of a single hotel (TERM.carry). They want the same extra for it, and nobody is left to ask once you run the group
const canCarry = (s, o) => !runs_(s, symOf(o)), takeNeed = (s, o, terms = {}) => groupNeed(s, o) - (terms.carry && canCarry(s, o) ? WHY.rival.v.carry : 0);
function takePlan(s, o, pct, terms = {}) { const g = group(s, o), price = Math.round(g.eq * pct * (1 - heldPct(s, o))), carry = terms.carry && canCarry(s, o) ? Math.round(price * NOTE.part) : 0, bank = loanTerms(s, g.hs, price, carry, s.co[o].debt), loan = bank.most; const overdraft = Math.max(0, -Math.round(s.co[o].cash)); return { price, carry, loan, overdraft, total: price + overdraft, cash: price - carry - loan + overdraft, debt: s.co[o].debt, gets: Math.max(0, Math.round(s.co[o].cash)), bank }; }
function takeover(s, o, pct, terms = {}) {
  if (!RIV.includes(o) || s.co[o].gone || !mine(s, o).length || !Number.isFinite(pct) || pct <= 0) return { ok: 0, msg: 'That group is no longer for sale.' };
  const y = symOf(o), fold = terms.fold ? foldPlan(s, y, terms.fold.loan) : null;
  if (terms.fold ? !foldOk(s, y, terms.fold) : runs_(s, y)) return { ok: 0, msg: terms.fold ? 'These terms no longer work.' : `You run ${CO[o]}. Fold it in from its page on the exchange.` };
  const g = group(s, o), { price, carry, loan, cash } = fold || takePlan(s, o, pct, terms), c = s.co.you, r = s.co[o];
  if (r.cool && !fold) return { ok: 0, msg: `Their board won't talk for ${r.cool} more week${r.cool === 1 ? '' : 's'}.` };
  if (cash > c.cash) return { ok: 0, msg: `You are ${usd(cash - c.cash)} short in cash.` }; // their overdraft is yours to clear
  if (!buyOk(s, price)) return { ok: 0, msg: boardNo(s) };
  if (pct < takeNeed(s, o, terms) - 1e-9) { r.cool = PEN.groupNo; return { ok: 0, msg: `${CO[o]}'s board turned it down. They want closer to ${Math.round(takeNeed(s, o, terms) * 100)}% of net worth${carry ? ' if part of it is paid later' : ''}. No talks for a quarter.` }; }
  c.cash += r.cash - (price - carry - loan); c.debt += loan + r.debt; book(s, 'hotels', r.cash - price + carry);
  s.notes = s.notes.filter(n => n.o !== o); // what you owed this group you now owe yourself. It was in the price
  if (carry) s.notes.push({ to: `the old owners of ${CO[o]}`, h: `the ${CO[o]} group`, amt: carry, due: s.week + NOTE.weeks, call: 1 }); book(s, 'taken', r.debt);
  if (fold) {
    c.debt -= fold.offset; book(s, 'taken', -fold.offset); if (s.me.port[y]) s.me.cash += personalSale(s, fold.yours, s.me.port[y].cost);
    delete s.bond.held[o]; delete s.bond.riv[o];
    r.plan = null; r.cool = 0;
    const p = s.rivalDeals?.pending;
    if (p && (p.buyer === o || p.target === o)) { s.rivalDeals.pending = null; s.rivalDeals.next = s.week + RIVDEAL.gap; }
    if (s.ev?.x?.y === y) s.ev = null;
    if (s.raid.foe?.o === o) { s.raid.foe = null; s.raid.calm = s.week + FOE.calm; if (s.ev && [EVI(EVRAID.foe), EVI(EVRAID.vote)].includes(s.ev.i)) s.ev = null; }
    const ids = new Set(g.hs.map(h => h.id));
    if (s.talk && ids.has(s.talk.id)) s.talk = null;
    if (s.talks) s.talks = s.talks.filter(t => !ids.has(t.id));
    for (const h of g.hs) { if (terms.fold.brand === 'keep') h.acquiredBrand = o; else delete h.acquiredBrand; }
  }
  g.hs.forEach(h => { h.o = 'you'; h.grand = 0; h.hung = s.week + SHOWS; h.ask = 0; h.war = 0; h.mgr = true; h.surge = 0; if (!s.cities.includes(cityOf(h))) s.cities.push(cityOf(h)); });
  pageRival(s, o, g.hs, loan, r.debt - (fold ? fold.offset : 0), price); delete s.me.port[symOf(o)]; delete s.fund.port[symOf(o)]; delete s.raid.t[symOf(o)]; r.gone = 'bought'; r.cash = r.debt = 0; hang(s, 'rival', { o }); say(s, `You bought out ${CO[o]}. ${g.hs.length === 1 ? 'Their last hotel is' : `All ${g.hs.length} of their hotels are`} yours.${fold && fold.net >= 1 ? ` You were paid ${usd(fold.net)} after tax for your own shares.` : ''}`, 'good'); return { ok: 1 };
}
const saleOf = (s, h) => Math.round(value(h) * (s.co.you.cash < 0 ? .8 : .95)); // buyers can tell when you are desperate
// while you are overdrawn the bank takes its share of a sale first, off the loan
const bankCut = (s, p) => s.co.you.cash < 0 ? Math.round(Math.min(s.co.you.debt, p * .75)) : 0;
function sell(s, h) { s.grew = 1; const p = saleOf(s, h), cut = bankCut(s, p); s.co.you.cash += p - cut; s.co.you.debt -= cut; book(s, 'hotels', p); h.o = 'ind'; release(h); h.want = 1.1 + rnd(s) * .2; h.cool = 12; meet(s, h); say(s, `You sold ${h.name} for ${usd(p)}.${cut ? ` The bank kept ${usd(cut)} of it for the loan.` : ''}`); }
function openCity(s, i) { const c = s.co.you; if (!CITY[i] || i >= s.towns || s.cities.includes(i) || locked(s, i) || c.cash < officeFee(s, i)) return false; c.cash -= officeFee(s, i); s.cities.push(i); seedCal(s, i); say(s, `Your ${CITY[i].n} office is open.`, 'good'); return true; }
// ---------- building work ----------
const off = (s, h) => h.o === 'you' ? (1 - skill(s, 'dev') * .03) * (1 - firmX(s, 'build')) * (1 - perk(s, 'build')) : 1;
function workCost(s, h, k, a) { return Math.round(off(s, h) * townX(s, cityOf(h), 'build') * (k === 'refresh' ? h.rooms * T[h.t].ref * clamp((105 - h.cond) / 60, .3, 1) : k === 'upgrade' ? h.rooms * T[h.t + 1].up : k === 'amen' ? h.rooms * AM[a].c * T[h.t].m : k === 'better' ? h.rooms * AM[a].c * T[h.t].m : addN(a) * T[h.t].repl * ADD[addN(a)].c)); }
const workWeeks = (k, a) => k === 'wing' ? ADD[addN(a)].w : WEEKS[k];
const WEEKS = { refresh: 4, upgrade: 9, wing: 10, amen: 3, better: 2, build: 14 };
function doWork(s, h, k, a) { if (!fits(h, k, a)) return false; const c = workCost(s, h, k, a), co = s.co[h.o]; if (h.work || co.cash < c || k === 'amen' && (h.am.includes(a) || h.am.length >= T[h.t].am) || k === 'better' && (!h.am.includes(a) || amUp(h, a) > 1)) return false; co.cash -= c; if (h.o === 'you') book(s, 'work', -c); h.work = { k, a, w: workWeeks(k, a), paid: c, counted: 1 }; h.val += c * KEEPS[k]; return true; }
const buildCost = (s, t, d, slot, you = true) => Math.round(60 * T[t].repl * (.8 + .2 * D[d].land * landOf(d, slot).x * hoodPrice(s, d)) * (you ? (1 - skill(s, 'dev') * .03) * (1 - firmX(s, 'build')) * (1 - perk(s, 'build')) : 1) * townX(s, Math.floor(d / 3), 'build'));
function build(s, o, d, slot, t, name, fin) { if (lotTaken(s, d, slot) || t > landOf(d, slot).t) return null; const c = buildCost(s, t, d, slot, o === 'you'); if (o === 'you') { const p = finPlan(s, c, fin); if (s.co.you.cash < p.cash || !buyOk(s, c) || !finTake(s, p)) return null; } else if (s.co[o].cash < c) return null; s.co[o].cash -= c; if (o === 'you') book(s, 'hotels', -c); const h = mk(s, name, o, d, slot, t, 60, 100, 58); h.val = c * .85; h.occ = 0; h.work = { k: 'build', w: WEEKS.build, paid: c }; if (o === 'you') hangHotel(s, 'built', h); return h; }
// Keep the original names first, then combine distinctive stems with the rival naming suffixes.
// The pool exceeds the number of hotel lots in all cities; naming does not advance the game seed.
const HOTEL_STEMS = ['Alder', 'Bracken', 'Copperleaf', 'Driftwood', 'Elm', 'Fernhill', 'Gullwing', 'Heather', 'Ironwood', 'Juniper', 'Kestrel', 'Larkspur', 'Moonlit', 'Northwind', 'Oakmere', 'Pebble', 'Quill', 'Reed', 'Silverleaf', 'Thistle'];
function freeName(s) {
  const used = new Set(s.hotels.map(h => h.name)), first = NAMES.find(n => !used.has(n));
  if (first) return first;
  for (const end of [...ENDS, ...MORE_ENDS]) for (const stem of HOTEL_STEMS) {
    const name = stem + ' ' + end;
    if (!used.has(name)) return name;
  }
  return 'Hotel ' + s.nid; // defensive fallback for an imported state beyond the map's capacity
}
// ---------- team ----------
// The game has 52 weeks per year. Twelve hiring months alternate four and
// five weeks; the calendar itself is the schedule, so old saves need no new key.
const hiringMonth = week => Math.floor((week - 1) * 12 / 52);
const hiringRefreshDue = s => s.week > 1 && hiringMonth(s.week) !== hiringMonth(s.week - 1);
const hiringRefreshIn = s => Math.ceil((hiringMonth(s.week) + 1) * 52 / 12) + 1 - s.week;
// Keep the old draw budget at the old dates so changing a recruiting calendar
// cannot also reroll the economy. Extra monthly draws use isolated, seeded dice.
// The legacy draw is reused on coincident dates; no hidden candidate pool is saved.
function monthlyCandidates(s, dice, legacyDue, salt, draw) {
  const legacy = legacyDue ? draw(dice) : null;
  if (!hiringRefreshDue(s)) return null;
  return legacy || draw({ ...dice, seed: dice.seed ^ Math.imul(s.week, salt) });
}
const headPay = k => (250 + k * 330) * priceNow; // a department head
function person(s, r) { const k = 1 + Math.floor(rnd(s) * 5); return { r, k, name: FIRST[rnd(s) * FIRST.length | 0] + ' ' + LAST[rnd(s) * LAST.length | 0], pay: Math.round(headPay(k) * (.85 + rnd(s) * .35) / 10) * 10, face: rnd(s) * 1e6 | 0 }; }
// nobody looking for work shares a name with anyone else you might meet. Uses no luck, so a seed still replays the same
// Recruiters have a larger given-name pool, separate from sellers and the
// named guests in events. The original dice and the original FIRST array stay
// unchanged (including birthdays), so this does not reroll anyone's skills.
const RECRUIT_FIRST = ['Amina', 'Basil', 'Celia', 'Dario', 'Elin', 'Farah', 'Hugo', 'Idris', 'Jana', 'Kiran', 'Leona', 'Mateo', 'Nahla', 'Omar', 'Pia', 'Quinn', 'Rafi', 'Sana', 'Tariq', 'Uma', 'Vera', 'Will', 'Xenia', 'Yusuf', 'Zara', 'Alba', 'Benoit', 'Carys', 'Dina', 'Elias', 'Flora', 'Greta', 'Hana', 'Ivo', 'Jules', 'Keira', 'Lina', 'Marek', 'Niko', 'Orla', 'Petra', 'Rosa', 'Soren', 'Talia', 'Uri', 'Vik', 'Willa', 'Yuki', 'Zain', 'Anika', 'Bruno', 'Chiara', 'Davin', 'Esther', 'Finn', 'Gita', 'Henrik', 'Isla', 'Jonas', 'Klara', 'Lars', 'Mina', 'Noel', 'Oona', 'Adair', 'Agnes', 'Alma', 'Anton', 'Arlo', 'Astrid', 'Aurelio', 'Beatrix', 'Bjorn', 'Blanca', 'Bodhi', 'Calla', 'Cato', 'Cedric', 'Clement', 'Cora', 'Cosima', 'Dalia', 'Darius', 'Delia', 'Demir', 'Dorothea', 'Edda', 'Emil', 'Enzo', 'Esme', 'Fabian', 'Faye', 'Fergus', 'Freya', 'Gael', 'Gemma', 'Giles', 'Gwen', 'Hamza', 'Harriet', 'Hector', 'Hilda', 'Ignacio', 'Imogen', 'Inara', 'Ismael', 'Ivy', 'Jasper', 'Joaquin', 'Juno', 'Kaito', 'Kasimir', 'Katya', 'Kofi', 'Lachlan', 'Leif', 'Linnea', 'Lorenzo', 'Lucille', 'Maeve', 'Malik', 'Marguerite', 'Matilda', 'Milo', 'Moses', 'Nadia', 'Nestor', 'Noor', 'Octavia', 'Olga', 'Oscar', 'Otis', 'Padma', 'Pascal', 'Penelope', 'Percy', 'Phoebe', 'Rafael', 'Ramona', 'Reza', 'Rhea', 'Roman', 'Rowan', 'Runa', 'Sabine', 'Samir', 'Saskia', 'Selma', 'Silas', 'Stellan', 'Sunniva', 'Teodor', 'Thandi', 'Theo', 'Tilda', 'Ulrich', 'Ursula', 'Valentin', 'Viola', 'Wanda', 'Wendell', 'Ximena', 'Yasmin', 'Yohan', 'Zelda', 'Zora'];
const RECRUIT_LAST = [...LAST, "Aldren", "Bramwell", "Cairn", "Dunmere", "Elwood", "Fallow", "Grove", "Hollis", "Ingram", "Jansen", "Kestrel", "Lark", "Marden", "Neris", "Oakes", "Pember", "Quill", "Renwick", "Sable", "Tern", "Underhill", "Venn", "Wren", "Yarrow", "Zeller", "Avery", "Bexley", "Corwin", "Dallow", "Evers", "Fenwick", "Granger", "Hale", "Ivers", "Kerr", "Linden", "Merritt", "Noble", "Ormond", "Pell", "Rook", "Sayer", "Tallis", "Vale", "Wolfe", "Arden", "Briar", "Cresswell", "Denton", "Firth", "Gable", "Hart", "Kane", "Lowry", "Moss", "North", "Pike", "Reed", "Shaw", "Thorne", "Vail", "West", "York"];
function rename(s, list, executive = false) {
  executive = executive || list === s.hq?.pool;
  const used = new Set([...s.hotels.map(h => h.gm), ...s.hotels.flatMap(h => leads(h)), ...s.hotels.map(h => h.seller), ...(s.crew ? s.crew.pool : []), ...Object.values(s.team), ...(s.hq ? Object.values(s.hq.exec) : []), ...(s.pool || []), ...(s.gms || []), ...(s.hq ? s.hq.pool : []), { name: s.ev?.x?.who }].filter(p => p && p.name && !list.includes(p)).map(p => p.name));
  const first = new Set([...used].map(n => n.split(' ')[0])), last = new Set((executive ? Object.values(s.hq.exec).filter(Boolean).map(p => p.name) : [...used]).map(n => n.split(' ').at(-1)));
  const count = new Map(); for (const n of used) { const f = n.split(' ')[0]; count.set(f, (count.get(f) || 0) + 1); }
  for (const p of list) {
    const [a, b] = p.name.split(' '), j = FIRST.indexOf(a), i = Math.max(0, LAST.indexOf(b)), start = ((p.face >>> 0) + Math.max(0, j)) % RECRUIT_FIRST.length;
    // Search given names and surnames independently. A crowded town may
    // use every surname; do not repeat a first name just to avoid one.
    const givenNames = RECRUIT_FIRST.map((_, n) => RECRUIT_FIRST[(start + n) % RECRUIT_FIRST.length]);
    const surnameStart = (i + (p.face >>> 0)) % RECRUIT_LAST.length;
    const surnames = RECRUIT_LAST.map((_, n) => RECRUIT_LAST[(surnameStart + n) % RECRUIT_LAST.length]);
    const freshFirst = givenNames.filter(n => !first.has(n)), freshLast = surnames.filter(n => !last.has(n));
    const givenOrder = [...freshFirst, ...givenNames.filter(n => first.has(n)).sort((a, b) => (count.get(a) || 0) - (count.get(b) || 0))]; // once every name is taken, the least used one goes again (#806)
    const surnameOrder = [...freshLast, ...surnames.filter(n => last.has(n))];
    // Executive surnames are unique within the leadership team, even if
    // the given-name pool is exhausted. All other recruits prefer a new
    // given name first, falling back to a surname already in the city.
    let name;
    const byLast = executive && freshLast.length > 0;
    findName: for (const x of byLast ? surnameOrder : givenOrder) for (const y of byLast ? givenOrder : surnameOrder) {
      const n = byLast ? y + ' ' + x : x + ' ' + y;
      if (!used.has(n)) { name = n; break findName; }
    }
    if (name) p.name = name;
    used.add(p.name); first.add(p.name.split(' ')[0]); count.set(p.name.split(' ')[0], (count.get(p.name.split(' ')[0]) || 0) + 1); last.add(p.name.split(' ').at(-1));
  }
  return list;
}
const drawPool = s => ['ops', 'fin', 'mkt', 'dev', ['ops', 'fin', 'mkt', 'dev'][rnd(s) * 4 | 0]].map(r => person(s, r));
const newPool = s => { s.pool = rename(s, drawPool(s)); };
// what the screens should ask before hiring: who, if anyone, loses the job
function hireCheck(s, i) { const p = s.pool[i]; return !p ? { ok: false, why: 'gone', replaces: null } : { ok: s.co.you.cash >= p.pay * 4, why: s.co.you.cash >= p.pay * 4 ? '' : 'cash', cost: p.pay * 4, replaces: s.team[p.r] || null }; }
function hire(s, i) { const p = s.pool[i]; if (!p || s.co.you.cash < p.pay * 4) return false; s.co.you.cash -= p.pay * 4; s.team[p.r] = p; s.pool.splice(i, 1); say(s, `${p.name} joined as head of ${ROLE[p.r].n.toLowerCase()}.`, 'good'); return true; }
// ---------- shares ----------
// pub.left is the week a company went private again. It waits a year before it can list once more
const RELIST = 52, PUBRUN = 2500, relistIn = s => s.pub.on || !s.pub.left ? 0 : Math.max(0, s.pub.left + RELIST - s.week);
const canList = s => !s.pub.on && !relistIn(s) && worth(s) >= 8e6 && mine(s).length >= 4;
const listMult = s => { const b = stake(s), a = (s.nw[Math.max(0, s.nw.length - 27)] || [b])[0]; return clamp(1 + (b / Math.max(a, 1e6) - 1) * .5, .9, 1.15); };
// new investors want a tenth off for taking the risk, and your own shares start at net worth at best. Anything above that has to be earned in the market (#349)
const IPOCUT = .9, listPrice = s => listMult(s) * IPOCUT, listStart = s => Math.min(1, listMult(s));
function goPublic(s, f) { if (!canList(s)) return false; const m = listPrice(s), at = listStart(s), r = Math.round(worth(s) * m * f / (1 - f)); s.co.you.cash += r * .94; book(s, 'own', r * .94); s.pub = { on: true, own: (1 - f) * own1(s), sent: at, faith: 70, q: 0, want: Math.max(5e4, weekly(s) * 13), since: s.week, cool: 13 }; s.bond.eq = 0; Object.assign(s.divPolicy, { regular: 0, last: -1, profit: 0, advice: 0, wait: {} }); boardSeat(s); compNew(s); hang(s, 'ipo', { x: Math.round(r * .94) }); say(s, `Your company is public. The listing raised ${usd(r * .94)}.`, 'good'); return true; }
const weekly = s => fees(s) + mine(s).reduce((a, h) => a + noi(h), 0) / 52 - s.co.you.debt * rateOf(s) / 52 - office(s) + interest(s);
// selling new shares and buying them back: house.js
const office = s => ((400 + 400 * Math.max(0, mine(s).length - 1) + 600 * (s.cities.length - 1)) * priceNow + Object.values(s.team).reduce((a, p) => a + (p ? p.pay : 0), 0) + (s.pub.on ? PUBRUN * priceNow : 0) + hqRun(s)) * (1 - perk(s, 'office')) + (s.me ? compSalary(s) : 0) + bizRun(s) + coverRun(s);
// ---------- rivals ----------
// A game has one to four of these. The ones left out are marked gone: 'none', and older saves keep their two.
// dare: how often they act, max: how far they will borrow, worn: the condition at which they refresh a hotel
const WAYS = {
  mer: { pre: 'Meridian', dare: .8, max: .55, worn: 58, d: 'Steady and well kept. They rarely overpay and seldom sell cheap.' },
  cro: { pre: 'Crown', dare: 1.4, max: .68, worn: 46, d: 'Fast and heavily in debt. They start price wars and sometimes run short of cash.' },
  pik: { pre: 'Pike', dare: 1.2, max: .62, worn: 62, loan: 1, d: 'Buys tired hotels, fixes them and sells them on. Everything they own has a price.' },
  mar: { pre: 'Marrowby', dare: .8, max: .5, worn: 62, loan: 1, d: 'Small, grand and proud of it. They never cut rates. They go after your best guests instead.' },
  van: { pre: 'Vantry', dare: 1.2, max: .62, worn: 52, d: 'New money in a hurry. They buy first and fix things later.' },
  ost: { pre: 'Ostrander', dare: .9, max: .55, worn: 58, d: 'Three generations of innkeepers. Patient, tidy and hard to rattle.' },
  dun: { pre: 'Dunmorrow', dare: 1, max: .58, worn: 56, d: 'Watches every dollar. They grow a little each year and never show off.' },
  tal: { pre: 'Tallgrove', dare: 1.1, max: .6, worn: 60, loan: 1, d: 'Likes empty lots and new buildings. Expect scaffolding.' },
  col: { pre: 'Colvane', dare: 1.2, max: .6, worn: 64, loan: 1, d: 'The biggest hotel company in the country. They buy in bulk, cut rates and court your regulars.' } };
const CAST = [null, ['cro'], ['mer', 'cro'], ['mer', 'cro', 'pik'], RIV.slice(0, 4)], noRival = () => ({ cash: 0, debt: 0, want: 1.2, cool: 0, gone: 'none', overdrawn: 0 });
const boughtOut = (s, o) => s.co[o].gone === 'bought' || !!s.co[o].sold; // sold: you bought them once and the name has since come back
const foes = s => RIV.filter(o => s.co[o].gone !== 'none'), rivalHostile = (s, o) => !s.co[o].gone && !runs_(s, symOf(o)), recruiter = s => ['mer', 'mar', 'cro', 'pik', ...RIV.slice(4)].find(o => rivalHostile(s, o));
// the first seven are the everyday ones. The rest keep a big group from owning two hotels with the same name
const ENDS = ['Park', 'Gate', 'House', 'Row', 'Court', 'Plaza', 'Green'], MORE_ENDS = ['Tower', 'Lodge', 'Square', 'Point', 'Hall', 'Terrace', 'Corner', 'Wharf', 'Garden', 'View', 'Crescent', 'Mews', 'Place', 'Landing', 'Heights', 'Station', 'Manor', 'Walk', 'Arcade', 'Quarter', 'Grange'];
function newHotelName(s, o) {
  const turn = a => a.map((_, i) => `${WAYS[o].pre} ${a[(s.nid + i) % a.length]}`), all = [...turn(ENDS), ...turn(MORE_ENDS)];
  return all.find(n => !s.hotels.some(h => h.name === n)) || `${all[0]} ${s.nid}`;
}
// until week 18 the cheapest listing in your cities is left for you, so the second hotel is always there to buy
const starter = s => s.week < 18 ? s.hotels.filter(h => h.o === 'ind' && h.ask && !h.work && s.cities.includes(cityOf(h))).sort((a, b) => value(a) * a.ask - value(b) * b.ask)[0] : null;
// Big moves are planned first and carried out weeks later, so the player can see them coming.
// w: weeks of notice, t: what they mean to do, stop: how the player can answer (cost, and the chance that it works)
const onStreet = (s, d) => mine(s).filter(h => h.d === d).reduce((a, h) => a + h.rooms, 0);
const PLAN = {
  war: { w: 3, t: (s, p, h) => `cut rates at ${h.name} for 6 weeks`, stop: { n: 'Promise to match any price', c: (s, p, h) => onStreet(s, h.d) * 250 * priceNow, p: 1, win: 'They saw your signs and backed off.' } },
  buy: { w: 3, t: (s, p, h) => `buy ${h.name}` },
  build: { w: 6, t: (s, p) => `build a hotel ${onSt(p.d)}`, stop: { n: 'Fight the building permit', c: (s, p) => Math.round(buildCost(s, 2, p.d, p.i, false) * .012), p: .55, win: 'The city turned their permit down.', lose: 'The city approved their permit anyway.' } },
  woo: { w: 4, t: (s, p, h) => `win over the regulars at ${h.name}`, stop: { n: 'Treat your regulars', c: (s, p, h) => h.rooms * 200 * priceNow, p: 1, win: 'Your regulars are staying put.' } },
  sell: { w: 6, t: (s, p, h) => `sell ${h.name}` },
  lift: { w: 4, t: (s, p, h) => `turn ${h.name} into a ${T[h.t + 1] ? T[h.t + 1].n.toLowerCase() : 'grand hotel'}` } };
const planH = (s, p) => s.hotels.find(h => h.id === p.h);
// a plan can fall through: the hotel is sold, the lot is taken, or you bought enough of their shares
function planOk(s, o, p) {
  const h = planH(s, p), c = s.co[o]; if (!rivalHostile(s, o)) return false; if (p.k !== 'build' && !h) return false;
  return p.k === 'war' ? h.o === o && !h.work && heldPct(s, o) < .25 && onStreet(s, h.d) > 0 : p.k === 'buy' ? h.o === 'ind' && !h.work && !h.flag && c.cash > planPrice(h) * .2 : p.k === 'build' ? !s.hotels.some(x => x.d === p.d && x.slot === p.i)
    : p.k === 'woo' ? h.o === 'you' && !shut(h) && heldPct(s, o) < .25 : h.o === o && !h.work && (p.k !== 'lift' || fits(h, 'upgrade'));
}
const planPrice = h => value(h) * (h.ask || 1.1);
const planText = (s, o) => { const p = s.co[o].plan; return p && planOk(s, o, p) ? PLAN[p.k].t(s, p, planH(s, p)) : ''; };
const planCity = (s, p) => Math.floor((p.k === 'build' ? p.d : planH(s, p).d) / 3);
function setPlan(s, o, p) { const c = s.co[o]; p.at = s.week + PLAN[p.k].w; c.plan = p; if (s.cities.includes(planCity(s, p))) say(s, `Word is that ${CO[o]} plans to ${planText(s, o)} in about ${PLAN[p.k].w} weeks.`, 'rival'); }
const stopCost = (s, o) => { const p = s.co[o].plan, x = p && PLAN[p.k].stop; return x && !p.tried && planOk(s, o, p) ? Math.round(x.c(s, p, planH(s, p))) : 0; };
function stopPlan(s, o) {
  const c = stopCost(s, o); if (!c || s.co.you.cash < c) return { ok: 0, msg: c ? `You are ${usd(c - s.co.you.cash)} short in cash.` : 'There is nothing to answer.' };
  const p = s.co[o].plan, x = PLAN[p.k].stop; s.co.you.cash -= c; if (x.p >= 1 || rnd(s) < x.p) { s.co[o].plan = null; say(s, x.win, 'good'); return { ok: 1, msg: x.win }; } p.tried = 1; say(s, x.lose, 'bad'); return { ok: 0, msg: x.lose };
}
function carryOut(s, o, p) {
  const c = s.co[o], h = planH(s, p);
  if (p.k === 'war') { h.war = 6; say(s, `Price war: ${h.name} slashed its rates ${onSt(h.d)} for 6 weeks.`, 'bad'); }
  if (p.k === 'buy') { const x = planPrice(h), down = pressDown(s, c, x); c.debt += x * (1 - down); c.cash -= x * down; h.o = o; h.ask = 0; h.mgr = true; h.had = s.week; say(s, `${CO[o]} bought ${h.name}.`, 'rival'); }
  if (p.k === 'build') { const n = buildCost(s, 2, p.d, p.i, false); c.debt += n; c.cash += n; const b = build(s, o, p.d, p.i, 2, newHotelName(s, o)); if (b) say(s, `${CO[o]} is building ${b.name} ${onSt(p.d)}.`, 'rival'); }
  if (p.k === 'woo') { if (h.rep > 84) say(s, `${CO[o]} went after the regulars at ${h.name}. They like it too much to leave.`, 'good'); else { h.rep -= 9; say(s, `${CO[o]} won over some of your regulars at ${h.name}.`, 'bad'); } }
  if (p.k === 'sell') { const x = value(h); c.cash += x; const pay = Math.min(c.debt, x * .7); c.debt -= pay; c.cash -= pay; h.o = 'ind'; release(h); h.want = 1.1 + rnd(s) * .2; h.cool = 12; meet(s, h); say(s, `${CO[o]} sold ${h.name} to a private buyer.`, 'rival'); }
  if (p.k === 'lift') { const n = workCost(s, h, 'upgrade'); c.debt += n; c.cash += n; doWork(s, h, 'upgrade'); say(s, `${CO[o]} closed ${h.name} to turn it into a ${T[h.t + 1].n.toLowerCase()}.`, 'rival'); }
}
const NEAR = 8; // rivals care this much more about a city you are in
function think(s, o, hs, dare) { // look for the next big move
  const c = s.co[o], v = WAYS[o], r = ltv(s, o), any = a => a[rnd(s) * a.length | 0], idle = hs.filter(h => !h.work && !h.war);
  const l = s.hotels.find(h => h.o === 'ind' && h.ask && !h.work && !h.flag && s.week - h.listed > 3 && h !== starter(s));
  if (l && r < v.max - .1 && c.cash > planPrice(l) * .2 && rnd(s) < .02 * dare) return { k: 'buy', h: l.id }; // was .07 with 29 hotels here. There are 37 now, so more get listed, and this keeps rivals growing as fast as before (#699)
  const big = pressOn(s, o, hs, dare, idle); if (big) return big;
  if (o === 'cro' && s.week > 10 && heldPct(s, o) < .25 && !moodFriendly(s, o)) { const near = idle.filter(h => mine(s).some(y => y.d === h.d && y.occ > .75)); if (near.length && rnd(s) < .025 * dare) return { k: 'war', h: any(near).id }; }
  if (o === 'pik' && s.week > 16) {
    const fix = s.hotels.filter(h => h.o === 'ind' && !h.work && !h.flag && !h.ask && h.cond < 58 && c.cash > planPrice(h) * .2); if (fix.length && hs.length < 7 && r < v.max - .08 && rnd(s) < .025 * dare) return { k: 'buy', h: any(fix.flatMap(h => Array(s.cities.includes(cityOf(h)) ? NEAR : 1).fill(h))).id };
    const done = idle.filter(h => h.cond > 78 && s.week - (h.had || 0) > 26); if (done.length && hs.length > 3 && rnd(s) < .03 * dare) { const h = any(done); h.ask = 1.06; h.cool = 0; h.listed = s.week; return { k: 'sell', h: h.id }; }
  }
  if (o === 'mar' && s.week > 16) {
    const top = mine(s).filter(h => !shut(h) && h.rep > 55).sort((a, b) => b.rep - a.rep)[0]; if (top && heldPct(s, o) < .25 && !moodFriendly(s, o) && rnd(s) < .022 * dare) return { k: 'woo', h: top.id };
    const up = idle.filter(h => fits(h, 'upgrade')); if (up.length && r < v.max - .1 && rnd(s) < .012 * dare) return { k: 'lift', h: any(up).id };
  }
  if (s.week > 34 && rnd(s) < .0055 * dare && r < v.max - .12) { const spots = []; for (let d = 0; d < s.towns * 3; d++) for (let i = 0; i < lotsOn(d); i++) if (!lotTaken(s, d, i)) spots.push(...Array(s.cities.includes(Math.floor(d / 3)) ? NEAR : 1).fill([d, i])); if (spots.length) { const [d, i] = any(spots); return { k: 'build', d, i }; } }
  return null;
}
const groupRun = n => (1500 + 500 * n) * priceNow; // the head office of a rival group, a week
function rivals(s) {
  for (const o of RIV) {
    const c = s.co[o]; if (c.gone) continue; if (c.cool) c.cool--;
    const hs = mine(s, o), v = WAYS[o], dare = v.dare * LEVEL[s.level].riv * (1 + 3 * clamp((stake(s) - 4e6) / 6e6, 0, 1)) * moodDare(s, o); // they take you more seriously the bigger you are
    if (!hs.length) { c.gone = 'closed'; c.plan = null; say(s, `${CO[o]} has closed its doors.`); continue; }
    c.cash += hs.reduce((a, h) => a + h.last, 0) - c.debt * (s.base + .015) / 52 - groupRun(hs.length);
    const worn = hs.find(h => h.cond < v.worn && !h.work); if (worn && v.loan && ltv(s, o) < v.max - .05) { const n = workCost(s, worn, 'refresh') * .7; c.debt += n; c.cash += n; if (!doWork(s, worn, 'refresh')) { c.debt -= n; c.cash -= n; } } else if (worn && c.cash > workCost(s, worn, 'refresh') + 1e5) doWork(s, worn, 'refresh');
    if (c.cash < 0) {
      if (ltv(s, o) < .75) { c.debt += 5e5 * priceNow; c.cash += 5e5 * priceNow; }
      else { const w = hs.filter(h => !h.ask && !h.work).sort((a, b) => value(a) - value(b))[0]; if (w && !hs.some(h => h.ask) && !runs_(s, symOf(o))) { w.ask = .92; w.cool = 0; say(s, `${CO[o]} is short of cash and will sell ${w.name} below value.`, 'deal'); } }
    } else if (c.cash > 2e6 * priceNow && rnd(s) < .3) { const p = clamp(c.debt - port(s, o) * .4, 0, c.cash - 15e5 * priceNow); c.debt -= p; c.cash = s.week <= END ? Math.min(c.cash - p, 3e6 * priceNow) : c.cash - p; }
    // An independent rival gets the same six weeks of grace as the player.
    // Sell one hotel to a private buyer, using the proceeds to clear the
    // overdraft first. If still short, another sale follows after six weeks.
    c.overdrawn = c.cash < 0 ? (c.overdrawn || 0) + 1 : 0;
    if (c.overdrawn === 1 && runs_(s, symOf(o))) say(s, `${CO[o]} is out of cash. Its bank sells a hotel if that lasts six weeks.`, 'bad');
    if (c.overdrawn >= 6) {
      const h = [...hs].sort((a, b) => value(a) - value(b))[0], proceeds = Math.round(value(h) * .8);
      c.cash += proceeds; h.o = 'ind'; release(h); h.want = 1.1 + rnd(s) * .2; h.cool = 12; meet(s, h);
      c.overdrawn = 0; c.plan = null;
      say(s, `${CO[o]}'s bank sold ${h.name} for ${usd(proceeds)} to cover its overdraft.`, 'rival');
      if (hs.length === 1) { c.gone = 'closed'; say(s, `${CO[o]} has closed its doors.`); }
      continue;
    }
    if (rnd(s) < .02 * dare && c.cash > 4e5 && !runs_(s, symOf(o))) { const h = hs[rnd(s) * hs.length | 0], a = Object.keys(AM).find(k => AM[k].t <= h.t && !h.am.includes(k)); if (a) doWork(s, h, 'amen', a); }
    if (c.plan && !planOk(s, o, c.plan)) c.plan = null;
    if (!c.plan) { const p = !runs_(s, symOf(o)) && think(s, o, hs, dare); if (p) setPlan(s, o, p); }
    else if (s.week >= c.plan.at && !talking(s, c.plan.h)) { const p = c.plan; c.plan = null; carryOut(s, o, p); }
  }
}
// ---------- events ----------
const pick = (s, f = () => true) => { const a = mine(s).filter(h => !shut(h) && f(h)); return a.length ? a[rnd(s) * a.length | 0] : null; };
const pay = (s, x) => { s.co.you.cash -= Math.round(x); };
const EV = [
  { t: 'Burst pipe', f: s => pick(s, h => h.cond < 70), b: h => `A pipe burst at ${h.name}. Six rooms are soaked and guests are in the lobby.`,
    c: h => [[`Fix it properly for ${usd(h.rooms * 160 * priceNow)}`, s => pay(s, h.rooms * 160 * priceNow)], ['Patch it and hope (no cash cost; condition -9, reputation -7)', () => { h.cond -= 9; h.rep -= 7; }]] },
  { t: 'Housekeeping wants a raise', f: s => s.week > 10 && s.wage < 1.25 && pick(s), b: () => 'Your housekeeping staff want 5% more across every hotel.',
    c: () => [['Agree to it', s => { s.wage *= 1.05; mine(s).forEach(h => h.rep += 3); }], ['Turn them down', s => mine(s).forEach(h => h.rep -= 8)]] },
  { t: 'Tour company calls', f: s => pick(s, h => h.occ < .82), b: h => `A tour company will pay upfront for a block of rooms at ${h.name}. Their groups are hard on the place.`,
    c: h => [[`Take the ${usd(h.rooms * h.rate * 1.6)}`, s => { pay(s, -h.rooms * h.rate * 1.6); h.cond -= 6; h.rep -= 3; }], ['Pass', () => { }]] },
  { t: 'A travel writer checked in', f: s => pick(s), b: h => `A travel writer is staying at ${h.name} this week. Condition is ${Math.round(h.cond)} and reputation is ${Math.round(h.rep)}.`,
    c: h => [[`Roll out the welcome for ${usd(h.rooms * 70 * priceNow)}`, s => { pay(s, h.rooms * 70 * priceNow); const g = h.cond > 60; h.rep += g ? 10 : 2; say(s, g ? `${h.name} got a glowing review.` : 'The review liked the staff, not the carpet.', g ? 'good' : ''); }], ['Treat them like anyone', s => { const g = h.cond + h.rep > 125; h.rep += g ? 6 : -6; say(s, g ? `${h.name} got a kind review.` : `${h.name} got a rough review.`, g ? 'good' : 'bad'); }]] },
  { t: 'An offer for your hotel', f: s => mine(s).length > 1 && pick(s, h => !h.work), b: (h, s) => `A private buyer will pay ${usd(value(h) * 1.12)} for ${h.name}. The bank values it at ${usd(value(h))}.${s.co.you.debt >= 1 ? ` The money goes to the company, and its bank loan of ${usd(s.co.you.debt)} stays.` : ''}`,
    c: h => [['Sell it', s => { pay(s, -value(h) * 1.12); book(s, 'hotels', Math.round(value(h) * 1.12)); h.o = 'ind'; release(h); h.cool = 26; meet(s, h); say(s, `You sold ${h.name}.`); }], ['Keep it', () => { }]] },
  { t: 'A big wedding', f: () => null, b: h => `A family wants all of ${h.name} for a wedding weekend. You'd have to move guests who already booked.`,
    c: h => [[`Host it for ${usd(h.rooms * h.rate * 1.3)}`, s => { pay(s, -h.rooms * h.rate * 1.3); h.rep -= 5; }], ['Honor the bookings', () => { h.rep += 3; }]] },
  { t: 'Film crew in town', f: s => pick(s, h => h.cond > 55), b: h => `A film crew wants to shoot at ${h.name}. It would be noisy, but the place would be on screen.`,
    c: h => [['Let them shoot', () => { h.cond -= 5; h.rep += 8; }], ['Say no', () => { }]] },
  { t: 'Surprise inspection', f: s => pick(s, h => h.cond < 55), b: h => `The city inspector is at ${h.name}, and the wiring is not up to code.`,
    c: h => [[`Rewire it for ${usd(h.rooms * 260 * priceNow)}`, s => { pay(s, h.rooms * 260 * priceNow); h.cond += 8; }], [`Pay the ${usd(h.rooms * 90 * priceNow)} fine`, s => { pay(s, h.rooms * 90 * priceNow); h.rep -= 4; }]] },
  { t: 'Someone is hiring your people', f: s => { const r = Object.keys(s.team).find(k => s.team[k] && s.team[k].k > 2 && !s.team[k].home); return r && recruiter(s) && { r }; }, b: (h, s, x) => `${CO[recruiter(s)] || 'A rival'} offered ${s.team[x.r].name}, your head of ${ROLE[x.r].n.toLowerCase()}, a bigger job.`, g: (s, x) => !!s.team[x.r],
    c: (h, s, x) => [[`Raise their pay to ${usd(s.team[x.r].pay * 1.25)} a week`, s => { s.team[x.r].pay = Math.round(s.team[x.r].pay * 1.25); }], ['Wish them well', s => { say(s, `${s.team[x.r].name} left for ${CO[recruiter(s)] || 'a rival'}.`, 'bad'); s.team[x.r] = null; }]] },
  { t: 'The bank has a deal', f: s => s.co.you.debt > 6e5 && s.base < .08 && !s.fixed && !s.lock && { r: 1 }, b: s => 'Your banker will lower your rate by a quarter point if you pay a fee now. It lasts for the rest of the game.', g: () => true,
    c: (h, s) => { const f = Math.round(s.co.you.debt * .006); return [[`Pay the ${usd(f)} fee`, s => { pay(s, f); s.fixed = 1; }], ['Not now', () => { }]]; } },
  { t: 'Conference needs a home', f: () => null, b: h => `A trade group wants ${h.name} for a three-day conference, and might come back every year.`,
    c: h => [[`Give them a deal, earn ${usd(h.rooms * 95 * priceNow)}`, s => { pay(s, -h.rooms * 95 * priceNow); h.rep += 5; }], [`Full price, earn ${usd(h.rooms * 170 * priceNow)}`, s => { if (rnd(s) < .55) { pay(s, -h.rooms * 170 * priceNow); say(s, 'The conference paid full price.', 'good'); } else say(s, 'The conference went somewhere cheaper.'); }]] },
  { t: 'Guests found bedbugs', f: s => s.week > 8 && pick(s, h => h.cond < 65), b: h => `Two rooms at ${h.name} have bedbugs. Nobody has posted about it yet.`,
    c: h => [[`Treat the whole floor, ${usd(h.rooms * 120 * priceNow)}`, s => { pay(s, h.rooms * 120 * priceNow); h.rep += 1; }], ['Treat two rooms quietly', s => { if (rnd(s) < .5) { h.rep -= 16; say(s, `Bedbugs at ${h.name} made the local news.`, 'bad'); } }]] }];
function evView(s) { const e = EV[s.ev.i], h = s.hotels.find(x => x.id === s.ev.h); return { who: e.p ? e.p(h, s, s.ev.x) : e.who, t: e.t, b: e.b(h, s, s.ev.x) + coverSays(s, e.t, h), c: e.c(h, s, s.ev.x) }; }
// Compare the low and high outcomes of the existing event cash-risk rolls.
// Event cash branches are binary thresholds (including claims on damage).
// Never inspect the saved random stream or announce which outcome will happen.
function evTries(s, i) {
  const out = [];
  for (const roll of [0, 1 - 1 / 4294967296]) {
    const t = JSON.parse(JSON.stringify(s));
    const set = o => {
      if (!o || typeof o !== 'object') return;
      if (Object.hasOwn(o, 'seed')) eventPreviewDice.set(o, roll);
      Object.values(o).forEach(set);
    };
    set(t);
    if (!evView(t).c[i]) return [];
    resolve(t, i); // includes insurance claims and other immediate cash effects
    out.push(t);
  }
  return out;
}
const evOverdraw = (s, i, tries = evTries(s, i)) => Math.max(0, ...tries.map(t => t.co.you.cash).filter(x => x < 0 && x < s.co.you.cash).map(x => Math.ceil(-x)));
// What a choice does, in words: cash, reputation, condition, pay and morale. Both ends of the dice are tried, so a gamble shows both and never says which one is coming.
// What the label says already is left out. An empty answer means it does something these words do not cover
// whole: for the screen, where every choice carries a line (#738). It repeats what the label says rather than leave the line out
function evEffect(s, i, tries = evTries(s, i), whole = false) {
  if (!tries.length || tries.some(t => t.over)) return whole && tries.length && tries.every(t => t.over === 'sold') ? 'The game ends' : '';
  const label = evView(s).c[i][0], id = s.ev.h, sign = x => (x > 0 ? '+' : '-') + Math.abs(x), own = mine(s), pay = t => own.reduce((a, h) => a + costs(s, h, h.nights || 0).staff, 0) * (t.wage / s.wage - 1);
  const moved = (t, f) => { const a = own.map(h => { const x = t.hotels.find(y => y.id === h.id); return { h, x: x && x.o === 'you' ? Math.round(f(x) - f(h)) : 0 }; }), at = a.find(y => y.h.id === id), rest = a.filter(y => y !== at), all = v => rest.length && rest.every(y => y.x === v);
    if (a.length > 1 && all(at ? at.x : rest[0].x) && rest[0].x) return `${sign(rest[0].x)} at every hotel`; const x = at ? at.x : 0; return `${x ? sign(x) : 'no change'}${at && rest.length && rest[0].x && all(rest[0].x) ? `, and ${sign(rest[0].x)} at your other hotels` : ''}`; };
  const money = x => Math.abs(x) < 1 ? 'no change' : (x > 0 ? '+' : '-') + usd(Math.abs(x)), mood = h => h && h.gm ? h.gm.mood : 0, crew = h => h && h.crew ? leads(h).reduce((a, p) => a + p.mood, 0) : 0, up = x => Math.abs(x) < .5 ? 'no change' : x > 0 ? 'up' : 'down', at = t => t.hotels.find(h => h.id === id);
  // everybody paid by the week: department heads, chiefs and hotel managers
  const payroll = t => [...Object.values(t.team), ...Object.values(t.hq && t.hq.exec || {}), ...mine(t).map(h => h.gm)].reduce((a, p) => a + (p && p.pay || 0), 0), owes = t => t.co.you.debt + owed(t);
  const look = [['Cash', t => money(t.co.you.cash - s.co.you.cash), x => label.includes(x.slice(1))], ['Your own cash', t => money(t.me.cash - s.me.cash), x => label.includes(x.slice(1))], ['Reputation', t => moved(t, h => h.rep), () => /reputation/i.test(label)], ['Condition', t => moved(t, h => h.cond), () => /condition/i.test(label)], ['Pay', t => { const x = pay(t) + payroll(t) - payroll(s); return Math.abs(x) < 1 ? 'no change' : `${money(x)} a week from now on`; }, () => false], ['What the company owes', t => money(owes(t) - owes(s)), () => false], ['Loan rate', t => { const full = y => rateOf(y) + (y.hold ? .02 : 0), x = (full(t) - full(s)) * 100; return s.co.you.debt < 1 || Math.abs(x) < .005 ? 'no change' : `${x > 0 ? '+' : '-'}${Math.abs(x).toFixed(2)} points`; }, () => false], ['Company net worth', t => mine(t).length === own.length ? 'no change' : money(worth(t) - worth(s)), () => false], ['Manager\'s mood', t => at(t) && at(t).o !== at(s).o ? 'no change' : up(mood(at(t)) - mood(at(s))), () => false], ['Team leads\' mood', t => up(crew(at(t)) - crew(at(s))), () => false]];
  let luck = false, seen = false; const out = [];
  for (const [n, f, said] of look) { const x = tries.map(f); if (x.every(y => y === 'no change')) continue; seen = true; if (x[0] !== x[1]) { luck = true; out.push(`${n} ${x[0]} or ${x[1]}`); } else if (whole || !said(x[0])) out.push(`${n} ${x[0]}`); }
  if (out.length) return out.map((x, k) => k ? x[0].toLowerCase() + x.slice(1) : x).join('; ') + (luck ? '. It could go either way' : '');
  if (seen || evView(s).c.length < 2) return ''; const plain = t => JSON.stringify({ ...t, ev: 0, fresh: 0, feed: 0, seed: 0, done: 0 }); return tries.every(t => plain(t) === plain(s)) ? 'Nothing changes' : whole ? 'No change to cash or reputation today' : '';
}
// the most cash a choice can take, and from whose account, so a big one asks first (#533). sure: false when the dice decide
function evCost(s, i, tries = evTries(s, i)) {
  const on = tries.filter(t => !t.over), lost = f => on.map(t => Math.max(0, Math.round(f(s) - f(t)))), co = lost(t => t.co.you.cash), me = lost(t => t.me.cash), who = Math.max(0, ...me) > Math.max(0, ...co) ? 'me' : 'co', x = who === 'me' ? me : co;
  return { cost: Math.max(0, ...x), who, sure: x.every(y => y === x[0]) };
}
// a choice that costs you money, whichever way the dice fall
const evSpends = (s, i, tries = evTries(s, i)) => tries.length > 0 && tries.every(t => !t.over && (t.co.you.cash < s.co.you.cash - .5 || t.me.cash < s.me.cash - .5));
function resolve(s, i) { econ(s); const v = evView(s), id = s.ev.h, was = harmMark(s); s.ev = null; s.fresh = []; const end = v.c[i][1](s); const fix = h => { h.rep = clamp(h.rep, 0, 100); h.cond = clamp(h.cond, 5, 100); }; s.hotels.forEach(fix); harmDone(s, v.t, was, end && end.lawyer ? end : null); checkGoals(s); }
// ---------- goals ----------
const best = (s, f) => Math.max(0, ...mine(s).map(f));
// how close a hotel is to the refresh goal. Rooms wear while the builders are in, so weeks of a refresh count as progress too
const refreshAt = h => { const x = h.cond / 85, w = h.work && h.work.k === 'refresh' ? 1 - h.work.w / WEEKS.refresh : 0; return x >= 1 || !w ? x : Math.min(.99, x + (1 - x) * w); };
const GO = [
  { t: 'Refresh your motel', h: 'Tired rooms are why guests stay away. Open the Starlite, then Improve.', r: 10e3, go: 'fix', p: s => best(s, h => refreshAt(h)) },
  { t: 'Earn a reputation of 65 out of 100', h: 'Good condition, fair rates and enough staff all build it.', r: 10e3, go: 'run', p: s => best(s, h => h.rep) / 65 },
  { t: 'Add an amenity', h: 'Match it to the guests on your street.', r: 15e3, go: 'fix', at: 'amens', p: s => best(s, h => h.am.length) },
  { t: 'Own two hotels', h: 'Your first deal can put down as little as 12% if your profit and property value cover the loan. Listed hotels are easiest.', r: 25e3, go: 'deals', p: s => mine(s).length / 2 },
  { t: 'Hire a department head', h: 'One good hire helps every hotel you own.', r: 15e3, go: 'people', at: 'heads', p: s => Object.values(s.team).some(Boolean) ? 1 : 0 },
  { t: 'Clear $15,000 in one week', h: 'After interest, payroll and head office.', r: 25e3, go: 'money', p: s => (s.led ? s.led.net : 0) / 15e3 },
  { t: 'Be worth $2M', h: 'Fuller hotels and a smaller loan both count.', r: 50e3, go: 'rivals', p: s => stake(s) / 2e6 },
  { t: 'Own a hotel in a second city', h: 'Seasons differ, so one city can carry another.', r: 75e3, go: 'deals', p: s => new Set(mine(s).map(cityOf)).size / 2 },
  { t: 'Launch your brand', h: 'Then other owners can pay you to fly your flag. It needs one hotel with a reputation of 70.', r: 25e3, go: 'brand', p: s => s.brand ? 1 : 0 },
  { t: 'Be worth $6M', h: 'Busy cities pay better. So does a second one.', r: 1e5, go: 'rivals', p: s => stake(s) / 6e6 },
  { t: 'Be worth $10M by the end of year 4', h: 'This is the one your uncle bet you could not do.', r: 25e4, go: 'rivals', p: s => stake(s) / GOAL },
  { t: 'Take the company public', h: 'You need $8M in net worth and four hotels.', r: 0, go: 'public', p: s => s.pub.on ? 1 : Math.min(.99, worth(s) / 8e6, mine(s).length / 4) },
  { t: 'Buy out a rival group', h: 'Any of them, whole.', r: 0, go: 'rivals', p: s => RIV.some(o => boughtOut(s, o)) ? 1 : 0 },
  { t: 'Be worth $50M', h: 'Your stake, not the company\'s total.', r: 0, go: 'rivals', p: s => stake(s) / 50e6 }];
function checkGoals(s) { if (s.mode === 'tycoon') return; GO.forEach((g, i) => { if (!s.done.includes(i) && (!g.step || stepsOn(s)) && g.p(s) >= 1) { s.done.push(i); s.co.you.cash += g.r; s.won1 = s.won1 || i === 10; say(s, `Goal reached: ${goalName(s, i)}.${g.r ? ` You earned ${usd(g.r)}.` : ''}`, 'goal'); } }); }
// in Story the goals of the chapter come first, with small steps on the way to the second hotel. Tycoon has none
const nextGoal = s => { if (s.mode === 'tycoon') return -1; const p = s.mode === 'story' && PARTS[partOf(s)], i = (p ? p.g : ORDER).find(i => !s.done.includes(i)); return i === undefined ? -1 : i === 3 ? stepNow(s) ?? i : i; };
// ---------- the week ----------
const track = s => { s.nw.push([stake(s), ...RIV.map(o => s.co[o].gone ? 0 : Math.round(worth(s, o)))]); if (s.nw.length > 420) s.nw.shift(); };
function step(s) {
  if (s.over || s.ev) return; econ(s); /* today's mood and prices are this game's own */ if (s.pub.on && !s.comp) compNew(s, true); s.fresh = []; s.ed = s.week + 1;
  const expected = weekForecast(s);
  const c = s.co.you, before = c.cash, was = { nw: worth(s), cash: c.cash, val: port(s), fee: feeValue(s), fund: fundValue(s) + raidValue(s) + destValue(s), biz: bizValue(s) + hqValue(s) + firmValue(s) }; economy(s); pricesWeek(s); calendar(s); market(s); roomsWeek(s); extrasWeek(s); promoWeek(s); voiceWeek(s); regsWeek(s); deskWeek(s); moodWeek(s); hoodWeek(s); yoursWeek(s); const homes = residWeek(s); brandsWeek(s);
  const hs = mine(s); annualWeek(s, hs); if (hs.length > 1) s.grew = 1; const op = hs.reduce((a, h) => a + h.last, 0), int = c.debt * (rateOf(s) + (s.hold ? .02 : 0)) / 52, wait = s.hold ? int : 0, am = s.hold ? 0 : Math.min(c.debt, c.debt * .0005), salary = compSalary(s), hq = office(s);
  const fee = fees(s) - support(s), note = notesWeek(s), inv = interest(s); c.cash += op - int + wait - am - hq + fee - note + inv; c.debt += wait - am; const due = note - s.notePaid; for (const [k, x] of [['fee', fee], ['inv', inv], ['hq', hq], ['int', int + due]]) book(s, k, x); book(s, 'notes', -s.notePaid); if (s.noteDue && c.cash < 0) say(s, `That payment left the company ${usd(-c.cash)} overdrawn. You have six weeks to put it right.`, 'bad'); delete s.noteDue; if (s.auto) hs.forEach(h => { if (!careMax(s, h) && h.cond < 50 && !h.work && c.cash > workCost(s, h, 'refresh') * 1.3 + 3e4) { doWork(s, h, 'refresh'); say(s, `${h.name} is being refreshed.`); } });
  s.led = { op, int, am, hq, fee, note: due, inv, wait, compare: weekComparison(s, expected), net: Math.round(op - int + wait - am - hq + fee - due + inv) }; s.qtr.net += s.led.net; s.qtr.rev += hs.reduce((a, h) => a + h.rev, 0);
  fundPay(s); securitiesCompanyPay(s); if (homes) { s.led.rent = (s.led.rent || 0) + homes; s.led.net += homes; s.qtr.net += homes; } bondPay(s); firmsPay(s); raidPay(s); marksWeek(s); destsWeek(s); compensationWeek(s, salary); taxWeek(s); s.opsHistory.push(operatingNet(s)); if (s.opsHistory.length > 4) s.opsHistory.shift(); rivals(s); rivalDealsWeek(s); entrantsWeek(s); s.week++;
  // Keep the result used by goals and lending separate from the actual cash
  // movement. Record the extra cash flows at the point they occur.
  const moves = { notes: -s.notePaid, executives: 0, fines: 0, credit: 0, rewards: 0 };
  const record = (k, fn) => { const before = c.cash; fn(s); moves[k] += c.cash - before; };
  if (s.pub.on) {
    const p = s.pub; p.q += s.led.net; if (p.cool) p.cool--; priceWeek(s, rnd(s));
    if ((s.week - p.since) % 13 === 0) { const ok = p.q >= p.want; p.past = [...p.past || [], { w: s.week, q: Math.round(p.q), want: Math.round(p.want) }].slice(-4); p.sent = clamp(p.sent + (ok ? .07 : -.11), .5, 1.8); p.faith = clamp(p.faith + (ok ? 12 : -22), 0, 100); say(s, `Quarterly profit was ${usd(p.q)}. Investors expected ${usd(p.want)}.`, ok ? 'good' : 'bad'); p.want = Math.max(5e4, p.q * .5 + p.want * .5) * 1.02; dividendQuarter(s, p.q); p.q = 0; boardQuarter(s, ok); if (p.faith <= 0) boardOut(s); }
  }
  const applicants = monthlyCandidates(s, s, s.week % 10 === 0, 0x21d36a9b, drawPool);
  if (applicants) s.pool = rename(s, applicants);
  for (const h of s.hotels) if (h.o === 'ind' && h.ask && s.week - h.listed > 30) h.ask = 0;
  for (const i of s.cities) { const a = s.hotels.filter(h => h.o === 'ind' && cityOf(h) === i && !h.work && (!h.flag || s.week % 4 === 0)); if (a.length && a.filter(h => h.ask).length < 2 && rnd(s) < .1) { const h = a[rnd(s) * a.length | 0]; if (!h.ask) { h.ask = .92 + rnd(s) * .2 - (econ(s) < .93 ? .1 : 0); h.listed = s.week; h.cool = 0; say(s, `${h.name} ${onSt(h.d)} is for sale.`, 'deal'); } } }
  if (s.week >= 10 && s.week < 18 && !starter(s)) { const h = s.hotels.filter(h => h.o === 'ind' && !h.work && s.cities.includes(cityOf(h))).sort((a, b) => value(a) - value(b))[0]; if (h) { h.ask = Math.max(1, h.want); h.listed = s.week; h.cool = 0; say(s, `${h.name} ${onSt(h.d)} is for sale.`, 'deal'); } }
  ownersWeek(s); chainSells(s);
  empireCall(s, true); deeper(s); lifeWeek(s, salary, record); record('rewards', checkGoals);
  // quiet weeks make a call more likely, so there is never a long stretch with nothing to decide
  const quiet = s.quiet || 0;
  if (!s.over && !s.ev && rnd(s) < (quiet > 5 ? 1 : .07 + .03 * quiet) && s.week > 3) {
    for (let q = 0; q < (quiet > 5 ? 40 : 6) && !s.ev; q++) {
      const i = DRAWN[rnd(s) * DRAWN.length | 0];
      if (i === s.lastEv) continue;
      const x = EV[i].f(s);
      if (!x) continue;
      // Keep track of the original draws minus delivered calls. A cooldown
      // substitution owes its original type a turn; repay that debt when
      // eligible instead of systematically overplaying rare fresh events.
      const due = s.evDue ||= {}, seen = s.evSeen ||= {};
      due[i] = (due[i] || 0) + 1;
      let chosen = i, target = x, score = seen[i] > s.week - 40 ? -Infinity : due[i], ties = 1;
      // Eligibility callbacks only read state and may draw a target. Probe on
      // a separate seed so the normal weekly random stream is not advanced.
      const probe = { ...s };
      for (const k of DRAWN) {
        if (k === i || k === s.lastEv || seen[k] > s.week - 40) continue;
        const owed = due[k] || 0;
        // Prefer the original draw on a tie; otherwise break ties uniformly.
        if (owed < score || (owed === score && chosen === i)) continue;
        const y = EV[k].f(probe);
        if (!y) continue;
        if (owed > score) { score = owed; ties = 1; chosen = k; target = y; }
        else if (rnd(probe) < 1 / ++ties) { chosen = k; target = y; }
      }
      due[chosen] = (due[chosen] || 0) - 1;
      if (!due[chosen]) delete due[chosen];
      if (!due[i]) delete due[i];
      // If every eligible type is recent, keep the decision rather than
      // suppressing calls and leaving the player without anything to do.
      s.ev = { i: chosen, h: target.id, x: target.id ? undefined : target };
      s.lastEv = chosen; (s.evSeen ||= {})[chosen] = s.week;
      if (EV[chosen].t === 'A regular has a birthday') s.birthdayCount = (s.birthdayCount || 0) + 1;
    }
  }
  s.quiet = s.ev ? 0 : quiet + 1; record('executives', s => { if (!execTakes(s)) managerTakes(s); }); // an executive, else a local manager, may answer it for you
  const rang = s.ev; bigWeek(s);
  record('credit', creditWeek); optWeek(s); awardWeek(s); record('fines', codeWeek); if (s.ev !== rang) record('executives', execTakes); // and the calls that came in after that
  s.late = c.cash < 0 && !s.hold ? s.late + 1 : 0; if (s.late && !(s.late >= 6 && bankSale(s))) say(s, `You are overdrawn. ${bankThreat(s)}`, 'bad');
  if (s.late >= 6 && bankSells(s)) s.late = 0; // a company that can cover it loses a hotel, not everything (#835)
  s.led.why = { total: Math.round(worth(s) - was.nw), cash: Math.round(c.cash - was.cash), val: Math.round(port(s) - was.val), fee: Math.round(feeValue(s) - was.fee), fund: fundValue(s) + raidValue(s) + destValue(s) - was.fund, biz: Math.round(bizValue(s) + hqValue(s) + firmValue(s) - was.biz) }; s.led.why.debt = s.led.why.total - s.led.why.cash - s.led.why.val - s.led.why.fee - s.led.why.fund - s.led.why.biz;
  // Dollar rounding is reconciled here too, so the displayed rows sum exactly.
  const cash = Math.round(c.cash) - Math.round(before);
  moves.training = -(s.led.training || 0); moves.executives -= moves.training;
  for (const k in moves) moves[k] = Math.round(moves[k]);
  s.led.cashFlow = { start: Math.round(before), end: Math.round(c.cash), ...moves,
    other: cash - Math.round(s.led.net) - Object.values(moves).reduce((a, b) => a + b, 0) };
  rescueWeek(s); closeBooks(s); track(s); priceTape(s); s.boost = streetNow(s); // the screen now plans the next week, so its events count from here
  if (s.late >= 6 || !mine(s).length && c.cash < 1e5 && fundValue(s) + firmValue(s) + raidValue(s) + destValue(s) < 1e5) { s.over = 'bust'; s.ev = null; }
  else if (s.done.includes(10) && !s.told) { s.over = 'win'; s.told = 1; }
  else if (!s.told && s.week === END + 1) { s.over = 'time'; s.told = 1; }
}
function newGame(seed, level = 'normal', scen = 'starlite', n = 2, mode = 'classic', at = 0, funds = 'usual') {
  priceNow = 1;
  const L = LEVEL[level], s = { v: 2, unlock: 0, level, seed: seed | 0, nid: 1, week: 1, hotels: [], towns: BASE, cities: [0], co: { you: { cash: L.cash, debt: L.debt }, mer: { cash: 12e5, debt: 0, want: 1.18 + .15 * ((seed >>> 3) % 10) / 10, cool: 0 }, cro: { cash: 8e5, debt: 0, want: 1.12 + .15 * ((seed >>> 5) % 10) / 10, cool: 0 }, ...Object.fromEntries(RIV.slice(2).map(o => [o, noRival()])) }, base: .06, boost: Array(BASE * 3).fill(1), bw: Array(BASE * 3).fill(0), feed: [], fresh: [], nw: [], me: { cash: 0, pay: 0, things: {}, port: {}, art: [], glow: 0, fame: 0, divs: 0, rec: [0, 0] }, done: [], team: { ops: null, fin: null, mkt: null, dev: null }, pool: [], pub: { on: false, own: 1, sent: 1 }, x3: 1, walt: [], econ: { k: 0, left: calmStart(seed), v: 1, n: 0 }, bids: [], notes: [], cal: [], qtr: { net: 0, rev: 0 }, ch: 0, late: 0, over: null, ev: null, wage: 1, auto: false, led: null, opsHistory: [] };
  for (const o of RIV) s.co[o].overdrawn = 0;
  const y = mk(s, 'Starlite', 'you', 0, 1, 1, 40, 44, 42);
  mk(s, 'Meridian Air', 'mer', 0, 3, 2, 64, 72, 64, ['bfast']); const ced = mk(s, 'Cedar Court', 'ind', 0, 0, 1, 36, 58, 50); mk(s, 'Runway Inn', 'cro', 0, 4, 1, 56, 62, 52);
  mk(s, 'Meridian One', 'mer', 1, 1, 2, 110, 76, 68, ['bfast', 'conf']); mk(s, 'The Alder', 'ind', 1, 3, 2, 48, 55, 60); mk(s, 'Crown Central', 'cro', 1, 4, 2, 90, 70, 60, ['bfast', 'roof']);
  mk(s, 'Gull House', 'ind', 2, 0, 1, 30, 60, 64); mk(s, 'Crown Pier', 'cro', 2, 2, 3, 60, 74, 70, ['pool', 'dine']); mk(s, 'Meridian Bay', 'mer', 2, 4, 2, 80, 78, 72, ['pool', 'bfast']);
  mk(s, 'Trailhead', 'ind', 3, 0, 1, 34, 60, 55); mk(s, 'Crown Lodge', 'cro', 3, 2, 2, 60, 64, 60, ['pool']); mk(s, 'Antler Inn', 'ind', 3, 4, 1, 40, 50, 48);
  mk(s, 'The Tannery', 'ind', 4, 1, 2, 42, 66, 66); mk(s, 'Crown Alpine', 'cro', 4, 3, 2, 70, 72, 66, ['bfast', 'dine']); mk(s, 'Snowdrop', 'ind', 4, 4, 1, 28, 64, 62);
  mk(s, 'Crown Peak', 'cro', 5, 2, 3, 70, 76, 74, ['pool', 'spa', 'dine']); mk(s, 'Larch House', 'ind', 5, 0, 2, 50, 62, 66, ['pool']);
  mk(s, 'Platform Nine', 'ind', 6, 0, 1, 50, 52, 50); mk(s, 'Meridian Gate', 'mer', 6, 2, 2, 90, 74, 66, ['bfast']); mk(s, 'The Porter', 'ind', 6, 4, 2, 60, 60, 60);
  mk(s, 'Meridian Tower', 'mer', 7, 1, 3, 90, 80, 74, ['conf', 'dine', 'roof']); mk(s, 'Exchange', 'ind', 7, 3, 2, 80, 64, 62, ['conf']);
  mk(s, 'Meridian Royal', 'mer', 8, 3, 3, 70, 82, 78, ['spa', 'dine', 'conf']); mk(s, 'The Consul', 'ind', 8, 0, 2, 56, 66, 68, ['dine']);
  mk(s, 'Corner Rooms', 'ind', 1, 0, 1, 34, 56, 54); mk(s, 'Shell Cottage', 'ind', 2, 3, 1, 28, 68, 66); mk(s, 'Bakers Rest', 'ind', 4, 0, 1, 26, 62, 60); mk(s, 'Clockwork', 'ind', 6, 1, 2, 44, 58, 58);
  cast(s, n, seed); const more = moreHotels(s); s.hotels.forEach(h => { h.val = target(h); }); const st = [44, 42]; y.mgr = true;
  for (let i = 0; i < 52; i++) { s.week = i - 51; market(s, 0); s.hotels.forEach(h => { h.cond = Math.max(h.cond, 52); }); }
  s.week = 1; y.mgr = false; [y.cond, y.rep] = st; y.rate = 52; y.occ = forecast(s, y, 52); y.last = Math.round(profitAt(s, y, 52)); y.hist = Array(8).fill(y.last);
  s.hotels.forEach(h => { h.val = target(h); });
  s.co.mer.debt = Math.round(port(s, 'mer') * .52); s.co.cro.debt = Math.round(port(s, 'cro') * .6); for (const [o, x] of [['pik', .4], ['mar', .35]]) if (!s.co[o].gone) s.co[o].debt = Math.round(port(s, o) * x); lifeStart(s);
  ced.ask = 1.02; ced.listed = 6; newPool(s); s.fresh = []; s.feed = [];
  setup(s, scen, more); allCities(s); modeStart(s, mode, at, funds); hallStart(s); if (s.mode === 'tycoon') hallOpen(s); capitalStart(s); moneyStart(s); regsStart(s); deskStart(s); moodStart(s); hoodStart(s); yoursStart(s); brandsStart(s); marksStart(s); destsStart(s); museumStart(s); codeStart(s); estateStart(s); famStart(s); taxStart(s); bigStart(s); dividendStart(s); personalTaxStart(s); compensationStart(s); pricesStart(s); rivalDealsStart(s); entrantsStart(s); securitiesStart(s); startupStart(s);
  for (const h of mine(s)) { h.occ = forecast(s, h, h.rate); h.nights = h.occ * full(h); h.rev = h.nights * (h.rate + extra(h)); h.last = Math.round(profitAt(s, h, h.rate)); delete h.bill; delete h.bill0; } // so the first ledger adds up, and nobody is shown a bill from before they owned the place
  s.evSeen = {}; s.evDue = {}; s.birthdayCount = 0; track(s); return s;
}
// More to buy and more to compete with in the first three cities, from the first day (#699). Nobody big owns them. They have their own dice, so the hotels that were always there are dealt the same as before
const LATER = [['The Windbreak', 2, 5, 1, 42, 56, 58], ['Harbor Arcade', 1, 2, 2, 50, 66, 60, ['bfast']], ['Chimney Corner', 3, 5, 2, 44, 60, 62], ['The Ski Rack', 5, 4, 1, 30, 56, 58], ['Junction House', 6, 5, 2, 84, 72, 64, ['bfast']], ['Penny Court', 7, 0, 1, 36, 56, 54], ['The Abacus', 7, 4, 2, 62, 62, 60], ['The Envoy', 8, 5, 2, 52, 64, 66, ['dine']]];
const cameLater = h => LATER.some(x => x[0] === h.name) || (CITY[cityOf(h)].more || []).some(x => x[0] === h.name);
function moreHotels(s) {
  const dice = { ...s, seed: s.seed ^ 0x3b9ac5 }, had = s.nid;
  for (const [name, ...x] of LATER) bringGuests(s, mk(dice, name, 'ind', ...x));
  s.nid = dice.nid; return { dice, from: had };
}
// who competes with you. Every game a player starts has all four (#780). Fewer is for tests
function cast(s, n, seed) {
  const on = CAST[n] || CAST[2], had = s.nid, take = (name, o) => { const h = s.hotels.find(x => x.name === name); h.o = o; h.mgr = true; };
  if (!on.includes('mer')) { s.co.mer = noRival(); for (const h of mine(s, 'mer')) { h.o = 'ind'; h.name = h.name.replace('Meridian', 'Compass'); } }
  if (on.includes('pik')) { s.co.pik = { cash: 6e5, debt: 0, want: 1.06 + .15 * ((seed >>> 7) % 10) / 10, cool: 0, overdrawn: 0 }; take('Gull House', 'pik'); take('Platform Nine', 'pik'); mk(s, 'Pike Exit', 'pik', 3, 3, 1, 44, 58, 54); mk(s, 'Pike Lodge', 'pik', 5, 3, 2, 50, 60, 60, ['bfast']); }
  if (on.includes('mar')) { s.co.mar = { cash: 15e5, debt: 0, want: 1.26 + .15 * ((seed >>> 9) % 10) / 10, cool: 0, overdrawn: 0 }; mk(s, 'Marrowby Pier', 'mar', 2, 1, 2, 44, 80, 82, ['bfast', 'dine']); mk(s, 'Marrowby Bank', 'mar', 7, 2, 3, 50, 82, 82, ['dine', 'conf']); mk(s, 'The Marrowby', 'mar', 8, 2, 3, 48, 84, 84, ['spa', 'dine']); }
  for (const h of s.hotels) if (h.id >= had) bringGuests(s, h); // new hotels bring some guests to town with them
}
// games saved by the first version keep their hotels, money and week
function migrate(o) {
  if (!o) return null; if (o.v === 2) return hydrate(o); if (o.v !== 1) return null;
  const s = newGame(o.seed); s.week = o.week; s.base = o.base; s.wage = o.wage || 1; s.hotels = s.hotels.filter(h => h.d > 2);
  for (const h of o.hotels) { const n = { am: [], war: 0, rev: 0, ...h, id: s.nid++ }; if (n.work) n.work = { ...n.work }; n.val = 1; n.val = target(n); if (n.work && n.work.k === 'build') n.val = n.work.paid * .85; if (n.ask) n.listed = s.week; s.hotels.push(n); }
  s.co.you = { cash: o.co.you.cash, debt: o.co.you.debt }; s.entry = null; hydrate(s); const mended = s.feed.filter(f => f.t.startsWith(MENDED)); s.over = o.over === 'bust' ? 'bust' : null; s.told = o.week > END || o.won ? 1 : 0; s.nw = []; s.feed = mended; s.fresh = []; checkGoals(s); say(s, 'Your saved game moved to the new version.'); track(s); return s;
}
