// The exchange directory. Keep the existing trade screen and its slider in tab-raid.js.
TABS.market = U => {
  let sector = 'All';
  const names = ['All', ...SECTORS];
  const labels = ['All shares', 'Hotels & travel', 'Technology', 'Auto', 'Finance', 'Biotech', 'Energy', 'Funds', 'Other assets'];
  const colors = ['#80562e', '#365a73', '#6b5547', '#35634f', '#775270', '#756139', '#656c70', '#806729'];
  const logo = y => `<span class="sym" style="background:${colors[SECTORS.indexOf(marketSector(y,U.S))]}">${y}</span>`;
  // with every sector showing, what you hold comes first, then one heading for each sector
  const list = (ys, row, held = () => false, own = '') => {
    const show = sector === 'All' ? ys : ys.filter(y => marketSector(y,U.S) === sector), group = (n, a) => a.length ? `<h4>${n}</h4><div class="stks">${a.map(row).join('')}</div>` : '';
    const ownHere = own && (sector === 'All' || sector === SECTORS[0]), heldRows = show.filter(held).map(row).join('');
    const body = sector !== 'All' ? `<div class="stks">${ownHere ? own : ''}${show.map(row).join('')}</div>` : (ownHere || heldRows ? `<h4>Yours</h4><div class="stks">${ownHere ? own : ''}${heldRows}</div>` : '') + SECTORS.map((n, i) => group(labels[i + 1], show.filter(y => !held(y) && marketSector(y,U.S) === n))).join('');
    return `${U.sec('money', sector === 'All' ? 'Prices this week' : labels[names.indexOf(sector)], (show.length + (ownHere ? 1 : 0)) + ' listed')}<div class="market-sectors" role="group" aria-label="Market sectors">${names.map((n, i) => `<button data-a="marketsector" data-v="${i}" aria-pressed="${n === sector}">${labels[i]}</button>`).join('')}</div>${show.length || ownHere ? body : U.empty('No shares are available in this sector.')}`;
  };
  return { list, logo, act: { marketsector: i => { if (names[+i]) sector = names[+i]; } } };
};
