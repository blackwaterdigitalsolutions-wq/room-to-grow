// Room to Grow: a rival group that is yours to run because you own more than half of it. Its hotel pages, and who owns the rest. Drawing only: the rules are in raid.js, and U is what ui.js lends it
TABS.group = U => {
  const { $, usd, pc, wks, btn, sec, stat, item, youFace } = U, pct1 = x => `${+(x * 100).toFixed(1)}%`;
  const yours = () => `light-dark(${U.OWN.you},color-mix(in oklab,${U.OWN.you} 62%,#fff))`;
  const est = (h, r) => { const s = U.S; return h.work && shut(h) ? 'Closed for building work' : `about ${usd(Math.round(profitAt(s, h, r) / 100) * 100)} a week, ${pc(forecast(s, h, r))} full`; };
  const job = (h, k, a) => k === 'refresh' ? ['Refresh the rooms', `Condition ${Math.round(h.cond)} to 94.`] : k === 'upgrade' ? [`Upgrade to ${T[h.t + 1].n.toLowerCase()}`, 'Higher rates and higher costs. Closed while they build.'] : [`Add ${amA(a)}`, ''];
  // who owns the group, and the way to the rest of it
  const share = (o, short) => {
    const s = U.S, y = symOf(o), me = heldBy(s, y, 'me'), co = heldBy(s, y, 'co'), all = me + co, x = restCost(s, y), w = mergeWhy(s, y), n = mine(s, o).length;
    const others = holders(s, y).filter(h => h[0] !== 'me' && h[0] !== 'co'), row = (c, l, z) => `<li><i style="background:${c}"></i><span>${l}</span><b>${pct1(z)}</b></li>`;
    return `${short ? '' : `<div class="who">${youFace(s.founder, 56)}<p><b>You run ${CO[o]}</b><br><span class="soft">You own ${pct1(all)} of it${me > .0005 && co > .0005 ? `, ${pct1(me)} yourself and ${pct1(co)} through the company` : ''}. ${CEO[o].name} is out of the office.</span></p></div>`}
      <div class="rdo" role="img" aria-label="You own ${pct1(all)}, other shareholders ${pct1(1 - all)}"><div><i style="width:${all * 100}%;background:${yours()}"></i><i style="width:${(1 - all) * 100}%;background:var(--line)"></i></div><u></u></div><p class="rdh soft">Half</p>
      <ul class="rdl">${row(yours(), 'You', all)}${others.map(([k, l, z]) => row('var(--line)', k === 'boss' ? `${l}, only a shareholder now` : l, z)).join('')}</ul>
      <h4>Own all of it</h4><p>Until then ${CO[o]} keeps its own cash and debt, and the other shareholders keep their part of what it is worth. Buy them out for ${usd(x)} and ${n === 1 ? 'its hotel joins' : `all ${n} hotels join`} your company, with ${usd(s.co[o].debt)} of debt.</p>
      ${U.tkLaw(o)}${w === 'cash' ? `<p class="soft">The company is ${usd(restCash(s, y) - s.co.you.cash)} short in cash.</p>` : U.bigWarn(x)}<div class="stack">${btn(`Buy the rest, ${usd(x)}`, 'rrest', y, !!w)}${btn('Buy more shares a few at a time', 'groupstk', y)}</div>`;
  };
  const rows = o => mine(U.S, o).slice().sort((a, b) => a.last - b.last).map(h => item(h.name, `${h.work ? `Building work, ${wks(h.work.w)} left` : `${h.last < 0 ? 'Lost' : 'Made'} ${usd(Math.abs(h.last))} last week. ${pc(h.occ)} full, condition ${Math.round(h.cond)}`}.`, btn('Manage', 'sel', h.id))).join('');
  // the page of one of its hotels
  const hotel = h => {
    const s = U.S, o = h.o, c = s.co[o], [lo, hi] = groupRates(h), jobs = groupJobs(h).filter(j => j[0] !== 'refresh' || h.cond < 88);
    return `<div class="who">${youFace(s.founder, 60)}<p><b>You run this hotel</b><br><span class="soft">You own ${pct1(stakeOf(s, symOf(o)))} of ${CO[o]}, so it answers to you now.</span></p></div>
      ${U.two(stat('Condition', h.cond), stat('Reputation', h.rep))}
      ${sec('money', 'Set the room rate')}${h.war ? `<p class="soft">Rates are down for the price war, ${wks(h.war)} left.</p>` : `<div class="ratehead"><label for="grate" id="gratelab">$${h.rate} a night</label><b id="gratefc">${est(h, h.rate)}</b></div><input type="range" id="grate" min="${lo}" max="${hi}" value="${h.rate}" aria-valuetext="$${h.rate} a night" ${h.mgr ? 'disabled' : ''}>${U.toggle('The front desk sets the rate', 'groupauto', h.mgr)}`}
      ${sec('build', 'Building work', `${CO[o]} has ${usd(c.cash)}`)}<p class="soft">${CO[o]} pays for its own building work, not your company.</p>${h.work ? `<p class="nudge good">Builders are on site, ${wks(h.work.w)} left.</p>` : jobs.map(([k, a]) => { const [l, d] = job(h, k, a), w = groupJobWhy(s, h, k, a), x = workCost(s, h, k, a); return item(l, w === 'cash' ? `${d} ${CO[o]} is ${usd(x - c.cash)} short.` : d, btn(usd(x), 'groupwork', k + (a ? ',' + a : ''), !!w)); }).join('') || '<p class="soft">Nothing to do here right now.</p>'}
      ${sec('street', `Who owns ${CO[o]}`)}${share(o, 1)}`;
  };
  return {
    hotel, share, rows,
    // on the page of your own hotels
    mine: () => { const s = U.S; return foes(s).filter(o => !s.co[o].gone && runs_(s, symOf(o))).map(o => `${sec('house', `${CO[o]}, which you run`, `${pct1(stakeOf(s, symOf(o)))} yours`)}${rows(o)}`).join(''); },
    input: (i, v) => { if (i !== 'grate') return; const h = U.H(); if (!groupRate(U.S, h, +v)) return; $('gratelab').textContent = `$${h.rate} a night`; $('gratefc').textContent = est(h, h.rate); $('grate').setAttribute('aria-valuetext', `$${h.rate} a night`); },
    act: {
      groupauto: () => { const h = U.H(); groupRate(U.S, h, h.mgr ? h.rate : 'auto'); },
      groupwork: v => { const [k, a] = v.split(','); if (groupWork(U.S, U.H(), k, a)) U.sfx.deal(); },
      groupstk: y => U.stock(y),
    } };
};
