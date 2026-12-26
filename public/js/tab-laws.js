// Room to Grow: the Laws page at city hall. What each law costs, what ignoring it risks, and the inspector's file on your hotels. Drawing only: the rules are in laws.js, and U is what ui.js lends it
TABS.laws = U => {
  const { btn, usd, wks, sfx, sec, hint, figs, cityPick } = U; let at = -1;
  const where = () => { const s = U.S; if (!s.cities.includes(at)) { const n = c => mine(s).filter(h => cityOf(h) === c).length; at = [...s.cities].sort((a, b) => n(b) - n(a))[0]; } return at; };
  const names = hs => hs.length === 1 ? hs[0].name : `${hs[0].name} and ${hs.length - 1} more`;
  const law = (s, c, k) => {
    const v = codeView(s, c, k), held = codeHeld(s, c), none = !v.hotels, pick = (x, on, t, cost, says, bad) => `<button data-a="lawset" data-v="${k},${x}" aria-pressed="${on}" ${!x && held ? 'disabled' : ''}><b>${t}</b><span class="cost">${cost}</span>${says.map(q => `<span>${q}</span>`).join('')}${bad ? `<em class="bad">${bad}</em>` : ''}</button>`;
    return `${sec(v.obey ? 'house' : 'street', CODE[k].n, v.starts ? `Starts in ${wks(v.starts)}` : v.obey ? 'You follow it' : 'You ignore it')}<p>${CODE[k].d}</p><div class="plans" role="group" aria-label="${CODE[k].n}">
      ${pick(1, v.obey, 'Follow it', none ? 'No hotels here yet' : `Costs ${usd(v.save)} a week`, [CODE[k].fx])}
      ${pick(0, !v.obey, 'Ignore it', none ? 'No hotels here yet' : `Saves ${usd(v.save)} a week`, none ? [] : [`${chanceSay(v)}.`, `Next fine: ${fineSay(v)}. You also lose standing here.`], v.close.length ? `${names(v.close)} would shut next time` : '')}</div>
      ${held ? hint(`${s.hq.exec.coo.name} keeps this law here, because ${held.name} is one visit from being shut. You can take that job back at your office.`) : ''}${codeMixed(s, k) ? `<div class="row laweach">${btn(`${v.obey ? 'Follow' : 'Ignore'} it in every city`, 'laweach', k)}</div>` : ''}`;
  };
  // the inspector's file: a box for each time caught. The third one shuts the doors
  const box = (i, n) => `<i class="${i < n ? 'hit' : ''}">${i < n ? '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>' : i === LAWS.shut - 1 ? 'Shut' : ''}</i>`;
  const file = (s, c) => { const a = codeRecord(s, c); return `${sec('people', "The inspector's file", a.length ? `${a.length} hotel${a.length === 1 ? '' : 's'}` : 'Clean')}${a.length ? `<ul class="lawf">${a.map(r => `<li><p><b>${r.h.name}</b><span class="soft">${r.h.work && r.h.work.k === 'shut' ? `Shut for ${wks(r.h.work.w)}` : r.next ? `Next time it shuts for ${wks(r.next)}` : 'Caught once'}. One warning fades in ${wks(r.fades)}.</span></p><div role="img" aria-label="Caught ${r.n} time${r.n === 1 ? '' : 's'}">${[0, 1, 2].map(i => box(i, r.n)).join('')}</div></li>`).join('')}</ul>` : `<p>Nobody has caught you here.</p>`}${hint('Being caught makes the inspector come more often, and each fine is bigger. Two years without trouble takes one warning away.')}`; };
  return {
    html: () => {
      const s = U.S, c = where(), ks = CODEKEYS.filter(k => codeKnown(s, k)); if (!ks.length) return U.empty('No national laws yet. The first is announced once you own three hotels.');
      const cost = ks.filter(k => codeOn(s, k)).reduce((a, k) => a + s.cities.reduce((b, i) => b + (obeys(s, i, k) ? codeView(s, i, k).save : 0), 0), 0);
      return `${cityPick('lawcity', '', s.cities, c, 'picklaw')}<p class="lead lawl">The same laws hold in every city. Whether you follow them is up to you.</p>${s.code.big ? '' : hint('You own fewer than three hotels, so the laws leave you alone for now.')}${figs([['You pay to follow', `${usd(s.code.big ? cost : 0)} a week`], ['Fines so far', usd(s.code.paid)]])}${ks.map(k => law(s, c, k)).join('')}${file(s, c)}`;
    },
    where, show: c => { at = c; },
    act: { lawcity: v => { at = +v; }, lawset: v => { const [k, x] = v.split(','); if (setCode(U.S, where(), k, +x)) sfx[+x ? 'up' : 'tap'](); }, laweach: k => { const s = U.S; if (setCode(s, null, k, obeys(s, where(), k) ? 1 : 0)) sfx.tap(); } },
  };
};
