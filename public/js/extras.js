// Room to Grow: what guests can pay extra for. Rules only, no drawing.
// h.xt[k] is the price step the player picked: 0 is included for everyone, 1 to 3 are prices. No step means it is not on the list, and
// then every function here changes nothing: a pool or a breakfast room keeps drawing guests exactly as it always has.
// Extras come on top of what a built amenity already does in AM. The one overlap is the garage, whose AM.inc is parking fees, so
// a price for parking replaces that income. See extraNight.
// h.xc[k] is 1 once something that has to be installed is in. h.xs[k] is [sold last week, sold the week before].
// p: the three prices at a standard hotel. c: what one costs to provide. want: how many business, leisure and group rooms take it when it is free
// up: points on reputation for including it. fee: points lost at the middle price. Both grow with how much this street cares about it
const EXTRA = {
  bfast: { n: 'Breakfast', p: [6, 10, 16], c: 5, want: [.36, .4, .34], up: 1.9, fee: .6, am: 'bfast', one: 'breakfasts' },
  park: { n: 'Parking', p: [5, 9, 16], c: .8, want: [.3, .38, .12], up: .9, fee: .5, am: 'park', one: 'nights parked' },
  late: { n: 'Late checkout', p: [10, 18, 30], c: 7, want: [.07, .14, .04], up: .8, fee: .15, one: 'late checkouts' },
  pet: { n: 'Pets', p: [10, 18, 32], c: 9, want: [.01, .1, .01], up: .8, fee: .15, one: 'pets' },
  ev: { n: 'Car charging', p: [6, 10, 17], c: 4.5, want: [.1, .09, .02], up: .6, fee: .1, setup: 9000, one: 'charges' },
  pool: { n: 'Pool pass', p: [4, 8, 14], c: 1.2, want: [.04, .34, .14], up: .6, fee: .6, am: 'pool', one: 'passes' },
  gym: { n: 'Gym pass', p: [4, 7, 12], c: .8, want: [.24, .08, .06], up: .5, fee: .45, am: 'gym', one: 'passes' },
  spa: { n: 'Spa visit', p: [28, 48, 80], c: 24, want: [.05, .13, .03], up: 2.4, fee: .3, am: 'spa', one: 'visits' } };
