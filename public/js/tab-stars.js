// Room to Grow: the official stars on a hotel's Run page, and the critic's report. Drawing only: the rules are in stars.js, and U is what ui.js lends it
// The rating is a brass-edged enamel plaque with a number on it, never a row of gold stars, so it cannot be mistaken for the skill of a person or the comfort of a room.
TABS.stars = U => {
  const { sec, btn, wks, usd, about } = U; let on = 0;
  const year = w => `Year ${Math.ceil(w / 52)}, week ${(w - 1) % 52 + 1}`;
  const plaque = n => `<svg class="plq" viewBox="0 0 120 132" role="img" aria-label="${n ? starWord_(n) : 'No official stars yet'}"><rect x="2" y="2" width="116" height="128" rx="6" fill="${n ? '#b98a2f' : 'none'}" ${n ? '' : 'stroke="var(--line)" stroke-width="3" stroke-dasharray="7 6"'}/>${n ? `<rect x="7" y="7" width="106" height="118" rx="3" fill="#1d2f5c"/><path d="M12 38h96M12 100h96" stroke="#b98a2f" stroke-width="1.500"/>${[[14, 14], [106, 14], [14, 118], [106, 118]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.600" fill="#e2c06a"/>`).join('')}<text x="60" y="29" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">OFFICIAL</text><text x="60" y="87" text-anchor="middle" font-size="58" font-weight="800" fill="#fff">${n}</text><text x="60" y="116" text-anchor="middle" font-size="12" font-weight="800" fill="#e2c06a">${n === 1 ? 'STAR' : 'STARS'}</text>` : '<path d="M20 20h.01M100 20h.01M20 112h.01M100 112h.01" stroke="var(--soft)" stroke-width="6" stroke-linecap="round"/>'}</svg>`;
  const pays = n => STARPAY[n] ? `Guests pay about ${+(Math.abs(STARPAY[n]) * 100).toFixed(1)}% ${STARPAY[n] > 0 ? 'more' : 'less'} for ${starWord_(n)}.` : 'Three is an ordinary hotel, so what guests pay does not change.';
  // one line of the report: what it got, why, and whether you have put it right since
  const line = (l, t) => `<li><b>${l.got}<small> of ${l.of}</small></b><span>${l.say}${t.got === l.got ? '' : ` <em class="${t.got > l.got ? 'good' : 'bad'}">${t.got} today.</em>`}</span></li>`;
  const GO = { fix: 'Open Improve', crew: 'Open Staff' };
  const report = h => {
    const p = h.plaque, r = critReport(p.f), t = critNow(U.S, h);
    return `<div class="rept"><p class="by"><b>${CRITIC.name}</b> for ${CRITIC.of}. ${year(p.w)}.</p>${r.parts.map((q, i) => `<h4>${q.n}<span>${q.got} of ${q.of}</span></h4><ul>${q.lines.map((l, j) => line(l, t.parts[i].lines[j])).join('')}</ul>${GO[q.go] && t.parts[i].got < q.of ? `<div class="row">${btn(GO[q.go], 'sub', q.go)}</div>` : ''}`).join('')}<p class="sum"><b>${r.sum} of 100</b> ${STARAT.map((x, i) => `${i + 2} stars from ${x}`).join(', ')}.</p></div>`;
  };
  return {
    html: h => {
      const s = U.S, p = h.plaque, t = critNow(s, h), n = p ? p.n : 0, next = t.n < 5 ? STARAT[t.n - 1] : 0, i = h.insp, open = on === h.id, g = n && n < 5 ? starGain(s, h, n + 1) - starGain(s, h, n) : 0;
      return `${sec('house', 'Official stars', n ? `${n} of 5` : 'Not rated yet')}<div class="regst">${plaque(n)}<div>${p ? `<p><b>${p.was ? p.n > p.was ? `Up from ${p.was}` : p.n < p.was ? `Down from ${p.was}` : `Still ${p.n}` : 'First visit'}, ${year(p.w).toLowerCase()}.</b> ${pays(n)}${g > 50 ? ` One more would bring about ${usd(about(g))} a week.` : ''}</p>` : `<p>A critic stays about once a year and sets one to five stars. ${s.week < FIRSTVISIT ? 'Nobody comes in your first half year.' : 'This hotel has not had its visit yet.'}</p>`}
        <p>${i && i.said ? '<b>The critic is expected in the next few weeks.</b> ' : ''}A visit today would score ${t.sum} of 100, which is ${starWord_(t.n)}.${next ? ` ${t.n + 1} stars takes ${next}.` : ''}</p></div></div>
        ${p ? `<button class="full" data-a="starrep" data-v="${h.id}" aria-expanded="${open}">${open ? 'Close the report' : 'Read the report'}</button>${open ? report(h) : ''}` : ''}<p class="soft hint">This is not your reputation, which guests change every week. Official stars stand until the next visit, and you can lose them.</p>`;
    },
    act: { starrep: v => { const h = U.S.hotels.find(x => x.id === +v); if (!h || !h.plaque) return; on = on === h.id ? 0 : h.id; seePlaque(h); U.sfx.tap(); } } };
};
