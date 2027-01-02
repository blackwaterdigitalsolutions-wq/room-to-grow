// Room to Grow: the two modes. Story opens the cities chapter by chapter and keeps Uncle Walt, the goals and the bet.
// Tycoon opens everything on the first day, starts in any city, and has no story. Rules only. Never touches the page.
// Games from before the modes are 'classic': the goals and letters, with every city open.
const MODE = {
  story: { n: 'Story', d: 'Start with one tired motel in Port Avalon. Five chapters open the other fourteen cities.' },
  tycoon: { n: 'Tycoon', d: 'Start in any city with everything open. No goals, no letters and no finish line.' } };
// Story milestones reflect capped bank appraisals; classic keeps the original bet.
const storyWorth = (s, i) => s.mode === 'story' ? (i === 9 ? 5e6 : 8e6) : (i === 9 ? 6e6 : GOAL);
for (const i of [9, 10]) GO[i].p = s => stake(s) / storyWorth(s, i);
// a goal for chapter 4. This file loads after crew.js so the goals in saves keep their places. Never add one above it
GO.push({ t: 'Put your brand on another owner\'s hotel', h: 'Open Brand, then ask an owner. A stronger brand gets more yeses, and a campaign builds it.', r: 0, go: 'brand', p: s => flags(s).length ? 1 : 0 });
ORDER.splice(ORDER.indexOf(13), 0, GO.length - 1);
// ---------- small steps between the first amenity and the second hotel (#345) ----------
// They only count in that stretch of a Story game, never finish or hold up a chapter, and pay nothing. Buy the second hotel early and the rest fall away.
// w: what Walt says when it is done. till: the week the card moves on from one you would rather not do. It can still be done, from the Goals page. They are not in ORDER, so older games never show them
const bestStars = s => best(s, h => h.plaque ? h.plaque.n : 0), advertised = s => !!s.promo?.ever || mine(s).some(h => h.ads || h.promo && Object.values(h.promo).some(e => e.l)) || !!s.promo && Object.values(s.promo.on).some(e => e.l);
GO.push(
  { step: 1, till: 26, t: 'Run your first marketing campaign', h: 'Open your hotel, go to Run, then scroll to Marketing. It shows what each one costs and what it should bring in. No cash reward.', r: 0, go: 'run', at: 'ads', p: s => advertised(s) ? 1 : 0, w: () => '"I once put up a billboard. It said ROOMS. Yours is better."' },
  { step: 1, till: 36, t: 'Add a second amenity', h: 'Even a motel has space for two. Match this one to your guests as well.', r: 0, go: 'fix', at: 'amens', p: s => best(s, h => h.am.length) / 2, w: () => '"Two amenities! We had an ice machine, and it was mostly a noise."' },
  { step: 1, t: 'Save $150k toward your second hotel', h: 'Keep it in the company, and look at what is for sale while you save.', r: 0, go: 'deals', p: s => Math.max(0, s.co.you.cash) / 15e4, w: () => '"That is more than I ever had in one drawer. Go and spend it on a hotel."' },
  { step: 1, t: 'Earn official stars from the hotel critic', h: '', r: 0, go: 'run', at: 'stars', p: s => bestStars(s) ? 1 : best(s, h => Math.min(.99, critNow(s, h).sum / STARAT[2])), w: s => bestStars(s) > 3 ? '"Four stars and up! I am telling the whole bus."' : bestStars(s) > 2 ? '"Three stars. The critic never even gave me a chair."' : '"She is hard to please. Fix what she wrote down and she will be back."' });
