// Room to Grow: people, personal wealth, markets, side businesses. Rules only, no drawing.
// ---------- general managers ----------
const TRAIT = {
  warm: { n: 'Warm', d: 'Guests adore them. Better reputation.' }, thrifty: { n: 'Thrifty', d: 'Staff costs 5% lower.' }, handy: { n: 'Handy', d: 'Rooms wear out a quarter slower.' },
  sharp: { n: 'Sharp', d: 'Sets rates better.' }, social: { n: 'Connected', d: '4% more guests look at the hotel.' }, loyal: { n: 'Loyal', d: 'Rivals cannot poach them.' } };
const fairPay = k => (260 + k * 115) * priceNow;
function gmPerson(s) { const lift = Math.min(2, (s.me ? s.me.fame : 0) / 40 + (s.brand ? s.brand.str / 80 : 0)), k = clamp(1 + rnd(s) * 5 + rnd(s) * lift, 1, 8), keys = Object.keys(TRAIT); return { name: FIRST[rnd(s) * FIRST.length | 0] + ' ' + LAST[rnd(s) * LAST.length | 0], face: rnd(s) * 1e6 | 0, r: 'ops', k: +k.toFixed(1), t: keys[rnd(s) * keys.length | 0], pay: Math.round(fairPay(k) * (.88 + rnd(s) * .28) / 10) * 10, mood: 65 }; }
const newGms = s => { s.gms = rename(s, Array.from({ length: 4 }, () => gmPerson(s))); };
const has = (h, t) => !!h.gm && h.gm.t === t;
function hireGm(s, h, i) { const p = s.gms[i]; if (!p || h.gm || h.o !== 'you' || s.co.you.cash < p.pay * 3) return false; s.co.you.cash -= p.pay * 3; h.gm = { ...p, since: s.week, weeks: 0 }; s.gms.splice(i, 1); h.mgr = true; say(s, `${p.name} now runs ${h.name}.`, 'good'); return true; }
const trainCost = g => Math.round((3000 + g.k * 1600) * priceNow);
function trainGm(s, h) { const g = h.gm; if (!g || g.tr || g.k >= 10 || s.co.you.cash < trainCost(g)) return false; s.co.you.cash -= trainCost(g); g.tr = 4; return true; }
function bonusGm(s, h) { const g = h.gm; if (!g || g.bon > s.week || s.co.you.cash < g.pay * 3) return false; s.co.you.cash -= g.pay * 3; g.bon = s.week + 8; g.mood = Math.min(100, g.mood + 18); return true; }
function raiseGm(s, h) { const g = h.gm; if (!g) return false; g.pay = Math.round(g.pay * 1.1 / 10) * 10; g.mood = Math.min(100, g.mood + 10); return true; }
function letGo(s, h) { if (!h.gm) return false; say(s, `${h.gm.name} left ${h.name}.`); h.gm = null; h.rep = Math.max(0, h.rep - 2); return true; }
const TENURE = 13, canPromote = h => !!h.gm && h.gm.k >= 5 && (h.gm.weeks || 0) >= TENURE; // a quarter in the job first, or people would be hired just to skip the queue
function promote(s, h, r) { const g = h.gm; if (!canPromote(h) || !ROLE[r]) return false; const k = clamp(Math.round(g.k / 2), 1, 5); s.team[r] = { r, k, name: g.name, face: g.face, pay: Math.round(headPay(k) * .9 / 10) * 10, rose: h.name }; h.gm = null; say(s, `${g.name} went from running ${h.name} to head of ${ROLE[r].n.toLowerCase()}.`, 'good'); return true; }
function gmWeek(s) {
  if (s.week % 6 === 0) newGms(s);
  for (const h of mine(s)) {
    const g = h.gm; if (!g) continue; g.weeks = (g.weeks || 0) + 1; g.k = Math.min(10, g.k + .014 * (1 - g.k / 11));
    if (g.tr && !--g.tr) { g.k = Math.min(10, g.k + .95 * (1 - g.k / 12)); g.mood = Math.min(100, g.mood + 6); say(s, `${g.name} finished training.`, 'good'); }
    const want = clamp(55 + (g.pay / fairPay(g.k) - 1) * 90 + (h.last > 0 ? 8 : -12) + STAFFMOOD[h.staff] + staffCare(s) - (h.work ? 4 : 0), 0, 100); g.mood += (want - g.mood) * .07;
    if (g.mood < 18) { say(s, `${g.name} quit at ${h.name}. They felt underpaid and overworked.`, 'bad'); h.gm = null; h.rep = Math.max(0, h.rep - 4); }
    else if (g.k > 6 && g.mood < 55 && g.t !== 'loyal' && rnd(s) < .006 * benKeep(s)) { const o = RIV.find(o => !s.co[o].gone); if (o) { say(s, `${CO[o]} hired ${g.name} away from ${h.name}.`, 'bad'); h.gm = null; } }
  }
}
// ---------- repairs and refreshes, handled by managers ----------
// y: the most one hotel's manager may spend in a year. s.care is the choice for every hotel, h.care overrides it for one
const CARE = [{ n: 'Ask me', y: 0 }, { n: '$150k', y: 15e4 }, { n: '$500k', y: 5e5 }, { n: '$1.5M', y: 15e5 }, { n: 'No limit', y: Infinity }], SAFE = 1e5; // managers never take company cash below SAFE
const careMax = (s, h) => h.gm && h.o === 'you' ? CARE[h.care ?? s.care ?? 0].y : 0;
const careSpent = (s, h) => h.kept && s.week - h.kept.w < 52 ? h.kept.x : 0;
const careLeft = (s, h) => Math.max(0, careMax(s, h) - careSpent(s, h));
function setCare(s, i, h) { if (h ? i !== null && !CARE[i] : !CARE[i]) return false; if (h) h.care = i; else s.care = i; return true; }
// the next job a manager would do here: a known repair first, then worn rooms, which can wait for a quieter season unless they are bad
function careJob(s, h) { if (h.work) return null; if (h.flaw && h.flaw.known) return { k: 'fix', c: flawCost(h) }; return h.cond < 55 && (h.cond < 42 || season(h.d, s.week) < 1.1) ? { k: 'refresh', c: workCost(s, h, 'refresh') } : null; }
// why a job is waiting, for the screens: 'budget', 'cash' or nothing
function careWait(s, h) { const j = careMax(s, h) ? careJob(s, h) : null; return !j ? '' : j.c > careLeft(s, h) ? 'budget' : s.co.you.cash - j.c < SAFE ? 'cash' : ''; }
function careWeek(s) {
  const hs = mine(s), did = []; let busy = hs.filter(h => h.work).length, sum = 0;
  for (const h of [...hs].sort((a, b) => a.cond - b.cond)) {
    if (!careMax(s, h)) continue; const j = careJob(s, h); if (!j || careWait(s, h) || j.k === 'refresh' && busy >= Math.max(1, Math.ceil(hs.length / 3))) continue; // never most of the company at once
    if (j.k === 'fix') { did.push(`${FLAW[h.flaw.k].fix} at ${h.name}`); s.co.you.cash -= j.c; h.flaw = null; } else { if (!doWork(s, h, 'refresh')) continue; busy++; did.push(`started a refresh at ${h.name}`); }
    if (!h.kept || s.week - h.kept.w >= 52) h.kept = { w: s.week, x: 0 }; h.kept.x += j.c; sum += j.c;
  }
  if (did.length) say(s, `Your managers ${did.length > 1 ? did.slice(0, -1).join(', ') + ' and ' : ''}${did[did.length - 1]}. Cost: ${usd(sum)}.`, 'good');
}
// ---------- side businesses ----------
const BIZ = {
  laundry: { n: 'Laundry plant', d: 'Supplies cost less at every hotel.', fx: l => `${l * 20}% off supplies`, c: 2e5 }, farm: { n: 'Farm and bakery', d: 'Amenities cost less to run in all your hotels.', fx: l => `${l * 25}% off amenity costs`, c: 12e4 },
  app: { n: 'Booking app', d: 'More guests book with you directly.', fx: l => `${l * 10}% more guests look at your hotels`, c: 15e4 }, club: { n: 'Members club', d: 'Regulars feel at home, and forgive more.', fx: l => `+${(l * 3.5).toFixed(1)} reputation everywhere`, c: 1e5 } };
