// The exchange directory. Keep the existing trade screen and its slider in tab-raid.js.
TABS.market = U => {
  let sector = 'All';
  const names = ['All', ...SECTORS];
  const labels = ['All shares', 'Hotels & travel', 'Technology', 'Auto', 'Finance', 'Biotech', 'Energy', 'Funds', 'Other assets'];
  const colors = ['#80562e', '#365a73', '#6b5547', '#35634f', '#775270', '#756139', '#656c70', '#806729'];
  const logo = y => `<span class="sym" style="background:${colors[SECTORS.indexOf(marketSector(y,U.S))]}">${y}</span>`;
  const list = (ys, row) => {
    const show = sector === 'All' ? ys : ys.filter(y => marketSector(y,U.S) === sector);
    return `<div class="seg market-sectors" role="group" aria-label="Market sectors">${names.map((n, i) => `<button data-a="marketsector" data-v="${i}" aria-pressed="${n === sector}">${labels[i]}</button>`).join('')}</div>${U.sec('money', sector === 'All' ? 'Prices this week' : labels[names.indexOf(sector)], show.length + ' listed')}${show.map(row).join('') || U.empty('No shares are available in this sector.')}`;
  };
  return { list, logo, act: { marketsector: i => { if (names[+i]) sector = names[+i]; } } };
};
