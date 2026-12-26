// Room to Grow: the Events desk board on a hotel's Run tab. Drawing only; numbers come from deskView() in events-desk.js.
TABS.desk = U => {
  const { sec, usd, btn, toggle } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const offerCard = (v, o) => {
    const q = o.quote, pushLine = q.pushed > 0
      ? `<span class="bad">Moves ${q.pushed} regular guest${q.pushed === 1 ? '' : 's'} (about -${usd(q.lost)} in room sales${q.repHit ? `, ${q.repHit} rep` : ''}).</span>`
      : `<span class="good">Fits in empty rooms. No regular guests moved.</span>`;
    const netLine = q.net >= 0
      ? `<b class="good">Net +${usd(q.net)}</b>`
      : `<b class="bad">Net -${usd(-q.net)}</b>`;
    return `<article class="desk-card">
      <div class="desk-top"><div><b>${esc(o.who)}</b><span class="soft"> ${esc(o.kindName)}${o.tier === 2 ? ', big booking' : ''}</span></div><span class="desk-left">${o.left ? `${o.left} wk${o.left === 1 ? '' : 's'} left` : 'Last week'}</span></div>
      <dl class="desk-stats">
        <div><dt>Rooms</dt><dd>${o.rooms} for ${o.days} nights</dd></div>
        <div><dt>Pays</dt><dd>${usd(o.pay)}</dd></div>
        <div><dt>Regulars</dt><dd>${q.pushed ? `${q.pushed} moved` : 'None moved'}</dd></div>
      </dl>
      <p class="desk-impact">${pushLine} ${netLine}</p>
      <div class="row desk-acts">${btn('Accept ' + usd(o.pay), 'deskyes', o.id, v.shut, 'go')}${btn('Decline', 'deskno', o.id)}</div>
    </article>`;
  };
  return {
    html: h => {
      if (!h || h.o !== 'you') return '';
      const v = deskView(U.S, h);
      if (!v.open) return '';
      const fact = v.offers.length ? `${v.offers.length} open` : 'No offers';
      const autoRow = v.canAuto
        ? toggle(`${esc(v.gmName)} handles offers<small>Accepts profitable ones with small guest impact, declines the rest.</small>`, 'deskauto', v.auto)
        : '';
      const list = v.offers.length
        ? v.offers.map(o => offerCard(v, o)).join('')
        : `<p class="soft">No group offers this week. Weddings, conferences, and galas arrive here. Declining is always safe.</p>`;
      const recent = v.hist.length
        ? `<div class="desk-hist"><p class="soft">Recent decisions:</p>${v.hist.map(x => `<p class="soft">${esc(x.t)}${x.net ? ` (${x.net > 0 ? '+' : ''}${usd(x.net)})` : ''}</p>`).join('')}</div>`
        : '';
      return `${sec('money', 'Events desk', fact)}<div class="desk-list">${list}</div>${autoRow}${recent}`;
    },
    act: {
      deskyes: v => { if (acceptEvent(U.S, +v)) { U.sfx.deal(); U.toast('Booking confirmed.'); } },
      deskno: v => { if (declineEvent(U.S, +v)) { U.sfx.tap(); U.toast('Offer declined.'); } },
      deskauto: () => { const h = U.H(); if (setDeskAuto(U.S, h, !h.evAuto)) U.sfx.tap(); },
    },
  };
};
