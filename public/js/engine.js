// Room to Grow: game rules. No drawing here. State is one plain JSON object.
const CITY = [
  { n: 'Port Avalon', open: 0, fee: 0, blurb: 'A seaside city. Busy in summer.' },
  { n: 'Pine Summit', open: 2e6, fee: 90e3, blurb: 'A ski town. Winter pays for the whole year.' },
  { n: 'Kingsbridge', open: 6e6, fee: 300e3, blurb: 'The capital. High rates and strong business travel.' }];
// mix is the share of business, leisure and group guests
const D = [
  { name: 'Airport Road', ref: 100, dem: 1120, amp: .05, pk: 20, mix: [.6, .2, .2], land: 1, motel: 1 },
  { name: 'Downtown', ref: 138, dem: 1540, amp: .12, pk: 40, mix: [.5, .25, .25], land: 1.4, motel: .8 },
  { name: 'Waterfront', ref: 170, dem: 1170, amp: .3, pk: 28, mix: [.1, .75, .15], land: 1.7, motel: .72 },
  { name: 'Highway Exit', ref: 108, dem: 760, amp: .15, pk: 3, mix: [.35, .5, .15], land: 1, motel: 1 },
  { name: 'Old Village', ref: 152, dem: 800, amp: .3, pk: 3, mix: [.1, .75, .15], land: 1.5, motel: .85 },
  { name: 'Slopeside', ref: 200, dem: 640, amp: .42, pk: 3, mix: [.05, .8, .15], land: 1.8, motel: .7 },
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
  spa: { n: 'Spa', c: 5500, w: 42, s: [0, .32, .06], p: .07, t: 3, d: 'Leisure guests who pay more' } };
// chosen once, at a reopening. Each draws 12% more of one kind of guest
const STYLE = { quiet: { n: 'Quiet and quick', s: 0 }, retro: { n: 'Roadside retro', s: 1 }, group: { n: 'Room for everyone', s: 2 } };
const STAFF = [{ n: 'Lean', c: .7, s: 8 }, { n: 'Standard', c: 1, s: 27 }, { n: 'Attentive', c: 1.35, s: 40 }];
const ADS = [{ n: 'None', c: 0, b: 0 }, { n: 'Local', c: 700, b: .14 }, { n: 'Citywide', c: 2200, b: .32 }];
const CO = { you: 'You', mer: 'Meridian', cro: 'Crownline', ind: 'Independent' };
const ROLE = {
  ops: { n: 'Operations', d: k => `Staff costs ${k * 2}% lower` },
  fin: { n: 'Finance', d: k => `Loan rate ${(k * .12).toFixed(2)} points lower` },
  mkt: { n: 'Marketing', d: k => `Demand ${k * 2}% higher at every hotel` },
  dev: { n: 'Development', d: k => `Building work ${k * 3}% cheaper` } };
const LEVEL = { easy: { n: 'Relaxed', cash: 380e3, debt: 7e5, riv: .5 }, normal: { n: 'Standard', cash: 240e3, debt: 8e5, riv: 1 }, hard: { n: 'Tough', cash: 190e3, debt: 85e4, riv: 1.7 } };
const GOAL = 10e6, END = 208, RIV = ['mer', 'cro'];
const FIRST = ['Nora', 'Desmond', 'Priya', 'Luca', 'Ines', 'Tobias', 'Amara', 'Wen', 'Odette', 'Ruben', 'Salma', 'Gideon', 'Mei', 'Callum', 'Yara', 'Felix'];
const LAST = ['Okafor', 'Lindqvist', 'Marsh', 'Delacroix', 'Tan', 'Whitlock', 'Romero', 'Haddad', 'Novak', 'Barrow', 'Ishii', 'Castellan', 'Pryce', 'Moreau'];
const NAMES = ['Palm Court', 'Harbor Light', 'The Juniper', 'Bluebird', 'Sandpiper', 'The Marlow', 'Lantern House', 'Seabright', 'The Linden', 'Foxglove', 'Copper Gate', 'The Ellery', 'Swan House', 'Northlight', 'The Quill'];

