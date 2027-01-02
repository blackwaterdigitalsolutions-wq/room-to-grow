// Room to Grow: the rest of the hands-on work, handed to executives (#274). Rules only, no drawing.
// hq.js has the first three jobs of each executive. These are the ones that still landed on a player who had hired everybody.
// Every job keeps to the same limits: what they may spend in a year, the cash they must leave, and the size of a single decision. What does not fit comes to the player, as before.
// What stays with the player on purpose is listed at the top of handover.js.
const DUTY = {
  coo: { calls: ['Everyday calls', 'Burst pipes, inspectors, school trips and questions from your people.'], level: ['Staffing levels', 'Sets each hotel to what earns the most, and never cuts to lean.'], side: ['Farm, laundry and app', 'Runs the farm store, fixes the app and stops outside washing when your own hotels wait.'] },
  cfo: { cover: ['Insurance and lawsuits', 'Buys cover where you have none, and settles when somebody sues.'] },
  cmo: { promo: ['Marketing', 'Runs the campaigns that earn more than they cost, and stops the others.'], desk: ['Event offers', 'Takes the weddings and conferences that pay, and turns down the rest.'], regs: ['Regulars', 'Leaves them an upgrade before they come back.'] },
  cto: { extra: ['Prices for extras', 'Breakfast, parking, passes and the rest, wherever you have no company price.'], beds: ['Room types', 'Rebuilds a floor when it pays for itself within three years.'] },
  chro: { heads: ['Department heads', 'Fills an empty department when the person would pay for themselves.'], school: ['Academy places', 'Once you open the academy. Picks who goes, and moves them up. New executives stay your choice.'] } };
for (const r in DUTY) for (const j in DUTY[r]) EXEC[r].jobs[j] = DUTY[r][j];
const DUTYPAY = 156, SETTLED = 12; // weeks a job may take to pay for itself, and weeks a campaign runs before anyone judges it
const turnOf = (s, w = s.week) => { const hs = mine(s); return hs[w % Math.max(1, hs.length)]; }, half = s => s.week >> 1; // one hotel gets a proper look each week. Prices and room types take turns, so a week stays quick to work out
const canWork = h => !!h && !shut(h) && !h.work;
// ---------- calls that somebody else can answer ----------
// title: who takes it, which of their jobs it belongs to, which answer they give, and the line in their log. The answer is a sound one, never a peek at the dice
const CALLS = {
  'Burst pipe': ['coo', 'calls', () => 0, h => `had a burst pipe fixed at ${h.name}`],
  'Tour company calls': ['coo', 'calls', () => 1, h => `turned down a tour company at ${h.name}`], // the wear costs more than they pay
  'A travel writer checked in': ['coo', 'calls', () => 0, h => `looked after a travel writer at ${h.name}`],
  'Film crew in town': ['coo', 'calls', h => h.rep < 88 && h.cond > 60 ? 0 : 1, h => `answered a film crew at ${h.name}`],
  'Surprise inspection': ['coo', 'calls', () => 0, h => `had the wiring done for the inspector at ${h.name}`],
  'Guests found bedbugs': ['coo', 'calls', () => 0, h => `had a whole floor treated at ${h.name}`],
  'A manager with a problem': ['coo', 'calls', () => 0, h => `found extra help for ${h.name}`],
  'The manager has an idea': ['coo', 'calls', () => 0, h => `let the manager try a new check-in at ${h.name}`],
  'A school trip': ['coo', 'calls', () => 2, h => `took in a school trip for free at ${h.name}`],
  'A regular has a birthday': ['coo', 'calls', () => 0, h => `threw a birthday party at ${h.name}`],
  'The power is out': ['coo', 'calls', () => 0, h => `rented a generator for ${h.name}`],
  'A new sofa supplier': ['coo', 'calls', () => 0, h => `bought lobby furniture for ${h.name}`],
  [CHAT.desk]: ['coo', 'calls', h => lead_(h, 'desk').k >= 6 ? 2 : 0, h => `sorted out two couples and one suite at ${h.name}`],
  [CHAT.house]: ['coo', 'calls', () => 0, h => `returned an envelope to a guest of ${h.name}`],
  [CHAT.chef]: ['coo', 'calls', h => lead_(h, 'chef').k >= 5 ? 0 : 1, h => `answered the chef at ${h.name}`],
  'Someone wants to hire your people': ['chro', 'glad', () => 0, (h, s, x) => `kept ${lead_(h, x.r).name} when a rival called`],
  'Someone is hiring your people': ['chro', 'glad', () => 0, (h, s, x) => `kept ${s.team[x.r].name} when a rival called`],
  'The bank has a deal': ['cfo', 'lock', () => 0, () => 'paid the bank for a lower rate'],
  'Somebody is suing you': ['cfo', 'cover', () => 0, h => `settled a lawsuit at ${h.name}`] };
