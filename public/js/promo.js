// Room to Grow: marketing, for one hotel and for the whole company. Rules only, no drawing.
// h.promo[k] is one campaign at a hotel, s.promo.on[k] one that the company runs for every hotel: { l: level, r: how well known it is by now, w: week it started, n: rooms sold a week back then }.
// h.ads is the old ad deal. A save that has one keeps its exact cost and effect until the player ends it, and it is no longer sold. With nothing running, every function here changes nothing.
const REACH = [0, .5, .8, 1], PRICE = [0, 1, 2, 3.2]; // three times the money never buys three times the guests
const BRANDLIFT = .55; // points of brand strength a week from a brand campaign everybody knows, less as the brand gets strong
const LEVEL_N = ['Off', 'Small', 'Medium', 'Large'];
// s: pull on business, leisure and groups at full reach. up and down: how much of the way it moves each week. It never fades slower than it builds, so stopping early is no trick
// c: weekly price of the small one, for each dollar a full house takes in a week. cut: part of the room money that goes with it
const PROMO = {
  board: { n: 'Highway billboard', c: .0125, s: [.17, .17, .03], up: .12, down: .15, d: 'Drivers who had not picked a place yet.', tip: 'Best for a motel. Takes about two months to sink in.' },
  writer: { n: 'Travel writer visits', c: .014, s: [.05, .27, .04], up: 0, down: .08, d: 'A free stay, and then an honest story.', tip: 'They write what they see. A worn hotel gets a bad story.' },
  wedding: { n: 'Wedding packages', c: .0125, s: [0, .05, .85], up: .15, down: .2, d: 'Forty cousins, two nights, one cake.', tip: 'Needs a ballroom, a garden or a restaurant. Best in spring and summer.' },
  radio: { n: 'Local radio', c: .0135, s: [.09, .2, .12], up: .5, down: .6, d: 'A jingle by Friday, guests by Saturday.', tip: 'Best with rooms to fill, or when an event is on. Forgotten in two weeks.' },
  deal: { n: 'Seasonal deals', c: .002, s: [.07, .36, .26], up: .4, down: .5, cut: [0, .032, .06, .09], d: 'Stay three nights, pay for less.', tip: 'Best out of season. Guests who would have come anyway take the deal too.' },
  // these three run for a set number of weeks and then end. People have to forget one before it works again. rep: points of reputation a week, for each size
  flash: { n: 'Flash sale', c: .003, s: [.22, 1, .55], up: .8, down: .85, weeks: 3, rep: [0, -.3, -.45, -.6], cut: [0, .03, .05, .075], d: 'Silly prices, and a parking lot full by Friday.', tip: 'The fastest way to fill empty rooms. The crowd is hard on your name.' },
  open: { n: 'Open house', c: .036, s: [.07, .12, .12], up: .35, down: .4, weeks: 6, rep: [0, .4, .65, .85], d: 'Pie in the lobby, and a look at every floor.', tip: 'Few new guests, but the whole town starts to speak well of you.' },
  fair: { n: 'Trade fair stand', c: .0125, s: [.21, .02, .2], up: .3, down: .35, weeks: 10, d: 'A bowl of mints and a hundred business cards.', tip: 'Brings business guests and groups, the ones that radio and deals miss.' } };
const REACHOUT = {
  brand: { n: 'Brand campaign', c: .0115, s: [.08, .09, .08], up: .08, down: .1, d: 'Your name in every city, week after week.', tip: 'Builds brand strength, and a strong brand makes it work better. Needs a brand.' },
  loyal: { n: 'Loyalty program', c: .004, s: [.26, .07, .03], up: .05, down: .08, cut: [0, .007, .013, .02], d: 'The tenth night is on the house.', tip: 'Best with many hotels in several cities. Slow to build. Free nights cost a little of every stay.' },
  book: { n: 'Booking platforms', c: .0005, s: [.1, .28, .16], up: .5, down: .7, cut: [0, .035, .063, .092], d: 'Top of the page when somebody searches.', tip: 'Best for hotels with empty rooms. The platform keeps a cut of what it sells.' },
  sponsor: { n: 'Sponsorships', c: .011, s: [.07, .12, .16], up: .1, down: .14, d: 'Your sign at the races, the fair and the marathon.', tip: 'Best in cities with events on. A sponsored team can embarrass you.' } };
