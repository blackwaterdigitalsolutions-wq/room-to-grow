// Room to Grow: company income tax (#218). Rules only, no drawing.
// 21% of quarterly profit after all interest (bank and non-bank) and building work.
// Taxes all operating and side income (hotels, fees, interest earned, rent, companies, landmarks, destinations).
// Realized company share gains and losses count at sale, not mark-to-market.
// First $250k of taxable profit is tax-free (cumulative allowance, no free first year). It is a break for a new company: what is left of it
// shrinks week by week through year 3 and is gone when year 4 starts (#449).
// Losses carry forward across quarters. Set-aside estimate updates weekly; bill is paid quarterly.
// Old saves start with $250k allowance and skip weeks already in the current quarter. Weekly challenges are never taxed.
const TAX_RATE = .21;
const TAX_CFO_MAX = .06;
const TAX_ALLOW = 250000;
const TAX_FADE = [104, 156]; // the weeks the allowance shrinks over
const TAX_LOSS_MAX = 1e11;
const TAX_PAID_MAX = 1e12;
const TAX_LAST_MAX = 1e10;
const TAX_SKIP_MAX = 1e11;

const taxClamp = (v, lo, hi, fallback = 0) => Number.isFinite(v) ? clamp(Math.round(v), lo, hi) : fallback;

function taxRawBase(s) {
  const b = s && s.bk && s.bk.cur;
  if (!b) return 0;
  const costs = (b.staff || 0) + (b.supplies || 0) + (b.amen || 0) + (b.ads || 0) + (b.mgr || 0) + (b.building || 0) + (b.town || 0) + (b.ben || 0);
  const preTax = (b.rev || 0) - costs + (b.fee || 0) + (b.inv || 0) + (b.rent || 0) + (b.firm || 0) - (b.hq || 0) - (b.int || 0);
  const work = b.work < 0 ? b.work : 0;
  return preTax + work;
}

function taxStart(s) {
  const had = !!(s && s.tax && typeof s.tax === 'object' && !Array.isArray(s.tax));
  const present = !!(s && s.tax !== undefined);
  const t = had ? s.tax : {};
  const rawSkip = had ? t.skip : present ? 0 : taxRawBase(s);
  s.tax = {
    loss: taxClamp(t.loss, 0, TAX_LOSS_MAX, 0),
    free: taxClamp(t.free, 0, TAX_ALLOW, present ? 0 : TAX_ALLOW),
    acc: taxClamp(t.acc, 0, TAX_LAST_MAX, 0),
    paid: taxClamp(t.paid, 0, TAX_PAID_MAX, 0),
    last: taxClamp(t.last, 0, TAX_LAST_MAX, 0),
    skip: taxClamp(rawSkip, -TAX_SKIP_MAX, TAX_SKIP_MAX, 0),
    shareGain: taxClamp(t.shareGain, -TAX_SKIP_MAX, TAX_SKIP_MAX, 0),
    off: t.off === 1 ? 1 : 0,
    saved: Number.isFinite(t.saved) ? taxClamp(t.saved, 0, TAX_LAST_MAX, 0) : null, // what tax planning took off the last bill. null until a bill has come
    on: 1,
    explained: t.explained === 1 || t.paid > 0 ? 1 : 0,
  };
}

// how far a finance chief this good can bring the rate down
const taxSkill = x => clamp((x.k || 0) * .006, .02, TAX_CFO_MAX);
function taxCfoCut(s) {
  const x = s && s.hq && s.hq.exec && s.hq.exec.cfo;
  return !x || !x.on || !x.on.tax ? 0 : taxSkill(x);
}
// the tax job for the screen: this person's own cut, and what it kept in the company last quarter beside what they cost (#429)
function taxJob(s) {
  const x = s && s.hq && s.hq.exec && s.hq.exec.cfo; if (!x) return null;
  const cut = taxSkill(x), saved = s.tax ? s.tax.saved : null;
  return { on: !!(x.on && x.on.tax), free: !!(s.tax && s.tax.off), cut, from: TAX_RATE, to: TAX_RATE - cut, saved, week: saved ? Math.round(saved / 13) : 0, pay: x.pay };
}

const taxRate = s => Math.max(0, TAX_RATE - taxCfoCut(s));

