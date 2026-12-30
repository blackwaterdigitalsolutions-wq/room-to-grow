// Public CEO compensation. Private salaries and executive pay remain unchanged.
// All amounts and targets are fixed by the board, not by the owner's share count.
const COMP = { year: 52, vest: 208, grant: .005, ceoBonus: .2, execBonus: .15, priceGrowth: .03, profitCap: .05, cashCap: .1 };
const compMoney = x => Number.isFinite(x) && x >= 0 && x <= 1e13 ? x : 0;
const compPeer = s => Math.min(100000, Math.max(500, Math.round(1500 * Math.sqrt(Math.max(0, mcap(s)) / 1e7) / 100) * 100));
const compSalary = s => s.pub.on && s.comp ? s.hold || s.co.you.cash < 0 ? 0 : s.comp.salary : salaryAt(s);
const compTarget = s => Math.max(200000, Math.round(s.pub.want * 4));
const compPriceGoal = s => sharePrice(s) * (1 + COMP.priceGrowth);
const compAffordable = (s, yearly) => Math.max(0, Math.floor(yearly * .1 / COMP.year / 100) * 100);
const compInitial = s => Math.min(compPeer(s), compAffordable(s, Math.max(0, s.pub.want * 4)));
function compNew(s, legacy = false) {
  if (!s.pub.on) { s.comp = null; return; }
  const w = s.week;
  s.comp = { salary: legacy ? PAYS[s.me.pay] : compInitial(s), next: w + COMP.year, askAt: w + COMP.year, lastWeek: w - 1,
    profit: 0, target: compTarget(s), priceGoal: compPriceGoal(s), salaryPaid: 0, last: null, result: '', offer: null,
    grant: { n: Math.round(shares(s) * COMP.grant), w, earned: 0 } };
}
function compensationStart(s) {
  if (!s.pub.on) { s.comp = null; return; }
  for (const x of execs(s)) if (x.yearBonus !== undefined) x.yearBonus = compMoney(x.yearBonus);
  const d = s.comp;
  if (!d || !Number.isInteger(d.next) || d.next < 1 || d.next > s.week + COMP.year || !Number.isInteger(d.askAt) || d.askAt < 1 || d.askAt > s.week + COMP.year ||
      !Number.isFinite(d.salary) || d.salary < 0 || d.salary > 100000) { compNew(s, true); return; }
  d.profit = Number.isFinite(d.profit) && Math.abs(d.profit) <= 1e13 ? d.profit : 0;
  d.target = compMoney(d.target) || compTarget(s); d.priceGoal = compMoney(d.priceGoal);
  d.salaryPaid = compMoney(d.salaryPaid); d.lastWeek = Number.isInteger(d.lastWeek) && d.lastWeek < s.week ? d.lastWeek : s.week - 1;
  d.result = ['approved', 'counter', 'refused'].includes(d.result) ? d.result : '';
  d.offer = d.offer && Number.isSafeInteger(d.offer.amount) && d.offer.amount > d.salary && d.offer.amount <= 100000 && Number.isInteger(d.offer.until) && d.offer.until > s.week && d.offer.until <= s.week + 13 ? d.offer : null;
  const g = d.grant;
  if (!(g && Number.isFinite(g.n) && g.n >= 0 && g.n <= 1e12 && Number.isInteger(g.w) && g.w >= 1 && g.w <= s.week && Number.isFinite(g.earned) && g.earned >= 0 && g.earned <= g.n)) d.grant = { n: 0, w: s.week, earned: 0 };
  const last = d.last;
  d.last = last && Number.isInteger(last.w) && last.w <= s.week && Number.isFinite(last.profit) && Number.isFinite(last.price) ? { w: last.w, profit: last.profit, price: compMoney(last.price), hit: !!last.hit, bonus: compMoney(last.bonus), exec: compMoney(last.exec), reviewed: !!last.reviewed } : null;
}
const compRemaining = s => s.pub.on && s.comp ? Math.max(0, s.comp.grant.n - s.comp.grant.earned) : 0;
const compCashOut = s => Math.round(compRemaining(s) * (s.pub.on ? sharePrice(s) : 0));
function compLeave(s, gross = 0) {
  if (gross > 0) { const net = personalIncome(s, 'salary', gross); s.me.cash += net; say(s, `Your remaining CEO shares were settled for ${usd(net)} after tax.`, 'good'); }
  s.comp = null;
}
// Outstanding shares increase by the award; treasury stock is used first if available.
// The founder gets those shares, rather than diluting their own holding as an executive award does.
function compVest(s, at = s.week) {
  if (!s.pub.on || !s.comp) return 0;
  const g = s.comp.grant, age = at - g.w, n = (age >= COMP.vest ? g.n : Math.floor(g.n * (age < 52 ? 0 : Math.min(1, .25 + Math.floor((age - 52) / 13) / 16)))) - g.earned;
  if (!(n > 0)) return 0;
  const was = shares(s), founder = was * s.pub.own;
  useKept(s, Math.min(n, keptFree(s))); reshare(s, (was + n) / was); s.pub.own = Math.min(1, (founder + n) / (was + n)); g.earned += n;
  say(s, `You earned ${n.toLocaleString('en-US')} shares from your CEO package.`, 'good'); return n;
}
const compRaiseAt = s => s.comp ? Math.max(0, s.comp.askAt - s.week) : COMP.year;
const compRaiseAmount = s => Math.min(100000, Math.max(s.comp.salary + 500, Math.round(s.comp.salary * 1.2 / 100) * 100));
function compVotes(s, amount) {
  const d = s.comp, last = d.last, profit = last ? last.profit : d.profit, price = last ? last.price : sharePrice(s);
  if (amount < d.salary) return s.board.seats.filter(q => LEAN.pay[q.v] + (q.t - 50) / 20 + (profit <= 0 ? 6 : 4) > 0).length;
  if (amount > compAffordable(s, profit) || s.hold || s.co.you.cash <= 0 || s.board.seats.length !== 4) return 1;
  const performance = last?.hit ? 2 : profit > 0 && price >= d.priceGoal / (1 + COMP.priceGrowth) ? 0 : -3;
  const peer = amount <= compPeer(s) ? 1.5 : amount <= compPeer(s) * 1.25 ? 0 : -3;
  return 1 + s.board.seats.filter(q => LEAN.pay[q.v] + (q.t - 50) / 20 + performance + peer - (ltv(s) > .5 ? 2 : 0) > 0).length;
}
function requestRaise(s) {
  if (!s.pub.on || !s.comp || compRaiseAt(s) || !s.comp.last || s.comp.salary >= 100000 || s.hold || s.board.seats.length !== 4) return false;
  const d = s.comp, request = compRaiseAmount(s); d.askAt = s.week + COMP.year;
  if (!d.last.hit) for (const q of s.board.seats) q.t = Math.max(0, q.t - 3);
  let yes = compVotes(s, request);
  if (yes >= 3) { d.salary = request; d.result = 'approved'; boardLog(s, yes, `Your raise to ${usd(request)} a week was approved.`); return true; }
  const counter = Math.min(request - 100, Math.max(d.salary, Math.min(compPeer(s), Math.round((request + d.salary) / 200) * 100, compAffordable(s, d.last.profit))));
  if (counter > d.salary && (yes = compVotes(s, counter)) >= 3) { d.offer = { amount: counter, until: s.week + 13 }; d.result = 'counter'; boardLog(s, yes, `The board countered with ${usd(counter)} a week.`); return true; }
  d.result = 'refused'; boardLog(s, compVotes(s, request), 'Your raise was refused. Ask again in a year.'); return true;
}
function acceptRaise(s) { const d = s.comp, o = d?.offer; if (!s.pub.on || !o || o.until <= s.week || o.amount <= d.salary || s.hold) return false; d.salary = o.amount; d.offer = null; say(s, `You accepted the board's ${usd(d.salary)} weekly salary.`, 'good'); return true; }
const execBonusTarget = (x, weeks = COMP.year) => Math.round(x.pay * weeks * COMP.execBonus);
// Fixed contractual bonuses are a payroll cost, not discretionary executive spending.
// The CHRO reviews the year's bonus run if the job is delegated; otherwise payroll reports it.
function compChiefReview(s, x) {
  const last = s.comp?.last;
  if (!last || last.reviewed) return;
  last.reviewed = true;
  if (last.exec) note_(s, x, `settled the executive bonuses of ${usd(last.exec)}`);
  else note_(s, x, 'reviewed the year: no executive bonus was due');
}
// Called after operating receipts, before company tax and the quarter report. The last
// completed week's payroll and profit count exactly once, even when a saved game reloads.
function compensationWeek(s, salary = compSalary(s)) {
  if (!s.pub.on) return;
  if (!s.comp) compNew(s, true);
  const d = s.comp, end = s.week + 1;
  if (d.lastWeek >= s.week) return;
  d.lastWeek = s.week; d.profit += operatingNet(s); d.salaryPaid += salary;
  if (end < d.next) { compVest(s, end); return; }
  const profit = d.profit, price = sharePrice(s), hit = profit >= d.target && price >= d.priceGoal;
  const eligible = execs(s).map(x => ({ x, target: execBonusTarget(x, clamp(end - Math.max(d.next - COMP.year, x.since || end), 0, COMP.year)) }));
  const ceo = Math.round(d.salaryPaid * COMP.ceoBonus), total = ceo + eligible.reduce((n, q) => n + q.target, 0);
  const room = hit && !s.hold && !broken(s) ? Math.max(0, Math.min(profit * COMP.profitCap, s.co.you.cash * COMP.cashCap)) : 0;
  const scale = total ? Math.min(1, room / total) : 0, boss = Math.floor(ceo * scale);
  let other = 0;
  for (const q of eligible) { q.x.yearBonus = Math.floor(q.target * scale); other += q.x.yearBonus; if (q.x.yearBonus) q.x.mood = Math.min(100, q.x.mood + 5); }
  const gross = boss + other;
  if (gross) { s.co.you.cash -= gross; book(s, 'hq', gross); s.led.hq += gross; s.led.net -= gross; s.qtr.net -= gross; }
  if (boss) s.me.cash += personalIncome(s, 'salary', boss);
  d.last = { w: end, profit, price, hit, bonus: boss, exec: other, reviewed: false };
  const chief = s.hq.exec.chro;
  if (chief) compChiefReview(s, chief);
  else d.last.reviewed = true;
  say(s, hit ? `The year's targets were met. Your bonus: ${usd(boss)} before tax. Executive bonuses: ${usd(other)}.` : 'The annual profit or share-price target was missed. No bonuses this year.', hit ? 'good' : 'bad');
  // Annual board review: market benchmark and affordability, with a five-seat vote.
  const proposed = Math.min(compPeer(s), compAffordable(s, profit));
  if (proposed !== d.salary && (proposed > d.salary || compAffordable(s, profit) < d.salary)) { const yes = compVotes(s, proposed); if (yes >= 3) { d.salary = proposed; d.offer = null; boardLog(s, yes, `The board set your annual-review salary to ${usd(proposed)} a week.`); } }
  compVest(s, end);
  d.next = end + COMP.year; d.profit = 0; d.salaryPaid = 0; d.target = compTarget(s); d.priceGoal = compPriceGoal(s);
}
