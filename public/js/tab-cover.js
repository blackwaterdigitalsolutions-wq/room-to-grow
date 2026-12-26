// Room to Grow: the insurance desk at the bank. Three kinds of cover, four ways to share the bill, and every claim with what it cost against what was paid. Drawing only: the rules are in cover.js, and U is what ui.js lends it
TABS.cover = U => {
  const { usd, wks, sfx, figs, empty } = U, big = x => x >= 1.12 ? 'More' : x <= .9 ? 'Less' : '', WHY_ = { storm: 'storms', ill: 'illness', suit: 'lawsuits' }, list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}` : a[0];
  const kind = (s, k) => {
    const on = coverOf(s, k), wait = coverWait(s, k), n = claimsOf(s, k);
    return `<h3 data-k="money"><span>${COVER[k].n}</span>${on ? '<em>Covered</em>' : ''}</h3><p>${COVER[k].d}.</p><div class="cvo" role="group" aria-label="${COVER[k].n}">${[1, 2, 3, 0].map(l => { const w = coverWhy(s, k, l); return `<button data-a="cover" data-v="${k},${l}" aria-pressed="${l === on}" ${w && w !== 'no' ? 'disabled' : ''}><b>${l ? `${usd(premium(s, k, l))} a week` : 'No cover'}</b><span>${l ? `You pay the first ${usd(deductOf(s, k, l))}` : 'You pay all of it'}</span></button>`; }).join('')}</div>
      ${n ? `<p class="soft">${n === 1 ? 'One claim' : `${n} claims`} in the last two years, so it costs ${Math.round((claimUp(s, k) - 1) * 100)}% more.</p>` : ''}${on && wait ? `<p class="soft">Cover runs for a year. You can pay less or stop in ${wks(wait)}, and get more any time.</p>` : ''}`;
  };
  // the bar is what it cost. The part the cover paid is filled in
  const claims = s => { const a = s.cov.hist.slice().reverse().slice(0, 8), top = Math.max(1, ...a.map(x => x.loss)); return `<h3>What went wrong</h3>${a.length ? `<ul class="cvh">${a.map(x => `<li><p><b>${x.t}</b><span class="soft">Week ${x.w}</span><em>${usd(x.loss)}</em></p><div style="width:${Math.max(6, x.loss / top * 100)}%"><i style="width:${x.paid / x.loss * 100}%"></i></div><p class="soft">${x.paid ? `Your cover paid ${usd(x.paid)}. You paid ${usd(x.loss - x.paid)}.` : 'You paid all of it.'}</p></li>`).join('')}</ul>` : empty('Nothing yet. Every claim shows up here with what it cost.')}`; };
  const cities = s => { const t = s.cities; if (t.length < 2) return ''; const ks = Object.keys(COVER); return `<h3>City by city</h3><ul class="cvc">${t.map(c => { const hi = ks.filter(k => big(RISKY[k](c)) === 'More').map(k => WHY_[k]), lo = ks.filter(k => big(RISKY[k](c)) === 'Less').map(k => WHY_[k]); return `<li><b>${CITY[c].n}</b><span class="soft">${[hi.length ? `More for ${list(hi)}` : '', lo.length ? `${hi.length ? 'less' : 'Less'} for ${list(lo)}` : ''].filter(Boolean).join(', ') || 'An ordinary risk'}</span></li>`; }).join('')}</ul>`; };
  return {
    html: () => { const s = U.S, paid = s.cov.hist.reduce((a, x) => a + x.paid, 0), lost = s.cov.hist.reduce((a, x) => a + x.loss, 0); return `${figs([['Cover costs', `${usd(coverRun(s))} a week`], ['Paid to you', usd(paid)], ['Paid by you', usd(lost - paid)]])}${Object.keys(COVER).map(k => kind(s, k)).join('')}${claims(s)}${cities(s)}`; },
    act: { cover: v => { const [k, l] = v.split(','); if (setCover(U.S, k, +l)) sfx[+l ? 'up' : 'tap'](); } },
  };
};
