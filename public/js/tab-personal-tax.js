// Personal tax summary; calculation and rollover live in personal-tax.js.
TABS.personalTax = U => {
  const { usd, sec, figs } = U;
  const names = { salary: 'Salary', rent: 'Rent', interest: 'Interest', dividends: 'Dividends and payouts', gains: 'Investment gains' };
  return { html: () => {
    const v = personalTaxView(U.S);
    return `${sec('money', 'Personal tax', 'Year ' + v.year)}${figs([['Paid this year', usd(v.total)], ['Losses carried forward', usd(v.loss)]])}${Object.keys(names).map(k => `<div class="lab"><span>${names[k]} (${Math.round(PERSONAL_RATES[k] * 100)}%)</span><b>${usd(v.paid[k])}</b></div>`).join('')}<p class="soft hint">Tax is withheld when you receive income. Investment losses offset future gains, not salary or other income. Company tax is separate.</p>`;
  }, act: {} };
};