const BIZWK = 700; // what a level costs a week to run
const lvl = (s, k) => s.biz && s.biz[k] ? s.biz[k].lv : 0;
const bizCost = (s, k) => Math.round(BIZ[k].c * (1 + lvl(s, k) * .8) * (1 - skill(s, 'dev') * .03));
function startBiz(s, k) { if (!BIZ[k]) return false; const c = bizCost(s, k), b = s.biz[k] || tidyBiz(k, fresh_()); if (b.w || b.lv >= 3 || s.co.you.cash < c) return false; s.biz[k] = b; s.co.you.cash -= c; book(s, 'biz', -c); b.paid += c; b.w = 10; return true; }
const bizValue = s => Object.values(s.biz || {}).reduce((a, b) => a + b.paid * .6, 0) | 0;
const bizRun = s => Object.keys(BIZ).reduce((a, k) => a + lvl(s, k) * BIZWK * priceNow, 0) + ventureRun(s);
// ---------- interiors ----------
const DECO = { sea: { n: 'Seaside', c: ['#cfe6ea', '#b5d6dc', '#2f7f86'], s: 1 }, nord: { n: 'Nordic', c: ['#eeeae2', '#dfd8cb', '#5d7a80'], s: 0 }, deco: { n: 'Art deco', c: ['#24434c', '#1b343b', '#d9a441'], s: 1 }, garden: { n: 'Garden', c: ['#dde8d2', '#c7d8b8', '#4f8a5b'], s: 2 }, night: { n: 'Midnight', c: ['#3b3557', '#302b48', '#e39a86'], s: 0 }, diner: { n: 'Diner', c: ['#f7ddd0', '#efc7b5', '#c93a26'], s: 2 } };
const decoCost = (s, h) => Math.round(h.rooms * [0, 700, 1300, 2600][h.t] * priceNow * (1 - skill(s, 'dev') * .03));
function setDeco(s, h, k) { const c = decoCost(s, h); if (!DECO[k] || h.o !== 'you' || shut(h) || s.co.you.cash < c || (h.deco && h.deco.k === k && s.week - h.deco.w < 26)) return false; s.co.you.cash -= c; book(s, 'work', -c); h.val += c * .4 * (1 - fresh(s, h)); h.deco = { k, w: s.week }; setPx(s); return true; }
const fresh = (s, h) => h.deco ? clamp(1 - (s.week - h.deco.w) / 130, 0, 1) : 0;
function setPx(s) { const p = sigLift(s, topSigs(s)); s.sig.up = sigCostOf(topSigs(s)); for (const h of s.hotels) { const f = fresh(s, h); if (h.deco && !f) h.deco.old = 1; h.px = h.o === 'you' ? +(p + .045 * f).toFixed(4) : 0; } }
function labsWeek(s) {
  for (const k in s.biz) { const b = s.biz[k]; if (b.w && !--b.w) { b.lv++; say(s, `Your ${BIZ[k].n.toLowerCase()} is ${b.lv > 1 ? 'bigger now' : 'up and running'}.`, 'good'); } }
  sigWeek(s);
  ventureWeek(s); setPx(s);
}
// ---------- your own life ----------
const PAYS = [0, 1000, 3000, 8000, 20000, 50000], TAX = .3;
const THING = {
  loft: { n: 'Room above the bakery', c: 45e3, up: 40, f: 1, cat: 'home', g: .03, d: 'Small, warm, and it smells like bread at five in the morning.' }, cottage: { n: 'Harbor cottage', c: 24e4, up: 250, f: 3, cat: 'home', g: .03, d: 'Two rooms and a view of the boats.' }, house: { n: 'Hillside house', c: 12e5, up: 900, f: 6, cat: 'home', g: .035, d: 'You can see all your signs from the porch.' }, chalet: { n: 'Ski chalet', c: 36e5, up: 2400, f: 10, cat: 'home', g: .035, d: 'Pine Summit, right on the slope.' }, pent: { n: 'Kingsbridge penthouse', c: 95e5, up: 6000, f: 16, cat: 'home', g: .04, d: 'Forty floors up. The elevator knows you.' }, isle: { n: 'Private island', c: 42e6, up: 26000, f: 28, cat: 'home', g: .04, d: 'It has a dock, a dog and no neighbors.' },
  truck: { n: 'Old pickup', c: 9e3, up: 20, f: 0, cat: 'car', g: 0, d: 'It starts most days. The radio only gets jazz.' }, coupe: { n: 'Electric coupe', c: 62e3, up: 60, f: 1, cat: 'car', g: -.12, d: 'Quiet and quick.' }, conv: { n: 'Vintage convertible', c: 19e4, up: 180, f: 3, cat: 'car', g: .05, d: 'Older than you. Better looking too.' }, gt: { n: 'Grand tourer', c: 46e4, up: 400, f: 5, cat: 'car', g: -.05, d: 'Built by eleven people in a shed.' },
  sail: { n: 'Sailboat', c: 25e4, up: 300, f: 3, cat: 'craft', g: -.04, d: 'Sellers in Port Avalon like a sailor. Asking prices there soften a little.' }, yacht: { n: 'Yacht', c: 68e5, up: 11000, f: 14, cat: 'craft', g: -.05, d: 'Bankers come aboard. Your loan rate drops by a quarter point.' }, jet: { n: 'Private jet', c: 15e6, up: 24000, f: 18, cat: 'craft', g: -.05, d: 'You are everywhere at once. It turns heads, and that is all it does.' },
  team: { n: 'The Avalon Gulls', c: 5e7, up: 0, f: 24, cat: 'team', g: .04, d: 'The city ball club. A small share puts you in charge, and other owners hold the rest. Wins fill hotels in Port Avalon.' },
  bubble: { n: 'Bubble car', c: 14e3, up: 15, f: 0, cat: 'car', g: .02, d: 'Two seats and no trunk. It parks anywhere.' }, buggy: { n: 'Beach buggy', c: 28e3, up: 30, f: 0, cat: 'car', g: 0, d: 'There is sand in it. There will always be sand in it.' }, wagon: { n: 'Wood-sided wagon', c: 44e3, up: 50, f: 1, cat: 'car', g: .02, d: 'Room for nine suitcases, or one very good picnic.' }, camper: { n: 'Camper van', c: 78e3, up: 70, f: 1, cat: 'car', g: -.03, d: 'The smallest hotel you will ever own. One room, always full.' },
  rally: { n: 'Rally hatchback', c: 125e3, up: 140, f: 2, cat: 'car', g: -.06, d: 'Number 7. The mud is included.' }, safari: { n: 'Safari four-by-four', c: 165e3, up: 170, f: 2, cat: 'car', g: -.04, d: 'It has crossed two deserts and one hotel lawn.' }, limo: { n: 'Long limousine', c: 32e4, up: 380, f: 4, cat: 'car', g: -.08, d: 'Nobody can see in. Everybody tries.' },
  // rare: 1 is never in the shop. These only turn up at the auction house, see carLot
  cab: { n: 'Taxi No. 1', c: 26e4, up: 220, f: 3, cat: 'car', g: .04, rare: 1, d: 'The first cab in Kingsbridge. The meter still runs.' }, brass: { n: 'The Brass Runabout', c: 48e4, up: 300, f: 4, cat: 'car', g: .04, rare: 1, d: 'Top speed, twelve. Bring goggles anyway.' }, nine: { n: 'Number Nine', c: 11e5, up: 800, f: 5, cat: 'car', g: .04, rare: 1, d: 'It won the Port Avalon hill climb three times, once on three wheels.' }, drop: { n: 'The Silver Teardrop', c: 24e5, up: 1500, f: 7, cat: 'car', g: .04, rare: 1, d: 'Shaped by the wind, and by a man who hated corners.' }, moth: { n: 'The Moth', c: 38e5, up: 2200, f: 8, cat: 'car', g: .04, rare: 1, d: 'Built once, for one motor show. The doors still stop traffic.' } };