const STEPGOALS = GO.map((g, i) => i).filter(i => GO[i].step), MAINGOALS = GO.length - STEPGOALS.length;
const stepsOn = s => s.mode === 'story' && [0, 1, 2].every(i => s.done.includes(i)) && !s.done.includes(3) && mine(s).length === 1;
// the campaign that would bring in the most over its cost at one of your hotels today, or null while none would pay (#731). A look only: nothing changes
function adPick(s) {
  const bare = mine(s).filter(h => !h.promo), l = mine(s).flatMap(h => Object.keys(PROMO).filter(k => !promoRests(k, onOf(s, h, k)) && !(h.work && h.work.k === 'build')).flatMap(k => [1, 2, 3].map(l => ({ h, k, l, net: promoPlan(s, h, k, l).net }))));
  for (const h of bare) delete h.promo; const b = l.sort((a, b) => b.net - a.net)[0]; return b && b.net > 50 ? b : null;
}
const stepNow = s => stepsOn(s) ? STEPGOALS.find(i => !s.done.includes(i) && !(s.week >= GO[i].till) && (GO[i].at !== 'ads' || adPick(s))) : undefined; // the one on the goal card
const mainDone = s => s.done.filter(i => !GO[i].step).length; // steps are extra, so "done" counts leave them out
// the hotel in your cities that takes the least of your cash today, at its asking price or a fair guess at one
const nearPick = s => s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && s.cities.includes(cityOf(h))).map(h => ({ h, cash: plan(s, h, openingAsk(s, h), {}, 1).cash })).sort((a, b) => a.cash - b.cash)[0] || null;
// Cash guidance uses today's real loan limit. The wait plays the coming weeks out with the same rules, because the bank lends more as it values your hotels up:
// dividing the gap by one week's result said "431 weeks" for a wait that took 33 (#526)
const LOOKAHEAD = 52, RECENT = 4; // how far it looks (past a year the dates were wrong more often than right), and the weeks that count as "now"
const usualNet = s => { const a = s.opsHistory || []; return a.length ? a.reduce((x, y) => x + y, 0) / a.length - (s.led && s.led.tax || 0) : s.led ? s.led.net : NaN; };
// weeks of company cash left at the pace of the last four weeks. Infinity while the company earns, NaN before a week is played (#859)
const runway = s => { const n = usualNet(s), c = s.co.you.cash; return Number.isNaN(n) ? NaN : c <= 0 ? 0 : n >= 0 ? Infinity : Math.floor(c / -n); };
// cashAt says what the deal takes that week. Your hotels go on earning what they earned lately, and the seller's price holds still. Tried on and put back, so nothing changes
function weeksToCash(s, cashAt) {
  const net = usualNet(s), c = s.co.you, hs = mine(s), was = hs.map(h => [h.val, h.hist]), debt = c.debt; if (!(net > 0)) return null;
  const usual = hs.map(h => { const a = h.hist.slice(-RECENT); return a.reduce((x, y) => x + y, 0) / a.length; });
  try {
    for (let w = 1; w <= LOOKAHEAD; w++) {
      hs.forEach((h, i) => { if (h.work) return; if (h.hist.length) h.hist = [...h.hist.slice(-12), usual[i]]; h.val += appraisal(s, h); });
      if (!s.hold) c.debt -= Math.min(c.debt, c.debt * .0005);
      const need = cashAt(); if (c.cash + net * w >= need) return { weeks: w, then: Math.round(need) };
    }
    return null;
  } finally { hs.forEach((h, i) => { [h.val, h.hist] = was[i]; }); c.debt = debt; }
}
// weeks: null when the company is not making money, or when the cash is not in sight at this pace (far). then: the cash the deal should take by that week
function purchaseWait(s, cash, cashAt = () => cash) {
  const short = Math.max(0, Math.ceil(cash - s.co.you.cash)); if (!short) return { short, weeks: 0, then: cash, far: false };
  const x = weeksToCash(s, cashAt); return { short, weeks: x ? x.weeks : null, then: x ? x.then : null, far: !x && usualNet(s) > 0 };
}
function secondHotelPlan(s) {
  if (mine(s).length !== 1) return null;
  const f = s.hotels.filter(h => h.o !== 'you' && (h.ask || h.o === 'ind') && !h.cool && !h.work && s.cities.includes(cityOf(h)))
    .map(h => { const ask = openingAsk(s, h); return { h, ask, ...plan(s, h, ask, {}, 1) }; }).sort((a, b) => a.cash - b.cash || a.h.id - b.h.id)[0];
  return f ? { ...f, ...purchaseWait(s, f.cash, () => plan(s, f.h, f.ask, {}, 1).cash) } : null;
}
// a forecast, so it is rounded
const waitWeeks = p => p.weeks > 10 ? Math.round(p.weeks / 5) * 5 : p.weeks;
const waitShort = p => !p.short ? 'cash ready' : `${usd(p.short)} short${p.weeks === null ? '' : `, ~${waitWeeks(p)} wk`}`;
const purchaseHint = (s, cash, cashAt) => {
  const p = purchaseWait(s, cash, cashAt), falls = p.then !== null && cash - p.then > cash * .1;
  if (!p.short) return 'You have the cash at this price.';
  const why = falls ? ` The bank lends more as your hotel${mine(s).length > 1 ? 's gain' : ' gains'} value, so the cash needed should fall to about ${usd(Math.round(p.then / 1e4) * 1e4)} by then.` : '';
  if (s.week <= 1 && !s.led) return `${usd(p.short)} short. Play a week to see how much the company earns, or try different terms.`;
  if (p.weeks === null) return `${usd(p.short)} short. ${p.far ? 'It is too early to put a date on it. More weekly profit helps twice: it adds cash, and the bank lends more against it.' : 'Get weekly company cash flow positive before saving for this deal.'}`;
  return `${usd(p.short)} short, about ${waitWeeks(p)} week${p.weeks === 1 ? '' : 's'} away if profit stays like the last month.${why}`;
};
const saveHint = s => {
  const f = secondHotelPlan(s);
  return f ? `${f.h.name}: ${usd(f.cash)} company cash at today's opening terms. ${purchaseHint(s, f.cash, () => plan(s, f.h, f.ask, {}, 1).cash)} Keep the rooms earning and hold back on optional spending.` : GO[STEPGOALS[2]].h;
};
// the critic comes when she comes, so the hint says what a visit today would find and where the most points are
function starHint(s) {
  const h = mine(s)[0]; if (!h) return 'You need a hotel first.'; const r = critNow(s, h), low = r.parts.slice().sort((a, b) => (b.of - b.got) - (a.of - a.got))[0];
  return `${h.insp && h.insp.said ? 'The critic is due any week now.' : s.week < FIRSTVISIT ? `The critic comes some time after week ${FIRSTVISIT}.` : 'The critic could come any month now.'} A visit today would score ${r.sum} of 100, or ${starWord_(r.n)}.${r.n < 4 ? ` 4 stars takes ${STARAT[2]}.` : ''} Most to gain: ${low.n.toLowerCase()}.`;
}
// g: the goals that finish the chapter, by their place in GO. o: the cities it opens. t: what Walt writes then
const PARTS = [
  { n: 'The Starlite', g: [0, 1, 2, 3], o: [3, 4, 5], t: '"Two hotels, and guests who come back. Port Avalon was only ever the front porch. Try Millbrook, Fort Calder or Lake Merrin. I have a friend with a spare desk in each, so your first office is free. The bank will back your first hotel there too, while times are good."' },
  { n: 'Out of town', g: [14, 7], o: [9, 6, 7], t: '"A second city! I only ever saw those from a train. Now go where the land works for its living: wine country in Vinehurst, sun in Red Mesa, and rain in Halden Junction, where they hold the conventions indoors."' },
  { n: 'A proper company', g: [5, 4, 20], o: [8, 11, 10], t: '"An office with your name on the door. I had a drawer. Frosthaven, Old Carrow and Santa Brisa are open to you now. Short winters, old stone, and eleven miles of beach."' },
  { n: 'Your name on the sign', g: [8, 29], o: [2, 1, 12], t: '"I saw your sign from the bus and told everybody on board. Kingsbridge, Pine Summit and Silver Bay will take your calls now. Suits, snow, and big ideas. Do not let it worry you."' },
  { n: 'The bet', g: [9, 10], o: [13, 14], t: '"Eight million. I have paid your cousin and I have never been so happy to lose. Coral Key and Aurelia are the last two doors. The whole map is yours, kid."' }];
