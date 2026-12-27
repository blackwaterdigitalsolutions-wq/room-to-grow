// Room to Grow: company income tax (#218). Rules only, no drawing.
// 21% of profit after loan interest and building work, losses carried forward, paid quarterly.
// First bill only after a full profitable year (52 weeks from when tracking began, and positive cumulative profit).
// Old saves start tracking from their current week with nothing owed. Weekly challenges are never taxed.
const TAX_RATE = .21;
const TAX_CFO_MAX = .03;
const TAX_START_WEEK = 52;

function taxStart(s) {
  const t = s && s.tax && typeof s.tax === 'object' ? s.tax : {};
  const wk = Number.isInteger(s && s.week) && s.week >= 1 ? s.week : 1;
  s.tax = {
    loss: Number.isFinite(t.loss) && t.loss > 0 ? Math.round(t.loss) : 0,
    q: Number.isFinite(t.q) ? t.q : 0,
    acc: Number.isFinite(t.acc) && t.acc > 0 ? Math.round(t.acc) : 0,
    paid: Number.isFinite(t.paid) && t.paid > 0 ? Math.round(t.paid) : 0,
    last: Number.isFinite(t.last) && t.last > 0 ? Math.round(t.last) : 0,
    yr: Number.isFinite(t.yr) ? t.yr : 0,
    from: Number.isInteger(t.from) && t.from >= 1 ? Math.min(t.from, wk) : wk,
    off: t.off ? 1 : 0,
    on: 1,
  };
}

function taxCfoCut(s) {
  const x = s && s.hq && s.hq.exec && s.hq.exec.cfo;
  if (!x || !x.on || !x.on.tax) return 0;
  return clamp((x.k || 0) * .003, .01, TAX_CFO_MAX);
}

const taxRate = s => Math.max(0, TAX_RATE - taxCfoCut(s));

function taxBase(s) {
  if (!s || !s.tax) return 0;
  const work = s.bk && s.bk.cur && s.bk.cur.work < 0 ? s.bk.cur.work : 0;
  return s.tax.q + work;
}

function taxEstimate(s) {
  if (!s || !s.tax || s.tax.off) return 0;
  if (s.week + 1 < s.tax.from + TAX_START_WEEK || s.tax.yr <= 0) return 0;
  const taxable = taxBase(s) - s.tax.loss;
  return taxable > 0 ? Math.round(taxable * taxRate(s)) : 0;
}

// Runs inside step() after destsWeek(s) and before rivals(s) / s.week++ so s.pub.q, overdraft checks, and s.led.why all include the tax bill.
function taxWeek(s) {
  if (!s || !s.led) return;
  if (!s.tax) taxStart(s);
  const t = s.tax;
  if (t.off) { t.acc = 0; return; }
  const wkProfit = (s.led.op || 0) - (s.led.int || 0) - (s.led.hq || 0) + (s.led.fee || 0) + (s.led.inv || 0);
  t.q += wkProfit;
  t.yr += wkProfit;
  t.acc = taxEstimate(s);
  const nextWeek = s.week + 1;
  if ((nextWeek - 1) % 13 !== 0) return;

  const base = taxBase(s);
  let bill = 0;
  if (base <= 0) {
    t.loss += -base;
  } else if (t.loss >= base) {
    t.loss -= base;
  } else {
    const taxable = base - t.loss;
    t.loss = 0;
    if (nextWeek >= t.from + TAX_START_WEEK && t.yr > 0) bill = Math.round(taxable * taxRate(s));
  }
  if (bill > 0) {
    s.co.you.cash -= bill;
    book(s, 'tax', bill);
    s.led.tax = bill;
    s.led.net -= bill;
    t.paid += bill;
    t.last = bill;
    say(s, `Company income tax for the quarter: ${usd(bill)}.`, 'bad');
  }
  t.q = 0;
  t.acc = 0;
}
