// Room to Grow: the portfolio, the Holdings page of the exchange, and the panel on a share's own page (#769). Drawing only: the numbers are in holdings.js, and U is what ui.js lends it
TABS.holdings = U => {
  const { usd, esc, sec, figs, empty, btn } = U, pct1 = x => `${(x * 100).toFixed(1)}%`, each = p => '$' + (p >= 1000 ? Math.round(p).toLocaleString('en-US') : p.toFixed(2)), count = n => n >= 100 ? Math.round(n).toLocaleString('en-US') : n.toFixed(1);
  const tone = g => !g || Math.abs(g.x) < 1 ? '' : g.x > 0 ? 'good' : 'bad', sign = x => x >= 1 ? '+' : x <= -1 ? '-' : '';
  const gainText = g => g ? `${sign(g.x)}${usd(Math.abs(g.x))} (${sign(g.x)}${pct1(Math.abs(g.f))})` : '';
  // what you paid against what it is worth: the solid part is the smaller of the two, the rest is the gain or the loss
  const bar = (x, top) => { if (x.cost === null) return ''; const w = v => (v / top * 100).toFixed(1) + '%', g = x.value - x.cost; return `<span class="holdbar" aria-hidden="true"><i style="width:${w(Math.min(x.cost, x.value))}"></i><i class="${g < 0 ? 'dn' : 'up'}" style="width:${w(Math.abs(g))}"></i></span>`; };
  const facts = x => [x.n_ ? `${count(x.n_)} shares. Paid ${each(x.cost / x.n_)} each, now ${each(x.px)}` : x.all ? 'You own all of it' : x.used ? 'Savings show in your hotel results' : x.cost !== null ? `Paid ${usd(x.owe ? x.cost + x.owe : x.cost)}${x.owe ? `, ${usd(x.owe)} still owed` : ''}` : '', x.week >= 1 ? `Brings in ${usd(x.week)} a week` : x.week <= -1 ? `Costs ${usd(-x.week)} a week` : x.due ? 'Pays interest when it ends' : ''].filter(Boolean);
  const row = (x, top) => { const g = gainOf(x); return `<button class="hold" data-a="portgo" data-v="${x.who},${x.at},${esc(x.id)}"><span class="nm"><b>${esc(x.n)}</b>${facts(x).map(t => `<span class="soft">${t}</span>`).join('')}</span><span class="r"><b>${usd(x.value)}</b>${g ? `<span class="${tone(g)}">${sign(g.x)}${usd(Math.abs(g.x))}</span><span class="${tone(g)}">${sign(g.x)}${pct1(Math.abs(g.f))}</span>` : ''}</span>${bar(x, top)}</button>`; };
  const rows = a => { const top = Math.max(...a.map(x => Math.max(x.value, x.cost || 0))); return folioGroups(a).map(g => `<h4 class="holdk">${g.n}${g.list.length > 1 ? `<span>${usd(g.value)}</span>` : ''}</h4><div class="holds">${g.list.map(x => row(x, top)).join('')}</div>`).join(''); };
  const totals = a => { const t = folioSum(a); return [['Worth today', usd(t.value)], ['Gain or loss', t.gain ? gainText(t.gain) : 'None yet', tone(t.gain)], ['Income a week', usd(t.week)]]; };
  const side = (who, a, none) => sec(who === 'co' ? 'money' : 'people', who === 'co' ? 'Company investments' : 'Personal investments', a.length ? usd(folioSum(a).value) : '') + (a.length ? rows(a) : empty(none));
  const page = marks => {
    const s = U.S, co = folio(s, 'co'), me = folio(s, 'me'), all = [...co, ...me], t = folioSum(all);
    return ['Investment portfolio', `${sec('money', 'Everything you hold')}${figs(totals(all))}<p class="soft">Your hotels, your part of the company and cash are not counted here.${t.gain && t.rest ? ' Gain or loss leaves out things with no price to compare, like homes and side businesses.' : ''}</p>${side('co', co, 'The company holds no investments.')}${marks ? `<h4 class="holdk">Landmarks</h4>${marks}` : ''}${side('me', me, 'You hold no investments of your own.')}`];
  };
  const exchange = () => {
    const s = U.S, co = folio(s, 'co').filter(x => x.mkt), me = folio(s, 'me').filter(x => x.mkt), all = [...co, ...me];
    return ['Holdings', all.length ? `${sec('money', 'Held on the exchange')}${figs(totals(all))}${side('me', me, 'You hold nothing on the exchange yourself.')}${side('co', co, 'The company holds nothing on the exchange.')}<div class="row">${btn('See the whole portfolio', 'go', 'portfolio')}</div>` : `${empty('Neither you nor the company holds anything here yet.')}<div class="row">${btn('See shares', 'go', 'stocks')}</div>`];
  };
  // on a share's own page
  const WHO = { me: 'Yours', co: 'The company\'s', both: 'Together' };
  const panel = y => {
    const a = shareHeld(U.S, y), line = (l, v, c = '') => `<dt>${l}</dt><dd${c ? ` class="${c}"` : ''}>${v}</dd>`; if (!a.length) return '';
    return `<h3 id="holding" tabindex="-1">What you hold</h3>${a.map(x => { const g = gainOf(x); return `<h4>${WHO[x.who]}</h4><dl class="rdt">${line('Shares owned', count(x.n_))}${line('Average price paid', each(x.cost / x.n_))}${line('Worth now', usd(x.value))}${line(g.x < 0 ? 'Loss so far' : 'Gain so far', gainText(g), tone(g))}${x.part ? line('Part of the company owned', pct1(x.part)) : ''}</dl>`; }).join('')}`;
  };
  return { page, exchange, panel, gainText, tone };
};
