// Room to Grow: what guests think, by category, a manager's pay, and the bill for each hotel's week. Rules only, no drawing.
// Nothing here changes how a game plays out, except a pay cut, which only the player can choose.
const TREND = 26;
// h.past: revenue and profit for the last weeks, closed ones too. Older saves only know profit
// It starts with a hotel's first weekly bill, never when a game is loaded, so saving and loading changes nothing. pastNow is for looking before then
const newPast = h => ({ r: (h.hist || []).slice(-TREND).map(() => null), p: (h.hist || []).slice(-TREND) });
const pastNow = h => h.past || newPast(h);
const voiceStart = s => { };
// h.bill: where last week's money came from and went, line by line. h.bill0 is the week before. The lines add up to h.last exactly: building takes the cents
const BILLIN = ['rooms', 'con', 'bars', 'app', 'sold'], BILLOUT = ['staff', 'building', 'supplies', 'amen', 'extras', 'ads', 'mgr', 'ben', 'town'];
// extras.js puts a price on the garage in place of its old income, so both parts of that belong with the extras. Works with or without extras.js
const menu_ = h => typeof extraMenu === 'function' && h.xt ? extraMenu(h) : [], garage = h => h.am.includes('park') && menu_(h).some(x => x[0] === 'park') ? AM.park.inc * amUp(h, 'park') * T[h.t].m : 0;
function billWeek(s, h, free, q, n, cs) {
  h.past = h.past || newPast(h); // before this week is added to h.hist
  const r = Math.round, b = { w: s.week, nights: r(n), free: r(free), rooms: r(free * roomRate(s, h, rt(s, h), free)), con: r(q ? q * h.con.rate : 0), bars: r(n * (extra(h) + crewFood(h) - garage(h) + sigBar(s, h)) + sigLocal(s, h)), app: r(n * appNight(s)), sold: r(n * (extraNight(s, h) + garage(h))) };
  for (const k of BILLOUT) b[k] = r(cs[k] || 0); b.building += BILLIN.reduce((a, k) => a + b[k], 0) - BILLOUT.reduce((a, k) => a + b[k], 0) - h.last;
  b.at = { rate: b.free ? b.rooms / b.free : 0, ask: h.rate, occ: h.occ, full: full(h), staff: h.staff, wage: s.wage, sea: season(h.d, s.week), ev: s.boost[h.d], eco: econ(s) ** (D[h.d].eco || 1), rep: r(h.rep), size: h.rooms, am: h.am.length, gm: h.gm ? h.gm.pay : 0, crew: crewPay(h), ads: h.ads, laws: townLaws(s, cityOf(h)).map(l => l.k), code: codeBill(s, h, n), shut: !shut(h) ? 0 : h.work.k === 'shut' ? 2 : 1 };
  h.bill0 = lastBill(s, h); h.bill = b;
}
const income = b => BILLIN.reduce((a, k) => a + (b[k] || 0), 0), outgo = b => BILLOUT.reduce((a, k) => a + (b[k] || 0), 0);
function voiceWeek(s) { for (const h of mine(s)) { const b = h.bill, p = h.past = h.past || newPast(h); if (!b || b.w !== s.week) continue; p.r.push(income(b)); p.p.push(h.last); while (p.r.length > TREND) p.r.shift(); while (p.p.length > TREND) p.p.shift(); } }
// last week's bill, or null when this hotel was not yours then
const lastBill = (s, h) => h.bill && h.bill.w > 0 && h.bill.w === s.week - 1 ? h.bill : null; // week 0 is the year the city warms up in, before anybody plays
// A read-only snapshot of what the Run screen forecasts, compared with the bill actually booked.
// Keep it separate from economic rules: no dice, no charges, and no changes to any hotel's bill.
function weekForecast(s) {
  const planned = s.boost; s.boost = streetNow(s);
  const bySt = new Map(), baseOcc = new Map();
  for (const h of s.hotels) {
    if (shut(h)) continue;
    let a = bySt.get(h.d); if (!a) { a = []; bySt.set(h.d, a); }
    a.push(h);
  }
  const rows = [];
  for (const h of mine(s)) {
    let occ = 0;
    if (!shut(h)) {
      const hs = bySt.get(h.d);
      if (!hs.pre) {
        const dem = D[h.d].dem * (1 + s.week * .0006) * season(h.d, s.week) * s.boost[h.d] * econ(s) ** (D[h.d].eco || 1) * (s.pull ? s.pull[h.d] : 1) * empDem(s, h.d) * townDem(s, Math.floor(h.d / 3)) * hoodDem(s, h.d) * yoursDem(s, h.d);
        const caps = hs.map(cap), w = hs.map(x => weight(s, x, rt(s, x)));
        hs.pre = { hs, dem, caps, w, idx: -1 };
        for (const [x, n] of alloc(s, h.d, 1, null, hs.pre)) {
          const f = full(x); baseOcc.set(x.id, f ? (n + conN(x)) / f : 0);
        }
      }
      if (h.surge && s.boost[h.d] > 1) {
        hs.pre.idx = hs.indexOf(h);
        occ = forecast(s, h, h.rate, hs.pre);
        hs.pre.idx = -1;
      } else {
        occ = baseOcc.get(h.id) || 0;
      }
    }
    const n = occ * full(h), q = conN(h), free = n - q, rate = roomRate(s, h, h.rate, free), cost = sum(costs(s, h, n));
    const rev = free * rate + (q ? q * h.con.rate : 0) + n * perNight(s, h) + sigLocal(s, h);
    rows.push({ id: h.id, occ, n, rate: free > 0 ? rate : 0, ev: s.boost[h.d], rev, cost, profit: rev - cost });
  }
  s.boost = planned; return rows;
}
function weekComparison(s, expected) {
  const byId = new Map(); for (const h of s.hotels) byId.set(h.id, h);
  const rows = [];
  for (const p of expected) {
    const h = byId.get(p.id), b = h && h.bill;
    if (!b || b.w !== s.week) continue;
    const a = b.at, rev = income(b), cost = outgo(b);
    rows.push({ ...p, actual: { occ: a.occ, n: b.nights, rate: a.rate, ev: a.ev, rev, cost, profit: rev - cost } });
  }
  const total = (where, k) => rows.reduce((n, r) => n + (where ? r.actual[k] : r[k]), 0);
  return { w: s.week, forecast: total(false, 'profit'), actual: total(true, 'profit'), revenueChange: total(true, 'rev') - total(false, 'rev'), costChange: total(false, 'cost') - total(true, 'cost'), rows: rows.sort((a, b) => Math.abs(b.actual.profit - b.profit) - Math.abs(a.actual.profit - a.profit)) };
}
function weekCompareStart(s) {
  if (!s.led) return;
  const o = s.led.compare, good = (a, ks) => a && ks.every(k => Number.isFinite(a[k]));
  const fields = ['occ', 'n', 'rate', 'ev', 'rev', 'cost', 'profit'];
  if (!good(o, ['w', 'forecast', 'actual', 'revenueChange', 'costChange']) || o.w !== s.week - 1 || !Array.isArray(o.rows) || o.rows.length > s.hotels.length || !o.rows.every(r => good(r, ['id', ...fields]) && good(r.actual, fields))) s.led.compare = null;
}
// this hotel's part of last week's loan payments, by its share of what your hotels are worth
function loanPart(s, h) { const all = mine(s).reduce((a, x) => a + value(x), 0), k = all > 0 ? value(h) / all : 0, l = s.led || {}; return { k, int: Math.round((l.int || 0) * k), am: Math.round((l.am || 0) * k), wait: !!l.wait }; }
// ---------- why a line is what it is: sentences for one line of the bill, and what moved it since the week before ----------
function because(s, h, k) {
  const b = h.bill, o = h.bill0, a = b.at, z = o && o.at, t = T[h.t], out = [], moved = [], up = (x, y) => x > y ? 'up' : 'down', pct = x => Math.round(x * 100) + '%', dol = x => '$' + Math.round(x).toLocaleString('en-US'), more = x => `${usd(Math.abs(x))} ${x > 0 ? 'more' : 'less'}`, off = x => Math.round(Math.abs(x - 1) * 100);
  if (a.shut) out.push(a.shut === 2 ? 'The inspector had shut the hotel.' : 'The hotel was closed for building work.');
  if (k === 'rooms' && !a.shut) {
    out.push(`${b.free} nights sold at ${dol(a.rate)} on average. ${pct(a.occ)} of the rooms were full.`);
    if (off(a.sea)) out.push(`The season brings ${off(a.sea)}% ${a.sea > 1 ? 'more' : 'fewer'} guests to this street than an average week.`);
    const e = s.cal.find(e => e.d === h.d && e.w <= b.w && b.w < e.w + e.len); if (e) out.push(`${e.n} brought ${off(e.up)}% ${e.up > 1 ? 'more' : 'fewer'} guests.`);
    if (off(a.eco)) out.push(`The economy brings ${off(a.eco)}% ${a.eco > 1 ? 'more' : 'fewer'} guests here.`);
    if (o && !z.shut) { const price = (a.rate - z.rate) * o.free, vol = (b.free - o.free) * a.rate; if (Math.abs(price) >= 1) moved.push(`Rate ${up(a.rate, z.rate)} from ${dol(z.rate)} to ${dol(a.rate)}: ${more(price)}.`); if (Math.abs(vol) >= 1) moved.push(`${Math.abs(b.free - o.free)} ${b.free > o.free ? 'more' : 'fewer'} nights sold: ${more(vol)}.`); if (a.rep !== z.rep) moved.push(`Reputation went from ${z.rep} to ${a.rep}.`); if (off(a.ev / z.ev)) moved.push(a.ev === 1 ? 'An event on this street ended.' : 'An event on this street changed how many guests came.'); }
  }
  if (k === 'con' && h.con) out.push(`${h.con.n} has ${h.con.rooms} rooms at $${h.con.rate} a night.`);
  if (k === 'bars') { const l = h.am.filter(k => AM[k].inc && !(k === 'park' && garage(h))).map(k => `${AM[k].n} ${usd(AM[k].inc * amUp(h, k) * t.m * b.nights)}`); if (l.length) out.push(l.join(', ') + '.'); if (crewFood(h)) out.push(`The head chef adds ${usd(crewFood(h) * b.nights)}.`); if (sigBar(s, h)) out.push(`Your house drink adds about ${usd(sigBar(s, h) * b.nights)}.`); if (sigLocal(s, h)) out.push(`People from the street spend about ${usd(sigLocal(s, h))} on your breakfast dish.`); }
  if (k === 'app') out.push(`Your booking app earns about ${dol(b.nights ? b.app / b.nights : 0)} for each night sold.`);
  if (k === 'sold') out.push(`Guests spent ${dol(b.nights ? b.sold / b.nights : 0)} a night on extras.`, ...menu_(h).filter(x => x[1]).map(([k, i]) => `${EXTRA[k].n} at $${extraPrice(h, k, i)}: ${usd(b.nights * extraTake(h, k, i) * extraPrice(h, k, i))}.`));
  if (['bars', 'app', 'sold'].includes(k) && o && b.nights !== o.nights) moved.push(`${Math.abs(b.nights - o.nights)} ${b.nights > o.nights ? 'more' : 'fewer'} nights sold.`);
  if (k === 'staff') {
    out.push(`${STAFF[a.staff].n} staffing for ${a.size} rooms.`); if (off(a.wage)) out.push(`Wages are ${off(a.wage)}% ${a.wage > 1 ? 'above' : 'below'} where you started, after raises across the company.`);
    if (h.gm) out.push(`${h.gm.name} saves ${Math.round(h.gm.k + (has(h, 'thrifty') ? 5 : 0))}% of it.`); if (hrSize(s) || skill(s, 'ops')) out.push(`Your head office saves ${Math.round(2 * hrSize(s) + 2 * skill(s, 'ops'))}% of it.`); if (empStaff(s) < 1) out.push('Running every hotel the same way saves 4% of it.');
    if (z) { if (a.staff !== z.staff) moved.push(`You went from ${STAFF[z.staff].n.toLowerCase()} to ${STAFF[a.staff].n.toLowerCase()} staffing.`); if (a.wage !== z.wage) moved.push('A raise across the company changed it.'); }
  }
  if (k === 'building') out.push(`Power, repairs, insurance and land for ${a.size} rooms on ${D[h.d].name}. It is the same with full rooms or empty ones.`, ...h.more ? ['Rooms you added share the lobby, so they cost less.'] : []);
  if (k === 'supplies') { out.push(`${b.nights} nights at ${dol(b.nights ? b.supplies / b.nights : 0)} each for linen, soap and cleaning.`); if (sigNight(s, h)) out.push(`Materials for your signatures are about $${sigNight(s, h).toFixed(2)} of that.`); if (washOff(s, h) || firmX(s, 'linen')) out.push('Your laundry or linen company makes it cheaper.'); if (crewSupply(h) < 1) out.push(`Your head housekeeper saves ${((1 - crewSupply(h)) * 100).toFixed(1)}% of it.`); if (o && b.nights !== o.nights) moved.push(`${Math.abs(b.nights - o.nights)} ${b.nights > o.nights ? 'more' : 'fewer'} nights to clean up after.`); }
  if (k === 'amen') { out.push(h.am.map(k => `${AM[k].n} ${usd(AM[k].w * amUp(h, k) * h.rooms)}`).join(', ') + ', before anything that changes the cost.'); const x = townX(s, cityOf(h), 'amen'); if (x !== 1) out.push(`A city law makes it cost ${off(x)}% ${x > 1 ? 'more' : 'less'}.`); if (farmOff(s, h)) out.push(`Your farm and bakery take ${pct(farmOff(s, h))} off.`); }
  if (k === 'extras') out.push('What it costs to provide the extras, free ones too.');
  if (k === 'ads') { if (ADS[a.ads].c) out.push(`${ADS[a.ads].n} advertising, ${usd(ADS[a.ads].c)}.`); if (b.ads - ADS[a.ads].c > 0) out.push(`Campaigns for this hotel, ${usd(b.ads - ADS[a.ads].c)}.`); }
  if (k === 'mgr') { out.push(a.gm ? `The manager was paid ${usd(a.gm)}.` : b.mgr > a.crew ? `The agency that sets your rate charges ${usd(AGENCY * priceNow)}.` : 'Nobody manages this hotel for you.'); if (a.crew) out.push(`Team leads were paid ${usd(a.crew)}.`); if (z && z.gm !== a.gm) moved.push(z.gm && a.gm ? `The manager's pay went ${up(a.gm, z.gm)}.` : a.gm ? 'You hired a manager.' : 'The manager left.'); if (z && z.crew !== a.crew) moved.push(`Pay for team leads went ${up(a.crew, z.crew)}.`); }
  if (k === 'ben') { const on = bens(s); out.push(on.length ? `${on.map(k => `${BEN[k].n} ${usd(benPart(s, h, k))}`).join(', ')} at today's amounts. They are set under People at your office.` : 'You have ended the benefits since.'); if (on.includes('share')) out.push('Profit sharing follows the profit of the week before.'); if (b.ben > 0 && !(o && o.ben > 0)) moved.push('Benefits started, so this line is new.'); }
  if (k === 'town') for (const l of a.laws) if (BYLAW[l].tax || BYLAW[l].fee) out.push(`${BYLAW[l].n}: ${BYLAW[l].tax ? `${pct(BYLAW[l].tax)} of what guests pay for rooms` : `$${BYLAW[l].fee} for each room`}.`);
  if (k === 'town') for (const l in a.code) out.push(`Following the ${CODE[l].n.toLowerCase()} law: ${usd(a.code[l])}.`);
  if (z && !a.shut !== !z.shut) moved.push(a.shut ? a.shut === 2 ? 'The inspector shut the hotel.' : 'The hotel closed for building work.' : 'The hotel opened again.');
  if (z && ['staff', 'building', 'amen'].includes(k)) { if (a.size !== z.size) moved.push(`The hotel went from ${z.size} to ${a.size} rooms.`); if (k === 'amen' && a.am !== z.am) moved.push('You added an amenity.'); }
  const d = o ? b[k] - (o[k] || 0) : 0; if (o && !moved.length) moved.push(Math.abs(d) < 1 ? 'The same as the week before.' : k === 'con' ? 'The contract changed.' : 'Small changes in what things cost.');
  return { out, moved };
}
// ---------- how the guests in a city are split ----------
function cityPart(s, c) { const hs = inCity(s, c), n = s.week > 1 ? hs.reduce((a, h) => a + (h.nights || 0), 0) : 0, r = roomsOf(hs), o = [...new Set(hs.map(h => h.o))]; return o.map(o => { const x = hs.filter(h => h.o === o); return { o, rooms: r ? roomsOf(x) / r : 0, guests: n ? x.reduce((a, h) => a + (h.nights || 0), 0) / n : 0, hotels: x.length }; }).sort((a, b) => b.guests - a.guests); }
// ---------- what guests rate: a reading of what already moves reputation, never a second effect ----------
const CATS = { clean: 'Cleanliness', serve: 'Service', worth: 'Value', comfy: 'Comfort' };
const SAYS = { worn: 'clean', fresh: 'clean', house: 'clean', thin: 'serve', warm: 'serve', desk: 'serve', dear: 'worth', cheap: 'worth', work: 'comfy', chef: 'comfy' };
const VOTE = {
  clean: (s, h) => h.cond + doing(h, 'house') * 1.5 - (h.work ? 10 : 0),
  serve: (s, h) => STAFF[h.staff].s * 1.6 + 6 + benRep(s) * 2 + doing(h, 'desk') * 2 + (h.gm ? h.gm.k * 1.8 + (has(h, 'warm') ? 6 : 0) : 0) - (h.occ > .93 && !h.staff ? 15 : 0),
  worth: (s, h) => (clamp(fair(h) / rt(s, h), .5, 1.35) - .5) / .85 * 100 + extraRep(h) * 2,
  comfy: (s, h) => h.cond * .5 + Math.min(4, h.am.length) * 7 + fresh(s, h) * 17 + doing(h, 'chef') * 1.5 + roomRep(h) * 2 - (h.work ? 12 : 0) };