const partDone = (s, i) => PARTS[i].g.every(k => s.done.includes(k)), partOf = s => { const i = PARTS.findIndex((_, i) => !partDone(s, i)); return Math.max(i < 0 ? PARTS.length : i, s.heard || 0); }; // the chapter being played, 5 once all are done. One whose letter has come stays done, even if its goals change later
const partFor = c => PARTS.findIndex(p => p.o.includes(c)); // the chapter that opens a city, -1 for home
// a group you buy brings its cities along, even ones the story has not reached
const locked = (s, c) => s.mode === 'story' && !s.cities.includes(c) && partFor(c) >= partOf(s);
// chapter 2: the bank backs your first hotel outside your home city the way it backed your first deal, except once a boom turns: that much debt going into a recession sank one player in seven
const farOpen = s => s.mode === 'story' && partOf(s) === 1 && !s.done.includes(7) && new Set(mine(s).map(cityOf)).size === 1, farDeal = (s, h) => farOpen(s) && s.econ.k < 2 && cityOf(h) !== cityOf(mine(s)[0]);
// and a friend of Walt's lends you your first office there
const officeFee = (s, i) => farOpen(s) && s.cities.length === 1 ? 0 : CITY[i].fee;
// the hotel out there that takes the least of your cash, office included, out of those that earn more than their loan costs
function farPick(s) {
  if (!farOpen(s)) return null; const y = .09, l = s.hotels.filter(h => h.o === 'ind' && !h.cool && !h.work && !locked(s, cityOf(h)) && cityOf(h) !== cityOf(mine(s)[0])).map(h => ({ h, cash: plan(s, h, openingAsk(s, h), {}, 1).cash + (s.cities.includes(cityOf(h)) ? 0 : officeFee(s, cityOf(h))) }));
  const good = l.filter(x => noi(x.h) > value(x.h) * y); return (good.length ? good : l).sort((a, b) => a.cash - b.cash)[0] || null;
}
const modeName = s => s.mode === 'story' ? 'Story' : s.mode === 'tycoon' ? s.scen === 'town' || s.scen === 'starlite' ? 'Tycoon' : `Tycoon, ${SCEN[s.scen].n}` : (SCEN[s.scen] || SCEN.starlite).n;
const goalName = (s, i) => [9, 10].includes(i) ? `Be worth ${usd(storyWorth(s, i))}${i === 10 && s.week <= END ? ' by the end of year 4' : ''}` : GO[i].t;
// one letter for each chapter you finish, in order, once nothing else is waiting
function partWeek(s) { if (s.mode !== 'story' || s.ev || s.over || s.heard >= partOf(s)) return; s.ev = { i: EVI('A letter from Uncle Walt'), x: { t: PARTS[s.heard].t } }; s.heard++; }

