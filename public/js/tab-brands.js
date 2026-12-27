// Room to Grow: Family of brands board on the Brand screen. Drawing only; reads from brandsView() in brands.js.
TABS.brands = U => {
  const { sec, usd, priceBtn, btn } = U, SHOWN = 4, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const gain = x => `<span class="${x.gain < 0 ? 'bad' : 'good'}">${x.gain < 0 ? '-' : '+'}${usd(Math.abs(x.gain))} a week</span>`, line = (x, note, b) => `<div class="br-hotel"><p><b>${esc(x.name)}</b><br><span class="soft">${note}</span></p>${b}</div>`;
  const tierCard = (v, t) => {
    if (!t.open) {
      return `<article class="br-card shut">
        <div class="br-top"><b>${esc(t.label)}</b><span class="soft">${(t.roy * 100).toFixed(1)}% royalty</span></div>
        <p>${esc(t.d)}</p>
        <p class="soft">Standards: ${esc(t.need)} Weekly cost ${usd(t.sup)}.</p>
        <p class="soft">${t.eligible ? t.eligible + " of your hotels meet these standards." : "None of your hotels meets these standards yet."}</p>
        ${v.unlocked ? priceBtn(t.cost, 'brlaunch', t.k, U.S.co.you.cash, false, 'Launch,') : `<p class="soft">Opens when ${esc(v.first ? v.first.n : 'your first brand')} reaches strength ${v.needStr}.</p>`}
      </article>`;
    }
    const fitLine = t.hotels ? `${t.hotels} hotel${t.hotels === 1 ? '' : 's'}${t.miss ? `, <span class="bad">${t.miss} off-brand</span>` : ''}` : 'No hotels assigned yet';
    return `<article class="br-card open">
      <div class="br-top"><b>${esc(t.n)}</b><span class="soft">${esc(t.label)} | Strength ${t.str}</span></div>
      <p class="soft">${fitLine}. ${t.flags ? `${t.flags} franchise${t.flags === 1 ? '' : 's'} paid ${usd(t.fees)} last week.` : 'No franchises yet.'} Weekly cost ${usd(t.sup)}.</p>
      <p class="soft">Standards: ${esc(t.need)}</p>
      ${t.on.map(x => line(x, x.fits ? gain(x) : '<span class="bad">Below standard. It draws nobody extra and weakens the brand.</span>', btn('Take off', 'broff', x.id))).join('')}
      ${t.can.slice(0, SHOWN).map(x => line(x, `Meets the standards. ${gain(x)}`, btn('Add', 'bron', `${x.id},${t.k}`))).join('')}
      ${t.can.length > SHOWN ? `<p class="soft">${t.can.length - SHOWN} more meet the standards.</p>` : !t.on.length && !t.can.length ? '<p class="soft">None of your hotels meets these standards yet.</p>' : ''}
    </article>`;
  };
  return {
    html: (v = brandsView(U.S)) => {
      if (!v.first) return '';
      const openCount = v.tiers.filter(t => t.open).length;
      return `${sec('people', 'Family of brands', `${openCount + 1} of ${v.tiers.length + 1}`)}
        <p class="soft">${esc(v.first.n)} is the first brand in your family. Your hotels keep it, and one that meets the standards of a second brand draws more guests. Owners fly the strongest brand they fit.</p>
        <div class="br-list">${v.tiers.map(t => tierCard(v, t)).join('')}</div>`;
    },
    act: {
      brlaunch: k => { if (launchBrandTier(U.S, k)) { U.sfx.deal(); U.toast('New brand launched.'); } },
      bron: v => { const [id, k] = v.split(','); if (setHotelBrand(U.S, U.S.hotels.find(h => h.id === +id), k)) U.sfx.tap(); },
      broff: id => { if (setHotelBrand(U.S, U.S.hotels.find(h => h.id === +id), 'main')) U.sfx.tap(); },
    },
  };
};
