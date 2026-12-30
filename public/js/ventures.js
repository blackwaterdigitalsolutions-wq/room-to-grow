// Room to Grow: choices inside the farm, the laundry and the booking app.
// Every default is how that business always worked, so a player can build one and never open it again.
const cfg = (s, k) => s.biz && s.biz[k] && s.biz[k].lv ? s.biz[k] : null, quarterOf = w => Math.floor((w - 1) % 52 / 13), SEASON = ['winter', 'spring', 'summer', 'fall'];
// ---------- the farm ----------
// y: harvest in winter, spring, summer and fall, against the mixed crop. Specialist crops are picked for one season, then the farm goes back to mixed
const CROP = { mix: { n: 'Mixed', y: [1, 1, 1, 1] }, greens: { n: 'Greens', y: [.5, 1.4, 1.1, .8] }, fruit: { n: 'Fruit', y: [.4, .8, 1.45, 1.1] }, roots: { n: 'Roots', y: [1.35, .7, .6, 1.4] } };
const SEED = 1500, LUCK = .15, FOOD = ['bfast', 'dine', 'roof', 'lounge', 'ball'];
const GRADE = { farm: [{ n: 'Basic', off: .06, rep: -1.5 }, { n: 'Good', off: 0, rep: 0 }, { n: 'Finest', off: -.12, rep: 1.5 }], laundry: [{ n: 'Thin', off: .05, rep: -2 }, { n: 'Good', off: 0, rep: 0 }, { n: 'Finest', off: -.08, rep: 2 }] };
// a second site only helps the hotels in its own city
const SITE = { c: { farm: 9e4, laundry: 15e4 }, w: 8, off: .08, run: 500 };
const near_ = (b, h) => b.at.some(x => x.c === cityOf(h) && !x.w) ? SITE.off : 0;
const farmOff = (s, h) => { const b = cfg(s, 'farm'); return b ? clamp(b.lv * .25 * (storeOn(b) ? b.fed : b.hv) + GRADE.farm[b.grade].off + near_(b, h), 0, .9) : 0; };
const washOff = (s, h) => { const b = cfg(s, 'laundry'); return b ? clamp(b.lv * .2 + GRADE.laundry[b.grade].off + near_(b, h), 0, .75) : 0; };
const eats = h => h.am.some(k => FOOD.includes(k));
// ---------- the laundry: washing for other hotels pays, until your own fill up ----------
const OUTSIDE = 1600, STRETCH = .82, busyNow = s => { const hs = mine(s).filter(h => !shut(h)); return hs.length ? hs.reduce((a, h) => a + h.occ * h.rooms, 0) / roomsOf(hs) : 0; };
const outsidePay = s => { const b = cfg(s, 'laundry'); return b && b.out ? b.lv * OUTSIDE * priceNow : 0; };
const supplyRep = (s, h) => { const f = cfg(s, 'farm'), l = cfg(s, 'laundry'); const a = cfg(s, 'app'); return (a && !a.down ? LOYAL[a.deal].rep : 0) + (f && eats(h) ? GRADE.farm[f.grade].rep + f.gene.taste * .5 : 0) + (l ? GRADE.laundry[l.grade].rep - (l.out && l.tight ? 4 : 0) : 0); };
// ---------- the booking app ----------
// share: how many nights are booked in the app at each size. keep: how much of the app's pull is left once guests see the fee
const APPSHARE = .15, BOOKFEE = [{ n: 'Free', x: 0, keep: 1 }, { get n() { return usd(this.x); }, x: 4, keep: .85 }, { get n() { return usd(this.x); }, x: 9, keep: .55 }];
const LOYAL = [{ n: 'None', c: 0, up: 0, rep: 0 }, { n: 'Late checkout', c: .7, up: .03, rep: 1 }, { n: 'Tenth night free', c: 2.4, up: .08, rep: 2.5 }];
const CREW = [{ n: 'Small', run: .5, up: 0, risk: .05 }, { n: 'Full', run: 1, up: 0, risk: 0 }, { n: 'In-house', run: 2, up: .03, risk: 0 }], DOWNFOR = 4;
const appDraw = s => { const b = cfg(s, 'app'); return !b || b.down ? 0 : b.lv * .1 * BOOKFEE[b.fee].keep + LOYAL[b.deal].up + CREW[b.crew].up; };
const appNight = s => { const b = cfg(s, 'app'); return !b || b.down ? 0 : b.lv * APPSHARE * BOOKFEE[b.fee].x - LOYAL[b.deal].c; }; // earned on an average night, wherever it was booked
const fixCost = s => Math.round(roomsOf(mine(s)) * 45 * priceNow / 100) * 100 + Math.round(2e3 * priceNow);
function fixApp(s) { const b = cfg(s, 'app'), c = fixCost(s); if (!b || !b.down || s.co.you.cash < c) return false; s.co.you.cash -= c; b.down = 0; return true; }
// ---------- what it all costs, and what a change is worth ----------
const ventureRun = s => { let x = 0; for (const k of ['farm', 'laundry']) { const b = cfg(s, k); if (b) x += b.at.filter(a => !a.w).length * SITE.run; if (b && b.boss) x += bossPay(s, b); } const a = cfg(s, 'app'); if (a) x += a.lv * BIZWK * priceNow * (CREW[a.crew].run - 1); return x - outsidePay(s); };
const OPT = { farm: { grade: 3 }, laundry: { grade: 3, out: 2 }, app: { fee: 3, deal: 3, crew: 3 } };
function setVenture(s, k, o, i) { const b = cfg(s, k); if (!b || !Object.hasOwn(OPT, k) || !Object.hasOwn(OPT[k], o) || !(Number.isInteger(i) && i >= 0 && i < OPT[k][o])) return false; b[o] = i; return true; }
function plant(s, c) { const b = cfg(s, 'farm'); if (!b || !Object.hasOwn(CROP, c)) return false; b.next = c; return true; }
const siteCost = (s, k) => Math.round(SITE.c[k] * (1 - skill(s, 'dev') * .03)), siteHome = s => s.cities[0];
function openSite(s, k, c, fin) { const b = cfg(s, k), x = SITE.c[k] ? siteCost(s, k) : 0; if (!b || !x || !s.cities.includes(c) || c === siteHome(s) || b.at.some(a => a.c === c)) return false; const l = finPlan(s, x, fin); if (s.co.you.cash < l.cash || !finTake(s, l)) return false; s.co.you.cash -= x; book(s, 'biz', -x); b.paid += x; b.at.push({ c, w: SITE.w }); return true; }
// weekly profit over a year if f changed the side businesses, against today, with the app working. Reputation comes on top, slowly
function ventureGain(s, f, asIs) {
  const was = s.biz, run = () => yearly(s, () => mine(s).filter(h => !shut(h)).reduce((a, h) => a + profitAt(s, h, h.rate), 0)) - bizRun(s), copy = () => { const z = JSON.parse(JSON.stringify(was)); if (!asIs && z.app) z.app.down = 0; return z; };
  try { s.biz = copy(); const now = run(); s.biz = copy(); f(s.biz); return Math.round(run() - now); } finally { s.biz = was; }
}
const fresh_ = () => ({ lv: 0, w: 0, paid: 0 });
const growGain = (s, k) => { if (k !== 'club') return ventureGain(s, z => { const b = z[k] = z[k] || tidyBiz(k, fresh_()); b.lv++; });
  const t = { ...s, hotels: s.hotels.map(h => h.o === 'you' ? { ...h, rep: Math.min(100, h.rep + 3.5) } : h) };
  const net = a => yearly(a, () => mine(a).filter(h => !shut(h)).reduce((n, h) => n + profitAt(a, h, h.rate), 0));
  return Math.round(net(t) - net(s) - BIZWK * priceNow);
}, siteGain = (s, k, c) => ventureGain(s, z => { z[k].at.push({ c, w: 0 }); });
// a crew that lets the app break costs you what the app brings in, for the share of the year it is down
const downCost = (s, i) => CREW[i].risk ? -ventureGain(s, z => { z.app.down = 1; }) * DOWNFOR / (DOWNFOR + 1 / CREW[i].risk) : 0;
const optGain = (s, k, o, i) => ventureGain(s, z => { z[k][o] = i; }) - (o === 'crew' ? Math.round(downCost(s, i) - downCost(s, s.biz.app.crew)) : 0), fixGain = s => ventureGain(s, z => { z.app.down = 0; }, 1);
// ---------- each week ----------
function ventureWeek(s) {
  const f = cfg(s, 'farm'), l = cfg(s, 'laundry'), a = cfg(s, 'app');
  for (const b of [f, l]) if (b) for (const x of b.at) if (x.w && !--x.w) say(s, `Your second ${b === f ? 'farm' : 'laundry'} is open near ${CITY[x.c].n}.`, 'good');
  if (f && (s.week - 1) % 13 === 0) {
    const was = f.crop; f.crop = f.next || 'mix'; f.next = null; f.hv = +yieldX(f).toFixed(2);
    if (f.crop !== 'mix') { const y = CROP[f.crop].y[quarterOf(s.week)] * yieldX(f), r = rnd(s), n = CROP[f.crop].n.toLowerCase(); f.hv = +(y * (1 + weather(f, r))).toFixed(2); pay(s, SEED * priceNow * f.lv); say(s, `The ${n} are in: ${Math.round(f.hv * 100)}% of a normal harvest.`, f.hv >= 1 ? 'good' : 'bad'); }
    else if (was !== 'mix') say(s, 'The farm is back to a mixed crop.');
  }
  if (f) supplyWeek(s, f, (s.week - 1) % 13 === 0);
  if (l) { const t = l.out && busyNow(s) > STRETCH ? 1 : 0; if (t && !l.tight) say(s, 'Your laundry is stretched. Your own hotels are waiting for sheets.', 'bad'); l.tight = t; }
  if (a) { if (a.down) { if (!--a.down) say(s, 'The booking app is working again.', 'good'); } else if (CREW[a.crew].risk && rnd(s) < CREW[a.crew].risk) { a.down = DOWNFOR; say(s, 'The booking app is down. Guests cannot book with you there.', 'bad'); } }
}
// ---------- older saves, and saves that were tampered with ----------
function tidyBiz(k, b) {
  const int = (v, hi, d) => Number.isInteger(v) && v >= 0 && v <= hi ? v : d;
  if (OPT[k]) for (const o in OPT[k]) b[o] = int(b[o], OPT[k][o] - 1, { grade: 1, crew: 1 }[o] || 0);
  if (k === 'farm') { b.crop = Object.hasOwn(CROP, b.crop || '') ? b.crop : 'mix'; b.next = Object.hasOwn(CROP, b.next || '') ? b.next : null; b.hv = Number.isFinite(b.hv) ? clamp(b.hv, .2, 2.5) : 1; tidyFarm(b); }
  if (SITE.c[k]) { const seen = []; b.at = (Array.isArray(b.at) ? b.at : []).filter(x => x && int(x.c, CITY.length - 1, -1) >= 0 && !seen.includes(x.c) && seen.push(x.c)).map(x => ({ c: x.c, w: int(x.w, SITE.w, 0) })); }
  if (k === 'laundry') b.tight = b.tight ? 1 : 0; if (k === 'app') b.down = int(b.down, DOWNFOR, 0); return b;
}
function ventureStart(s) { for (const k in s.biz) { if (!BIZ[k]) delete s.biz[k]; else tidyBiz(k, s.biz[k]); } }