// ---------- how much cash a Tycoon game starts with ----------
// x: times what the level gives. Usual is the game as it always was. Story and classic games are always usual
const FUNDS = { tight: { n: 'Tight', x: .5, d: 'Half the usual' }, usual: { n: 'Usual', x: 1, d: 'The normal start' }, comfortable: { n: 'Comfortable', x: 3, d: '3 times the usual' }, rich: { n: 'Rich', x: 10, d: '10 times the usual' } };
const fundsOf = k => has_(FUNDS, k) ? k : 'usual';
// the badges for reaching a sum of money. A rich start cannot earn them
const WEALTH = ['nodebt', 'ten', 'mess', 'snow', 'rich'];
for (const b of BADGE) if (WEALTH.includes(b[0])) { const f = b[3]; b[3] = s => s.funds !== 'rich' && f(s); }

// ---------- starting in a city of your choice ----------
const EARNS = 900, TIMES = 6, EASE = { 3: 26e4, 4: 49e4, 5: 25e4, 7: 51e4, 14: 5e5 }; // what a tired motel makes in a lean week, and the extra loan a better one takes on, in years of what more it makes. EASE: how much smaller the loan is in Millbrook, Fort Calder, Lake Merrin, Halden Junction and Aurelia, where a full one sank most games on Tough
// the motel you would run there: the cheapest one an owner still holds. You never start in one that joined the city later (#699), so every start is the one its loan was measured for
const inns = (s, c) => s.hotels.filter(h => h.o === 'ind' && cityOf(h) === c).sort((a, b) => a.t - b.t || value(a) - value(b));
// how hard each city is to start in, by city: 0 hard, 1 fair, 2 kind. Measured with the person player, see "Starting cities" in docs/BALANCE.md
const STARTIS = [1, 0, 1, 1, 1, 0, 0, 0, 1, 1, 2, 1, 1, 2, 1], startWord = c => ['Hard start', 'Fair start', 'Kind start'][STARTIS[c]];
function modeStart(s, mode, at, funds) {
  s.mode = Object.hasOwn(MODE, mode) ? mode : 'classic'; s.heard = 0; s.funds = s.mode === 'tycoon' ? fundsOf(funds) : 'usual'; if (s.mode !== 'tycoon') return;
  s.told = 1; s.ch = 99; const more = Math.round(LEVEL[s.level].cash * (FUNDS[s.funds].x - 1)); s.co.you.cash += more; s.qtr.nw += more; if (s.scen !== 'starlite') return;
  const y = s.hotels[0], c = s.co.you; s.feed = []; s.fresh = [];
  if (at > 0 && at < s.towns) {
    const was = target(y), h = inns(s, at).find(x => !cameLater(x)); s.hotels = s.hotels.filter(x => x !== y); s.scen = 'town'; s.cities = [at];
    Object.assign(h, { o: 'you', t: 1, mgr: false, cond: 44, rep: 46, am: [], flaw: null, ask: 0, want: 1.1 });
    // forty rooms, or fewer where the street cannot fill them. Judged by its worst season, because that is the one that breaks people
    const lean = n => { h.rooms = n; h.rate = Math.round(fair(h) * .85); return Math.min(...[0, 13, 26, 39].map(w => { s.week = 1 + w; const p = profitAt(s, h, h.rate); s.week = 1; return p; })); };
    let n = 40; while (lean(n) < 0 && n > 24) n -= 2; const low = lean(n); h.last = Math.round(yearly(s, () => profitAt(s, h, h.rate))); h.hist = Array(8).fill(h.last); h.val = target(h);
    c.debt = Math.round(LEVEL[s.level].debt + Math.min(h.val - was, Math.max(0, low - EARNS) * 52 * TIMES) - (EASE[at] || 0)); // a dearer place comes with a bigger loan, but never more than it can carry
    const e = inns(s, at)[0]; if (e) { e.ask = 1.03; e.listed = 6; }
    s.cal = []; seedCal(s, at); calendar(s); s.qtr = { net: 0, rev: 0, nw: stake(s), riv: RIV.map(o => worth(s, o)) };
  }
  say(s, `You bought ${mine(s)[0].name}, a tired motel in ${CITY[at > 0 && at < s.towns ? at : 0].n}, with a bank loan.`);
}
// ---------- Tycoon: every screen is open ----------
for (const k of Object.keys(OPEN)) { const f = OPEN[k]; OPEN[k] = s => s.mode === 'tycoon' || f(s); }