// what an answer takes out of the company, tried on a copy
// size: how big the decision is, whichever way the money goes. A purchase counts with its loan
function callTry(s, i) { const t = JSON.parse(JSON.stringify(s)); resolve(t, i); const c = t.co.you.cash - s.co.you.cash, d = t.co.you.debt - s.co.you.debt; return { cost: Math.max(0, Math.round(-c)), size: Math.round(Math.max(Math.abs(c), Math.abs(c - d))) }; }
const callCost = (s, i) => callTry(s, i).cost;
function execTakes(s) {
  const e = s.ev, c = e && !s.over && CALLS[EV[e.i].t]; if (!c) return false; const [r, j, pick_, say_] = c, x = s.hq && s.hq.exec[r]; if (!x || !x.on[j]) return false;
  const h = s.hotels.find(q => q.id === e.h); if (e.h != null && (!h || h.o !== 'you' && h.o !== EV[e.i].who) /* yours, or the caller's own */ || j === 'glad' && !(h ? leadOf(h, e.x.r) : s.team[e.x.r])) return false;
  const i = pick_(h, s, e.x), { cost, size } = callTry(s, i); if (cost && !may(s, x, cost) || Math.max(size, c[4] ? c[4](s, e.x) : 0) > soloMax(s, x)) return false;
  const t = say_(h, s, e.x), news = s.fresh; resolve(s, i); s.fresh = [...news, ...s.fresh]; spend(s, x, cost); note_(s, x, t, cost); s.hq.sum -= cost; say(s, `${s.hq.now.pop()}.`, '', cost ? 1 : 0); return true;
}
// Large groups delegate routine local incidents to their own hotel manager.
const LOCAL_CALLS = new Set(['Burst pipe', 'Guests found bedbugs', 'A school trip', 'The power is out', 'A new sofa supplier', 'A manager with a problem', 'The manager has an idea', 'A regular has a birthday']);
function managerTakes(s) {
  const e = s.ev, h = e && s.hotels.find(x => x.id === e.h), t = e && EV[e.i].t;
  if (!h || h.o !== 'you' || !h.gm || s.week < 260 || mine(s).length < 20 || !LOCAL_CALLS.has(t)) return false;
  const i = CALLS[t][2](h, s, e.x), cost = callCost(s, i);
  if (evOverdraw(s, i) || cost > s.co.you.cash || cost > Math.max(0, operatingNet(s)) * .1) return false;
  const news = s.fresh, line = CALLS[t][3](h, s, e.x); resolve(s, i); s.fresh = [...news, ...s.fresh]; say(s, `${h.gm.name} ${line}.`); return true;
}
// ---------- the weekly jobs ----------
const DO = {
  coo: {
    level(s, x) { const h = turnOf(s); if (!canWork(h)) return; const v = staffView(s, h), b = v[1].profit >= v[2].profit ? 1 : 2; if (b === h.staff || v[b].profit < v[h.staff].profit + 100) return; h.staff = b; note_(s, x, `moved ${h.name} to ${STAFF[b].n.toLowerCase()} staffing`); },
    side(s, x) {
      const f = cfg(s, 'farm'), l = cfg(s, 'laundry'), a = cfg(s, 'app');
      if (f && !f.boss && s.week % 4 === 0) { // once a month, so food sales do not fill the log. A farm manager runs it alone. Seed is paid at the harvest, so it is held against the limit here
        const had = f.next, seed = SEED * priceNow * f.lv; farmRun(s, c => may(s, x, c), (t, c) => { if (c) spend(s, x, c); note_(s, x, t, c); });
        if (f.next !== had) { if (may(s, x, seed)) { spend(s, x, seed); note_(s, x, `planned ${CROP[f.next].n.toLowerCase()} for the ${SEASON[(quarterOf(s.week) + 1) % 4]}`, seed); } else f.next = had; }
      }
      if (a && a.down) { const c = fixCost(s); if (may(s, x, c) && fixGain(s) * a.down > c && fixApp(s)) { spend(s, x, c); note_(s, x, 'had the booking app fixed', c); } }
      if (a && CREW[a.crew].risk && optGain(s, 'app', 'crew', 1) > 0 && setVenture(s, 'app', 'crew', 1)) note_(s, x, 'gave the booking app a full crew');
      if (l && l.out && l.tight && setVenture(s, 'laundry', 'out', 0)) note_(s, x, 'stopped washing for other hotels');
    } },
  cfo: {
    debt(s, x) { const l = s.cl; if (!l || !(l.used > 0) || !canPayExtraDebt(s)) return; const p = Math.floor(Math.min(l.used, spare(s) * .5)); if ((p >= 1e4 || p === Math.floor(l.used)) && payCredit(s, p)) note_(s, x, 'paid down the credit line', p); },
    // the more cash there is to take a hit, the more of it the company carries itself
    cover(s, x) { if (!OPEN.cover(s) || spare(s) <= 0) return; const k = coverKinds(s).find(k => !coverOf(s, k)), l = s.co.you.cash > port(s) * .05 ? 3 : 2; if (k && setCover(s, k, l)) note_(s, x, `bought cover for ${COVER[k].n.toLowerCase()}`); } },
  cmo: {
    promo(s, x) { const h = turnOf(s); if (canWork(h)) tuneAds(s, x, h, PROMO); if (s.week % 4 === 0) tuneAds(s, x, null, REACHOUT); },
    desk(s, x) {
      for (const o of [...s.desk.offers]) { const h = s.hotels.find(h => h.id === o.h); if (!h || h.o !== 'you' || shut(h) || h.gm && h.evAuto) continue; const q = deskQuote(s, h, o); if (q.net > 0 && q.repHit >= -2) { if (acceptEvent(s, o.id)) note_(s, x, `booked ${o.who} at ${h.name}`); } else declineEvent(s, o.id); }
    },
    regs(s, x) {
      for (const m of s.regs.met) {
        const c = regById(m.id); if (m.st === 'won' && !m.perkOn) { if (acceptRegPerk(s, m.id)) note_(s, x, `thanked ${c.n} for staying loyal`); continue; }
        if (m.st !== 'here' || m.comp || m.at - s.week > 2) continue; const h = regPickHotel(s, c); if (!h) continue; const p = regCompCost(c, h); if (may(s, x, p) && compRegular(s, m.id)) { spend(s, x, p); note_(s, x, `left an upgrade for ${c.n}`, p); }
      }
    },
    // the extra brands: a hotel joins one it fits with room to spare, and leaves when it no longer does
    brand(s, x) {
      if (!s.brand) return; const h = turnOf(s); if (!canWork(h)) return; if (h.brandK) { if (!hotelFitsBrand(h, h.brandK)) { setHotelBrand(s, h, 'main'); note_(s, x, `moved ${h.name} back to ${s.brand.n}`); } return; }
      const b = activeBrands(s).filter(b => b.fit({ ...h, cond: h.cond - 10 })).map(b => ({ b, g: brandGain(s, h, b.k) })).sort((p, q) => q.g - p.g)[0]; if (b && b.g > 50 && setHotelBrand(s, h, b.b.k)) note_(s, x, `moved ${h.name} to ${b.b.n}`);
    } },
  cto: {
    extra(s, x) {
      const h = turnOf(s, half(s)); if (s.week % 2 || !canWork(h)) return; const v = extrasView(s, h).list.filter(e => stdOn(s, e.k) === undefined);
      const b = v.flatMap(e => [...e.steps, ...e.off ? [e.off] : []].map(o => ({ e, o }))).sort((p, q) => q.o.gain - p.o.gain)[0]; if (b && b.o.gain > 100 && setExtra(s, h, b.e.k, b.o.i)) { note_(s, x, `${b.o.i < 0 ? 'took a price off the list' : 'changed the price list'} at ${h.name}: ${b.e.n.toLowerCase()}`); return; }
      const u = v.find(e => e.need === 'setup' && e.would > 100 && e.would * DUTYPAY > e.setup); if (u && may(s, x, u.setup) && setupExtra(s, h, u.k)) { spend(s, x, u.setup); note_(s, x, `put in ${u.n.toLowerCase()} at ${h.name}`, u.setup); }
    },
    beds(s, x) { // floors of standard rooms only. A floor the player chose stays as it is
      const h = turnOf(s, half(s)); if (s.week % 2 === 0 || !canWork(h) || h.cond < 55) return; const n = floorSize(h, 'king'); let base; const o = BEDKEYS.filter(k => k !== 'king' && !floorWhy(s, h, k, 'king')).map(k => ({ k, c: kindCost(s, h, k, n) })).filter(o => may(s, x, o.c)).map(o => ({ ...o, g: floorGain(s, h, o.k, 'king', base ||= roomBase(s, h)).x })).filter(o => o.g > 0 && o.c / o.g < DUTYPAY).sort((p, q) => p.c / p.g - q.c / q.g)[0];
      if (o && redoFloor(s, h, o.k, 'king')) { spend(s, x, o.c); note_(s, x, `is turning a floor at ${h.name} into ${BEDS[o.k].n.toLowerCase()} rooms`, o.c); }
    } },
  chro: {
    heads(s, x) { const i = s.pool.findIndex(p => !s.team[p.r] && may(s, x, p.pay * 4) && roleSaves(s, p.r, p.k) > p.pay * 1.1); if (i < 0) return; const p = s.pool[i]; if (hire(s, i)) { spend(s, x, p.pay * 4); note_(s, x, `hired ${p.name} as head of ${ROLE[p.r].n.toLowerCase()}`, p.pay * 4); } },
    school(s, x) {
      if (!s.aca.on || !acaCan(s)) return; const gaps = mine(s).flatMap(h => Object.keys(POST).filter(r => canPost(h, r)).map(r => ({ h, r }))), desks = openDesks(s), empty = Object.keys(ROLE).filter(r => !s.team[r]);
      const g = acaDone(s).find(g => g.c === 'lead' ? gaps.length : g.c === 'gm' ? desks.length : g.c === 'head' && empty.length);
      if (g) { const name = g.p.name; if (g.c === 'lead' ? acaLead(s, g.i, gaps[0].h, gaps[0].r) : g.c === 'gm' ? acaGm(s, g.h, g.r, desks[0]) : acaHead(s, g.h, empty[0])) note_(s, x, `moved ${name} up from the academy`); return; }
      const busy = c => s.aca.list.filter(q => q.c === c).length + acaDone(s).filter(q => q.c === c).length, c = empty.length > busy('head') && acaFit(s, 'head').length ? 'head' : desks.length > busy('gm') && acaFit(s, 'gm').length ? 'gm' : gaps.length > busy('lead') ? 'lead' : '';
      if (!c || !may(s, x, ACA[c].c)) return; const f = c === 'lead' ? null : acaFit(s, c)[0]; if (f ? enroll(s, c, f.h.id, f.r) : enroll(s, c)) { spend(s, x, ACA[c].c); note_(s, x, `sent ${s.aca.list[s.aca.list.length - 1].name} to the academy`, ACA[c].c); }
    } } };
