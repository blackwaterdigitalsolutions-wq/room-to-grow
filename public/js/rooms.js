// Room to Grow: the kinds of room a hotel sells, and what each costs a night. Rules only, no drawing.
// h.kinds[k] = { n, p }: n room spaces turned into kind k, p the price against its usual one. Whatever is left is standard kings, so the parts always add up to h.rooms.
// h.redo = { k, from, n, w }: a floor being rebuilt. h.deal = [business, leisure, groups]: percent on top of the rate for each guest group. h.slept: nights sold last week by kind, h.slept0 the week before.
// A hotel nobody has touched has none of these, and every function here then changes nothing, so older games play on exactly as before.
// m: usual price against a standard king. ware: supplies for a sold night against a standard king. sp: room spaces one room takes. t: how much more or less each guest group likes a floor of them. ease: comfort, for the stars
const BEDS = {
  king: { n: 'Standard King', d: 'One big bed and a desk. Suits everyone, thrills nobody.', m: 1, ware: 1, sp: 1, t: [0, 0, 0], want: [1, 1, 1], c: .4, w: 3, tier: 1, ease: 55 },
  queen: { n: 'Double Queen', d: 'Two beds, so families and teams share the bill.', m: 1.14, ware: 1.35, sp: 1, t: [-.25, 0, .12], want: [.08, .3, .5], c: .55, w: 3, tier: 1, ease: 60 },
  suite: { n: 'Suite', d: 'A bedroom and a sitting room. Takes the space of nearly two rooms.', m: 1.95, ware: 1.9, sp: 5 / 3, t: [-.45, -.46, -.6], want: [.15, .15, .05], c: 1.2, w: 5, tier: 2, ease: 92 },
  access: { n: 'Accessible', d: 'Wide doors, a low bed and a roll-in shower. Word gets around.', m: 1, ware: 1.1, sp: 1, t: [0, 0, 0], want: [.13, .13, .13], c: .55, w: 3, tier: 1, ease: 66 },
  stay: { n: 'Extended-Stay', d: 'A small kitchen. People move in for weeks and need little cleaning.', m: .88, ware: .5, sp: 1, t: [.52, -.05, -.1], want: [.45, .12, .1], c: .7, w: 4, tier: 1, ease: 68 } };