// ---------- what is worth bringing up yet (#860) ----------
// OPEN says what a company may do, and the rules and the computer players read it. SHOW only says when the screens bring a thing up, so no number in the game changes with it.
// Each waits for the size at which it starts to matter. They go by the most you were ever worth, what you have done and what you already use, so a thing that came up never goes away. Tycoon shows everything
const peak = s => Math.max(stake(s), ...s.nw.map(x => x[0])), eventOn = (s, d) => s.cal.some(e => e.d === d && e.w + e.len > s.week);
const SHOW = {
  // places around town
  auction: s => peak(s) >= 1e6 || s.me.art.length > 0, mark: s => peak(s) >= 1e6 || Object.keys(s.marks).length > 0, club: s => peak(s) >= 75e5 || myClubs(s).length > 0, invest: s => peak(s) >= 4e6 || OPEN.public(s), dest: s => OPEN.dest(s),
  // a hotel's tabs: run it, then read it, then change more about it
  crew: s => s.week > 1, num: s => s.week > 1, extras: s => s.done.includes(0) || s.week > 8, rooms: s => s.done.includes(2) || mine(s).length > 1 || s.week > 26,
  // and what its Run page holds under the rate
  promo: s => s.week > 1, surge: (s, h) => !!h.surge || eventOn(s, h.d), hood: s => mine(s).length > 1 || s.week > 13, reviews: s => s.week > 1, regulars: (s, h) => regsView(s, h).list.length > 0,
  stars: (s, h) => !!h.plaque || !!(h.insp && h.insp.said) || s.week >= FIRSTVISIT || (GO[nextGoal(s)] || {}).at === 'stars' };
const shows = (s, k, h) => s.mode === 'tycoon' || !Object.hasOwn(SHOW, k) || !!SHOW[k](s, h);