const rareCars = Object.keys(THING).filter(k => THING[k].rare), thingName = k => { const n = THING[k].n.replace(/^The /, ''); return THING[k].rare ? n : n.replace(/^(.)(?!valon|ingsbridge)/, c => c.toLowerCase()); };
const owns = (s, k) => !!(s.me && s.me.things[k]);
const thingVal = (s, k) => { const t = THING[k]; if (t.cat === 'team') return Math.round(clubOwn(s, k) * clubWorth(s, k) * .94); const y = (s.week - s.me.things[k].w) / 52, home = t.cat === 'home'; // a home follows prices, and a bit more. Everything else goes by what it cost the day you got it
  return Math.round((t.c * (home ? 1 : (s.me.things[k].p || 1) / priceNow) * Math.max(.25, Math.pow(1 + t.g - (home ? PRICES.usual : 0), y)) + (s.me.things[k].add || 0)) * .94); };
const stockVal = s => Object.keys(s.me.port).reduce((a, y) => a + s.me.port[y].n * priceOf(s, y), 0);
const vcVal = s => s.vc.held.reduce((a, v) => a + v.in, 0);
const artVal = s => s.me.art.reduce((a, x) => a + x.val * .92, 0);
const meWorth = s => s.me ? Math.round(s.me.cash + Object.keys(s.me.things).reduce((a, k) => a + thingVal(s, k), 0) + stockVal(s) + vcVal(s) + artVal(s) + estateWorth(s) + letsWorth(s)) : 0;
const fameOf = s => clamp(Object.keys(s.me.things).reduce((a, k) => a + thingFame(s, k), 0) + giftFame(s) + s.me.art.length * 1.5 + estateFame(s) + (s.awards || 0) * 3 + s.me.glow, 0, 100);
const own1 = s => s.pub.on ? s.pub.own : 1 - (s.bond ? s.bond.eq : 0);
function setPay(s, i) { if (s.pub.on || !Number.isInteger(i) || !(PAYS[i] >= 0) || s.hold && i) return false; if (i === s.me.pay) return true; s.me.pay = i; return true; }
// Once public, a dollar in or out moves the company's price by a dollar, whatever mood investors are in. Otherwise moving money in circles would mint wealth.
const reprice = (s, x) => { const a = worth(s), m = a * s.pub.sent; if (s.pub.on && a > 0 && a + x > 0) s.pub.sent = clamp((m + x) / (a + x), .5, 1.8); };
function putIn(s, x) { if (!(x > 0) || s.me.cash < x) return false; const m = s.pub.on ? mcap(s) : 0; reprice(s, x); if (m > 0) { reshare(s, (m + x) / m); s.pub.own = Math.min(1, (s.pub.own * m + x) / (m + x)); } else if (s.bond.eq) s.bond.eq *= Math.max(1, worth(s)) / (Math.max(1, worth(s)) + x); s.me.cash -= x; s.co.you.cash += x; book(s, 'own', x); say(s, `You put ${usd(x)} of your own money into the company.`); return true; }
function buyThing(s, k) { const t = THING[k]; if (t && t.cat === 'team') return buyClub(s, k); if (!t || t.rare || owns(s, k) || s.me.cash < t.c) return false; s.me.cash -= t.c; s.me.things[k] = { w: s.week, p: priceNow }; say(s, `You bought the ${thingName(k)}.`, 'good'); return true; }
function sellThing(s, k) { if (!owns(s, k)) return false; s.me.cash += thingVal(s, k); if (THING[k].cat === 'team') clubLeave(s, k); delete s.me.things[k]; return true; }
// what your homes, cars, boats and estate cost you each week
const meUpkeep = s => Object.keys(s.me.things).reduce((a, k) => a + THING[k].up, 0) + estateUpkeep(s);
function meWeek(s, salary = compSalary(s)) {
  const m = s.me; let short = false; m.cash += personalIncome(s, 'salary', salary); if (salary) m.paid = 1; m.cash -= meUpkeep(s); if (m.cash > 0) m.cash += personalIncome(s, 'interest', m.cash * Math.max(0, s.base - .025) / 52);
  m.glow *= .97; m.fame = fameOf(s);
  homesWeek(s); clubWeek(s); estateWeek(s); letsWeek(s);
  if (!s.pub.on && m.pay && s.co.you.cash < 0) { m.pay = 0; say(s, 'The company is overdrawn, so your paychecks have stopped.', 'bad'); }
  if (m.cash < 0 && Object.keys(m.port).length) { for (const y of Object.keys(m.port)) if (m.cash < 0) trade(s, y, -1e12); say(s, 'You were short on personal cash, so your broker sold some shares.', 'bad'); }
  while (m.cash < 0 && m.art.length) sellArt(s, 0);
  if (m.cash < 0 && letsShort(s)) say(s, 'You were short on personal cash, so you had to sell a building of your own.', 'bad');
  while (m.cash < 0) { const ks = Object.keys(m.things).sort((a, b) => THING[a].c - THING[b].c); if (!ks.length) { m.cash = 0; short = true; break; } const k = ks.find(k => thingVal(s, k) >= -m.cash) || ks[0]; say(s, `You were short on personal cash and had to sell the ${thingName(k)}.`, 'bad'); sellThing(s, k); }
  estatePaid(s, short);
}
// ---------- the market ----------
// b: how much it follows the economy, v: weekly swing, g: yearly growth, d: yearly dividend
const STOCK = {
  TOWN: { n: 'Main Street Fund', d0: 'A bit of everything', p: 50, b: 1, v: .016, g: .06, d: .02, sec: 'Fund' }, BOND: { n: 'City Bonds', d0: 'Slow, safe and dull', p: 100, b: -.25, v: .004, g: .005, d: .042, sec: 'Fund' },
  WING: { n: 'Tern Airways', d0: 'Flies your guests in', p: 38, b: 2.4, v: .042, g: .09, d: .01, sec: 'Travel' }, SNAX: { n: 'Pebble Foods', d0: 'Vending machines and granola', p: 64, b: .3, v: .018, g: .045, d: .034, sec: 'Food' }, VOLT: { n: 'Everlight Power', d0: 'Keeps the signs on', p: 72, b: .1, v: .014, g: .03, d: .046, sec: 'Power' },
  CHIP: { n: 'Quillon Systems', d0: 'Makes the chips in everything', p: 120, b: 1.7, v: .046, g: .11, d: 0, sec: 'Tech' }, BOTS: { n: 'Tidy Robotics', d0: 'Robots that fold towels, mostly', p: 21, b: 1.5, v: .075, g: .13, d: 0, sec: 'Tech' }, BLDR: { n: 'Barrow and Sons', d0: 'Builds half the city', p: 44, b: 2, v: .034, g: .08, d: .02, sec: 'Building' }, PILL: { n: 'Sable Health', d0: 'Medicine and patience', p: 88, b: .2, v: .028, g: .075, d: .014, sec: 'Health' }, BANK: { n: 'Vale National', d0: 'Yes, that Marguerite Vale', p: 57, b: 1.6, v: .03, g: .06, d: .03, sec: 'Bank' } };
