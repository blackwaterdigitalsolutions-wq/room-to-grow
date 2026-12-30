// Room to Grow: staff benefits, at the end of People at your office. Drawing only: the rules are in perks.js and benefits.js, the pictures come from models/benefits.js, and U is what ui.js lends it
TABS.perks = U => {
  const { usd, about, sfx, empty, btn, hint } = U, plus = x => `${x > 0 ? '+' : ''}${+x.toFixed(1)}`;
  let at = 0, left = 0; // the card in front, and where the row stood, so a redraw puts it back
  const row = () => document.querySelector('.benrow'), calm = matchMedia('(prefers-reduced-motion:reduce)'), spot = (r, i) => { const c = r.children[i]; return c.offsetLeft - r.offsetLeft - parseFloat(getComputedStyle(r).paddingLeft); };
  const mark = r => { const end = left >= r.scrollWidth - r.clientWidth - 2; document.querySelectorAll('.bennav i').forEach((e, i) => e.classList.toggle('on', i === at)); const [a, b] = document.querySelectorAll('.bennav button'); if (a) { a.disabled = left < 2; b.disabled = end; } };
  document.addEventListener('scroll', e => { const r = e.target; if (!r.classList || !r.classList.contains('benrow')) return; left = r.scrollLeft; at = [...r.children].reduce((b, _, i) => Math.abs(spot(r, i) - left) < Math.abs(spot(r, b) - left) ? i : b, 0); if (left >= r.scrollWidth - r.clientWidth - 2) at = r.children.length - 1; mark(r); }, true);
  // what the amount means, under it
  const means = (k, n) => { const b = BEN[k]; if (!n) return 'Nothing yet'; if (b.says) return b.says[Math.ceil(n / b.max * 3)]; if (k === 'leave') return `About ${Math.max(1, Math.round(benAmount(U.S, k, 1) * n * 5 / (FIRSTPAY * benPrice(U.S))))} days`; if (k === 'stays') return `About ${n} night${n > 1 ? 's' : ''}`; return ''; };
  const set = (k, n, can) => {
    const b = BEN[k], s = U.S; if (b.per === 'on') { const no = k === 'options' && !s.pub.on; return no ? '<p class="soft later">Once your company is on the stock market.</p>' : `<button class="switch" role="switch" data-a="ben" data-v="${k},${n ? 0 : 1}" aria-checked="${!!n}" ${can || n ? '' : 'disabled'}><span>${n ? 'On' : 'Off'}</span><i aria-hidden="true"></i></button>`; }
    const w = means(k, n); return `<div class="step"><button data-a="ben" data-v="${k},${n - 1}" aria-label="${b.n}: less" ${n ? '' : 'disabled'}>&minus;</button><p><b>${benShort(s, k, n)}</b>${w ? `<span>${w}</span>` : ''}</p><button data-a="ben" data-v="${k},${n + 1}" aria-label="${b.n}: more" ${can && n < b.max ? '' : 'disabled'}>+</button></div>`;
  };
  const card = (k, w, boss) => {
    const s = U.S, b = BEN[k], n = benAt(s, k), can = benCan(s), f = x => benDoes(k, x, n), back = f('rep') * w;
    const first = b.per === 'on' ? 1 : 2, does = !n ? k === 'options' ? '' : `${b.per === 'on' ? 'This' : `${benShort(s, k, first)}`} would cost about ${usd(benBill(s, k, first))} a week and lift mood ${plus(benDoes(k, 'mood', first))}.` : [`${Math.round(f('keep') * 100)}% fewer people are hired away.`, b.grow ? `Skills grow ${Math.round(f('grow') * 100)}% faster.` : '', k === 'options' ? `You own ${(s.pub.own * 100).toFixed(1)}%, and ${(ownAfter(s, optShares(s) * 4) * 100).toFixed(1)}% a year from now.` : back >= 50 ? `Happier guests bring back about ${usd(about(back))} a week.` : ''].filter(Boolean).join(' ');
    return `<li class="ben ${n ? 'on' : ''}"><img src="img/ben-${k}.webp" alt="" width="720" height="400"><div><h4>${b.n}</h4><p>${b.d}</p><div class="set">${b.per === 'on' ? '' : `<small>${b.by}</small>`}${boss ? `<p class="step theirs"><b>${benShort(s, k, n)}</b></p>` : set(k, n, can)}</div>
      <dl><div><dt>Cost a week</dt><dd>${usd(benBill(s, k, n))}</dd></div><div><dt>Staff mood</dt><dd class="${n ? 'good' : ''}">${n ? plus(f('mood')) : 0}</dd></div></dl><p class="soft does">${does}</p></div></li>`;
  };
  // who looks after it: you, or the chief human resources officer
  const who = x => {
    if (!x) { const y = U.S.hq.exec.chro; return y ? `<div class="item"><p>${y.name} can set all of these for you.</p>${btn('Hand it over', 'exjob', 'chro,perks')}</div>` : ''; }
    const cap = benCap(x), now = benYear(U.S); return `<div class="item"><p><b>${x.name} sets these for you.</b> ${cap === Infinity ? `They cost ${usd(now)} a year, with no limit.` : `They cost ${usd(now)} a year, and may go up to ${usd(cap)}. That is half of what ${x.name.split(' ')[0]} may spend.`}</p>${btn('Take it back', 'exjob', 'chro,perks')}</div>`;
  };
  return {
    html: () => {
      const s = U.S, n = bens(s).length; if (!s.hq.lv) return '';
      if (!benOpen(s)) return `<h3>Staff benefits</h3>${empty('Start the People team, above, or hire a chief human resources officer, to offer health cover, paid leave and more.')}`;
      const w = repWorth(s), x = benChief(s);
      return `<h3>Staff benefits<em>${n ? `${usd(benSum(s))} a week` : 'None yet'}</em></h3><p class="soft">The same for everyone at every hotel you own. The first dollars do the most.${n ? ` Together they lift staff mood ${plus(benMood(s))} and reputation ${plus(benRep(s))}, and ${Math.round((1 - benKeep(s)) * 100)}% fewer people are hired away.` : ' A company without benefits does fine too.'}</p>${who(x)}${benCan(s) ? '' : '<p class="bad">You closed the People team, so you can only take benefits down from here.</p>'}
        <ul class="benrow" tabindex="0" aria-label="Staff benefits">${BENKEYS.map(k => card(k, w, !!x)).join('')}</ul><div class="bennav">${btn('Previous', 'bento', -1)}<span aria-hidden="true">${BENKEYS.map(() => '<i></i>').join('')}</span>${btn('Next', 'bento', 1)}</div>`;
    },
    ready: () => { const r = row(); if (!r) { at = left = 0; return; } r.scrollLeft = left; mark(r); },
    act: { ben: v => { const [k, n] = v.split(','), was = benAt(U.S, k); if (!benChief(U.S) && setBen(U.S, k, +n)) (+n > was ? sfx.up : sfx.tap)(); }, bento: v => { const r = row(); if (!r) return; const to = spot(r, clamp(at + +v, 0, r.children.length - 1)); requestAnimationFrame(() => { const q = row(); if (q) q.scrollTo({ left: to, behavior: calm.matches ? 'auto' : 'smooth' }); }); sfx.tap(); } },
  };
};