// one change at a time: the campaign, at the level, that adds the most once it is known. Only started while there is cash to spare
// campaigns that end by themselves, and change what people think of a hotel, stay your call
function tuneAds(s, x, h, defs) {
  promoOff = new Map(); try { tuneAds_(s, x, h, defs); } finally { promoOff = null; } // the market without a campaign is the same for every one that is not running, so it is worked out once (#849)
}
function tuneAds_(s, x, h, defs) {
  const o = Object.keys(defs).filter(k => !defs[k].weeks && (k !== 'brand' || s.brand)).map(k => {
    const e = onOf(s, h, k), l = e ? e.l : 0; if (l && s.week - e.w < SETTLED) return null; const net = [0, 1, 2, 3].map(i => i ? promoPlan(s, h, k, i).net : 0), b = net.indexOf(Math.max(...net)); return { k, l, b, up: net[b] - net[l] };
  }).filter(o => o && o.b !== o.l && o.up > 150 && (o.b < o.l || spare(s) > 0)).sort((p, q) => q.up - p.up)[0];
  if (o && setPromo(s, h, o.k, o.b)) note_(s, x, `${o.b ? o.l ? 'changed' : 'started' : 'stopped'} ${defs[o.k].n.toLowerCase()}${h ? ` at ${h.name}` : ' for every hotel'}`);
}
function duties(s, r, x) { for (const j in DO[r]) if (x.on[j]) DO[r][j](s, x); }
// a new executive starts with every job. One from an older save keeps the jobs they had, and the player is told once that there are more
const jobsLeft = x => Object.keys(EXEC[x.r].jobs).filter(j => !x.on[j]), allJobs = (s, r) => { const x = s.hq.exec[r], a = x ? jobsLeft(x) : []; a.forEach(j => { x.on[j] = 1; }); return a.length > 0; };
// more: how many times the list has grown since this company was told
function dutiesWeek(s) { if (s.hq.more > 1) return; s.hq.more = 2; if (execs(s).some(x => Object.keys(EXEC[x.r].jobs).some(j => x.on[j] === undefined))) say(s, 'Your executives can take on more work now. Hand it over at your office.', 'good'); }
