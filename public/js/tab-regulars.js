// Room to Grow: the Regulars board inside a hotel's Run tab. Drawing only; numbers come from regsView() in regulars.js.
TABS.regulars = U => {
  const { sec, priceBtn, btn } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  const regStars = (n, max) => `<span class="stars reg-stars" role="img" aria-label="Loyalty ${n} of ${max}">${Array.from({ length: max }, (_, i) => `<svg viewBox="0 0 20 20" width="15" height="15"><path d="M10 1l2.700 6 6.300.6-4.800 4.300 1.500 6.400L10 14.900 4.300 18.300l1.500-6.400L1 7.600 7.300 7z" fill="${i < n ? '#e0a02e' : 'var(--line)'}"/></svg>`).join('')}</span>`;
  const waitWord = (n, short = false) => n === 1 ? (short ? '1 wk' : '1 week') : n + (short ? ' wks' : ' weeks');
  const row = x => {
    const tag = x.st === 'won'
      ? `<span class="reg-tag good">Loyal</span>`
      : x.st === 'lost'
        ? `<span class="reg-tag bad">Moved to ${esc(x.rival)}</span>`
        : `<span class="reg-tag">${x.wait > 0 ? 'Back in ' + waitWord(x.wait, true) : 'Due this week'}</span>`;
    const status = x.st === 'won'
      ? `<p class="reg-perk good">${x.perkOn ? 'Perk active' : 'Perk ready'}: ${esc(x.perk)}.</p>`
      : x.st === 'lost'
        ? `<p class="soft">Staying with ${esc(x.rival)}. Never hurts your hotel.</p>`
        : `<p class="reg-fit ${x.ok ? 'good' : 'soft'}">${x.ok ? `Ready for their next visit${x.to ? ` to ${esc(x.to)}` : ''}` : `Next visit${x.to ? ` to ${esc(x.to)}` : ''}: ${esc(x.why)}`}. Wants ${esc(x.want.toLowerCase())}, budget $${x.bud}.${x.retry && x.l === 0 ? ' One last chance: meet their wish and budget, or upgrade the next stay.' : ''}</p>`;
    const act = x.st === 'here'
      ? (x.comp
        ? `<span class="good reg-comp">Stay upgraded</span>`
        : priceBtn(x.cost, 'regcomp', x.id, U.S.co.you.cash, false, 'Upgrade next stay,'))
      : x.st === 'won' && !x.perkOn
        ? btn('Accept perk', 'regperk', x.id)
        : '';
    return `<article class="reg-card ${x.st}${x.here ? ' fav' : ''}">
      <div class="reg-top"><div><b>${esc(x.n)}</b><span class="soft"> ${esc(x.job)}, ${esc(x.cityName)}</span></div>${tag}</div>
      <div class="reg-mid">${regStars(x.l, x.max)}<span class="soft">${x.visits} visit${x.visits === 1 ? '' : 's'}</span></div>
      <p class="reg-last">${esc(x.last)}</p>
      ${status}
      ${x.st === 'here' || (x.st === 'won' && !x.perkOn) ? `<div class="reg-foot"><span class="soft">${x.st === 'here' ? `At ${x.max} stars: ${esc(x.perk)}` : 'Claim this perk to turn it on.'}</span>${act}</div>` : ''}
    </article>`;
  };
  return {
    html: h => {
      if (!h || h.o !== 'you') return '';
      const v = regsView(U.S, h);
      const fact = v.list.length ? `${v.won} loyal${v.active ? `, ${v.active} returning` : ''}` : v.nextIn !== null ? `${v.nextIn > 0 ? 'First in ' + waitWord(v.nextIn, true) : 'First this week'}` : '';
      const ordered = [...v.list].sort((a, b) => (b.here ? 1 : 0) - (a.here ? 1 : 0) || (a.st === 'here' ? 0 : a.st === 'won' ? 1 : 2) - (b.st === 'here' ? 0 : b.st === 'won' ? 1 : 2));
      const empty = v.nextIn !== null
        ? `<p class="soft">No regulars yet. Your first returning guest arrives ${v.nextIn > 0 ? 'in about ' + waitWord(v.nextIn) : 'this week'}.</p>`
        : `<p class="soft">No regulars this game.</p>`;
      return `${sec('house', 'Regulars', fact)}${U.toggle('Accept free loyalty perks automatically<small>All hotels. Pauses if company cash is overdrawn. Never buys upgrades.</small>', 'regauto', U.S.regs.auto)}<div class="reg-list">${ordered.length ? ordered.map(row).join('') : empty}</div>`;
    },
    act: {
      regauto: () => toggleRegAuto(U.S),
      regcomp: id => {
        if (compRegular(U.S, id)) { U.sfx.tap(); U.toast('Upgrade noted for their next visit.'); }
      },
      regperk: id => {
        if (acceptRegPerk(U.S, id)) { U.sfx.deal(); U.toast('Regular perk activated.'); }
      },
    },
  };
};