const RSYM = { MRDN: 'mer', CRWN: 'cro', PIKE: 'pik', MROW: 'mar' }, SHARES = 1e7, FEE = .004;
const symOf = o => Object.keys(RSYM).find(y => RSYM[y] === o);
const bell = s => (rnd(s) + rnd(s) + rnd(s) + rnd(s) - 2) * 1.73;
function newMarket(s) { s.mkt = { q: {}, hot: null, phase: s.econ ? s.econ.k : 0 }; for (const y in STOCK) s.mkt.q[y] = { p: STOCK[y].p, f: STOCK[y].p, h: [STOCK[y].p] }; for (const y in RSYM) if (s.co[RSYM[y]].gone !== 'none') { const p = rivalPrice(s, y, 1); s.mkt.q[y] = { p, f: 1, h: [p] }; } }
const rivalPrice = (s, y, sent) => Math.max(.02, +(Math.max(0, group(s, RSYM[y]).eq) / sharesOf(s, y) * .92 * sent).toFixed(3)); // never below what their board would call the floor
const priceOf = (s, y) => s.mkt.q[y] ? s.mkt.q[y].p : 0;
const heldPct = (s, o) => stakeOf(s, symOf(o)); // your own shares and the company's, counted once. See raid.js
const live = (s, y) => !RSYM[y] || !s.co[RSYM[y]].gone;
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
  k.phase = phase; // the outlook is already priced in; only surprises drive the next return
  if (k.hot && s.week > k.hot.to) k.hot = null;
  if (!k.hot && rnd(s) < .09) { const ys = Object.keys(STOCK).filter(y => STOCK[y].sec !== 'Fund'), y = ys[rnd(s) * ys.length | 0], up = rnd(s) < .54; k.hot = { y, up, to: s.week + 3, t: `${STOCK[y].n} ${MNEWS[up ? 'up' : 'down'][rnd(s) * 4 | 0]}.` }; const j = up ? 1.07 : .92; k.q[y].f *= j; k.q[y].p *= j; }
  for (const y in STOCK) { const c = STOCK[y], q = k.q[y]; const shock = bell(s), news = bell(s); // unchanged number of random draws
    const vol = c.v * (changed ? 1 + Math.abs(c.b) * .45 : 1);
    q.p = Math.max(.5, +(q.p * Math.exp((c.g - c.v * c.v * 5) / 52 + shock * vol * .45 + news * c.v * .25)).toFixed(3)); q.f = q.p; q.h.push(q.p); if (q.h.length > 105) q.h.shift(); }
  for (const y in RSYM) { const q = k.q[y]; if (!live(s, y)) continue; q.f = clamp(q.f + (1 - q.f) * .05 + bell(s) * .02, .7, 1.4); q.p = rivalPrice(s, y, q.f); q.h.push(q.p); if (q.h.length > 105) q.h.shift(); }
  for (const y in RSYM) { const h = s.me.port[y]; if (!h || live(s, y)) continue; const c = s.co[RSYM[y]], x = Math.max(0, c.cash - c.debt) * h.n / sharesOf(s, y); const net = personalSale(s, x, h.cost); s.me.cash += net; delete s.me.port[y]; say(s, `${CO[RSYM[y]]} is gone. Your shares paid out ${usd(net)} after tax.`, x > 0 ? '' : 'bad'); }
  for (const y in RSYM) { const h = s.fund && s.fund.port[y]; if (!h || live(s, y)) continue; const c = s.co[RSYM[y]], x = Math.max(0, c.cash - c.debt) * h.n / sharesOf(s, y); s.co.you.cash += x; book(s, 'prop', x); realizedShares(s, x, h.cost); delete s.fund.port[y]; say(s, `${CO[RSYM[y]]} is gone. The company's shares paid out ${usd(x)}.`, x > 0 ? '' : 'bad'); }
  if (s.week % 13 === 0) { let d = 0; for (const y in s.me.port) d += s.me.port[y].n * priceOf(s, y) * divOf(s, y) / 4; if (d > 1) { const net = personalIncome(s, 'dividends', d); s.me.cash += net; if (d > 500) say(s, `Your shares paid ${usd(net)} in dividends after tax.`, 'good'); } }
}
// ---------- startups ----------
const VCN = [['Pillow', 'Key', 'Lobby', 'Porter', 'Snooze', 'Harbor', 'Tandem', 'Kite', 'Maple', 'Orbit'], ['ly', 'Works', 'Loop', 'Nest', 'Post', 'Grid', 'Kit', 'Lane']];
const VCD = ['An app that finds lost luggage by smell.', 'Self-making beds. The demo bed is very confident.', 'Keys you cannot lose, because they follow you.', 'Room service by drone, windows permitting.', 'Turns old hotel soap into new hotel soap.', 'A translator for people who mumble.', 'Tiny saunas for tiny apartments.', 'Rents out empty lobbies at night.', 'Maps of every quiet place in a city.', 'Umbrellas that text you when it rains.'];
function vcWeek(s) {
  const v = s.vc; v.offers = v.offers.filter(o => o.until > s.week); if (v.offers.length < 2 && rnd(s) < .14) { const q = rnd(s), size = clamp(Math.round(s.me.cash * (.08 + rnd(s) * .2) / 1e4) * 1e4, 25e3, 5e6); v.offers.push({ id: s.nid++, n: VCN[0][rnd(s) * 10 | 0] + VCN[1][rnd(s) * 8 | 0], d: VCD[rnd(s) * VCD.length | 0], ask: size, q, team: clamp(Math.round(1 + q * 3 + rnd(s) * 1.6), 1, 5), idea: clamp(Math.round(1 + q * 2 + rnd(s) * 2.4), 1, 5), until: s.week + 6 }); }
  for (const x of v.held) if (s.week >= x.due) { const r = rnd(s), m = r < .66 - x.q * .24 ? 0 : r < .9 - x.q * .18 ? .3 + rnd(s) * 1.2 : r < .985 - x.q * .05 ? 2 + rnd(s) * 2 : 7 + rnd(s) * 6, out = Math.round(x.in * m); const net = personalSale(s, out, x.in); s.me.cash += net; x.done = 1; say(s, m === 0 ? `${x.n} shut down. Your ${usd(x.in)} is gone.` : `${x.n} was sold. Your ${usd(x.in)} came back as ${usd(net)} after tax.`, m > 1 ? 'good' : 'bad'); if (m > 7) s.me.glow += 10; }
  v.held = v.held.filter(x => !x.done);
}
function backVc(s, id) { const o = s.vc.offers.find(x => x.id === id); if (!o || s.me.cash < o.ask) return false; s.me.cash -= o.ask; s.vc.held.push({ n: o.n, in: o.ask, q: o.q, due: s.week + 35 + (rnd(s) * 70 | 0) }); s.vc.offers = s.vc.offers.filter(x => x !== o); say(s, `You put ${usd(o.ask)} into ${o.n}.`); return true; }
// ---------- auctions ----------
const LOTS = { paint: ['Morning on the Pier', 'Three Umbrellas', 'The Blue Lobby', 'Harbor, Asleep', 'Woman With a Suitcase', 'Last Ferry', 'Rain on Station Road', 'The Night Porter', 'Two Chairs, One Window', 'Breakfast for Nobody', 'Lighthouse at Noon'], vase: ['Tide Vase', 'Vase With Foxes', 'The Leaning Urn', 'Vase With a Crack', 'The Blue Jug', 'Heron Vase'], clock: ['Station Clock No. 4', 'Captain\'s Clock', 'The Late Clock', 'Ballroom Clock', 'The Clock With No Hands'], stamp: ['The Upside Down Gull', 'One Cent Lighthouse', 'The Two Penny Trout', 'Airmail, Wrong Way Up'] };
const lotsLeft = (s, k) => LOTS[k].filter(n => !s.me.art.some(x => x.n === n)); // nobody sells you what is already on your wall
function auctionWeek(s) { if (s.auc && s.week >= s.auc.until) { if (!s.auc.over) say(s, `${s.auc.n} sold to someone else.`); s.auc = null; } const ks = Object.keys(LOTS).filter(k => lotsLeft(s, k).length); if (!s.auc && s.week > 12 && s.week % 9 === 0 && ks.length) { const k = ks[(rnd(s) * 5 | 0) % ks.length], left = lotsLeft(s, k), base = Math.max(3e4, Math.min(12e6, meWorth(s) * .12, 12e6)) * (.4 + rnd(s) * 1.2), val = Math.round(base / 1e3) * 1e3, est = Math.round(val * (.72 + rnd(s) * .6) / 1e3) * 1e3; s.auc = { k, n: left[rnd(s) * left.length | 0], seed: rnd(s) * 1e6 | 0, val, est, price: Math.round(est * .45 / 1e3) * 1e3, lead: null, caps: { mer: val * (.55 + rnd(s) * .6), cro: val * (.45 + rnd(s) * .75), gal: val * (.6 + rnd(s) * .35) }, until: s.week + 3, looked: false }; say(s, `The auction house has ${s.auc.n} up for sale.`, 'deal'); } carLot(s); }
// Rare cars come up twice a year or so, in weeks when no other lot can be open. s.wheels holds their own dice, so a car lot never changes how the rest of a game plays out
const CARGAP = 18, CARAT = 13, carsLeft = s => rareCars.filter(k => !owns(s, k) && meWorth(s) >= THING[k].c * .5); // nobody calls you about a car you could never bid on
function carLot(s) {
  if (s.auc || s.week <= CARAT || s.week % CARGAP !== CARAT) return; const ks = carsLeft(s); if (!ks.length) return;
  const d = s.wheels, car = ks[rnd(d) * ks.length | 0], val = THING[car].c, est = Math.round(val * (.8 + rnd(d) * .45) / 1e3) * 1e3;
  s.auc = { k: 'car', car, n: THING[car].n, seed: 1, val, est, price: Math.round(est * .45 / 1e3) * 1e3, lead: null, caps: { mer: val * (.85 + rnd(d) * .3), cro: val * (.75 + rnd(d) * .45), gal: val * (.9 + rnd(d) * .1) }, until: s.week + 3, looked: false }; say(s, `A rare car is up for auction: ${s.auc.n}.`, 'deal');
}
const wheelsStart = s => { s.wheels = { seed: s.wheels && Number.isInteger(s.wheels.seed) ? s.wheels.seed : s.seed ^ 0x2c4a57 }; if (s.auc && s.auc.k === 'car' && !(THING[s.auc.car] && THING[s.auc.car].rare)) s.auc = null; };
const nextLot = s => { const art = 9 - s.week % 9, car = (CARAT - s.week % CARGAP + CARGAP - 1) % CARGAP + 1; return carsLeft(s).length ? Math.min(art, car) : art; };
const BIDDER = { mer: 'Helena Voss', cro: 'Dex Crowley', gal: 'A quiet gallery' };
const aucStep = a => Math.max(1000, Math.round(a.price * .08 / 1e3) * 1e3);
const lookCost = a => Math.max(500, Math.round(a.est * .02));
function look2(s) { const a = s.auc; if (!a || a.looked || s.me.cash < lookCost(a)) return false; s.me.cash -= lookCost(a); a.looked = true; return true; }
function bidUp(s, jump = 1) { const a = s.auc; if (!a || a.over) return { ok: 0 }; const my = a.price + aucStep(a) * jump; if (s.me.cash < my) return { ok: 0, msg: 'You do not have that much personal cash.' }; a.price = my; a.lead = 'you'; const r = Object.keys(a.caps).filter(k => a.caps[k] >= my + aucStep(a) && !(k !== 'gal' && s.co[k].gone) && !(jump > 1 && a.caps[k] < my * 1.2 && rnd(s) < .5)).sort((x, y) => a.caps[y] - a.caps[x]); if (r.length) { a.lead = r[rnd(s) * Math.min(2, r.length) | 0]; a.price = my + aucStep(a); return { ok: 1, by: a.lead }; } s.me.cash -= my; if (a.k === 'car') s.me.things[a.car] = { w: s.week, p: priceNow }; else s.me.art.push({ k: a.k, n: a.n, seed: a.seed, val: a.val, paid: my, w: s.week }); a.over = 1; s.me.glow += 3; s.wins = (s.wins || 0) + 1; say(s, `You won ${a.n} for ${usd(my)}.${a.val > my ? ' Experts say it was a good buy.' : ''}`, 'good'); return { ok: 1, won: 1 }; }
function sellArt(s, i) { const x = s.me.art[i]; if (!x) return false; const proceeds = x.val * .92, net = personalSale(s, proceeds, Number.isFinite(x.paid) && x.paid >= 0 ? x.paid : proceeds); s.me.cash += net; s.me.art.splice(i, 1); say(s, `You sold ${x.n} for ${usd(net)} after tax.`); return true; }
// ---------- the rich list ----------
// real fortunes at the top, so nobody gets to number one. Each step near the bottom is about four times the one below it
const RICH = [['Augusta Finch', 'Shipping', 184e9, .05], ['Leopold Strand', 'Chips', 121e9, .07], ['Wilhelmina Oyelaran', 'Medicine', 46e9, .06], ['Cassius Roe', 'Concrete', 17e9, .05], ['Ottoline Park', 'Perfume', 64e8, .05], ['Barnaby Quill', 'Elevators', 23e8, .05], ['Ximena Duarte', 'Coffee carts', 62e7, .05], ['Hollis Grange', 'Orchards', 11e7, .04], ['Petra Lindholm', 'Ferries', 32e6, .04], ['Gus Mallory', 'Parking lots', 9e6, .04], ['Dot Whitaker', 'Laundromats', 2e6, .03]];
const richList = s => [...RICH.map(([n, w, x, g]) => ({ n, w, x: x * Math.pow(1 + g, s.week / 52) * (1 + (econ(s) - 1) * 1.2) })), { n: youName(s), w: s.founder.n ? `You. ${s.founder.co || 'Hotels'}` : s.founder.co || 'Hotels', x: stake(s), you: 1 }].sort((a, b) => b.x - a.x);
const rankOf = s => richList(s).findIndex(x => x.you) + 1;
// ---------- calls and choices ----------
const boss = h => h.gm || { name: 'Your old manager', face: 1, k: 1, mood: 50 }; // they may leave while the message waits
EV.push(
  { t: 'A manager with a problem', p: h => ({ name: boss(h).name, face: boss(h).face, bg: '#2f7f86' }), f: s => pick(s, h => h.gm && h.gm.mood < 70), b: h => `"I have covered four night shifts this week at ${h.name}. I am not quitting. I am just telling you before I start thinking about it."`,
    c: h => [[`Pay for extra help, ${usd(h.rooms * 90 * priceNow)}`, s => { pay(s, h.rooms * 90 * priceNow); boss(h).mood = Math.min(100, boss(h).mood + 20); h.rep += 2; }], ['Thank them and move on', () => { boss(h).mood -= 14; }]] },
  { t: 'The manager has an idea', p: h => ({ name: boss(h).name, face: boss(h).face, bg: '#2f7f86' }), f: s => pick(s, h => h.gm && h.gm.k > 4 && !h.idea), b: h => `"Give me ${usd(h.rooms * 150 * priceNow)} and let me redo the check-in at ${h.name}. If it flops, take it out of my hide."`,
    c: h => [['Let them try it', s => { pay(s, h.rooms * 150 * priceNow); h.idea = 1; if (rnd(s) < (.5 + boss(h).k * .04)) { h.rep += 9; boss(h).mood = Math.min(100, boss(h).mood + 15); boss(h).k = Math.min(10, boss(h).k + .4); say(s, `The new check-in at ${h.name} is a hit.`, 'good'); } else { boss(h).mood -= 5; say(s, `The new check-in at ${h.name} confused everyone.`, 'bad'); } }], ['Not this year', () => { boss(h).mood -= 6; }]] },
  { t: 'The winter gala', f: s => s.me && s.me.cash > 6e4 && s.week > 20 && { r: 1 }, b: () => 'The children\'s hospital is holding its gala, and they have you down for a table. Everyone who matters will be there, including your rivals.',
    c: (h, s) => { const x = clamp(Math.round(s.me.cash * .06 / 5e3) * 5e3, 5e3, 5e5); return [[`Give ${usd(x)} of your own money`, s => { s.me.cash -= x; s.me.glow += 9; mine(s).forEach(h => { h.rep += 1; }); say(s, 'Your name is on a new playroom.', 'good'); }], ['Send regrets', () => { }]]; } },
  { t: 'Magazine cover', f: s => s.me && s.me.fame > 14 && pick(s), b: h => `A business magazine wants you on the cover, photographed at ${h.name}. The writer has a reputation for sharp questions.`,
    c: h => [['Sit for the interview', s => { const liked = rnd(s) < .68; hangHotel(s, 'cover', h, { q: liked ? 1 : 0 }); if (liked) { s.me.glow += 12; h.rep += 5; say(s, 'The cover story called you "the last romantic in the hotel business."', 'good'); } else { s.me.glow -= 4; h.rep -= 4; say(s, 'The story was mostly about your parking.', 'bad'); } }], ['Say you are busy', () => { }]] });