const XDROP = .75, XREP = [0, .2, 1, 4], XPULL = .005, NICKEL = 3, NICKELREP = .8; // past NICKEL things with a price, guests feel nickel and dimed
const xWant = (h, k) => D[h.d].mix.reduce((a, m, i) => a + m * EXTRA[k].want[i], 0), xCare = (h, k) => xWant(h, k) / (EXTRA[k].want.reduce((a, x) => a + x, 0) / 3); // 1 on an average street
const isLot = (h, k) => k === 'park' && h.t === 1 && !h.am.includes('park'); // a motel has a parking lot. It is free today, and nobody pays garage prices for it
const extraNeeds = (h, k) => EXTRA[k].am && !h.am.includes(EXTRA[k].am) && !isLot(h, k) ? 'am' : EXTRA[k].setup && !(h.xc && h.xc[k]) ? 'setup' : '';
const extraSteps = (h, k) => isLot(h, k) ? [1, 2] : [0, 1, 2, 3];
const extraOn = (h, k) => { const v = h.o === 'you' && h.xt ? h.xt[k] : undefined; return v === undefined || extraNeeds(h, k) || !extraSteps(h, k).includes(v) ? -1 : v; };
const extraPrice = (h, k, i) => i ? Math.max(1, Math.round(EXTRA[k].p[i - 1] * T[h.t].m)) : 0;
const extraUnit = (h, k) => EXTRA[k].c * T[h.t].m; // a grander hotel does it better, and pays more for it
const extraTake = (h, k, i) => xWant(h, k) * amUp(h, EXTRA[k].am) ** .5 * (i ? Math.exp(-XDROP * EXTRA[k].p[i - 1] / EXTRA[k].p[1]) : 1); // share of rooms that take it
const xRep = (h, k, i) => (i ? -EXTRA[k].fee * XREP[i] * (isLot(h, k) ? 2 : 1) : EXTRA[k].up) * xCare(h, k);
const extraMenu = h => h.xt ? Object.keys(EXTRA).map(k => [k, extraOn(h, k)]).filter(x => x[1] >= 0) : [];
const nickel = h => Math.max(0, extraMenu(h).filter(x => x[1]).length - NICKEL) * NICKELREP;
const extraRep = h => h.xt ? extraMenu(h).reduce((a, [k, i]) => a + xRep(h, k, i), 0) - nickel(h) : 0; // points on reputation
const extraPull = h => h.xt ? Math.max(.7, 1 + extraMenu(h).reduce((a, [k, i]) => a + xRep(h, k, i), 0) * XPULL) : 1; // people read the price list before they book
const extraNight = (s, h) => h.xt ? extraMenu(h).reduce((a, [k, i]) => a + extraTake(h, k, i) * extraPrice(h, k, i) - (k === 'park' && h.am.includes('park') ? AM.park.inc * amUp(h, k) * T[h.t].m : 0), 0) : 0; // income for each night sold
const extraCost = (s, h, n) => h.xt ? n * extraMenu(h).reduce((a, [k, i]) => a + extraTake(h, k, i) * extraUnit(h, k), 0) : 0; // what they cost to provide in a week with n nights sold
// ---------- what the player does ----------
function setExtra(s, h, k, i) { // i: a step, or -1 to take it off the list
  if (h.o !== 'you' || !Object.hasOwn(EXTRA, k)) return false; if (i === -1) { if (!h.xt || h.xt[k] === undefined) return false; delete h.xt[k]; if (!Object.keys(h.xt).length) delete h.xt; return true; }
  if (extraNeeds(h, k) || !extraSteps(h, k).includes(i) || extraOn(h, k) === i) return false; h.xt = { ...h.xt, [k]: i }; return true;
}
const setupCost = (h, k) => Math.round((EXTRA[k].setup || 0) * T[h.t].m / 100) * 100;
function setupExtra(s, h, k) { if (h.o !== 'you' || !Object.hasOwn(EXTRA, k) || extraNeeds(h, k) !== 'setup' || h.work && h.work.k === 'build' || s.co.you.cash < setupCost(h, k)) return false; s.co.you.cash -= setupCost(h, k); h.xc = { ...h.xc, [k]: 1 }; return true; }
function extrasWeek(s) { for (const h of s.hotels) { if (h.o !== 'you' || !h.xt && !h.xs) continue; const now = {}; for (const [k, i] of extraMenu(h)) now[k] = [shut(h) ? 0 : Math.round((h.nights || 0) * extraTake(h, k, i)), h.xs && h.xs[k] ? h.xs[k][0] : null]; if (Object.keys(now).length) h.xs = now; else delete h.xs; } }
function extrasStart(s) {
  const keep = (o, ok) => { const r = {}; if (o && typeof o === 'object') for (const k in EXTRA) if (Object.hasOwn(o, k) && ok(o[k])) r[k] = o[k]; return Object.keys(r).length ? r : null; }, num = x => Number.isFinite(x) && x >= 0;
  for (const h of s.hotels || []) for (const [f, ok] of [['xt', x => [0, 1, 2, 3].includes(x)], ['xc', x => x === 1], ['xs', x => Array.isArray(x) && x.length === 2 && num(x[0]) && (x[1] === null || num(x[1]))]]) if (h[f] !== undefined) { const r = keep(h[f], ok); if (r) h[f] = r; else delete h[f]; }
}
// ---------- what the screen shows ----------
// settled weekly profit with this list: reputation where it is heading, and the rate set well
const xSettled = (s, h) => { const was = h.rep; h.rep = repAim(s, h); const x = yearly(s, () => bestRate(s, h)); h.rep = was; return x; };
// every extra with the numbers for each choice. now: the step in use, or -1. gain: change in weekly profit against today's list, once reputation settles
const extrasView = (s, h) => keepPre(() => extrasView_(s, h)); // only this hotel's price list changes, so the street is weighed once (#849)
function extrasView_(s, h) {
  const keep = h.xt, n = h.nights || 0, base = xSettled(s, h), repNow = extraRep(h), pullNow = extraPull(h), set = (k, i) => { const x = { ...keep }; if (i < 0) delete x[k]; else x[k] = i; h.xt = Object.keys(x).length ? x : undefined; };
  // the best this could do once it is installed, without installing it
  const tryOut = (k, one) => { const was = h.xc; h.xc = { ...was, [k]: 1 }; const best = Math.max(...extraSteps(h, k).map(i => one(i).gain)); if (was === undefined) delete h.xc; else h.xc = was; return best; };
  const out = Object.keys(EXTRA).map(k => {
    const x = EXTRA[k], need = extraNeeds(h, k), now = extraOn(h, k), got = h.xs && h.xs[k], one = i => {
      const take = i < 0 ? 0 : extraTake(h, k, i), price = i < 0 ? 0 : extraPrice(h, k, i), cost = i < 0 ? 0 : extraUnit(h, k); set(k, i); const gain = i === now ? 0 : Math.round(xSettled(s, h) - base), rep = +(extraRep(h) - repNow).toFixed(1), pull = extraPull(h) / pullNow - 1; h.xt = keep;
      return { i, price, take, sold: Math.round(n * take), cost, margin: Math.round(n * take * (price - cost)), gain, rep, pull, own: i < 0 ? 0 : +xRep(h, k, i).toFixed(1) }; };
    return { k, n: x.n, one: x.one, need, setup: setupCost(h, k), lot: isLot(h, k), now, sold: got ? got[0] : null, was: got ? got[1] : null, care: xCare(h, k), would: need === 'setup' ? tryOut(k, one) : null, steps: need ? [] : extraSteps(h, k).map(one), off: need || now < 0 ? null : one(-1) };
  });
  if (keep === undefined) delete h.xt; else h.xt = keep;
  const on = out.filter(x => x.now >= 0), cur = on.map(x => x.steps.find(y => y.i === x.now));
  return { list: out, count: on.length, priced: on.filter(x => x.now > 0).length, nickel: nickel(h), free: NICKEL, rep: +repNow.toFixed(1), pull: pullNow - 1, margin: cur.reduce((a, x) => a + x.margin, 0), garage: extraOn(h, 'park') >= 0 && h.am.includes('park') ? Math.round(n * AM.park.inc * amUp(h, 'park') * T[h.t].m) : 0 };
}
