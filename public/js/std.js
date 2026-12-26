// Room to Grow: the company menu. Prices set once for every hotel, and the hotels that break from it. Rules only, no drawing.
// s.std is null until the player sets something. s.std.on[item] is the company's choice. An item that is not in there is up to each hotel, as it always was
// h.std = { off: { item: 1 }, at: { item: value } }. off marks an exception, which nothing here ever overwrites. at is what the company last put there, so any change made at the hotel itself is noticed and becomes an exception
const STDRATE = { lo: 70, hi: 130, step: 5 }, STDSURGE = [0, 20, 40], stdItems = () => ['rate', 'surge', 'deal', ...Object.keys(EXTRA)];
const stdOn = (s, k) => s.std ? s.std.on[k] : undefined, stdSet = s => s.std ? stdItems().filter(k => s.std.on[k] !== undefined) : [], stdOpen = s => mine(s).length > 1 || !!s.std;
const stdOk = (k, v) => k === 'rate' ? v === 'mgr' || Number.isInteger(v) && v >= STDRATE.lo && v <= STDRATE.hi && v % STDRATE.step === 0 : k === 'surge' ? STDSURGE.includes(v) : k === 'deal' ? Array.isArray(v) && v.length === 3 && v.every(x => DEALS.includes(x)) : Object.hasOwn(EXTRA, k) && [-1, 0, 1, 2, 3].includes(v);
// ---------- one item at one hotel ----------
const stdRead = (h, k) => k === 'rate' ? h.mgr ? 'mgr' : h.rate : k === 'surge' ? h.surge || 0 : k === 'deal' ? (h.deal || [0, 0, 0]).join() : h.xt && h.xt[k] !== undefined ? h.xt[k] : -1;
// what the company's choice comes to at this hotel, or null when it cannot have it: no pool to sell passes for, or a building site
function stdFit(h, k, v) {
  if (h.work && h.work.k === 'build') return null; if (k === 'rate') return v === 'mgr' ? v : h.war ? null : Math.round(fair(h) * v / 100); if (k === 'surge') return v; if (k === 'deal') return v.join();
  if (v < 0) return -1; if (extraNeeds(h, k)) return null; const a = extraSteps(h, k); return a.includes(v) ? v : v ? Math.max(...a) : -1; // a motel's open lot is free unless it has a price, and has no top price
}
function stdPut(s, h, k) {
  const v = stdFit(h, k, stdOn(s, k)); if (v === null) { delete h.std.at[k]; return; }
  if (k === 'rate') { h.mgr = v === 'mgr'; if (v !== 'mgr') h.rate = v; } else if (k === 'surge') h.surge = v; else if (k === 'deal') { const d = v.split(',').map(Number); if (d.some(x => x)) h.deal = d; else delete h.deal; } else setExtra(s, h, k, v);
  h.std.at[k] = stdRead(h, k);
}
// a price war, an upgrade or a manager who started this week moved the rate, not the player
const stdMoved = (s, h, k) => k === 'rate' && (h.war || h.std.war || !h.hist.length || h.mgr && h.gm && h.gm.since === s.week);
// has this hotel gone its own way with this item? True from the moment the player changes it
const stdOut = (s, h, k) => !!h.std && (!!h.std.off[k] || h.std.at[k] !== undefined && stdRead(h, k) !== h.std.at[k] && !stdMoved(s, h, k));
// looks for hotels that changed something themselves, and brings in new hotels
function stdSync(s) {
  for (const h of s.hotels) {
    if (h.o !== 'you' || !s.std) { if (h.std) delete h.std; continue; }
    if (!h.std) h.std = { off: {}, at: {} };
    for (const k of stdSet(s)) if (!h.std.off[k] && h.std.at[k] !== undefined && stdRead(h, k) !== h.std.at[k]) { if (stdOut(s, h, k)) h.std.off[k] = 1; delete h.std.at[k]; }
    if (h.war) h.std.war = 1; else delete h.std.war;
  }
}
const stdFollow = s => { for (const h of mine(s)) for (const k of stdSet(s)) if (!h.std.off[k]) stdPut(s, h, k); };
function stdWeek(s) { if (!s.std) return; stdSync(s); stdFollow(s); }
// ---------- what the player does ----------
// Setting something for the first time moves nobody: each hotel keeps its own price, as an exception, until it is brought in. After that the hotels that follow move with it
function setStd(s, k, v) {
  if (!stdItems().includes(k) || !stdOpen(s) || v !== undefined && !stdOk(k, v)) return false; if (v === undefined && stdOn(s, k) === undefined) return false;
  if (!s.std) s.std = { on: {} }; stdSync(s); stdFollow(s); const first = s.std.on[k] === undefined;
  if (v === undefined) { delete s.std.on[k]; for (const h of mine(s)) { delete h.std.off[k]; delete h.std.at[k]; } if (!Object.keys(s.std.on).length) { s.std = null; stdSync(s); } return true; }
  s.std.on[k] = k === 'deal' ? [...v] : v;
  for (const h of mine(s)) { if (first) { const x = stdFit(h, k, v); if (x !== null && stdRead(h, k) !== x) h.std.off[k] = 1; } if (!h.std.off[k]) stdPut(s, h, k); }
  return true;
}
// one tap: this hotel follows the menu again, for one item or for all of them
function stdBack(s, h, k) { if (!s.std || h.o !== 'you') return false; stdSync(s); let n = 0; for (const x of k ? [k] : stdSet(s)) if (h.std.off[x]) { delete h.std.off[x]; stdPut(s, h, x); n++; } return n > 0; }
const stdAll = (s, k) => mine(s).filter(h => stdBack(s, h, k)).length;
// ---------- what the screens show ----------
const stdOff = (s, h) => s.std && h.std ? stdSet(s).filter(k => stdOut(s, h, k)) : [];
// who follows, who does not and who has nothing to sell, with last week's sales at the hotels that follow
function stdView(s, k) {
  const hs = mine(s), v = stdOn(s, k); if (v === undefined) return { k, v, on: [], off: [], cant: [] };
  const off = hs.filter(h => stdOut(s, h, k)), cant = hs.filter(h => !off.includes(h) && stdFit(h, k, v) === null), on = hs.filter(h => !off.includes(h) && !cant.includes(h)), out = { k, v, on, off, cant };
  if (EXTRA[k] && v >= 0) { const a = on.map(h => ({ h, i: stdFit(h, k, v) })).filter(x => x.i >= 0), n = x => (x.h.nights || 0) * extraTake(x.h, k, x.i); Object.assign(out, { sold: Math.round(a.reduce((t, x) => t + n(x), 0)), margin: Math.round(a.reduce((t, x) => t + n(x) * (extraPrice(x.h, k, x.i) - extraUnit(x.h, k)), 0)), rep: a.length ? a.reduce((t, x) => t + xRep(x.h, k, x.i), 0) / a.length : 0 }); }
  if (k === 'rate') { const r = on.filter(h => !shut(h)); out.rates = r.map(h => h.rate); if (v !== 'mgr') out.at = p => r.reduce((a, h) => a + yearly(s, () => profitAt(s, h, Math.round(fair(h) * p / 100))), 0); }
  return out;
}
// ---------- older and imported saves ----------
function stdStart(s) {
  const on = s.std && s.std.on, keep = {}; if (on && typeof on === 'object') for (const k of stdItems()) if (Object.hasOwn(on, k) && stdOk(k, on[k])) keep[k] = on[k]; s.std = Object.keys(keep).length ? { on: keep } : null;
  for (const h of s.hotels || []) { const x = h.std; if (x === undefined) continue; if (!s.std || h.o !== 'you' || !x || typeof x !== 'object') { delete h.std; continue; } const off = {}, at = {}; for (const k in keep) { if (x.off && x.off[k]) off[k] = 1; else if (x.at && ['string', 'number'].includes(typeof x.at[k])) at[k] = x.at[k]; } h.std = { off, at, ...x.war ? { war: 1 } : {} }; }
}