const BEDKEYS = Object.keys(BEDS), FLOORN = 10, DEALS = [-15, -10, -5, 0, 5, 10, 15], PMIN = .7, PMAX = 1.4;
const kindSp = (h, k) => k === 'king' ? h.rooms - BEDKEYS.reduce((a, x) => a + (x !== 'king' && h.kinds && h.kinds[x] ? h.kinds[x].n : 0), 0) : h.kinds && h.kinds[k] ? h.kinds[k].n : 0; // room spaces of one kind, floors under work included
const kindOpen = (h, k) => kindSp(h, k) - (h.redo && h.redo.from === k ? h.redo.n : 0), unitsOf = (sp, k) => Math.round(sp / BEDS[k].sp), kindRooms = (h, k) => unitsOf(kindOpen(h, k), k); // rooms of one kind you can sell this week
const kindP = (h, k) => k !== 'king' && h.kinds && h.kinds[k] ? h.kinds[k].p : 1, dealOf = (h, i) => h.deal ? 1 + h.deal[i] / 100 : 1, plain = h => !h.kinds && !h.deal && !h.redo;
const kindRate = (h, k, r = h.rate) => Math.max(1, Math.round(r * BEDS[k].m * kindP(h, k)));
const openRooms = h => plain(h) ? h.rooms : BEDKEYS.reduce((a, k) => a + kindRooms(h, k), 0); // rooms you can sell this week, without floors being rebuilt
const spaces = h => h.rooms - (h.redo ? h.redo.n : 0);
// how much guest group i likes this hotel's rooms at base rate r, where f is the fair rate
const roomPull = (h, r, i, f) => plain(h) ? Math.exp(ELA[i] * (1 - r / f)) : BEDKEYS.reduce((a, k) => a + likes(h, k, r, i, f), 0);
// only so many guests of a group look for one kind of room. Past that share, more floors of it draw far less
const PAST_WANT = .4, wanted = (h, k, i, q) => { const w = BEDS[k].want[i]; return (1 + BEDS[k].t[i]) * (q > w ? w + PAST_WANT * (q - w) : q); };
const likes = (h, k, r, i, f) => { const n = kindOpen(h, k); return n > 0 ? wanted(h, k, i, n / spaces(h)) * Math.exp(ELA[i] * (1 - r * kindP(h, k) * dealOf(h, i) / f)) : 0; };
// who sleeps where: shares out the nights over the kinds. A kind that is full sends its guests to the others
function roomSplit(h, r, free) {
  const f = fair(h), g = segs(h, r).map((x, i) => x / (roomPull(h, r, i, f) || 1)), all = openRooms(h) || 1, top = cap(h), out = {}, ks = BEDKEYS.filter(k => kindRooms(h, k) > 0);
  for (const k of ks) { const w = g.map((x, i) => x * likes(h, k, r, i, f)), t = w.reduce((a, x) => a + x, 0) || 1e-9; out[k] = { w: t, n: 0, max: top * kindRooms(h, k) / all, rate: r * BEDS[k].m * kindP(h, k) * w.reduce((a, x, i) => a + x * dealOf(h, i), 0) / t }; }
  let left = Math.min(free, top); for (let p = 0; p < 6 && left > .01; p++) { const open = ks.filter(k => out[k].n < out[k].max - 1e-6), t = open.reduce((a, k) => a + out[k].w, 0); if (!open.length) break; let used = 0; for (const k of open) { const x = Math.min(out[k].max - out[k].n, left * out[k].w / t); out[k].n += x; used += x; } left -= used; }
  return out;
}
// what a room sells for on average when the base rate is this. free: nights to sell, last week's when left out
const freeOf = h => Math.max(0, (h.nights || 0) - conN(h));
function roomRate(s, h, rate, free = freeOf(h)) { if (plain(h) || shut(h)) return rate; const x = Object.values(roomSplit(h, rate, free)), n = x.reduce((a, o) => a + o.n, 0); return n > .01 ? x.reduce((a, o) => a + o.n * o.rate, 0) / n : rate; }
// supplies and cleaning for a sold room, against a standard one
function roomWare(h) { if (!h.kinds) return 1; const x = Object.entries(roomSplit(h, h.rate, freeOf(h))), n = x.reduce((a, [, o]) => a + o.n, 0); return n > .01 ? x.reduce((a, [k, o]) => a + o.n * BEDS[k].ware, 0) / n : 1; }
// points on reputation: a floor anyone can use, prices far from usual on some rooms, and guests who find out the next group paid less
// a gap of 10 points between groups is normal. Past that people feel cheated
const spreadOf = h => h.deal ? Math.max(...h.deal) - Math.min(...h.deal) : 0, spreadRep = h => -(Math.min(10, spreadOf(h)) * .02 + Math.max(0, spreadOf(h) - 10) * .4);
const accessRep = h => { const n = kindOpen(h, 'access') / Math.max(1, spaces(h)); return 2.2 * Math.min(1, n / .1); };
const priceRep = h => h.kinds ? clamp(18 * BEDKEYS.reduce((a, k) => a + kindOpen(h, k) / spaces(h) * (1 / kindP(h, k) - 1), 0), -8, 3) : 0;
const roomRep = h => plain(h) ? 0 : accessRep(h) + priceRep(h) + spreadRep(h);
// ---------- what the player does ----------
const floorsOf = h => BEDKEYS.map(k => [k, kindOpen(h, k)]).filter(x => x[1] > 0), floorSize = (h, from) => { const n = kindOpen(h, from); return n < FLOORN * 1.5 ? n : FLOORN; }; // a few rooms left over go with the last floor
const kindCost = (s, h, k, n) => Math.round(off(s, h) * townX(s, cityOf(h), 'build') * n * T[h.t].ref * BEDS[k].c);
const floorWhy = (s, h, k, from) => h.o !== 'you' ? 'This is not your hotel.' : !Object.hasOwn(BEDS, k) || !Object.hasOwn(BEDS, from) || k === from || floorSize(h, from) < 1 ? 'There is no floor to change.' : BEDS[k].tier > h.t ? 'A motel is too small for suites. Upgrade to a hotel first.' : h.work ? 'Wait until the work here is finished.' : h.redo ? 'One floor at a time.' : openRooms(h) - unitsOf(floorSize(h, from), from) < 8 ? 'Too few rooms would stay open.' : '';
function redoFloor(s, h, k, from) { if (floorWhy(s, h, k, from)) return false; const n = floorSize(h, from), c = kindCost(s, h, k, n), co = s.co.you; if (co.cash < c) return false; co.cash -= c; book(s, 'work', -c); h.val += c * .5; h.redo = { k, from, n, w: BEDS[k].w }; say(s, `Work started on a floor at ${h.name}: ${BEDS[k].n}, ready in ${BEDS[k].w} weeks.`); return true; }
function moveSpaces(h, from, k, n) { const x = { ...h.kinds }; if (from !== 'king') { x[from] = { ...x[from], n: x[from].n - n }; if (x[from].n < 1) delete x[from]; } if (k !== 'king') x[k] = { p: 1, ...x[k], n: (x[k] ? x[k].n : 0) + n }; if (Object.keys(x).length) h.kinds = x; else delete h.kinds; }
function setKindRate(h, k, d) { if (h.o !== 'you' || k === 'king' || !h.kinds || !h.kinds[k]) return false; const p = clamp((kindRate(h, k) + d) / (h.rate * BEDS[k].m), PMIN, PMAX); h.kinds = { ...h.kinds, [k]: { ...h.kinds[k], p } }; return true; }
function setDeal(h, i, d) { if (h.o !== 'you' || ![0, 1, 2].includes(i)) return false; const x = [...h.deal || [0, 0, 0]], j = DEALS.indexOf(x[i]) + d; if (!(j >= 0 && j < DEALS.length)) return false; x[i] = DEALS[j]; if (x.some(v => v)) h.deal = x; else delete h.deal; return true; }
// ---------- each week ----------
function roomsWeek(s) {
  for (const h of s.hotels) {
    if (h.o !== 'you') { if (h.deal) delete h.deal; if (h.slept) { delete h.slept; delete h.slept0; } if (h.kinds) for (const k in h.kinds) h.kinds[k].p = 1; }
    else { h.slept0 = h.slept; const free = freeOf(h), x = shut(h) ? {} : roomSplit(h, h.rate, free || h.nights || 0), up = free ? h.nights / free : 1; /* a contract's guests sleep in every kind */ h.slept = Object.fromEntries(BEDKEYS.filter(k => kindSp(h, k) > 0).map(k => [k, Math.round(x[k] ? x[k].n * up : 0)])); }
    if (h.redo && --h.redo.w <= 0) { const { k, from, n } = h.redo; delete h.redo; moveSpaces(h, from, k, n); if (h.o === 'you') say(s, `${unitsOf(n, k)} new ${BEDS[k].n.toLowerCase()} rooms are open at ${h.name}.`, 'good'); }
  }
}
// ---------- what the screen shows ----------
// one kind at this hotel. cost: supplies plus its part of the wages for each night sold, since a room that takes more cleaning takes more of both
function kindView(s, h, k) {
  const c = costs(s, h, h.nights || 0), sl = h.slept || {}, tot = BEDKEYS.reduce((a, x) => a + (sl[x] || 0) * BEDS[x].ware, 0), sold = sl[k] || 0, was = h.slept0 && h.slept0[k], split = plain(h) || shut(h) ? null : roomSplit(h, h.rate, freeOf(h))[k];
  const rate = kindRate(h, k), paid = split ? split.rate : rate, cost = tot ? (c.supplies + c.staff) * BEDS[k].ware / tot : 0;
  return { k, rooms: kindRooms(h, k), sold, was: was === undefined ? null : was, rate, paid: Math.round(paid), cost: Math.round(cost), margin: paid && tot ? clamp(1 - cost / paid, -1, 1) : 0, stars: kindStars(h, k), max: Math.round(cap(h) / 7) };
}
const kindStars = (h, k) => clamp((.38 * h.cond + .3 * h.rep + .22 * BEDS[k].ease + 10 * clamp(fair(h) * BEDS[k].m / Math.max(1, kindRate(h, k)), .4, 1.4)) / 20, .5, 5); // out of five
// the best week at this hotel over small steps of the rate. bestRate() takes bigger steps, too rough for one floor
// the street is weighed once for the nineteen rates, as bestRate does (#796, #849). The answer is the same to the cent
const finest = (s, h) => { const f = fair(h), pre = preFor(s, h), fix = profitFix(s, h); let b = -Infinity, at = .6; for (let r = .6; r < 1.41; r += .08) { const x = profitAt(s, h, f * r, pre, fix); if (x > b) { b = x; at = r; } } for (const d of [-.04, -.02, .02, .04]) b = Math.max(b, profitAt(s, h, f * (at + d), pre, fix)); return b; };
// weekly profit with the rate set well and reputation settled. f makes a change on a copy of the hotel's settings; nothing sticks
// base: roomBase() for the same hotel as it stands, when several changes are tried in a row (#849). The answer is the same either way
function roomGain(s, h, f, base) {
  const ks = ['kinds', 'deal', 'redo', 'rep', 'nights'], keep = {}; for (const k of ks) keep[k] = h[k]; const run = () => { h.rep = repAim(s, h); return yearly(s, () => finest(s, h)); };
  delete h.redo; const b = base || { was: run(), rep0: h.rep }, was = b.was, rep0 = b.rep0; f(h); h.rep = keep.rep; const now = run(), rep = h.rep; for (const k of ks) if (keep[k] === undefined) delete h[k]; else h[k] = keep[k]; return { x: Math.round(now - was), rep: Math.round((rep - rep0) * 10) / 10 };
}
const roomBase = (s, h) => { const ks = ['kinds', 'deal', 'redo', 'rep', 'nights'], keep = {}; for (const k of ks) keep[k] = h[k]; delete h.redo; h.rep = repAim(s, h); const b = { was: yearly(s, () => finest(s, h)), rep0: h.rep }; for (const k of ks) if (keep[k] === undefined) delete h[k]; else h[k] = keep[k]; return b; };
const floorGain = (s, h, k, from, base) => roomGain(s, h, x => moveSpaces(x, from, k, floorSize(x, from)), base), dealGain = (s, h) => { const d = h.deal; if (!d) return { x: 0, rep: 0 }; const g = roomGain(s, h, x => { delete x.deal; }); return { x: -g.x, rep: -g.rep }; };
// ---------- old and broken saves ----------
function roomsStart(s) {
  const num = x => typeof x === 'number' && Number.isFinite(x);
  for (const h of s.hotels || []) {
    if (h.kinds !== undefined) { const x = {}; let left = h.rooms; if (h.kinds && typeof h.kinds === 'object') for (const k of Object.keys(h.kinds)) { /* in the order they were saved: the price job takes the kinds in turn, see handover.js (#647) */ const o = Object.hasOwn(BEDS, k) && h.kinds[k]; if (k === 'king' || !o || !num(o.n) || o.n < 1 || BEDS[k].tier > h.t) continue; const n = Math.min(left, Math.round(o.n)); if (n > 0) { x[k] = { n, p: num(o.p) ? clamp(o.p, PMIN, PMAX) : 1 }; left -= n; } } if (Object.keys(x).length) h.kinds = x; else delete h.kinds; }
    if (h.deal !== undefined && !(Array.isArray(h.deal) && h.deal.length === 3 && h.deal.every(v => DEALS.includes(v)) && h.deal.some(v => v))) delete h.deal;
    if (h.redo !== undefined) { const r = h.redo; if (!(r && Object.hasOwn(BEDS, r.k) && Object.hasOwn(BEDS, r.from) && r.k !== r.from && num(r.n) && r.n >= 1 && num(r.w))) delete h.redo; else { h.redo = null; const n = Math.min(Math.round(r.n), kindSp(h, r.from)); if (n < 1) delete h.redo; else h.redo = { k: r.k, from: r.from, n, w: clamp(Math.round(r.w), 1, 9) }; } }
    for (const k of ['slept', 'slept0']) if (h[k] !== undefined && !(h[k] && typeof h[k] === 'object' && Object.entries(h[k]).every(([x, v]) => Object.hasOwn(BEDS, x) && num(v)))) delete h[k];
  }
}