function taxBase(s) {
  if (!s || !s.tax) return 0;
  return taxRawBase(s) - (s.tax.skip || 0) + (s.tax.shareGain || 0);
}

// what is left of the allowance this week
const taxFree = (s, t = s.tax) => Math.min(t.free, Math.round(TAX_ALLOW * clamp((TAX_FADE[1] - (s.week || 1)) / (TAX_FADE[1] - TAX_FADE[0]), 0, 1)));
function taxPosition(s) {
  const t = s.tax || { loss: 0, free: TAX_ALLOW }, base = taxBase(s), free = taxFree(s, t);
  const afterLoss = Math.max(0, base - t.loss), taxable = Math.max(0, afterLoss - free);
  return { estimate: t.off ? 0 : Math.round(taxable * taxRate(s)), lossLeft: Math.max(0, t.loss - base), freeLeft: Math.max(0, free - afterLoss), nextBill: 13 - (s.week - 1) % 13 };
}
function taxEstimate(s) {
  return !s || !s.tax || s.tax.off ? 0 : taxPosition(s).estimate;
}

// Runs inside step() after destsWeek(s) and before rivals(s) / s.week++ so s.pub.q, overdraft checks, and s.led.why all include the tax bill.
function realizedShares(s, proceeds, basis) { if (s.tax && !s.tax.off) s.tax.shareGain = Math.round((s.tax.shareGain || 0) + proceeds - basis); }

function taxWeek(s) {
  if (!s || !s.led) return;
  if (!s.tax) taxStart(s);
  const t = s.tax;
  if (t.off) { t.acc = 0; return; }
  t.acc = taxEstimate(s);
  const nextWeek = s.week + 1;
  // Explain the first likely bill while the money is still in the account.
  if (!t.explained && (t.acc > 0 || taxBase(s) > 0 && s.week % 13 === 12)) {
    t.explained = 1;
    say(s, `A note from ${s.hq && s.hq.exec.cfo ? s.hq.exec.cfo.name : s.mode === 'tycoon' ? 'the finance office' : 'Walt'}: ${s.week < TAX_FADE[1] ? 'the first $250k of company profit is tax-free, once, and what is left of that shrinks away during year 3. After that' : 'the company owes tax on its profit, and'} bills are paid every quarter. Keep cash for the next bill; the estimate is not put aside.`, 'bad');
  }
  if ((nextWeek - 1) % 13 !== 0) return;

  const base = taxBase(s);
  t.free = taxFree(s);
  let bill = 0;
  t.saved = 0;
  if (base <= 0) {
    t.loss = Math.min(TAX_LOSS_MAX, t.loss + Math.round(-base));
  } else {
    const usedLoss = Math.min(t.loss, base);
    t.loss -= Math.round(usedLoss);
    const afterLoss = base - usedLoss;
    const usedFree = Math.min(t.free, afterLoss);
    t.free = Math.max(0, Math.round(t.free - usedFree));
    const taxable = afterLoss - usedFree;
    if (taxable > 0) { bill = Math.round(taxable * taxRate(s)); t.saved = Math.min(TAX_LAST_MAX, Math.round(taxable * TAX_RATE) - bill); }
  }
  if (bill > 0) {
    s.co.you.cash -= bill;
    book(s, 'tax', bill);
    s.led.tax = bill;
    s.led.net -= bill;
    if (s.qtr) s.qtr.net -= bill;
    t.paid = Math.min(TAX_PAID_MAX, t.paid + bill);
    t.last = Math.min(TAX_LAST_MAX, bill);
    say(s, `Company income tax for the quarter: ${usd(bill)}.`, 'bad');
  }
  t.skip = 0;
  t.shareGain = 0;
  t.acc = 0;
}

// A live estimate rather than a persisted notice: old saves loaded in the
// warning window see it immediately. Warn again in the final week only if short.
function quarterWarning(s) {
  const tax = taxPosition(s), dividend = s.pub.on ? (s.divPolicy?.regular || 0) : 0, total = tax.estimate + dividend;
  const weeks = tax.nextBill, projected = s.co.you.cash + Math.min(0, (s.led?.net || 0) * weeks), short = Math.max(0, total - projected);
  return total && (weeks === 2 || weeks === 1 && short > 0) ? { weeks, tax: tax.estimate, dividend, total, short } : null;
}
