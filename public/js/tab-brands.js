// Room to Grow: Family of brands board on the Brand screen. Drawing only; reads from brandsView() in brands.js.
TABS.brands = U => {
  const { sec, usd, priceBtn } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const tierCard = (v, t) => {
    if (!t.open) {
      return `<article class="br-card shut">
        <div class="br-top"><b>${esc(t.label)}</b><span class="soft">${(t.roy * 100).toFixed(1)}% royalty</span></div>
        <p>${esc(t.d)}</p>
        <p class="soft">Standards: ${esc(t.need)} Weekly cost ${usd(t.sup)}.</p>
        ${v.unlocked ? priceBtn(t.cost, 'brlaunch', t.k, U.S.co.you.cash, false, 'Launch,') : `<p class="soft">Opens when ${esc(v.first ? v.first.n : 'your first brand')} reaches strength ${v.needStr}.</p>`}
      </article>`;
    }
    const fitLine = t.hotels ? `${t.fits} fit${t.miss ? `, <span class="bad">${t.miss} off-brand</span>` : ''}` : 'No hotels assigned yet';
    return `<article class="br-card open">
      <div class="br-top"><b>${esc(t.n)}</b><span class="soft">${esc(t.label)} | Strength ${t.str}</span></div>
      <p class="soft">${fitLine} | ${(t.roy * 100).toFixed(1)}% royalty | ${usd(t.sup)}/wk support.</p>
      <p class="soft">Standards: ${esc(t.need)}</p>
    </article>`;
  };
  return {
    html: () => {
      const v = brandsView(U.S);
      if (!v.first) return '';
      const openCount = v.tiers.filter(t => t.open).length;
      return `${sec('people', 'Family of brands', `${openCount + 1} of ${v.tiers.length + 1}`)}
        <p class="soft">${esc(v.first.n)} is the first brand in your family. Add Value, Business, or Luxury flags once it reaches strength ${v.needStr}.</p>
        <div class="br-list">${v.tiers.map(t => tierCard(v, t)).join('')}</div>`;
    },
    act: {
      brlaunch: k => { if (launchBrandTier(U.S, k)) { U.sfx.deal(); U.toast('New brand launched.'); } },
    },
  };
};