EV.push(
  { t: 'A school trip', f: s => pick(s, h => h.occ < .85), b: h => `Forty children and two very tired teachers want three nights at ${h.name}. The coach is already on the road.`,
    c: h => [[`Take them in for ${usd(h.rooms * 80 * priceNow)}`, s => { pay(s, -h.rooms * 80 * priceNow); h.cond -= 3; h.rep -= 1; }], ['Say you are full', () => { }], ['Take them in for free', s => { pay(s, h.rooms * 20 * priceNow); h.rep += 5; say(s, `The whole school drew pictures of ${h.name}.`, 'good'); }]] },
  { t: 'A regular has a birthday', f: s => pick(s, h => h.rep > 50), b: (h, s) => { const j = Math.max(0, (s.birthdayCount || 1) - 1), n = FIRST[j % FIRST.length] + ' ' + LAST[Math.floor(j / FIRST.length) % LAST.length]; return `${n}, a regular at ${h.name}, has a birthday on Thursday and has not told anyone.`; },
    c: h => [[`Throw a birthday party, ${usd(h.rooms * 25 * priceNow)}`, s => { pay(s, h.rooms * 25 * priceNow); h.rep += 3; say(s, 'The guest cried a little. So did the cook.', 'good'); }], ['Leave a card in the room', () => { h.rep += 1; }]] },
  { t: 'The power is out', f: s => pick(s), b: h => `The whole street is dark, and ${h.name} has a lobby full of people holding phones up like candles.`,
    c: h => [[`Rent a generator for ${usd(h.rooms * 60 * priceNow)}`, s => { pay(s, h.rooms * 60 * priceNow); h.rep += 2; }], ['Hand out real candles and tell stories', s => { if (rnd(s) < .5) { h.rep += 4; say(s, 'Guests called it the best night of the trip.', 'good'); } else { h.rep -= 5; say(s, 'Someone set off the sprinklers.', 'bad'); } }]] },
  { t: 'A new sofa supplier', f: s => pick(s, h => h.cond < 80 && !h.work), b: h => `A closing department store will sell you its lobby furniture for ${h.name}. It is very green.`,
    c: h => [[`Take it all for ${usd(h.rooms * 110 * priceNow)}`, s => { pay(s, h.rooms * 110 * priceNow); h.cond += 6; say(s, 'The green grows on you. People photograph it.', 'good'); }], ['Keep the old chairs', () => { }]] });