const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const usd = x => { const a = Math.abs(x), g = x < 0 ? '-$' : '$'; return g + (a >= 1e6 ? (a / 1e6).toFixed(a >= 1e8 ? 0 : a >= 1e7 ? 1 : 2) + 'M' : a >= 1e4 ? Math.round(a / 1e3) + 'k' : Math.round(a).toLocaleString('en-US')); };
function rnd(s) { s.seed = (s.seed + 0x6D2B79F5) | 0; let t = Math.imul(s.seed ^ s.seed >>> 15, 1 | s.seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }
const cityOf = h => Math.floor(h.d / 3);
const mine = (s, o = 'you') => s.hotels.filter(h => h.o === o);
const skill = (s, r) => (s.team[r] ? s.team[r].k : 0) + boost(s, r);
const say = (s, t, k = '') => { s.feed.unshift({ w: s.week, t, k }); if (s.feed.length > 40) s.feed.pop(); s.fresh.push(t); };

function mk(s, name, o, d, slot, t, rooms, cond, rep, am = []) {
  const h = { id: s.nid++, name, o, d, slot, t, rooms, cond, rep, am, staff: 1, ads: 0, rate: 0, mgr: o !== 'you', occ: .6, hist: [], work: null, ask: 0, want: (o === 'ind' ? 1.02 : 1.1) + rnd(s) * .2, cool: 0, last: 0, rev: 0, war: 0, val: 0 };
  h.rate = Math.round(fair(h) * .85); s.hotels.push(h); return h;
}
// ---------- demand ----------
const fair = h => D[h.d].ref * T[h.t].m * (h.t === 1 ? D[h.d].motel : 1) * (.55 + .22 * h.cond / 100 + .33 * h.rep / 100) * (1 + h.am.reduce((a, k) => a + AM[k].p, 0) + (h.px || 0));
const shut = h => !!h.work && !['refresh', 'amen'].includes(h.work.k);
const rt = (s, h) => h.surge && s.boost[h.d] > 1 ? h.rate * (1 + h.surge / 100) : h.rate;
const full = h => shut(h) ? 0 : h.rooms * 7 * (h.work ? h.work.k === 'refresh' ? .5 : .85 : 1);
const conN = h => h.con && !shut(h) ? Math.min(h.con.rooms * 7, full(h) * .9) : 0; // nights promised to a contract
const cap = h => full(h) - conN(h);
const season = (d, w) => 1 + D[d].amp * Math.cos((w - D[d].pk) / 52 * 2 * Math.PI);
function segs(h, r) { const f = fair(h); return D[h.d].mix.map((m, i) => m * (h.style && STYLE[h.style].s === i ? 1.12 : 1) * (h.deco && !h.deco.old && DECO[h.deco.k].s === i ? 1.07 : 1) * Math.exp(ELA[i] * (1 - r / f)) * (1 + h.am.reduce((a, k) => a + AM[k].s[i], 0))); }
const weight = (s, h, r) => cap(h) ? segs(h, r).reduce((a, b) => a + b, 0) * (.45 + h.rep / 100) * (1 + ADS[h.ads].b) * Math.sqrt(h.rooms / 60) * (h.o === 'you' ? 1 + skill(s, 'mkt') * .02 + (s.brand ? s.brand.str * .0012 : 0) + lvl(s, 'app') * .1 + (h.gm ? h.gm.k * .005 : 0) + (has(h, 'social') ? .04 : 0) + s.me.fame * .0004 + (owns(s, 'team') && h.d < 3 ? .04 : 0) : h.flag ? 1.06 + s.brand.str * .001 : 1) : 0;
function alloc(s, d, noise, sub) {
  const hs = s.hotels.filter(h => h.d === d && !shut(h)), out = 1.7;
  let left = D[d].dem * (1 + s.week * .0006) * season(d, s.week) * s.boost[d] * econ(s) * noise;
  const w = hs.map(h => weight(s, h, sub && sub.id === h.id ? sub.rate : rt(s, h))), n = hs.map(() => 0);
  for (let p = 0; p < 3; p++) {
    const tot = w.reduce((a, x, i) => a + (n[i] < cap(hs[i]) ? x : 0), out); if (tot === out) break;
    let used = 0; hs.forEach((h, i) => { if (n[i] >= cap(h)) return; const g = Math.min(cap(h) - n[i], left * w[i] / tot); n[i] += g; used += g; });
    left = (left - used) * (p ? .4 : .6);
  }
  return hs.map((h, i) => [h, n[i]]);
}
const forecast = (s, h, rate) => { const r = alloc(s, h.d, 1, { id: h.id, rate }).find(x => x[0].id === h.id); return r && full(h) ? (r[1] + conN(h)) / full(h) : 0; };
// ---------- costs ----------
function costs(s, h, n) {
  const t = T[h.t], you = h.o === 'you', c = shut(h);
  if (h.work && h.work.k === 'build') return { building: 0, staff: 0, supplies: 0, amen: 0, ads: 0, mgr: 0 };
  return {
    building: h.rooms * t.fix * D[h.d].land * (c ? .5 : 1),
    staff: h.rooms * t.staff * STAFF[h.staff].c * (c ? .35 : 1) * (you ? s.wage * (1 - .02 * dept(s, 'hr') - .02 * skill(s, 'ops') - (h.gm ? h.gm.k * .01 : 0) - (has(h, 'thrifty') ? .05 : 0)) : h.o === 'ind' ? 1 : 1 + Math.max(0, s.week) * .0021), // rival groups give raises too, which keeps them from growing forever
    supplies: n * t.v * (you ? 1 - lvl(s, 'laundry') * .2 - dept(s, 'eng') * .04 : 1), amen: (c ? 0 : h.am.reduce((a, k) => a + AM[k].w * h.rooms, 0)) * (you ? 1 - lvl(s, 'farm') * .25 : 1),
    ads: c ? 0 : ADS[h.ads].c, mgr: you ? h.gm ? h.gm.pay : h.mgr ? 350 : 0 : 0 };
}
const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
const extra = h => h.am.reduce((a, k) => a + (AM[k].inc || 0), 0) * T[h.t].m;
const profitAt = (s, h, rate) => { const q = conN(h), n = forecast(s, h, rate) * full(h); return (n - q) * rate + (q ? q * h.con.rate : 0) + n * extra(h) - sum(costs(s, h, n)); };
function market(s, sd = .07) {
  for (let d = 0; d < 9; d++) {
    const noise = 1 + (rnd(s) - .5) * 2 * sd;
    for (const [h, free] of alloc(s, d, noise)) {
      const q = conN(h), n = free + q; h.occ = full(h) ? n / full(h) : 0; h.nights = n; h.rev = free * rt(s, h) + (q ? q * h.con.rate : 0) + n * extra(h); h.last = Math.round(h.rev - sum(costs(s, h, n)));
      if (!h.work) { h.hist.push(h.last); if (h.hist.length > 26) h.hist.shift(); }
      const target = clamp(.45 * h.cond + STAFF[h.staff].s + 18 * clamp(fair(h) / rt(s, h), .5, 1.35) + Math.min(6, h.am.length * 1.5) + (h.flag ? 5 : 0) + (h.o === 'you' ? (h.gm ? (h.gm.k - 1) * 1.1 + (has(h, 'warm') ? 4 : 0) : 0) + lvl(s, 'club') * 3.5 : 0) - (h.occ > .93 && !h.staff ? 10 : 0) - (h.work ? 6 : 0), 0, 100);
      h.rep += (target - h.rep) * .08; h.cond = clamp(h.cond - (.08 + .24 * h.occ) * (h.cheap ? 1.35 : 1) * (has(h, 'handy') ? .75 : 1) * (h.o === 'you' ? 1 - dept(s, 'eng') * .08 : 1), 5, 100);
      if (h.war) { h.war--; h.rate = Math.round(fair(h) * .62); }
      else if (h.mgr) { if (h.occ > (has(h, 'sharp') ? .81 : .86)) h.rate *= 1.035; else if (h.occ < .64) h.rate *= .965; h.rate = Math.round(clamp(h.rate, fair(h) * .6, fair(h) * 1.2)); }
    }
  }
  for (const h of s.hotels) {
    if (h.cool) h.cool--; if (h.party && s.week >= h.party) h.party = 0;
    if (h.work) {
      if (shut(h)) { h.last = -Math.round(sum(costs(s, h, 0))); h.occ = 0; h.rev = 0; h.nights = 0; }
      if (--h.work.w <= 0) finish(s, h);
    }
    if (h.work && h.work.k === 'build') h.val = target(h); else if (!h.work) h.val += (target(h) - h.val) * (s.co[h.o] && h.o !== 'you' ? .045 : .1); // big groups are valued over a longer stretch, and no repricing while work is under way
  }
}
// Money put into a hotel counts toward its value as soon as work starts, so net worth does not fall off a cliff.
const KEEPS = { refresh: .8, upgrade: .9, wing: .9, amen: .5 };
function finish(s, h) {
  const { k, a, paid, counted } = h.work; h.work = null; if (!counted && KEEPS[k]) h.val += paid * KEEPS[k]; // work begun in an older save
  if (k === 'refresh') { if (h.fixed) h.cheap = 0; h.fixed = 1; h.cond = 94; h.rep = Math.min(100, h.rep + 6); }
  if (k === 'upgrade') { h.t++; h.cond = 97; h.rep = Math.max(h.rep, 62); h.hist = []; h.rate = Math.round(fair(h) * .85); }
  if (k === 'wing') { h.rooms += 20; h.hist = []; }
  if (k === 'amen') { h.am.push(a); }
  if (k === 'build') h.rate = Math.round(fair(h) * .82);
  h.party = s.week + 2;
  if (h.o === 'you') say(s, k === 'build' ? `${h.name} is open for business.` : k === 'amen' ? `${h.name} now has a ${AM[a].n.toLowerCase()}.`.replace('a meeting rooms', 'meeting rooms') : `The work at ${h.name} is finished.`, 'good');
}
// ---------- value and lending ----------
const noi = h => { const a = h.hist.slice(-13); return a.length ? a.reduce((x, y) => x + y, 0) / a.length * 52 : h.val * T[h.t].cap * .8; };
function target(h) {
  const t = T[h.t], r = h.rooms * (t.repl + h.am.reduce((a, k) => a + AM[k].c * .6, 0)) * (.45 + .55 * h.cond / 100) * (.8 + .2 * D[h.d].land);
  if (h.work && h.work.k === 'build') return h.work.paid * .85;
  if (!h.hist.length) return Math.max(h.val, r);
  return clamp(.35 * r + .65 * noi(h) / t.cap, r * .45, r * 2.3) * mood;
}
const value = h => Math.round(h.val);
const port = (s, o = 'you') => mine(s, o).reduce((a, h) => a + value(h), 0);
const worth = (s, o = 'you') => s.co[o].cash + port(s, o) - s.co[o].debt + (o === 'you' ? feeValue(s) + bizValue(s) + hqValue(s) - s.notes.reduce((a, n) => a + n.amt, 0) : 0);
const mcap = s => worth(s) * s.pub.sent;
const firm = s => s.pub.on ? Math.round(mcap(s) * s.pub.own) : worth(s); // your share of the company
const stake = s => firm(s) + meWorth(s); // everything you own
// what you still owe sellers is debt too: it counts in loan to value, coverage and how much more you can borrow
const owed = s => (s.notes || []).reduce((a, n) => a + n.amt, 0);
const DOWN = .25; // the part of every purchase that must be your own cash
const ltv = (s, o = 'you') => (s.co[o].debt + (o === 'you' ? owed(s) : 0)) / (port(s, o) || 1);
const rateOf = s => (s.lock ? s.lock.rate : s.base) + (s.sur || 0) + .008 + Math.max(0, ltv(s) - .4) * .12 - skill(s, 'fin') * .0012 - (owns(s, 'yacht') ? .0025 : 0);
const line = (s, xs = []) => { const all = mine(s).concat(xs), v = all.reduce((a, h) => a + value(h), 0), n = all.reduce((a, h) => a + noi(h), 0) + fees(s) * 52; return Math.max(0, Math.round(Math.min(v * .7, n / (1.2 * (rateOf(s) + .026))))); };
const room = (s, xs = [], more = 0) => Math.max(0, line(s, xs) - s.co.you.debt - owed(s) - more);
// ---------- deals ----------
const lowest = (s, h) => h.o === 'ind' ? h.ask || h.want + .05 : Math.max(.9, h.ask || h.want - (s.co[h.o].cash < 2e5 ? .15 : 0));
// a hotel that leaves you takes nothing of yours along: no manager, no contract, no interior, no promises
function release(h) { h.ask = 0; h.war = 0; h.pledge = 0; h.keep = false; h.surge = 0; h.flaw = null; h.con = null; h.gm = null; h.deco = null; h.px = 0; h.care = null; h.kept = null; h.mgr = true; }
function give(s, h, to, price) { if (s.co[h.o]) s.co[h.o].cash += price; h.o = to; h.ask = 0; h.war = 0; h.mgr = to !== 'you'; h.cool = 12; h.want = 1.08 + rnd(s) * .2; h.flag = null; h.surge = 0; h.con = null; h.gm = null; h.deco = null; h.px = 0; h.care = null; h.kept = null; }
function offer(s, h, pct, fin) {
  if (!s.cities.includes(cityOf(h))) return { ok: 0, msg: `Open an office in ${CITY[cityOf(h)].n} first.` };
  const price = Math.round(value(h) * pct), loan = Math.min(Math.round(price * Math.min(fin, 1 - DOWN)), room(s, [h])), c = s.co.you;
  if (price - loan > c.cash) return { ok: 0, msg: `You are ${usd(price - loan - c.cash)} short in cash.` };
  const need = lowest(s, h);
  if (pct >= need - .005) { c.cash -= price - loan; c.debt += loan; give(s, h, 'you', price); armFlaw(s, h); say(s, `You bought ${h.name} for ${usd(price)}.`, 'good'); return { ok: 1 }; }
  h.cool = 6;
  return { ok: 0, msg: pct < need - .2 ? 'They laughed it off. No talks for 6 weeks.' : `They said no, but hinted at around ${Math.round(need * 100 + (rnd(s) - .5) * 6)}% of value. No talks for 6 weeks.` };
}
const group = (s, o) => ({ eq: Math.max(worth(s, o), port(s, o) * .1), hs: mine(s, o) });
const groupNeed = (s, o) => s.co[o].want - (heldPct(s, o) >= .25 ? .1 : 0) - (s.co[o].cash < 2e5 ? .12 : 0);
function takePlan(s, o, pct) { const g = group(s, o), price = Math.round(g.eq * pct * (1 - heldPct(s, o))), loan = Math.min(Math.round(price * (1 - DOWN)), room(s, g.hs, s.co[o].debt)); return { price, loan, cash: price - loan, debt: s.co[o].debt }; }
function takeover(s, o, pct) {
  const g = group(s, o), { price, loan } = takePlan(s, o, pct), c = s.co.you, r = s.co[o];
  if (r.cool) return { ok: 0, msg: `Their board won't talk for ${r.cool} more week${r.cool === 1 ? '' : 's'}.` };
  if (price - loan > c.cash) return { ok: 0, msg: `You are ${usd(price - loan - c.cash)} short in cash.` };
  if (pct < groupNeed(s, o)) { r.cool = PEN.groupNo; return { ok: 0, msg: `${CO[o]}'s board turned it down. They want closer to ${Math.round(groupNeed(s, o) * 100)}% of net worth. No talks for a quarter.` }; }
  c.cash += r.cash - (price - loan); c.debt += loan + r.debt;
  g.hs.forEach(h => { h.o = 'you'; h.ask = 0; h.war = 0; h.mgr = true; h.surge = 0; if (!s.cities.includes(cityOf(h))) s.cities.push(cityOf(h)); });
  delete s.me.port[symOf(o)]; r.gone = 'bought'; r.cash = r.debt = 0; say(s, `You bought out ${CO[o]}. ${g.hs.length === 1 ? 'Their last hotel is' : `All ${g.hs.length} of their hotels are`} yours.`, 'good'); return { ok: 1 };
}
function sell(s, h) { const p = Math.round(value(h) * .95); s.co.you.cash += p; h.o = 'ind'; release(h); h.want = 1.1 + rnd(s) * .2; h.cool = 12; meet(s, h); say(s, `You sold ${h.name} for ${usd(p)}.`); }
function openCity(s, i) { const c = s.co.you; if (s.cities.includes(i) || stake(s) < CITY[i].open || c.cash < CITY[i].fee) return false; c.cash -= CITY[i].fee; s.cities.push(i); seedCal(s, i); say(s, `Your ${CITY[i].n} office is open.`, 'good'); return true; }
// ---------- building work ----------
const off = (s, h) => h.o === 'you' ? 1 - skill(s, 'dev') * .03 : 1;
function workCost(s, h, k, a) { return Math.round(off(s, h) * (k === 'refresh' ? h.rooms * T[h.t].ref * clamp((105 - h.cond) / 60, .3, 1) : k === 'upgrade' ? h.rooms * T[h.t + 1].up : k === 'amen' ? h.rooms * AM[a].c * T[h.t].m : 20 * T[h.t].repl * .95)); }
const WEEKS = { refresh: 4, upgrade: 9, wing: 10, amen: 3, build: 14 };
function doWork(s, h, k, a) { const c = workCost(s, h, k, a), co = s.co[h.o]; if (h.work || co.cash < c || k === 'amen' && (h.am.includes(a) || h.am.length >= T[h.t].am)) return false; co.cash -= c; h.work = { k, a, w: WEEKS[k], paid: c, counted: 1 }; h.val += c * KEEPS[k]; return true; }
const buildCost = (s, t, d, you = true) => Math.round(60 * T[t].repl * (.8 + .2 * D[d].land) * (you ? 1 - skill(s, 'dev') * .03 : 1));
function build(s, o, d, slot, t, name) { const c = buildCost(s, t, d, o === 'you'); if (s.co[o].cash < c) return null; s.co[o].cash -= c; const h = mk(s, name, o, d, slot, t, 60, 100, 58); h.val = c * .85; h.work = { k: 'build', w: WEEKS.build, paid: c }; return h; }
const freeName = s => NAMES.find(n => !s.hotels.some(h => h.name === n)) || 'Hotel ' + s.nid;
// ---------- team ----------
function person(s, r) { const k = 1 + Math.floor(rnd(s) * 5); return { r, k, name: FIRST[rnd(s) * FIRST.length | 0] + ' ' + LAST[rnd(s) * LAST.length | 0], pay: Math.round((250 + k * 330) * (.85 + rnd(s) * .35) / 10) * 10, face: rnd(s) * 1e6 | 0 }; }
const newPool = s => { s.pool = ['ops', 'fin', 'mkt', 'dev', ['ops', 'fin', 'mkt', 'dev'][rnd(s) * 4 | 0]].map(r => person(s, r)); };
// what the screens should ask before hiring: who, if anyone, loses the job
function hireCheck(s, i) { const p = s.pool[i]; return !p ? { ok: false, why: 'gone', replaces: null } : { ok: s.co.you.cash >= p.pay * 4, why: s.co.you.cash >= p.pay * 4 ? '' : 'cash', cost: p.pay * 4, replaces: s.team[p.r] || null }; }
function hire(s, i) { const p = s.pool[i]; if (!p || s.co.you.cash < p.pay * 4) return false; s.co.you.cash -= p.pay * 4; s.team[p.r] = p; s.pool.splice(i, 1); say(s, `${p.name} joined as head of ${ROLE[p.r].n.toLowerCase()}.`, 'good'); return true; }
// ---------- shares ----------
const canList = s => !s.pub.on && worth(s) >= 8e6 && mine(s).length >= 4;
const listMult = s => { const a = s.nw[Math.max(0, s.nw.length - 27)][0], b = stake(s); return clamp(1 + (b / Math.max(a, 1e6) - 1) * .5, .9, 1.15); };
function goPublic(s, f) { if (!canList(s)) return false; const m = listMult(s), r = Math.round(worth(s) * m * f / (1 - f)); s.co.you.cash += r * .94; s.pub = { on: true, own: 1 - f, sent: m, faith: 70, q: 0, want: Math.max(5e4, weekly(s) * 13), since: s.week, cool: 13 }; say(s, `Your company is public. The listing raised ${usd(r * .94)}.`, 'good'); return true; }
const weekly = s => fees(s) + mine(s).reduce((a, h) => a + noi(h), 0) / 52 - s.co.you.debt * rateOf(s) / 52 - office(s) + interest(s);
function issue(s) { if (!s.pub.on || s.pub.cool) return false; const r = mcap(s) * .1 / .9; s.co.you.cash += r * .96; s.pub.own *= .9; s.pub.sent = clamp(s.pub.sent - .06, .5, 1.8); s.pub.cool = 13; say(s, `You sold new shares and raised ${usd(r * .96)}.`); return true; }
function buyback(s) { const c = Math.min(.05, 1 - s.pub.own) * mcap(s); if (!s.pub.on || s.pub.own >= 1 || s.pub.cool || s.co.you.cash < c || c <= 0) return false; s.co.you.cash -= c; s.pub.own = Math.min(1, s.pub.own / .95); s.pub.sent = clamp(s.pub.sent + .03, .5, 1.8); s.pub.cool = 13; say(s, `You bought back shares for ${usd(c)}.`); return true; }
const office = s => 400 + 400 * Math.max(0, mine(s).length - 1) + 600 * (s.cities.length - 1) + Object.values(s.team).reduce((a, p) => a + (p ? p.pay : 0), 0) + (s.pub.on ? 2500 : 0) + (s.me ? PAYS[s.me.pay] : 0) + bizRun(s) + hqRun(s);
// ---------- rivals ----------
// until week 18 the cheapest listing in your cities is left for you, so the second hotel is always there to buy
const starter = s => s.week < 18 ? s.hotels.filter(h => h.o === 'ind' && h.ask && !h.work && s.cities.includes(cityOf(h))).sort((a, b) => value(a) * a.ask - value(b) * b.ask)[0] : null;
function rivals(s) {
  for (const o of RIV) {
    const c = s.co[o]; if (c.gone) continue; if (c.cool) c.cool--;
    const hs = mine(s, o), dare = (o === 'cro' ? 1.4 : .8) * LEVEL[s.level].riv, maxL = o === 'cro' ? .68 : .55;
    if (!hs.length) { c.gone = 'closed'; say(s, `${CO[o]} has closed its doors.`); continue; }
    c.cash += hs.reduce((a, h) => a + h.last, 0) - c.debt * (s.base + .015) / 52 - 1500 - 500 * hs.length;
    const worn = hs.find(h => h.cond < (o === 'mer' ? 58 : 46) && !h.work); if (worn && c.cash > workCost(s, worn, 'refresh') + 1e5) doWork(s, worn, 'refresh');
    if (c.cash < 0) {
      if (ltv(s, o) < .75) { c.debt += 5e5; c.cash += 5e5; }
      else { const w = hs.filter(h => !h.ask && !h.work).sort((a, b) => value(a) - value(b))[0]; if (w && !hs.some(h => h.ask)) { w.ask = .92; w.cool = 0; say(s, `${CO[o]} is short of cash and will sell ${w.name} below value.`, 'deal'); } }
    } else if (c.cash > 2e6 && rnd(s) < .3) { const p = clamp(c.debt - port(s, o) * .4, 0, c.cash - 15e5); c.debt -= p; c.cash = Math.min(c.cash - p, 3e6); }
    if (rnd(s) < .02 * dare && c.cash > 4e5) { const h = hs[rnd(s) * hs.length | 0], a = Object.keys(AM).find(k => AM[k].t <= h.t && !h.am.includes(k)); if (a) doWork(s, h, 'amen', a); }
    const l = s.hotels.find(h => h.o === 'ind' && h.ask && !h.work && !h.flag && s.week - h.listed > 5 && h !== starter(s));
    if (l && rnd(s) < .05 * dare && ltv(s, o) < maxL - .1) { const p = value(l) * l.ask; if (c.cash + p * .8 > p) { c.debt += p * .8; c.cash -= p * .2; if (l.flag) { l.flag = null; } l.o = o; l.ask = 0; say(s, `${CO[o]} bought ${l.name}.`, 'rival'); } }
    // price war where you compete with them
    const near = hs.filter(h => !h.war && !h.work && mine(s).some(y => y.d === h.d && y.occ > .75));
    if (o === 'cro' && s.week > 12 && heldPct(s, o) < .25 && near.length && rnd(s) < .018 * dare) { const h = near[rnd(s) * near.length | 0]; h.war = 6; say(s, `Price war: ${h.name} slashed its rates on ${D[h.d].name} for 6 weeks.`, 'bad'); }
    if (s.week > 40 && rnd(s) < .004 * dare && ltv(s, o) < maxL - .12) {
      const spots = []; for (let d = 0; d < 9; d++) for (let i = 0; i < 5; i++) if (!s.hotels.some(h => h.d === d && h.slot === i)) spots.push([d, i]);
      if (spots.length) { const [d, i] = spots[rnd(s) * spots.length | 0], n = buildCost(s, 2, d, false); c.debt += n; c.cash += n; const h = build(s, o, d, i, 2, (o === 'mer' ? 'Meridian ' : 'Crown ') + ['Park', 'Gate', 'House', 'Row', 'Court', 'Plaza', 'Green'][s.nid % 7]); if (h) say(s, `${CO[o]} is building ${h.name} on ${D[d].name}.`, 'rival'); }
    }
  }
}
// ---------- events ----------
const pick = (s, f = () => true) => { const a = mine(s).filter(h => !shut(h) && f(h)); return a.length ? a[rnd(s) * a.length | 0] : null; };
const pay = (s, x) => { s.co.you.cash -= Math.round(x); };
const EV = [
  { t: 'Burst pipe', f: s => pick(s, h => h.cond < 70), b: h => `A pipe burst at ${h.name}. Six rooms are soaked and guests are in the lobby.`,
    c: h => [[`Fix it properly for ${usd(h.rooms * 160)}`, s => pay(s, h.rooms * 160)], ['Patch it and hope', () => { h.cond -= 9; h.rep -= 7; }]] },
  { t: 'Housekeeping wants a raise', f: s => s.week > 10 && s.wage < 1.25 && pick(s), b: () => 'Your housekeeping staff want 5% more across every hotel.',
    c: () => [['Agree to it', s => { s.wage *= 1.05; mine(s).forEach(h => h.rep += 3); }], ['Turn them down', s => mine(s).forEach(h => h.rep -= 8)]] },
  { t: 'Tour company calls', f: s => pick(s, h => h.occ < .82), b: h => `A tour company will pay upfront for a block of rooms at ${h.name}. Their groups are hard on the place.`,
    c: h => [[`Take the ${usd(h.rooms * h.rate * 1.6)}`, s => { pay(s, -h.rooms * h.rate * 1.6); h.cond -= 6; h.rep -= 3; }], ['Pass', () => { }]] },
  { t: 'A travel writer checked in', f: s => pick(s), b: h => `A travel writer is staying at ${h.name} this week. Condition is ${Math.round(h.cond)} and reputation is ${Math.round(h.rep)}.`,
    c: h => [[`Roll out the welcome for ${usd(h.rooms * 70)}`, s => { pay(s, h.rooms * 70); const g = h.cond > 60; h.rep += g ? 10 : 2; say(s, g ? `${h.name} got a glowing review.` : 'The review liked the staff, not the carpet.', g ? 'good' : ''); }], ['Treat them like anyone', s => { const g = h.cond + h.rep > 125; h.rep += g ? 6 : -6; say(s, g ? `${h.name} got a kind review.` : `${h.name} got a rough review.`, g ? 'good' : 'bad'); }]] },
  { t: 'An offer for your hotel', f: s => mine(s).length > 1 && pick(s, h => !h.work), b: h => `A private buyer will pay ${usd(value(h) * 1.18)} for ${h.name}. The bank values it at ${usd(value(h))}.`,
    c: h => [['Sell it', s => { pay(s, -value(h) * 1.18); h.o = 'ind'; release(h); h.cool = 26; meet(s, h); say(s, `You sold ${h.name}.`); }], ['Keep it', () => { }]] },
  { t: 'A big wedding', f: s => pick(s, h => h.t > 1 || h.am.includes('pool')), b: h => `A family wants all of ${h.name} for a wedding weekend. You'd have to move guests who already booked.`,
    c: h => [[`Host it for ${usd(h.rooms * h.rate * 1.3)}`, s => { pay(s, -h.rooms * h.rate * 1.3); h.rep -= 5; }], ['Honor the bookings', () => { h.rep += 3; }]] },
  { t: 'Film crew in town', f: s => pick(s, h => h.cond > 55), b: h => `A film crew wants to shoot at ${h.name}. It would be noisy, but the place would be on screen.`,
    c: h => [['Let them shoot', () => { h.cond -= 5; h.rep += 8; }], ['Say no', () => { }]] },
  { t: 'Surprise inspection', f: s => pick(s, h => h.cond < 55), b: h => `The city inspector is at ${h.name}, and the wiring is not up to code.`,
    c: h => [[`Rewire it for ${usd(h.rooms * 260)}`, s => { pay(s, h.rooms * 260); h.cond += 8; }], [`Pay the ${usd(h.rooms * 90)} fine`, s => { pay(s, h.rooms * 90); h.rep -= 4; }]] },
  { t: 'Someone is hiring your people', f: s => { const r = Object.keys(s.team).find(k => s.team[k] && s.team[k].k > 2); return r && { r }; }, b: (h, s, x) => `Meridian offered ${s.team[x.r].name}, your head of ${ROLE[x.r].n.toLowerCase()}, a bigger job.`, g: (s, x) => !!s.team[x.r],
    c: (h, s, x) => [[`Raise their pay to ${usd(s.team[x.r].pay * 1.25)} a week`, s => { s.team[x.r].pay = Math.round(s.team[x.r].pay * 1.25); }], ['Wish them well', s => { say(s, `${s.team[x.r].name} left for Meridian.`, 'bad'); s.team[x.r] = null; }]] },
  { t: 'The bank has a deal', f: s => s.co.you.debt > 6e5 && s.base < .08 && !s.fixed && { r: 1 }, b: s => 'Your banker will lower your rate by a quarter point if you pay a fee now. It lasts for the rest of the game.', g: () => true,
    c: (h, s) => { const f = Math.round(s.co.you.debt * .006); return [[`Pay the ${usd(f)} fee`, s => { pay(s, f); s.base -= .0025; s.fixed = 1; }], ['Not now', () => { }]]; } },
  { t: 'Conference needs a home', f: s => pick(s, h => h.am.includes('conf')), b: h => `A trade group wants ${h.name} for a three-day conference, and might come back every year.`,
    c: h => [[`Give them a deal, earn ${usd(h.rooms * 95)}`, s => { pay(s, -h.rooms * 95); h.rep += 5; }], [`Full price, earn ${usd(h.rooms * 170)}`, s => { if (rnd(s) < .55) { pay(s, -h.rooms * 170); say(s, 'The conference paid full price.', 'good'); } else say(s, 'The conference went somewhere cheaper.'); }]] },
  { t: 'Guests found bedbugs', f: s => s.week > 8 && pick(s, h => h.cond < 65), b: h => `Two rooms at ${h.name} have bedbugs. Nobody has posted about it yet.`,
    c: h => [[`Treat the whole floor, ${usd(h.rooms * 120)}`, s => { pay(s, h.rooms * 120); h.rep += 1; }], ['Treat two rooms quietly', s => { if (rnd(s) < .5) { h.rep -= 16; say(s, `Bedbugs at ${h.name} made the local news.`, 'bad'); } }]] }];
function evView(s) { const e = EV[s.ev.i], h = s.hotels.find(x => x.id === s.ev.h); return { who: e.p ? e.p(h, s, s.ev.x) : e.who, t: e.t, b: e.b(h, s, s.ev.x), c: e.c(h, s, s.ev.x) }; }
function resolve(s, i) { const v = evView(s), id = s.ev.h; s.ev = null; s.fresh = []; v.c[i][1](s); const fix = h => { h.rep = clamp(h.rep, 0, 100); h.cond = clamp(h.cond, 5, 100); }; s.hotels.forEach(fix); checkGoals(s); }
// ---------- goals ----------
const best = (s, f) => Math.max(0, ...mine(s).map(f));
const GO = [
  { t: 'Refresh your motel', h: 'Tired rooms are why guests stay away. Open the Starlite, then Improve.', r: 10e3, go: 'fix', p: s => best(s, h => h.cond) / 85 },
  { t: 'Earn a reputation of 65', h: 'Good condition, fair rates and enough staff all build it.', r: 10e3, go: 'run', p: s => best(s, h => h.rep) / 65 },
  { t: 'Add an amenity', h: 'Match it to the guests on your street.', r: 15e3, go: 'fix', p: s => best(s, h => h.am.length) },
  { t: 'Own two hotels', h: 'Listed hotels are easiest, but anyone will talk for the right price.', r: 25e3, go: 'deals', p: s => mine(s).length / 2 },
  { t: 'Hire a department head', h: 'One good hire helps every hotel you own.', r: 15e3, go: 'team', p: s => Object.values(s.team).some(Boolean) ? 1 : 0 },
  { t: 'Clear $15,000 in one week', h: 'After interest, payroll and head office.', r: 25e3, go: 'money', p: s => (s.led ? s.led.net : 0) / 15e3 },
  { t: 'Be worth $2M', h: 'This opens Pine Summit, the ski town.', r: 50e3, go: 'rivals', p: s => stake(s) / 2e6 },
  { t: 'Own a hotel in a second city', h: 'Seasons differ, so one city can carry another.', r: 75e3, go: 'deals', p: s => new Set(mine(s).map(cityOf)).size / 2 },
  { t: 'Launch your brand', h: 'Then other owners can pay you to fly your flag. It needs one hotel with a reputation of 70.', r: 25e3, go: 'brand', p: s => s.brand ? 1 : 0 },
  { t: 'Be worth $6M', h: 'This opens Kingsbridge, the capital.', r: 1e5, go: 'rivals', p: s => stake(s) / 6e6 },
  { t: 'Be worth $10M by the end of year 4', h: 'This is the one your uncle bet you could not do.', r: 25e4, go: 'rivals', p: s => stake(s) / GOAL },
  { t: 'Take the company public', h: 'You need $8M in net worth and four hotels.', r: 0, go: 'money', p: s => s.pub.on ? 1 : Math.min(.99, worth(s) / 8e6) },
  { t: 'Buy out a rival group', h: 'Meridian or Crownline, whole.', r: 0, go: 'rivals', p: s => RIV.some(o => s.co[o].gone === 'bought') ? 1 : 0 },
  { t: 'Be worth $50M', h: 'Your stake, not the company\'s total.', r: 0, go: 'rivals', p: s => stake(s) / 50e6 }];
function checkGoals(s) { GO.forEach((g, i) => { if (!s.done.includes(i) && g.p(s) >= 1) { s.done.push(i); s.co.you.cash += g.r; s.won1 = s.won1 || i === 10; say(s, `Goal reached: ${g.t}.${g.r ? ` You earned ${usd(g.r)}.` : ''}`, 'goal'); } }); }
const nextGoal = s => { const i = ORDER.find(i => !s.done.includes(i)); return i === undefined ? -1 : i; };
// ---------- the week ----------
const track = s => { s.nw.push([stake(s), ...RIV.map(o => s.co[o].gone ? 0 : Math.round(worth(s, o)))]); if (s.nw.length > 420) s.nw.shift(); };
function step(s) {
  if (s.over || s.ev) return; s.fresh = [];
  const c = s.co.you, before = c.cash, was = { nw: worth(s), cash: c.cash, val: port(s), fee: feeValue(s) }; economy(s); calendar(s); market(s);
  const hs = mine(s), op = hs.reduce((a, h) => a + h.last, 0), int = c.debt * rateOf(s) / 52, am = Math.min(c.debt, c.debt * .0005), hq = office(s);
  const fee = fees(s) - support(s), note = notesWeek(s), inv = interest(s); c.cash += op - int - am - hq + fee - note + inv; c.debt -= am; if (s.auto) hs.forEach(h => { if (!careMax(s, h) && h.cond < 50 && !h.work && c.cash > workCost(s, h, 'refresh') * 1.3 + 3e4) { doWork(s, h, 'refresh'); say(s, `${h.name} is being refreshed.`); } });
  s.led = { op, int, am, hq, fee, note, inv, net: Math.round(op - int - am - hq + fee - note + inv) }; s.qtr.net += s.led.net; s.qtr.rev += hs.reduce((a, h) => a + h.rev, 0);
  rivals(s); s.week++;
  if (s.pub.on) {
    const p = s.pub; p.q += s.led.net; if (p.cool) p.cool--; p.sent = clamp(p.sent + (rnd(s) - .5) * .03 + (1.1 - p.sent) * .01, .5, 1.8);
    if ((s.week - p.since) % 13 === 0) { const ok = p.q >= p.want; p.sent = clamp(p.sent + (ok ? .07 : -.11), .5, 1.8); p.faith = clamp(p.faith + (ok ? 12 : -22), 0, 100); say(s, `Quarterly profit was ${usd(p.q)}. Investors expected ${usd(p.want)}.`, ok ? 'good' : 'bad'); p.want = Math.max(5e4, p.q * .5 + p.want * .5) * 1.02; p.q = 0; if (p.faith <= 0) { if (p.own < .5) s.over = 'fired'; else say(s, 'The board wants you out, but you still hold most of the votes.', 'bad'); } }
  }
  if (s.week % 10 === 0) newPool(s);
  const r = rnd(s);
  if (r < .02) { const u = rnd(s) < .5 + (s.base - .062) * 14 - (econ(s) - 1) * 2 ? -.005 : .005, n = clamp(s.base + u, .04, .1); if (n !== s.base) { s.base = n; say(s, `Bank rates went ${u > 0 ? 'up' : 'down'} half a point.`, u > 0 ? 'bad' : 'good'); } }
  for (const h of s.hotels) if (h.o === 'ind' && h.ask && s.week - h.listed > 30) h.ask = 0;
  for (const i of s.cities) { const a = s.hotels.filter(h => h.o === 'ind' && cityOf(h) === i && !h.work && (!h.flag || s.week % 4 === 0)); if (a.length && a.filter(h => h.ask).length < 2 && rnd(s) < .1) { const h = a[rnd(s) * a.length | 0]; if (!h.ask) { h.ask = .92 + rnd(s) * .2 - (econ(s) < .93 ? .1 : 0); h.listed = s.week; h.cool = 0; say(s, `${h.name} on ${D[h.d].name} is for sale.`, 'deal'); } } }
  if (s.week >= 10 && s.week < 18 && !starter(s)) { const h = s.hotels.filter(h => h.o === 'ind' && !h.work && s.cities.includes(cityOf(h))).sort((a, b) => value(a) - value(b))[0]; if (h) { h.ask = Math.max(1, h.want); h.listed = s.week; h.cool = 0; say(s, `${h.name} on ${D[h.d].name} is for sale.`, 'deal'); } }
  deeper(s); lifeWeek(s); checkGoals(s);
  // quiet weeks make a call more likely, so there is never a long stretch with nothing to decide
  const quiet = s.quiet || 0;
  if (!s.over && !s.ev && rnd(s) < (quiet > 5 ? 1 : .07 + .03 * quiet) && s.week > 3) for (let q = 0; q < (quiet > 5 ? 40 : 6) && !s.ev; q++) { const i = rnd(s) * EV.length | 0, x = EV[i].skip ? null : EV[i].f(s); if (x && i !== s.lastEv) { s.ev = { i, h: x.id, x: x.id ? undefined : x }; s.lastEv = i; } }
  s.quiet = s.ev ? 0 : quiet + 1;
  s.late = c.cash < 0 ? s.late + 1 : 0; if (s.late) say(s, `You are overdrawn. The bank takes over in ${6 - s.late} week${s.late === 5 ? '' : 's'}.`, 'bad');
  s.led.why = { total: Math.round(worth(s) - was.nw), cash: Math.round(c.cash - was.cash), val: Math.round(port(s) - was.val), fee: Math.round(feeValue(s) - was.fee) }; s.led.why.debt = s.led.why.total - s.led.why.cash - s.led.why.val - s.led.why.fee;
  track(s);
  if (s.late >= 6 || !mine(s).length && c.cash < 1e5) { s.over = 'bust'; s.ev = null; }
  else if (s.done.includes(10) && !s.told) { s.over = 'win'; s.told = 1; }
  else if (!s.told && s.week === END + 1) { s.over = 'time'; s.told = 1; }
}
function newGame(seed, level = 'normal', scen = 'starlite') {
  const L = LEVEL[level], s = { v: 2, level, seed: seed | 0, nid: 1, week: 1, hotels: [], cities: [0], co: { you: { cash: L.cash, debt: L.debt }, mer: { cash: 12e5, debt: 0, want: 1.18 + .15 * ((seed >>> 3) % 10) / 10, cool: 0 }, cro: { cash: 8e5, debt: 0, want: 1.12 + .15 * ((seed >>> 5) % 10) / 10, cool: 0 } }, base: .06, boost: Array(9).fill(1), bw: Array(9).fill(0), feed: [], fresh: [], nw: [], me: { cash: 0, pay: 0, things: {}, port: {}, art: [], glow: 0, fame: 0, divs: 0, rec: [0, 0] }, done: [], team: { ops: null, fin: null, mkt: null, dev: null }, pool: [], pub: { on: false, own: 1, sent: 1 }, x3: 1, walt: [], econ: { k: 0, left: 58, v: 1 }, bids: [], notes: [], cal: [], qtr: { net: 0, rev: 0 }, ch: 0, late: 0, over: null, ev: null, wage: 1, auto: false, led: null };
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
  s.hotels.forEach(h => { h.val = target(h); }); const st = [44, 42]; y.mgr = true;
  for (let i = 0; i < 52; i++) { s.week = i - 51; market(s, 0); s.hotels.forEach(h => { h.cond = Math.max(h.cond, 52); }); }
  s.week = 1; y.mgr = false; [y.cond, y.rep] = st; y.rate = 52; y.occ = forecast(s, y, 52); y.last = Math.round(profitAt(s, y, 52)); y.hist = Array(8).fill(y.last);
  s.hotels.forEach(h => { h.val = target(h); });
  s.co.mer.debt = Math.round(port(s, 'mer') * .52); s.co.cro.debt = Math.round(port(s, 'cro') * .6); lifeStart(s);
  ced.ask = 1.02; ced.listed = 6; newPool(s); s.fresh = []; s.feed = [];
  setup(s, scen);
  for (const h of mine(s)) { h.occ = forecast(s, h, h.rate); h.nights = h.occ * full(h); h.rev = h.nights * (h.rate + extra(h)); h.last = Math.round(profitAt(s, h, h.rate)); } // so the first ledger adds up
  track(s); return s;
}
// games saved by the first version keep their hotels, money and week
function migrate(o) {
  if (!o) return null; if (o.v === 2) return hydrate(o); if (o.v !== 1) return null;
  const s = newGame(o.seed); s.week = o.week; s.base = o.base; s.wage = o.wage || 1; s.hotels = s.hotels.filter(h => h.d > 2);
  for (const h of o.hotels) { const n = { am: [], war: 0, rev: 0, ...h, id: s.nid++ }; if (n.work) n.work = { ...n.work }; n.val = 1; n.val = target(n); if (n.work && n.work.k === 'build') n.val = n.work.paid * .85; if (n.ask) n.listed = s.week; s.hotels.push(n); }
  s.co.you = { cash: o.co.you.cash, debt: o.co.you.debt }; hydrate(s); s.over = o.over === 'bust' ? 'bust' : null; s.told = o.week > END || o.won ? 1 : 0; s.nw = []; s.feed = []; s.fresh = []; checkGoals(s); say(s, 'Your saved game moved to the new version.'); track(s); return s;
}
