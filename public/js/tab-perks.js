// Room to Grow: staff benefits, at the end of People at your office. Drawing only: the rules are in perks.js, and U is what ui.js lends it
TABS.perks = U => {
  const { usd, about, sfx, empty } = U, plus = x => `${x > 0 ? '+' : ''}${+x.toFixed(1)}`;
  // money a week at a step, against having none of it. w is what one point of reputation is worth
  const net = (k, i, w) => BEN[k].rep[i] * w - benBill(U.S, k, i);
  const money = g => Math.abs(g) < 50 ? 'It about pays for itself.' : `<span class="${g > 0 ? 'good' : 'bad'}">About ${usd(about(Math.abs(g)))} a week ${g > 0 ? 'ahead' : 'behind'}</span> once guests notice.`;
  const card = (k, w) => {
    const b = BEN[k], on = benAt(U.S, k), i = on || 1, can = dept(U.S, 'hr') > 0;
    return `<div class="perk ${on ? 'on' : ''}"><div class="ptop"><b>${b.n}</b><span>${on ? `${usd(benBill(U.S, k, on))} a week` : 'Off'}</span></div><p>${b.d}</p>
      <div class="seg" role="group" aria-label="${b.n}">${b.steps.map((n, j) => `<button data-a="ben" data-v="${k},${j}" aria-pressed="${j === on}" ${j > on && !can ? 'disabled' : ''}>${n}</button>`).join('')}</div>
      <dl><div><dt>${on ? 'Costs' : `Cost at ${b.steps[1].toLowerCase()}`}</dt><dd>${usd(benBill(U.S, k, i))}</dd></div><div><dt>Mood</dt><dd>${plus(b.mood[i])}</dd></div><div><dt>Hired away</dt><dd>${Math.round(b.keep[i] * 100)}% fewer</dd></div><div><dt>Reputation</dt><dd>${plus(b.rep[i])}</dd></div></dl>
      <p class="soft">${b.grow ? `Skills grow ${Math.round(b.grow[i] * 100)}% faster. ` : ''}${money(net(k, i, w))}</p></div>`;
  };
  return {
    html: () => {
      const s = U.S, n = bens(s).length; if (!s.hq.lv) return '';
      if (!benOpen(s)) return `<h3>Staff benefits</h3>${empty('Start the People team, above, to offer health cover, paid leave and more.')}`;
      const w = repWorth(s), all = bens(s).reduce((a, k) => a + benBill(s, k, benAt(s, k)), 0);
      return `<h3>Staff benefits<em>${n ? `${n} of ${Object.keys(BEN).length}, ${usd(all)} a week` : 'None yet'}</em></h3><p class="soft">The same for everyone at every hotel you own. Mood is for managers, team leads and executives. A company without benefits does fine too.</p>${n ? `<p>Together they lift mood ${plus(benMood(s))}, lift reputation ${plus(benRep(s))}, and ${Math.round((1 - benKeep(s)) * 100)}% fewer people are hired away.</p>` : ''}${dept(s, 'hr') ? '' : '<p class="bad">You closed the People team, so you can only take benefits down from here.</p>'}<div class="perks">${Object.keys(BEN).map(k => card(k, w)).join('')}</div>`;
    },
    act: { ben: v => { const [k, i] = v.split(','), was = benAt(U.S, k); if (setBen(U.S, k, +i)) (+i > was ? sfx.up : sfx.tap)(); } } };
};