// ---------- goals, added at the end because saves store their position ----------
GO.push(
  { t: 'Hire a general manager', h: 'A good one lifts a hotel every single week. Look at your office, under Managers.', r: 1e4, go: 'people', p: s => mine(s).some(h => h.gm) ? 1 : 0 },
  { t: 'Pay yourself', h: 'You own the place. Set a salary or take a payout.', r: 0, go: 'you', p: s => s.me && (s.me.paid || s.me.divs > 0) ? 1 : 0 },
  { t: 'Buy your first home', h: 'You have been sleeping above the lobby.', r: 0, go: 'shop', p: s => s.me ? (Object.keys(s.me.things).some(k => THING[k].cat === 'home') ? 1 : Math.min(.99, s.me.cash / THING.loft.c)) : 0 },
  { t: 'Win an auction', h: 'New lots arrive every nine weeks.', r: 0, go: 'auction', p: s => s.wins ? 1 : 0 },
  { t: 'Own 10% of a rival', h: 'At 25% they stop fighting you, and a buyout gets cheaper. Outlasting a rival counts too.', r: 0, go: 'stocks', p: s => Math.max(...foes(s).map(o => s.co[o].gone ? .1 : heldPct(s, o))) / .1 },
  { t: 'Reach the top 8 on the rich list', h: 'Orchards made Hollis Grange rich. Hotels can do better.', r: 0, go: 'rich', p: s => s.me ? clamp((12 - rankOf(s)) / 4, 0, 1) : 0 });