const promoDef = k => PROMO[k] || REACHOUT[k], onOf = (s, h, k) => PROMO[k] ? h && h.promo && h.promo[k] : s.promo && s.promo.on[k];
const fullTake = h => h.rooms * 7 * D[h.d].ref * T[h.t].m * (h.t === 1 ? D[h.d].motel : 1) * .9; // what a full house takes in a good week, so a bigger hotel buys bigger campaigns
const clampStory = h => clamp((h.cond * .5 + h.rep * .5 - 55) / 20, -1, 1); // what a writer makes of the place: under 55 the story is a bad one
const VENUE = { ball: 1, garden: .75, dine: .4, conf: .3 };
// how well a campaign suits this hotel this week: 1 is normal
function promoFit(s, h, k) {
  const occ = h.occ || 0, busy = s.boost && s.boost[h.d] > 1, own = mine(s).length;
  if (k === 'board') return [0, 1.15, .85, .5][h.t];
  if (k === 'wedding') return clamp(h.am.reduce((a, x) => a + (VENUE[x] || 0), 0), .08, 1.3) * (1 + .35 * Math.cos((s.week - 24) / 52 * 2 * Math.PI));
  if (k === 'radio') return clamp(1.7 - occ, .7, 1.3) * (busy ? 1.3 : 1);
  if (k === 'deal') return clamp(1 + (1 - season(h.d, s.week)) * 2.2, .35, 1.6);
  if (k === 'brand') return s.brand ? .6 + s.brand.str / 100 : 0;
  if (k === 'loyal') return clamp(.25 + own * .1 + new Set(mine(s).map(cityOf)).size * .1, .35, 1.3) * clamp(h.rep / 65, .5, 1.25);
  if (k === 'book') return clamp(1.75 - occ, .75, 1.35);
  if (k === 'sponsor') return busy ? 1.8 : .85;
  return 1;
}
const promoSat = (x, ads) => x > 0 ? x / (1 + (x + ads) / .7) : x; // each one more adds less
function promoRaw(s, h) {
  if (h.o !== 'you') return 0; let mix = null, x = 0;
  const add = (k, e) => { if (!e || !e.r) return; if (!mix) { const g = segs(h, h.rate), t = g.reduce((a, b) => a + b, 0) || 1; mix = g.map(v => v / t); } x += e.r * promoFit(s, h, k) * promoDef(k).s.reduce((a, v, i) => a + v * mix[i], 0); };
  if (h.promo) for (const k in h.promo) add(k, h.promo[k]); if (s.promo) for (const k in s.promo.on) add(k, s.promo.on[k]); return x;
}
const promoPull = (s, h) => { const x = promoRaw(s, h); return x ? promoSat(x, ADS[h.ads].b) : 0; }; // added to a hotel's pull, .1 is 10% more guests
// the bill at one hotel for one campaign: the price, and any cut of last week's room money. A company campaign is split over your open hotels by size
const promoFee = (h, k, l) => Math.round(fullTake(h) * promoDef(k).c * PRICE[l] / 10) * 10;
const promoCut = (h, k, l) => promoDef(k).cut ? Math.round((h.nights || 0) * h.rate * promoDef(k).cut[l]) : 0;
const promoBill = (h, k, l) => l ? promoFee(h, k, l) + promoCut(h, k, l) : 0;
function promoCost(s, h) { // what one hotel pays for marketing in a week, with its part of what the company runs
  if (h.o !== 'you') return 0; let x = 0; if (h.promo) for (const k in h.promo) x += promoBill(h, k, h.promo[k].l); if (s.promo) for (const k in s.promo.on) x += promoBill(h, k, s.promo.on[k].l); return x;
}
// ---------- what it does: the rules worked out with it and without it ----------
const promoSpots = (s, h, k) => mine(s).filter(x => !shut(x) && (!PROMO[k] || x.d === h.d)); // your other hotels on the street count too, since some guests only move over
let promoOff = null; // set while an executive tries every campaign at one hotel, see tuneAds in duties.js
function promoWorth(s, h, k, e) { // campaign as it would stand; compare the same market with and without it
  const box = PROMO[k] ? h.promo = h.promo || {} : s.promo.on, was = box[k], hs = promoSpots(s, h, k);
  const streets = [...new Set(hs.map(x => x.d))];
  const look = (v, noise) => {
    const off = !v && !was && promoOff, key = off && `${PROMO[k] ? h.id : 'co'} ${noise}`; if (off && promoOff.has(key)) { delete box[k]; return promoOff.get(key); }
    const r = look_(v, noise); if (off) promoOff.set(key, r); return r;
  };
  const look_ = (v, noise) => {
    if (v) box[k] = v; else delete box[k];
    const nights = new Map(streets.flatMap(d => alloc(s, d, noise)).map(([x, n]) => [x.id, n]));
    return hs.reduce((a, x) => {
      const q = conN(x), free = nights.get(x.id) || 0, n = free + q, rate = rt(s, x);
      // market() sets nights before calculating costs and percentage fees.
      const next = { ...x, nights: n, occ: full(x) ? n / full(x) : 0 };
      const profit = free * roomRate(s, next, rate, free) + (q ? q * x.con.rate : 0) + n * perNight(s, next) + sigLocal(s, next) - sum(costs(s, next, n));
      const paid = (PROMO[k] ? x.id === h.id : true) && v ? promoBill(next, k, v.l) : 0;
      return [a[0] + n, a[1] + profit, a[2] + paid];
    }, [0, 0, 0]);
  };
  const compare = noise => {
    const on = look(e, noise), off = look(null, noise), cost = on[2], net = Math.round(on[1] - off[1]);
    return { nights: Math.round(on[0] - off[0]), gross: net + cost, cost, net };
  };
  try {
    const typical = compare(1);
    // A nearly full motel is particularly exposed to ordinary demand swings.
    // Use the lower return in a normal/busy market, rather than promising
    // room sales that disappear as the remaining rooms fill up.
    if (h && h.t === 1 && h.occ >= .9) {
      // The coming week's forecast may be less full than the one just
      // played (e.g. an event ended). Also price a busy week like the
      // occupancy the player just saw. Do not attribute a running campaign's
      // own guests to the no-campaign market.
      // That busy week was played at the rate the hotel asked then. After the player moves the rate, the same crowd fills fewer rooms,
      // so the market is found at the old rate and the campaign is priced at the new one (#827). Saves from before keep today's rate.
      let noise = 1.07;
      if (!was || !was.r) {
        const target = Math.min(1, h.occ * 1.07), now = h.rate, then = h.bill && h.bill.at && h.bill.at.ask;
        const occAt = n => ((alloc(s, h.d, n).find(([x]) => x.id === h.id)?.[1] || 0) + conN(h)) / (full(h) || 1);
        if (then > 0) h.rate = then;
        try {
          if (occAt(noise) < target) {
            let lo = noise, hi = Math.max(noise, 2);
            while (hi < 8 && occAt(hi) < target) hi *= 2;
            for (let i = 0; i < 12; i++) {
              const mid = (lo + hi) / 2;
              if (occAt(mid) < target) lo = mid; else hi = mid;
            }
            noise = hi;
          }
        } finally { h.rate = now; }
      }
      const busy = compare(noise);
      if (busy.net < typical.net) return { ...busy, cautious: true };
    }
    return typical;
  } finally { if (was) box[k] = was; else delete box[k]; }
}
// ---------- the campaigns that end ----------
const promoLeft = (s, k, e) => promoDef(k).weeks && e && e.l ? Math.max(0, promoDef(k).weeks - (s.week - e.w)) : 0; // weeks still to run
const promoRests = (k, e) => promoDef(k).weeks && e && !e.l && e.r ? Math.max(1, Math.ceil(Math.log(.02 / Math.abs(e.r)) / Math.log(1 - promoDef(k).down))) : 0; // weeks until people have forgotten it, and it can run again
// how much of a run people hear, spread over the weeks you pay for: it builds, ends, and is forgotten
const promoRun = k => { const d = promoDef(k); let r = 0, x = 0; for (let i = 0; i < d.weeks; i++) { r += (1 - r) * d.up; x += r; } while (r > .02) { r *= 1 - d.down; x += r; } return x / d.weeks; };
// reputation at the end of a run, against the same hotel without it. It drifts back by 8% of the way each week, see market()
const promoRepEnd = (k, l) => { const d = promoDef(k); let x = 0; if (d.rep) for (let i = 0; i < d.weeks; i++) x = x * .92 + d.rep[l]; return Math.round(x * 10) / 10; };
// what one more point of reputation brings a hotel in a week, at today's rate. Nothing is changed
const promoPoint = (s, h) => { const was = h.rep, at = x => { h.rep = clamp(was + x, 0, 100); const p = profitAt(s, h, h.rate); h.rep = was; return p; }; return (at(3) - at(-3)) / 6; };
const VISITS = [0, .1, .2, .3], TALE = [0, .59, .84, .98]; // chance of a visit each week, and how much of a story is around on average
const promoSteady = (h, k, l) => k === 'writer' ? TALE[l] * clampStory(h) : REACH[l] * (promoDef(k).weeks ? promoRun(k) : 1);
const promoPlan = (s, h, k, l) => promoWorth(s, h, k, { l, r: promoSteady(h, k, l) }); // once it is as well known as it will get
const promoNow = (s, h, k) => { const e = onOf(s, h, k); return e ? promoWorth(s, h, k, e) : null; };
function setPromo(s, h, k, l) {
  if (!promoDef(k) || ![0, 1, 2, 3].includes(l) || k === 'brand' && l && !s.brand) return false; if (PROMO[k] && (!h || h.o !== 'you' || h.work && h.work.k === 'build')) return false;
  const box = PROMO[k] ? h.promo = h.promo || {} : s.promo.on, e = box[k]; if ((e ? e.l : 0) === l) return false;
  const sold = Math.round((PROMO[k] ? [h] : mine(s)).reduce((a, x) => a + (x.nights || 0), 0));
  if (l && promoRests(k, e)) return false;
  if (!l) { if (e.r) e.l = 0; else delete box[k]; } else if (e && e.l) e.l = l; else box[k] = { l, r: e ? e.r : 0, w: s.week, n: sold };
  if (l) s.promo.ever = true;
  return true;
}
const stopAds = h => { if (!h.ads) return false; h.ads = 0; return true; }; // ends the old ad deal for good
// ---------- the week ----------
const promoRoll = s => rnd(s.promo); // its own dice, so a game without marketing plays out as it always did
function promoStep(k, e) { const d = promoDef(k), to = k === 'writer' ? 0 : REACH[e.l]; e.r += (to - e.r) * (to > Math.abs(e.r) ? d.up : d.down); /* a bad story is under zero, and fades like a good one */ if (Math.abs(e.r) < .02 && !e.l) return true; }
function promoWeek(s) {
  if (!s.promo) return;
  for (const h of s.hotels) { const p = h.promo; if (!p) continue; if (h.o !== 'you') { delete h.promo; continue; }
    for (const k in p) { const e = p[k]; if (shut(h)) { e.r *= 1 - PROMO[k].down; if (promoLeft(s, k, e) === 1) e.l = 0; /* its last week went by behind closed doors */ continue; } if (promoStep(k, e)) { delete p[k]; continue; }
      const d = PROMO[k]; if (d.weeks && e.l) { if (d.rep) h.rep = clamp(h.rep + d.rep[e.l], 0, 100); if (promoLeft(s, k, e) <= 1) { e.l = 0; say(s, `The ${d.n.toLowerCase()} at ${h.name} is over.`); } }
      if (k === 'writer' && e.l && promoRoll(s) < VISITS[e.l]) { const q = clamp(clampStory(h) + (promoRoll(s) - .5) * .5, -1, 1); e.r = clamp(e.r * .4 + q * .8, -1, 1); say(s, q > .15 ? `A travel writer loved ${h.name}.` : q < -.15 ? `A travel writer stayed at ${h.name} and wrote about the stains.` : `A travel writer called ${h.name} fine. Just fine.`, q > .15 ? 'good' : q < -.15 ? 'bad' : ''); } } }
  const on = s.promo.on; for (const k in on) { const e = on[k]; if (promoStep(k, e)) { delete on[k]; continue; }
    if (k === 'brand' && s.brand) s.brand.str = clamp(s.brand.str + BRANDLIFT * e.r * (1 - s.brand.str / 100), 0, 100);
    if (k === 'sponsor' && e.l && promoRoll(s) < .012) { e.r *= .25; say(s, 'The team you sponsor made the news for the wrong reasons.', 'bad'); } }
}
function promoStart(s) { // defaults, and only what makes sense from a save
  const tidyP = (box, defs) => { const o = {}; if (box && typeof box === 'object') for (const k of Object.keys(box)) { const e = Object.hasOwn(defs, k) && box[k]; /* in the order they were, so a loaded game adds up to the last digit */ if (e && [0, 1, 2, 3].includes(e.l) && Number.isFinite(e.r)) o[k] = { l: e.l, r: clamp(e.r, k === 'writer' ? -1 : 0, 1), w: Number.isFinite(e.w) ? e.w : s.week, n: Number.isFinite(e.n) ? e.n : 0 }; } return o; };
  const p = s.promo; s.promo = { seed: p && Number.isInteger(p.seed) ? p.seed : s.seed ^ 0x3c6ef35f, on: tidyP(p && p.on, REACHOUT), ever: !!(p?.ever || p?.on && Object.values(p.on).some(e => e?.l) || mine(s).some(h => h.ads || h.promo && Object.values(h.promo).some(e => e?.l))) };
  for (const h of s.hotels || []) { if (![0, 1, 2].includes(h.ads)) h.ads = 0; if (h.promo !== undefined) { h.promo = tidyP(h.promo, PROMO); if (h.o !== 'you') delete h.promo; } }
}
