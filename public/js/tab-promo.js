// Room to Grow: one screen of a hotel. Drawing only: the rules are elsewhere, and U is what ui.js lends it
TABS.promo = U => { const { sec, seg } = U;
  return { html: h => `${sec('house', 'Advertising')}${seg('ads', ADS.map(x => x.c ? `${x.n} $${x.c.toLocaleString('en-US')}` : x.n), h.ads)}`, corp: () => '', act: {} }; };