const ORDER = [0, 1, 14, 2, 3, 15, 4, 5, 6, 8, 7, 9, 16, 10, 11, 18, 12, 13, 19, 17]; // growing the company comes first, side goals wait at the end
BADGE.push(['gm', 'Good people', 'Have five general managers at once', s => mine(s).filter(h => h.gm).length >= 5], ['rose', 'From the front desk', 'Promote a general manager to department head', s => Object.values(s.team).some(p => p && p.rose)], ['home', 'Somewhere to sleep', 'Buy a home', s => s.done.includes(16) || homesOf(s).length > 0], ['gulls', 'Take me out', 'Buy into the Avalon Gulls', s => owns(s, 'team')], ['art', 'An eye for it', 'Own five auction pieces', s => s.me.art.length >= 5], ['rich', 'Three commas', 'Be worth a billion dollars', s => stake(s) >= 1e9], ['sig', 'Five out of five', 'Create a perfect signature', s => s.sig.list.some(x => x.q === 5)]);
// ---------- each week, and older saves ----------
function lifeWeek(s, salary) { gmWeek(s); careWeek(s); labsWeek(s); marketWeek(s); vcWeek(s); auctionWeek(s); meWeek(s, salary); hqWeek(s); lawWeek(s); boardWeek(s); empireWeek(s); fundWeek(s); lotsWeek(s); firmsWeek(s); hallWeek(s); crewWeek(s); starsWeek(s); acaWeek(s); benWeek(s); stdWeek(s); bankWeek(s); bondWeek(s); houseWeek(s); raidWeek(s); coverWeek(s); fundWeek_(s); }
function lifeStart(s) { roomsStart(s); extrasStart(s); promoStart(s); voiceStart(s);
  starsStart(s); coverStart(s);
  acaStart(s);
  benStart(s);
  stdStart(s);
  bankStart(s);
  bondStart(s);
  houseStart(s);
  raidStart(s);
  if (!Number.isInteger(s.ed)) s.ed = s.week; hqStart(s); boardStart(s); agendaStart(s); empireStart(s); fundStart(s); firmsStart(s); hallStart(s); crewStart(s); doorsStart(s); s.founder = founderOf(s.founder);
  execsStart(s);
  s.me = { cash: 0, pay: 0, things: {}, port: {}, art: [], glow: 0, fame: 0, divs: 0, rec: [0, 0], ...s.me };
  for (const h of s.hotels) { if (h.deco && !DECO[h.deco.k]) h.deco = null; if (h.o !== 'you') for (const k of ['gm', 'deco', 'con']) if (h[k]) h[k] = null; }
  for (const k in s.me.things) if (!THING[k]) delete s.me.things[k]; worldStart(s); letsStart(s); lotsStart(s); giveStart(s); for (const y in s.me.port) if (!STOCK[y] && !RSYM[y]) delete s.me.port[y];
  if (s.care === undefined) s.care = 0; if (!s.law) s.law = {}; if (!s.biz) s.biz = {}; ventureStart(s); sigsStart(s); if (!s.vc) s.vc = { offers: [], held: [] }; if (s.auc === undefined) s.auc = null; wheelsStart(s); if (!s.gms) newGms(s); if (!s.mkt) newMarket(s); if (!Number.isInteger(s.mkt.phase) || s.mkt.phase < 0 || s.mkt.phase > 3) s.mkt.phase = s.econ ? s.econ.k : 0; return s;
}
// ---------- answers for the screens ----------
// f averaged over the four seasons, with no festival in town
function yearly(s, f) { const w = s.week, b = s.boost; s.boost = Array(s.towns * 3).fill(1); let x = 0; for (const q of [0, 13, 26, 39]) { s.week = w + q; x += f(); } s.week = w; s.boost = b; return x / 4; }
const bestRate = (s, h) => { const f = fair(h); let b = -Infinity; for (let r = .65; r < 1.16; r += .1) b = Math.max(b, profitAt(s, h, Math.round(f * r))); return b; };
const yearProfit = (s, h) => shut(h) ? null : Math.round(yearly(s, () => h.mgr ? bestRate(s, h) : profitAt(s, h, h.rate)) * 52);
function buyerForecast(s, h) {
  if (shut(h)) return null;
  if (h.o === 'you') return yearProfit(s, h);
  const hotel = { ...h, o: 'you', flag: null, brandK: undefined, surge: 0, war: 0, con: null, gm: null, crew: null, shop: null, deco: null, px: 0, care: null, kept: null, mgr: false };
  const t = { ...s, hotels: s.hotels.map(x => x.id === h.id ? hotel : x) };
  return yearProfit(t, hotel);
}
// Forecast a new hotel at its settled condition and reputation, with a managed rate.
// Compare the existing street with and without the extra supply, no live state changes.
function lotForecast(s, d, slot, type) {
  const cost = buildCost(s, type, d, slot), h = { id: s.nid, o: 'you', d, slot, t: type, rooms: 60, am: [], cond: 92, rep: 70, staff: 1, ads: 0, mgr: true, rate: 0 };
  const t = { ...s, week: s.week + WEEKS.build, boost: Array(s.towns * 3).fill(1), hotels: [...s.hotels, h] };
  h.rate = bestAsk(t, h); h.rep = repAim(t, h); h.rate = bestAsk(t, h);
  const weekly = Math.round(yearProfit(t, h) / 52), nearby = mine(s).filter(x => x.d === d && !shut(x));
  const total = x => yearly(x, () => nearby.reduce((n, a) => n + profitAt(x, a, a.mgr ? bestAsk(x, a) : a.rate), 0));
  const displaced = Math.max(0, Math.round(total({ ...t, hotels: s.hotels }) - total(t)));
  return { cost, weekly, displaced, net: weekly - displaced, payback: weekly > displaced ? cost / (weekly - displaced) / 52 : null };
}
const capRate = (s, h) => { const y = yearProfit(s, h); return y === null ? null : y / Math.max(1, value(h)); };
// what a department head of skill k is worth each week against an empty chair, before their pay
function roleSaves(s, r, k) {
  const was = s.team[r], hs = mine(s).filter(h => !shut(h)), at = p => { s.team[r] = p; return yearly(s, () => hs.reduce((a, h) => a + profitAt(s, h, h.rate), 0)) - s.co.you.debt * rateOf(s) / 52; }; if (!ROLE[r]) return 0;
  if (r === 'dev') return Math.round(mine(s).reduce((a, h) => a + h.rooms * T[h.t].ref * .6, 0) / 160 * .03 * k); // a refresh at every hotel about every three years
  const x = Math.round(at({ k }) - at(null)); s.team[r] = was; return x;
}
// Same rate search as bestRate, but return the winning rate, or the running cost at it.
const bestAsk = (s, h) => { const f = fair(h); let b = -Infinity, rate = h.rate; for (let r = .65; r < 1.16; r += .1) { const x = Math.round(f * r), p = profitAt(s, h, x); if (p > b) { b = p; rate = x; } } return rate; };
const bestRateCost = (s, h) => sum(costs(s, h, forecast(s, h, bestAsk(s, h)) * full(h)));
// What your hotels on one street make a week over the coming year, with every job there finished. Each hotel of yours asks the rate that pays it best, and the other
// managers move theirs, four weeks at a time. New rooms take guests from your own hotels as well, and the street cuts its rates to win them back. Played on copies, so nothing is changed
const STREETSTEP = 4;
function streetYear(s, d) {
  const t = { ...s, feed: [], fresh: [], boost: Array(s.towns * 3).fill(1), hotels: s.hotels.map(h => h.d === d ? { ...h, am: [...h.am] } : h) }, hs = t.hotels.filter(h => h.d === d), own = hs.filter(h => h.o === 'you'); let x = 0, n = 0;
  for (const h of hs) if (h.work) finish(t, h);
  for (let w = 0; w < 52; w += STREETSTEP) {
    t.week = s.week + w; for (const h of own) h.rate = bestAsk(t, h); for (const h of own) x += profitAt(t, h, h.rate); n++;
    for (const [h, free] of alloc(t, d, 1)) h.occ = full(h) ? (free + conN(h)) / full(h) : 0;
    for (const h of hs) if (h.o !== 'you') for (let i = 0; i < STREETSTEP; i++) if (h.war) { h.war--; h.rate = Math.round(fair(h) * .62); } else if (h.mgr) deskRate(h);
  }
  return x / n;
}
// extra dollars a week from a finished job, averaged over a year, with the rate set well before and after. New rooms are counted for all your hotels on the street
function workGain(s, h, k, a, detail = false) {
  if (!WEEKS[k] || k === 'build' || !fits(h, k, a)) return detail ? { gross: 0, cost: 0, net: 0 } : 0;
  const keep = { plus: h.plus, more: h.more, t: h.t, rooms: h.rooms, cond: h.cond, rep: h.rep, am: h.am, work: h.work }; h.work = null; const at = k === 'wing' ? () => streetYear(s, h.d) : () => yearly(s, () => bestRate(s, h)), was = at(), costWas = detail ? yearly(s, () => bestRateCost(s, h)) : 0;
  if (k === 'refresh') { h.rep = Math.min(100, h.rep + 6 + Math.max(0, 94 - h.cond) * .2); h.cond = 94; } if (k === 'upgrade') { h.t++; h.cond = 97; h.rep = Math.max(h.rep, 62); } if (k === 'wing') { h.rooms += addN(a); h.more = (h.more || 0) + addN(a); } if (k === 'better') h.plus = [...(h.plus || []), a]; if (k === 'amen') h.am = [...h.am, a];
  const now = at(), cost = detail ? Math.round(yearly(s, () => bestRateCost(s, h)) - costWas) : 0; Object.assign(h, keep); const net = Math.round(now - was); return detail ? { gross: net + cost, cost, net } : net;
}
// an upgrade opens up more amenities, and that is where most of its money comes from. So: the hotel now with the amenities it could already have,
// against the grander one with its own, each added only if it pays back within PAYSIN years. gain: extra dollars a week, cost: what those extra amenities add to the bill, add: which they are
const PAYSIN = 8;
function upgradePlan(s, h) {
  if (h.t > 2 || !fits(h, 'upgrade')) return null; const keep = { t: h.t, cond: h.cond, rep: h.rep, am: h.am, work: h.work }, at = () => yearly(s, () => bestRate(s, h));
  const fill = () => { let cost = 0, now = at(); while (h.am.length < T[h.t].am) { const am = h.am; let best = null; for (const k in AM) if (AM[k].t <= h.t && !am.includes(k)) { const c = workCost(s, h, 'amen', k); h.am = [...am, k]; const x = at(); h.am = am; if ((x - now) * 52 * PAYSIN > c && (!best || x > best.x)) best = { k, x, c }; } if (!best) break; h.am = [...am, best.k]; now = best.x; cost += best.c; } return { cost, now }; };
  h.work = null; const was = fill(), had = h.am; h.am = keep.am; h.t++; h.cond = 97; h.rep = Math.max(h.rep, 62); const up = fill(), add = h.am.filter(k => !had.includes(k)); Object.assign(h, keep);
  return { gain: Math.round(up.now - was.now), cost: Math.max(0, up.cost - was.cost), add };
}
// each staffing level at this hotel: its pay for a week, where reputation settles, and the weekly profit once it has, with the rate set well. Nothing is changed
function staffView(s, h) {
  const keep = { staff: h.staff, rep: h.rep }, out = STAFF.map((x, i) => { h.staff = i; const pay = costs(s, h, h.nights || 0).staff, rep = repAim(s, h); h.rep = rep; const profit = yearly(s, () => bestRate(s, h)); h.rep = keep.rep; return { pay: Math.round(pay), rep: Math.round(rep), profit: Math.round(profit), mood: STAFFMOOD[i] }; });
  Object.assign(h, keep); return out;
}
// what a job really costs: the bill, plus the profit lost while the hotel is closed for it
const workBill = (s, h, k, a) => workCost(s, h, k, a) + (['upgrade', 'wing'].includes(k) ? Math.max(0, Math.round((yearProfit(s, h) || 0) / 52 * workWeeks(k, a) + sum(costs(s, { ...h, work: { k } }, 0)) * workWeeks(k, a))) : 0);
// ---------- limits on size ----------
// Share of a city is your part of its rooms. Over WATCH the city warns you. Over LIMIT, and at least 8 weeks after the
// warning, it opens an inquiry. This is a price on dominance, never a wall: one deal lifts the limit in that city for good,
// fines stay flat, and the city never takes a hotel. s.law[city] = { warn: week of the warning, calm: no inquiry before
// this week, till: you agreed to sell down by this week, free: you made a deal, so no limit }
const WATCH = .4, LIMIT = .5, NOTICE = 8, SELLBY = 26;
const inCity = (s, c) => s.hotels.filter(h => cityOf(h) === c), roomsOf = a => a.reduce((n, h) => n + h.rooms, 0);
const share = (s, c, o = 'you') => roomsOf(inCity(s, c).filter(h => h.o === o)) / (roomsOf(inCity(s, c)) || 1);
// your share if you also owned these hotels, or built this many new rooms
const shareWith = (s, c, more, built = 0) => (roomsOf(inCity(s, c).filter(h => h.o === 'you' || more.includes(h))) + built) / (roomsOf(inCity(s, c)) + built || 1);
const cityVal = (s, c) => inCity(s, c).filter(h => h.o === 'you').reduce((a, h) => a + value(h), 0);
const lawDeal = (s, c) => Math.round(Math.max(25e4 * priceNow, cityVal(s, c) * .03)), lawFine = (s, c) => Math.round(cityVal(s, c) * .015), lawFight = (s, c) => Math.round(cityVal(s, c) * .005);
const lawOdds = (s, c) => clamp(.6 - Math.max(0, share(s, c) - LIMIT) * .4, .4, .6), lawRow = (s, c) => s.law[c] || (s.law[c] = { warn: 0, calm: 0, till: 0, n: 0 });
const parkIn = (s, c) => { pay(s, lawDeal(s, c)); Object.assign(lawRow(s, c), { free: 1, till: 0 }); };
function cityDeal(s, c) { const x = lawDeal(s, c); if (lawRow(s, c).free || s.co.you.cash < x || share(s, c) <= WATCH) return false; parkIn(s, c); say(s, `${CITY[c].n} has a new park with your name on it. There is no limit on you here anymore.`, 'good'); return true; }
const fineIn = (s, c) => { const f = Math.min(lawFine(s, c), Math.max(0, s.co.you.cash)); pay(s, f); s.law[c].n++; s.law[c].calm = s.week + 104; return f; }, finePaid = (s, c) => usd(fineIn(s, c));
// cities that are ready at the same time write one letter together, and the next letter is at least a quarter away (#431)
function lawWeek(s) {
  const ripe = [];
  for (const c of towns(s)) {
    const x = share(s, c), l = s.law[c]; if (l && l.free) continue; if (x <= WATCH && !(l && l.till)) { if (l) l.warn = 0; continue; }
    const r = lawRow(s, c); if (!r.warn) { r.warn = s.week; say(s, `You own ${Math.round(x * 100)}% of the rooms in ${CITY[c].n}. Past half, the city opens an inquiry.`, 'bad'); }
    if (r.till && x <= LIMIT) { r.till = 0; say(s, `${CITY[c].n} closed its case. You are back under the limit.`, 'good'); }
    else if (r.till && s.week >= r.till) { r.till = 0; say(s, `You did not sell down in time. ${CITY[c].n} fined you ${finePaid(s, c)}.`, 'bad'); }
    else if (r.till) { const n = r.till - s.week; if (n === 13 || n === 4) say(s, `${n} weeks left to sell down in ${CITY[c].n}.`, 'bad'); }
    else if (!s.ev && x > LIMIT && s.week - r.warn >= NOTICE && s.week >= r.calm) ripe.push(c);
  }
  if (ripe.length && !s.ev && s.week >= (s.lawNext || 0)) { s.lawNext = s.week + 13; s.ev = { i: EVI('The city opens an inquiry'), x: ripe.length > 1 ? { c: ripe[0], cs: ripe } : { c: ripe[0] } }; }
}
// one answer for several cities. Each city still settles or goes to court on its own terms
function lawMany(s, cs) {
  const sum = f => cs.reduce((a, c) => a + f(s, c), 0), d = sum(lawDeal), f = sum(lawFine), q = sum(lawFight), cash = s.co.you.cash, names = listOf(cs.map(c => CITY[c].n)), o = [];
  if (cash >= d) o.push([`Build a park in each for ${usd(d)}. No limit in any of them, ever again`, s => { cs.forEach(c => parkIn(s, c)); say(s, `${names} have new parks with your name on them. There is no limit on you there anymore.`, 'good'); }]);
  if (cash >= f) o.push([`Pay ${usd(f)} in fines. They return in two years`, s => { say(s, `You paid ${usd(cs.reduce((a, c) => a + fineIn(s, c), 0))} in fines to ${names}.`); }]);
  if (cash >= f + q) o.push([`Fight them all for ${usd(q)}. About ${Math.round(sum(lawOdds) / cs.length * 100)}% to win five years in each, or pay that fine too`, s => {
    const odds = cs.map(c => lawOdds(s, c)); pay(s, q); const won = cs.filter((c, i) => rnd(s) < odds[i]), lost = cs.filter(c => !won.includes(c)); won.forEach(c => { lawRow(s, c).calm = s.week + 260; }); const x = lost.reduce((a, c) => a + fineIn(s, c), 0);
    say(s, [won.length ? `The court sided with you on ${listOf(won.map(c => CITY[c].n))}.` : '', lost.length ? `You lost over ${listOf(lost.map(c => CITY[c].n))} and paid ${usd(x)} in fines.` : ''].filter(Boolean).join(' '), won.length >= lost.length ? 'good' : 'bad'); }]);
  o.push([`Sell down to half in each within ${SELLBY} weeks`, s => { cs.forEach(c => { lawRow(s, c).till = s.week + SELLBY; }); say(s, `You have ${SELLBY} weeks to get down to half of the rooms in ${names}.`); }]); return o;
}
// saves remember events by position, so add new ones after the last one in money.js
EV.push({ t: 'The city opens an inquiry', skip: 1, p: () => ({ name: 'Ines Calloway', face: 61, bg: '#4a5a6a' }), f: () => null,
  b: (h, s, x) => x.cs ? `"You own more than half of the rooms in ${x.cs.length} cities: ${listOf(x.cs.map(c => `${CITY[c].n} (${Math.round(share(s, c) * 100)}%)`))}. The line is half. But these cities need parks, and I am a reasonable woman."` : `"You own ${Math.round(share(s, x.c) * 100)}% of the rooms in ${CITY[x.c].n}. The line is half. But this city needs a park, and I am a reasonable woman."`,
  c: (h, s, x) => { if (x.cs) return lawMany(s, x.cs); const c = x.c, r = lawRow(s, c), d = lawDeal(s, c), f = lawFine(s, c), q = lawFight(s, c), k = lawOdds(s, c), cash = s.co.you.cash, o = [];
    if (cash >= d) o.push([`Build the park for ${usd(d)}. No limit here, ever again`, s => { cityDeal(s, c); }]);
    if (cash >= f) o.push([`Pay a ${usd(f)} fine. They return in two years`, s => { say(s, `You paid ${CITY[c].n} a ${finePaid(s, c)} fine.`); }]);
    if (cash >= f + q) o.push([`Fight it for ${usd(q)}. ${Math.round(k * 100)}% to win five years, or pay the fine too`, s => { pay(s, q); if (rnd(s) < k) { r.calm = s.week + 260; say(s, `The court sided with you. ${CITY[c].n} will leave you alone for five years.`, 'good'); } else say(s, `The court sided with the city. You paid a ${finePaid(s, c)} fine.`, 'bad'); }]);
    o.push([`Sell down to half within ${SELLBY} weeks`, s => { r.till = s.week + SELLBY; say(s, `You have ${SELLBY} weeks to get down to half of the rooms in ${CITY[c].n}.`); }]); return o; } });
