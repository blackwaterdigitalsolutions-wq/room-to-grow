// Personal withholding, separate from the company tax ledger.
const PERSONAL_RATES = { salary: .3, rent: .3, interest: .3, dividends: .15, gains: .15 };
const personalYear = s => Math.floor((s.week - 1) / 52) + 1;
const personalAmount = x => Number.isFinite(x) && x >= 0 ? x : 0;
function personalTaxView(s) {
  const d = s.personalTax || {}, year = personalYear(s), same = d.year === year;
  const paid = Object.fromEntries(Object.keys(PERSONAL_RATES).map(k => [k, same ? personalAmount(d.paid?.[k]) : 0]));
  return { year, loss: Number.isInteger(d.year) && d.year >= 1 && d.year <= year ? personalAmount(d.loss) : 0, paid, total: Object.values(paid).reduce((a, b) => a + b, 0) };
}
function personalTaxStart(s) {
  const { year, loss, paid } = personalTaxView(s);
  s.personalTax = { year, loss, paid };
}
function personalTaxNow(s) {
  if (!s.personalTax || s.personalTax.year !== personalYear(s)) personalTaxStart(s);
  return s.personalTax;
}
const personalNet = (k, gross) => gross * (1 - PERSONAL_RATES[k]);
function personalIncome(s, k, gross, round = false) {
  const d = personalTaxNow(s), net = round ? Math.min(gross, Math.round(personalNet(k, gross))) : personalNet(k, gross);
  d.paid[k] += gross - net;
  return net;
}
// Sales use proceeds after fees and the original cost (including purchase fees).
// Losses offset future gains only, even across years; never refund previous withholding.
function personalSaleQuote(s, proceeds, basis) {
  const gain = proceeds - basis, loss = personalTaxView(s).loss, taxable = Math.max(0, gain - loss), tax = taxable * PERSONAL_RATES.gains;
  return { gain, tax, net: proceeds - tax, loss: Math.max(0, loss - gain) };
}
function personalSale(s, proceeds, basis) {
  const d = personalTaxNow(s), q = personalSaleQuote(s, proceeds, basis);
  d.loss = q.loss; d.paid.gains += q.tax;
  return q.net;
}