// ---------- one local weekly challenge (#217) ----------
// Monday 00:00 UTC is the only clock boundary. No time zone, locale or network
// enters the game seed. The weekly identifier stays fixed throughout a run.
const WEEKLY_MS = 7 * 864e5, WEEKLY_END = 53, WEEKLY_EPOCH = Date.UTC(1970, 0, 5);
const WEEKLY_RULES = [
  { n: 'Tight cash', d: 'Enough cash to refresh your hotel, and little more.', level: 'normal', funds: 'tight', rivals: 4 },
  { n: 'Hard times', d: 'Start on Tough difficulty.', level: 'hard', funds: 'usual', rivals: 4 },
  { n: 'Crowded market', d: 'Face five rival groups instead of four.', level: 'normal', funds: 'usual', rivals: 5 }
];
function weeklySpec(now) {
  const id = Math.floor((now - WEEKLY_EPOCH) / WEEKLY_MS), mod = (a, b) => (a % b + b) % b, rule = WEEKLY_RULES[mod(Math.floor(id / CITY.length) + id, WEEKLY_RULES.length)];
  return { id, date: new Date(WEEKLY_EPOCH + id * WEEKLY_MS).toISOString().slice(0, 10), seed: 1 + mod(id * 7919 + 31, 0x7ffffffe), city: mod(id, CITY.length), ...rule };
}
// Half the usual cash could not pay for the first refresh, so waiting beat playing in some cities (#744). The start is topped up to that job plus a small cushion.
// aid: false gives the start as it was before, for a saved attempt from then
const WEEKLY_CUSHION = 4e4;
const weeklyGame = (spec, scen = spec.city === 1 ? 'snow' : 'starlite', aid = true) => { const s = newGame(spec.seed, spec.level, scen, Math.min(4, spec.rivals), 'tycoon', spec.city, spec.funds), c = s.co.you;
  if (spec.rivals > 4) { s.entry.most = 5; if (rivalEnters(s)) { s.feed.shift(); s.fresh.pop(); } } // there from the start, so it is no news, and the title still says Start
  if (aid && spec.funds === 'tight') { const more = Math.max(0, workCost(s, mine(s)[0], 'refresh') + WEEKLY_CUSHION - c.cash); c.cash += more; s.qtr.nw += more; }
  taxStart(s); s.tax.off = 1; s.weeklyBase = stake(s); return s; };
function weeklyTurn(s) {
  if (s.over || s.week >= WEEKLY_END) return;
  if (!s.tax) taxStart(s);
  s.tax.off = 1;
  step(s);
  if (!s.over && s.week >= WEEKLY_END) { s.over = 'challenge'; s.ev = null; s.report = null; }
}
const weeklyScore = s => s.over === 'challenge' && s.week === WEEKLY_END ? Math.max(0, Math.round(stake(s) - s.weeklyBase)) : s.over ? 0 : null;
const weeklyScoreText = (spec, s) => `Inn Charge weekly challenge | ${spec.date} UTC | ${CITY[spec.city].n} | ${spec.n} | Score: $${weeklyScore(s).toLocaleString("en-US")} | ${s.over === 'challenge' ? '52 weeks completed' : 'Ended early'}`;
// Saves use their own envelope, never a game slot or sync code.
const weeklyEnvelope = (spec, s) => JSON.stringify({ id: spec.id, game: s });
function weeklyLoad(spec, t, read) {
  try { const x = JSON.parse(t); if (!x || x.id !== spec.id) return null; const s = read(JSON.stringify(x.game));
    const valid = s && s.mode === 'tycoon' && s.level === spec.level && s.funds === spec.funds && Number.isInteger(s.week) && s.week >= 1 && s.week <= WEEKLY_END && (!s.over || ['challenge', 'bust', 'sold', 'fired'].includes(s.over)) && (s.over !== 'challenge' || s.week === WEEKLY_END) && (s.week < WEEKLY_END || !!s.over);
    if (!valid) return null;
    if (!Number.isFinite(s.weeklyBase)) { s.weeklyBase = weeklyGame(spec, s.scen === 'snow' ? 'snow' : 'starlite', false).weeklyBase; econ(s); }
    return s;
  } catch (e) { return null; }
}