EV.push({ t: 'The board meets', skip: 1, p: (h, s, x) => SEAT[s.board.seats[x.i].p], f: () => null,
  b: (h, s, x) => { const v = s.board.seats[x.i].v; return BRING[v].t(bringCost(s, v)); },
  c: (h, s, x) => [[`Vote yes, ${usd(bringCost(s, s.board.seats[x.i].v))}`, s => boardVote(s, x.i, true)], [holdsVote(s) && s.board.seats[x.i].v !== 'cash' ? 'Vote no. You hold half the votes, so it stops here' : 'Vote no', s => boardVote(s, x.i, false)]] });
// ---------- which screens are open yet ----------
Object.assign(OPEN, { people: s => s.done.length > 0 || s.week > 5, labs: s => mine(s).length > 1 || s.week > 20, firms: s => OPEN.labs(s), stocks: s => s.week > 13 || s.me.cash > 2000, vc: s => s.week > 25 && s.me.cash > 15000 || s.vc.held.length > 0, shop: OPEN.you, auction: s => s.week > 12, rich: OPEN.you });
Object.assign(LOCK, { people: 'Refresh your hotel first.', labs: 'Opens when you own two hotels.', firms: 'Opens when you own two hotels.', stocks: 'Opens in week 14, or once you have paid yourself a little.', vc: 'Founders call once you have $15,000 of your own money, after week 25.', shop: LOCK.you, auction: 'The auction house opens in week 13; lots arrive on their own schedule.', rich: LOCK.you });
