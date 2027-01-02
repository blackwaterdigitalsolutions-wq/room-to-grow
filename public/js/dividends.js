// Founder distributions. Private withdrawals have a fixed allowance per 13-week period.
// Public policy and special payouts require an amount-specific majority of the five seats.
const divRound = x => Math.max(0, Math.floor(x / 1e4) * 1e4);
const privateQuarter = s => Math.floor((s.week - 1) / 13);
const payoutWhy = s => s.hold ? 'The bank is waiting for payments.' : broken(s) ? 'Bond promises prevent a payout.' : !(coverage(s) > 1.2 || s.co.you.debt + termDebt(s) < 1) ? `Profit covers loan payments ${coverage(s).toFixed(2)} times; more than 1.2 is required.` : !divRound(s.co.you.cash * .8) ? 'There is not enough company cash.' : '';
// the same, as the news tells it when a dividend could not be paid: the reason that applied, and the way out (#808)
const unpaidSay = (s, x) => { const why = payoutWhy(s), most = payoutRoom(s); return `The ${usd(x)} quarterly dividend was not paid. ` + (s.hold ? 'The bank is waiting for your payments. Dividends can start again when it stops.' : broken(s) ? 'The promises on your bonds do not allow it. See them at the investment house, under Bonds.' : why ? `${why} ${most || !/cash/.test(why) ? 'Pay down some debt, or raise what the hotels earn.' : 'Lower it, or wait for more cash.'}` : `The company can pay ${usd(most)} at most now. Lower it, or wait for more cash.`); };
const payoutRoom = s => payoutWhy(s) ? 0 : divRound(s.co.you.cash * .8);
function dividendStart(s) {
  const d = s.divPolicy || {}, amount = x => Number.isSafeInteger(x) && x >= 0 ? x : 0;
  s.divPolicy = { regular: amount(d.regular), q: Number.isInteger(d.q) && d.q <= privateQuarter(s) ? d.q : -1, limit: amount(d.limit), taken: Number.isFinite(d.taken) && d.taken >= 0 ? d.taken : 0, specQ: Number.isInteger(d.specQ) && d.specQ <= privateQuarter(s) ? d.specQ : -1, specPaid: Number.isFinite(d.specPaid) && d.specPaid >= 0 ? d.specPaid : 0, last: Number.isInteger(d.last) && d.last <= s.week ? d.last : -1, profit: Number.isFinite(d.profit) ? d.profit : 0, advice: amount(d.advice), told: Number.isInteger(d.told) && d.told >= 0 && d.told <= s.week ? d.told : 0, wait: {} };
  for (const k of ['regular', 'special', 'salary']) if (Number.isInteger(d.wait?.[k]) && d.wait[k] <= s.week + 13) s.divPolicy.wait[k] = d.wait[k];
}
const specThisQ = s => { const d = s.divPolicy; return d.specQ === privateQuarter(s) ? d.specPaid : 0; };
const privateLeft = s => { const d = s.divPolicy; return d.q === privateQuarter(s) ? Math.max(0, d.limit - d.taken) : divRound(s.co.you.cash * .25); };
const divMax = s => Math.min(payoutRoom(s), s.pub.on ? Infinity : privateLeft(s));
const dividendProfit = s => s.divPolicy.last >= 0 ? s.divPolicy.profit : operatingNet(s) * 13;
const dividendAdvice = s => divRound(Math.min(payoutRoom(s), s.co.you.cash * .1, Math.max(0, dividendProfit(s)) * .4));
const cashVoteWait = (s, k) => Math.max(0, (s.divPolicy.wait[k] || 0) - s.week);
function cashLean(s, seat, k, x, side = 1, pull = side * (seat.t - 50) / 20) {
  const prior = k === 'special' ? specThisQ(s) : 0, total = x + prior;
  const profit = dividendProfit(s), cash = Math.max(1, s.co.you.cash + prior), debt = ltv(s);
  if (k === 'salary') {
    const change = (PAYS[x] - PAYS[s.me.pay]) * 13;
    return LEAN.pay[seat.v] + pull + (change <= 0 ? 3 : change <= Math.max(0, profit) * .1 ? 1 : -1.5) - (debt > .5 ? 1 : 0) > 0;
  }
  const cut = k === 'regular' && x < s.divPolicy.regular;
  const impact = total <= Math.max(0, profit) * .5 ? 1 : total > Math.max(0, profit) ? -2 : 0;
  return LEAN.out[seat.v] + pull + (cut ? (seat.v === 'cash' ? -2 : 3) : impact + (total <= cash * .1 ? 1 : -2) - (debt > .5 ? 2 : 0)) > 0;
}
function cashBallot(s, k, x, label) {
  if (!s.pub.on || s.board.seats.length !== 4 || cashVoteWait(s, k)) return false;
  const yes = 1 + s.board.seats.filter(q => cashLean(s, q, k, x)).length, won = yes >= 3;
  if (!won) s.divPolicy.wait[k] = s.week + 13;
  boardLog(s, yes, won ? label + ' approved.' : label + ' refused. Ask again in 13 weeks.');
  return won;
}
// the most the board would vote for right now, in steps of $10k, up to most. The vote has no dice, so this is what it will say (#836). 0 when it would refuse any amount
function boardTop(s, k, most) {
  if (!s.pub.on || s.board.seats.length !== 4 || cashVoteWait(s, k)) return 0; const wins = x => 1 + s.board.seats.filter(q => cashLean(s, q, k, x)).length >= 3;
  let lo = 0, hi = Math.floor(Math.max(0, most) / 1e4); if (k === 'regular') lo = Math.floor(s.divPolicy.regular / 1e4); if (hi <= lo) return lo * 1e4;
  if (!wins((lo + 1) * 1e4)) return k === 'regular' ? s.divPolicy.regular : 0; lo++;
  while (lo < hi) { const m = (lo + hi + 1) >> 1; if (wins(m * 1e4)) lo = m; else hi = m - 1; } return lo * 1e4; // fewer votes as the amount grows, never more
}
// why the board would refuse more, in one sentence, from the same numbers the votes use
const boardWhy = s => { const p = dividendProfit(s); return p > 0 ? `It wants the payout under what the company made last quarter, about ${usd(Math.round(p / 1e4) * 1e4)}, and under a tenth of its cash.` : 'The company made no profit last quarter, so most seats say no to any payout.'; };
function payDividend(s, x) {
  if (!Number.isFinite(x) || x <= 0 || x > payoutRoom(s)) return false;
  reprice(s, -x); s.co.you.cash -= x; book(s, 'own', -x);
  const got = personalIncome(s, 'dividends', x * own1(s), true); s.me.cash += got; s.me.divs += got;
  say(s, `The company paid out ${usd(x)}. You kept ${usd(got)} after tax.`, 'good'); return true;
}
function dividend(s, x) {
  if (s.pub.on) return specialDividend(s, x);
  if (!Number.isFinite(x) || x <= 0 || x > divMax(s)) return false;
  const d = s.divPolicy;
  if (d.q !== privateQuarter(s)) { d.limit = divRound(s.co.you.cash * .25); d.q = privateQuarter(s); d.taken = 0; }
  if (!payDividend(s, x)) return false; d.taken += x; return true;
}
function specialDividend(s, x) {
  if (!(Number.isFinite(x) && x > 0 && x <= payoutRoom(s))) return false;
  if (!cashBallot(s, 'special', x, `Special dividend of ${usd(x)}`) || !payDividend(s, x)) return false;
  const d = s.divPolicy, q = privateQuarter(s);
  if (d.specQ !== q) { d.specQ = q; d.specPaid = 0; }
  d.specPaid += x;
  return true;
}
const payOut = (s, x) => dividend(s, x);
function setDividend(s, x) {
  const d = s.divPolicy, old = d.regular;
  if (!s.pub.on || !Number.isSafeInteger(x) || x < 0 || x === old || x > old && x > payoutRoom(s)) return false;
  if (!cashBallot(s, 'regular', x, `Quarterly dividend of ${usd(x)}`)) return false;
  d.regular = x;
  if (x < old) { s.pub.sent = clamp(s.pub.sent - .06 * (old - x) / old, .5, 1.8); say(s, 'Investors marked the shares down after the dividend cut.', 'bad'); }
  return true;
}
// Called at the same quarter boundary as the public earnings report.
function dividendQuarter(s, profit) {
  const d = s.divPolicy; if (!s.pub.on || d.last === s.week) return;
  d.last = s.week; d.profit = profit;
  if (d.regular && !payDividend(s, d.regular)) say(s, unpaidSay(s, d.regular), 'bad');
}
DUTY.cfo.dividend = ['Dividend proposal', 'Prepares a sustainable quarterly payout for you to put to the board.'];
EXEC.cfo.jobs.dividend = DUTY.cfo.dividend;
// a payout the finance chief suggests that you have not acted on. Null when there is nothing to say
function dividendHint(s) { const x = s.pub.on && s.hq && s.hq.exec.cfo, d = s.divPolicy; return x && x.on.dividend && d.advice > 0 && d.advice !== d.regular && !cashVoteWait(s, 'regular') ? { x, amt: d.advice, now: d.regular } : null; }
DO.cfo.dividend = (s, x) => {
  if (!s.pub.on) return;
  const a = dividendAdvice(s);
  // The figure is kept up to date for the screens, but it is news once a quarter: in the three weeks before the next payment, and only when it is a real change from what you pay (#807)
  const d = s.divPolicy, left = 13 - (s.week - s.pub.since) % 13; d.advice = a;
  if (a > 0 && left <= 3 && s.week - (d.told || -99) > 3 && Math.abs(a - d.regular) >= Math.max(d.regular, a) * .2) { d.told = s.week; note_(s, x, `recommended a quarterly dividend of ${usd(a)}, due in ${left} week${left === 1 ? '' : 's'}`); }
};