const vote = (s, h, k) => +(1 + clamp(VOTE[k](s, h), 0, 100) / 25).toFixed(1), votes = (s, h) => Object.keys(CATS).map(k => ({ k, n: CATS[k], x: vote(s, h, k) }));
// what would lift one category most, with the stars it would then get. Tried on a copy, so nothing changes
function lifts(s, h, k) {
  const person = (r, k) => ({ crew: { ...h.crew, [r]: { r, k, mood: 60, pay: 0 } } }), can = Object.keys(AM).find(k => AM[k].t <= h.t && !h.am.includes(k)), a = [];
  if (['clean', 'comfy'].includes(k) && h.cond < 88 && !(h.work && h.work.k === 'refresh')) a.push(['Refresh the rooms', 'fix', { cond: 94, work: null }]); if (k === 'clean' && !leadOf(h, 'house')) a.push(['Fill the head housekeeper post', '', person('house', 4)]);
  if (k === 'serve') { if (h.staff < 2) a.push([`Go to ${STAFF[h.staff + 1].n.toLowerCase()} staffing`, '', { staff: h.staff + 1 }]); if (!h.gm) a.push(['Hire a manager', '', { gm: { k: 4, t: '' } }]); if (!leadOf(h, 'desk')) a.push(['Fill the front desk post', '', person('desk', 4)]); }
  if (k === 'worth') a.push(['Bring the rate down 10%', 'run', { rate: h.rate * .9 }]); if (k === 'comfy') { if (!fresh(s, h)) a.push(['Choose an interior', 'fix', { deco: { k: 'sea', w: s.week } }]); if (can && h.am.length < T[h.t].am) a.push(['Add an amenity', 'fix', { am: [...h.am, can] }]); }
  const now = vote(s, h, k); return a.map(([n, go, x]) => ({ n, go, x: vote(s, { ...h, ...x }, k) })).filter(q => q.x > now).sort((a, b) => b.x - a.x).slice(0, 2);
}
// which category a written review is about, or '' when it is about nothing much. Amenities count as comfort
function aboutOf(t) { for (const k in RV) if (k !== 'meh' && RV[k].some(x => { const [a, b] = x.split('@'); return b === undefined ? a === t : t.startsWith(a) && t.endsWith(b); })) return SAYS[k] || 'comfy'; return ''; }
// ---------- a manager's pay ----------
// where a manager's mood is heading at this pay. The same sum as in gmWeek
const payAim = (s, h, pay = h.gm.pay) => clamp(55 + (pay / fairPay(h.gm.k) - 1) * 90 + (h.last > 0 ? 8 : -12) + STAFFMOOD[h.staff] + staffCare(s) - (h.work ? 4 : 0), 0, 100);
const PAYCUT = { mood: 16, wait: 13, floor: .7 }, lessPay = g => Math.round(g.pay * .9 / 10) * 10, morePay = g => Math.round(g.pay * 1.1 / 10) * 10; // a cut hurts more than a raise pleases, so going back and forth never pays
const cutWhy = (s, h) => { const g = h.gm; return !g ? 'Nobody to pay.' : g.cut && s.week - g.cut < PAYCUT.wait ? 'wait' : lessPay(g) < fairPay(g.k) * PAYCUT.floor ? 'floor' : ''; };
function cutGm(s, h) { if (h.o !== 'you' || cutWhy(s, h)) return false; const g = h.gm; g.pay = lessPay(g); g.mood = Math.max(0, g.mood - PAYCUT.mood); g.cut = s.week; return true; }
// what the manager does here, in numbers from the rules. net: a week, against nobody in the job, once guests have noticed, after pay
function gmDoes(s, h) {
  const g = h.gm, rep = (g.k - 1) * 1.1 + (g.t === 'warm' ? 4 : 0), n = h.nights || 0, keep = { gm: h.gm, rep: h.rep }, own = costs(s, h, n).staff, best = () => yearly(s, () => bestRate(s, h)), was = best();
  h.gm = null; const bare = costs(s, h, n).staff; h.rep = clamp(keep.rep - rep, 0, 100); const now = best(), set = h.mgr ? AGENCY * priceNow : 0; Object.assign(h, keep); return { rep, staff: Math.round(bare - own), pull: g.k * .005 + (g.t === 'social' ? .04 : 0), net: shut(h) ? 0 : Math.round(was - now - set) };
}
