// Room to Grow: the listed companies you run that are not hotel groups, and the ones folded into yours (#817). Rules only, no drawing.
// More than half of the shares puts you in charge. Its cash is a part of what it is worth, never extra: paying it out lowers the shares by the same amount,
// and money put in buys new shares at today's price. So nothing moves for free between you, your company and the other shareholders
// s.raid.subs = { symbol: { x: how far your own moves have shifted what the shares are worth, cash, keep: the part of its worth it holds in cash, out: 1 to pay out what is over that, left: money still being put to work, per: how much of it a week } }
const SUBS = { open: .03, keep: [0, .02, .05, .1], start: 2, save: .5, most: .25, room: .1, weeks: 52, small: 1e4, grow: [.08, .12, 0, -.15], list: [.25, .49] };
const canSub = y => Object.hasOwn(STOCK, y) && marketStock(y), peFor = y => (LISTED[y] || STOCK[y]).pe;
const subOn = (s, y) => canSub(y) && runs_(s, y), isDiv = (s, y) => canSub(y) && !!s.raid.own[y];
const subShift = (s, y) => s.raid?.subs?.[y]?.x || 1;
// what its own managers go by. Before you change anything it opens with a little cash
const subOf = (s, y) => ({ x: 1, cash: isDiv(s, y) ? 0 : capOf(s, y) * SUBS.open, keep: SUBS.start, out: 0, left: 0, per: 0, ...s.raid.subs[y] });
const subSet = (s, y) => s.raid.subs[y] = subOf(s, y);
// moves the price, and where the market thinks it belongs, so a payout is not handed back later
function subMove(s, y, f) { const q = s.mkt.q[y], b = subSet(s, y); q.p *= f; q.f *= f; b.x *= f; }
const subProfit = (s, y) => Math.round(s.mkt.q[y].f * sharesOf(s, y) / peFor(y)), subTarget = (s, y, i = subOf(s, y).keep) => Math.round(capOf(s, y) * SUBS.keep[i]);
const subKeep = (s, y, i) => { if (!subOn(s, y) || isDiv(s, y) || !Object.hasOwn(SUBS.keep, i)) return false; subSet(s, y).keep = +i; return true; };
const subOut = (s, y, v) => { if (!subOn(s, y) || isDiv(s, y)) return false; subSet(s, y).out = +v ? 1 : 0; return true; };
// ---------- cash out ----------
// everybody who holds shares gets their part: the company its own, you yours after tax, and the rest theirs
function subPayPlan(s, y, x) {
  if (!subOn(s, y) || isDiv(s, y) || !Number.isFinite(x)) return null; const cash = subOf(s, y).cash, all = Math.min(x, cash), cap = capOf(s, y); if (!(all >= 1) || !(cap > all)) return null;
  const co = all * heldBy(s, y, 'co'), mine_ = all * heldBy(s, y, 'me'); return { all, co, me: personalNet('dividends', mine_), tax: mine_ - personalNet('dividends', mine_), rest: Math.max(0, all - co - mine_), after: cash - all, drop: all / cap };
}
function subPay(s, y, x, told = true) {
  const p = subPayPlan(s, y, x); if (!p) return false; const h = s.fund.port[y];
  // for the company this is part of its shares turned into cash, so the same part of what they cost goes with it, and only the gain is taxed
  if (h) { const basis = h.cost * p.drop; s.co.you.cash += p.co; book(s, 'prop', p.co); realizedShares(s, p.co, basis); h.cost -= basis; }
  if (s.me.port[y]) s.me.cash += personalIncome(s, 'dividends', p.me + p.tax);
  subMove(s, y, 1 - p.drop); s.raid.subs[y].cash = p.after; if (told) say(s, `${nameOf(y)} paid out ${usd(p.all)}. ${[p.co >= 1 ? `The company got ${usd(p.co)}` : '', p.me >= 1 ? `you got ${usd(p.me)} after tax` : ''].filter(Boolean).join(', and ').replace(/^you/, 'You')}.`, 'good'); return true;
}
// ---------- cash in ----------
const subRoom = (s, y) => Math.max(0, capOf(s, y) * SUBS.room - subOf(s, y).left);
function subPutPlan(s, y, who, x) {
  if (!subOn(s, y) || !['me', 'co'].includes(who) || !Number.isFinite(x) || x <= 0) return null; const own = isDiv(s, y), cap = capOf(s, y), a = heldBy(s, y, 'me') + heldBy(s, y, 'co'), good = x * (1 + SUBS.grow[s.econ.k]);
  return { x, own, from: own ? 1 : a, to: own ? 1 : (a * cap + x) / (cap + x), adds: good, profit: good / peFor(y), why: own && who === 'me' ? 'who' : x < SUBS.small ? 'small' : x > subRoom(s, y) + 1 ? 'room' : x > purse_(s, who).cash ? 'cash' : who === 'co' && !(own ? buyOk(s, x) : coAsk(s, y, x)) ? 'board' : '' };
}
function subPut(s, y, who, x) {
  const p = subPutPlan(s, y, who, x); if (!p || p.why) return false; const cap = capOf(s, y), b = subSet(s, y);
  if (who === 'co') { s.co.you.cash -= x; book(s, p.own ? 'biz' : 'prop', -x); } else s.me.cash -= x;
  if (p.own) { subMove(s, y, 1 + x / cap); if (Number.isFinite(s.raid.own[y].cost)) s.raid.own[y].cost += x; }
  else { const port_ = who === 'co' ? s.fund.port : s.me.port, h = port_[y]; raidT(s, y).sh *= 1 + x / cap; port_[y] = { n: (h ? h.n : 0) + x / priceOf(s, y), cost: (h ? h.cost : 0) + x }; }
  b.left += x; b.per = b.left / SUBS.weeks; say(s, `${who === 'co' ? 'The company' : 'You'} put ${usd(x)} into ${nameOf(y)}. It is put to work over a year.`, 'good'); return true;
}
// ---------- folding it in ----------
// the other shareholders get 8% over the market. Your own shares are bought at today's price, so you are paid for them and gain nothing over it
function subFoldPlan(s, y, pct = RAID.merge) {
  if (!canSub(y) || isDiv(s, y)) return null; const cap = capOf(s, y), me = heldBy(s, y, 'me'), rest = Math.max(0, 1 - stakeOf(s, y)), cash = Math.round(subOn(s, y) ? subOf(s, y).cash : 0), others = Math.round(cap * rest * pct), yours = Math.round(cap * me);
  return { others, yours, rest, me, price: others + yours, cash, need: others + yours - cash, tax: me ? personalSaleQuote(s, yours, s.me.port[y].cost).tax : 0, debt: debtFor(s, y), week: Math.round((cap - cash) * divPays(y) / 52), after: s.co.you.cash - others - yours + cash };
}
const debtFor = (s, y) => LISTED[y] ? Math.round(capOf(s, y) * LISTED[y].debt) : 0;
function subFold(s, y, pct) {
  const p = subFoldPlan(s, y, pct), n = nameOf(y), had = s.fund.port[y], own = s.me.port[y], sh = (raidOf(s, y) || {}).sh || 1, cap = capOf(s, y); if (!p) return false;
  s.co.you.cash -= p.need; book(s, 'biz', -p.need); if (own) s.me.cash += personalSale(s, p.yours, own.cost);
  if (p.cash) subMove(s, y, 1 - p.cash / cap); const b = subSet(s, y); b.cash = 0;
  s.raid.own[y] = { w: s.week, ...sh !== 1 ? { sh } : {}, cost: Math.max(0, Math.round((had ? had.cost : 0) + p.need)) }; delete s.me.port[y]; delete s.fund.port[y]; delete s.raid.t[y];
  say(s, `${n} is part of your company now and is off the exchange. ${LISTED[y] ? `${LISTED[y].d}.` : 'Its profit comes in every week.'}`, 'good'); return true;
}
// a division hands over all the profit it is allowed to. For the companies with no other use to you that slows its growth by what it used to keep
const divPays = y => LISTED[y] ? runDiv(y) : 1 / STOCK[y].pe;
// ---------- letting go ----------
// a part of a division goes back on the exchange. The company keeps the rest, and still runs it
function subListPlan(s, y, part) { if (!isDiv(s, y) || !SUBS.list.includes(part)) return null; const cap = capOf(s, y); return { part, get: Math.round(cap * part * RAID.resale), keep: 1 - part, worth: Math.round(cap * (1 - part)) }; }
function subList(s, y, part) {
  const p = subListPlan(s, y, part); if (!p) return false; const { sh = 1, cost } = s.raid.own[y], cap = capOf(s, y), n = sharesOf(s, y) * p.keep; subSet(s, y); delete s.raid.own[y];
  Object.assign(raidT(s, y), { sh, run: s.week, seen: 25, mood: 'calm', asked: 1 }); s.fund.port[y] = { n, cost: (Number.isFinite(cost) ? cost : cap) * p.keep }; s.co.you.cash += p.get; book(s, 'biz', p.get); if (Number.isFinite(cost)) realizedShares(s, p.get, cost * part);
  say(s, `${nameOf(y)} is back on the exchange. You sold ${Math.round(part * 100)}% of it for ${usd(p.get)} and still run it.`, 'good'); return true;
}
// ---------- the week ----------
function subsWeek(s) {
  const r = s.raid;
  for (const y in STOCK) {
    if (!canSub(y)) continue; const t = r.t[y], a = stakeOf(s, y);
    if (!canOwn(y) && !r.own[y]) { // the ones with a boss of their own have this in raidWeek
      if (a <= RAID.half) { if (t) { if (t.run) say(s, `You no longer own most of ${nameOf(y)}, so it runs itself again.`, 'bad'); t.run = t.asked = t.quiet = 0; if (t.sh === 1) delete r.t[y]; } }
      else if (!(t && (t.run || t.quiet || t.asked)) && ring(s, 'half', { y })) raidT(s, y).asked = 1;
    }
    if (!subOn(s, y)) { const b = r.subs[y]; if (b) { if (Math.abs(b.x - 1) < 1e-9) delete r.subs[y]; else r.subs[y] = { x: b.x }; } continue; }
    const b = subSet(s, y), cap = capOf(s, y); let f = 1;
    if (b.left > 0) { const go = Math.min(b.left, b.per); b.left = b.left - go < 1 ? 0 : b.left - go; f += go * SUBS.grow[s.econ.k] / cap; }
    if (r.own[y]) { if (!LISTED[y]) f -= Math.max(0, divPays(y) - STOCK[y].d) / 52; if (f !== 1) subMove(s, y, f); continue; }
    const want = subTarget(s, y), save = subProfit(s, y) / 52 * SUBS.save;
    if (b.out) b.cash += save; else if (b.cash < want) b.cash = Math.min(want, b.cash + save); else b.cash -= (b.cash - want) * .1;
    b.cash = Math.min(b.cash, cap * SUBS.most); f -= Math.max(0, STOCK[y].g) * b.cash / cap / 52; if (f !== 1) subMove(s, y, f); // money in the bank does not grow
    if (b.out && s.week % 13 === 0 && b.cash > want + 1) subPay(s, y, b.cash - want);
  }
}
// ---------- older and imported saves ----------
function subsStart(s, o) {
  const num = (x, lo, hi) => Number.isFinite(x) && x >= lo && x <= hi, out = s.raid.subs = {}; if (!o || typeof o !== 'object') return;
  for (const y in STOCK) {
    const a = canSub(y) && Object.hasOwn(o, y) && o[y]; if (!a || typeof a !== 'object') continue; const left = num(a.left, 0, 1e15) ? a.left : 0;
    out[y] = { x: num(a.x, 1e-6, 1e6) ? a.x : 1, ...subOn(s, y) ? { ...num(a.cash, 0, 1e15) ? { cash: a.cash } : {}, keep: Number.isInteger(a.keep) && SUBS.keep[a.keep] !== undefined ? a.keep : SUBS.start, out: a.out ? 1 : 0, left, per: num(a.per, 0, left) ? a.per : left / SUBS.weeks } : {} };
  }
}
