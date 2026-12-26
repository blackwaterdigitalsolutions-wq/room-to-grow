// Room to Grow: one screen of a hotel. Drawing only: the rules are elsewhere, and U is what ui.js lends it
TABS.crew = U => { const { sec, wks, gmCard, gmPool, leadsHtml, staffHtml, OPEN } = U;
  return { html: h => `${sec('people', 'General manager')}${h.gm ? gmCard(h) : `<p class="soft">Nobody runs this place but you. A good manager lifts reputation, trims staff costs and can look after repairs.</p>${gmPool()}`}${OPEN.people(U.S) ? leadsHtml(h) : ''}
      ${sec('people', 'Staffing', `${STAFF[h.staff].n} now`)}${staffHtml(h)}${h.pledge > U.S.week ? `<p class="soft hint">You promised to keep the staff. No lean staffing for ${wks(h.pledge - U.S.week)}.</p>` : ''}`, act: {} }; };
