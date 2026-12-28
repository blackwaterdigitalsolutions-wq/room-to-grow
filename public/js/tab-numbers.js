// Room to Grow: one screen of a hotel. Drawing only: the rules are elsewhere, and U is what ui.js lends it
TABS.num = U => {
  const { sec, usd, wks, pc, empty, mark, weeksHtml, weekAxis, companyLed, yearly } = U; let on = '';
  const IN = { rooms: 'Rooms', con: 'Company contract', bars: 'Bars, dining and parking', app: 'Booking app', sold: 'Extras' }, OUT = { staff: 'Payroll', building: 'Building and utilities', supplies: 'Supplies', amen: 'Running the amenities', extras: 'Providing the extras', ads: 'Marketing', mgr: 'Manager and team leads', ben: 'Staff benefits', town: 'City taxes and laws' };
  const chg = (d, good) => Math.abs(d) < 1 ? '<i class="mv">same</i>' : `<i class="mv ${good ? 'good' : 'bad'}">${d > 0 ? '+' : ''}${usd(d)}</i>`;
  // one line of the sheet. Tap it to see why
  const line = (h, k, n, v, d) => { const o = on === k; return `<button class="ln" data-a="why1" data-v="${k}" aria-expanded="${o}"><span>${n}</span>${d === null ? '<i class="mv"></i>' : chg(d, d > 0)}<b>${usd(v)}</b></button>${o ? why(h, k) : ''}`; };
  const why = (h, k) => { const x = k === 'loan' ? loanWhy(h) : because(U.S, h, k); return `<div class="why">${x.out.map(t => `<p>${t}</p>`).join('')}${x.moved.length ? `<p><b>Since the week before.</b> ${x.moved.join(' ')}</p>` : ''}</div>`; };
  const loanWhy = h => { const l = loanPart(U.S, h); return { out: [`The company has one loan. ${h.name} is ${pc(l.k)} of what your hotels are worth, so it carries ${pc(l.k)} of the payment.`, ...l.wait ? ['The bank is waiting for its interest, so this was added to the loan instead of paid.'] : []], moved: [] }; };
  const sum = (n, v, d, big = '', plain = false) => `<div class="ln tot ${big}"><span>${n}</span>${d === null ? '<i class="mv"></i>' : chg(d, d > 0)}<b class="${v < 0 && !plain ? 'bad' : ''}">${usd(v)}</b></div>`;
  const sheet = h => {
    const b = lastBill(U.S, h); if (!b) return empty('The first full week is not over yet.');
    const o = h.bill0, l = loanPart(U.S, h), rows = (m, s) => Object.keys(m).filter(k => b[k] || o && o[k]).map(k => line(h, k, m[k], s * b[k], o ? s * (b[k] - (o[k] || 0)) : null)).join(''), was = o && income(o) - outgo(o), profit = income(b) - outgo(b), net = profit - (l.wait ? 0 : l.int);
    return `<div class="acct"><div class="ln hd"><span></span><i class="mv">Change</i><b>Week ${b.w}</b></div><h4>Money in</h4>${rows(IN, 1)}${sum('All money in', income(b), o ? income(b) - income(o) : null)}<h4>Money out</h4>${rows(OUT, -1)}${sum('All money out', -outgo(b), o ? outgo(o) - outgo(b) : null, '', true)}${sum('Profit before the loan', profit, o ? profit - was : null, 'big')}
      ${l.int ? line(h, 'loan', l.wait ? 'Loan interest, not paid yet' : 'Its part of the loan interest', -l.int, null) : ''}${l.int ? sum('Net income', net, null, 'big') : ''}${l.am ? `<div class="ln"><span>Its part of paying the loan down</span><i class="mv"></i><b>${usd(-l.am)}</b></div>${sum('Cash it leaves you', net - l.am, null)}` : ''}</div><p class="soft hint">Tap a line to see why.</p>${U.S.led ? `<h4>From hotels to company, last week</h4>${companyLed()}` : ''}`;
  };
  // money in, one bar a week
  const bars = a => { const x = a.filter(v => v !== null); if (!x.length) return empty('This starts filling from next week.'); const hi = Math.max(1, ...x); return `<div class="weeks in" role="img" aria-label="Money in each week. Best ${usd(hi)}, latest ${usd(x.at(-1))}" style="--zero:1">${Array.from({ length: 26 }, (_, i) => a[i - 26 + a.length]).map(v => v === undefined || v === null ? '<i></i>' : `<i class="up" style="--h:${v / hi}"></i>`).join('')}</div>${weekAxis(a.length)}<div class="weekl"><span>Best ${usd(hi)}</span><span>Latest ${usd(x.at(-1))}</span></div>`; };
  const part = h => {
    const c = cityOf(h), a = cityPart(U.S, c), at = a.findIndex(x => x.o === 'you'), me = a[at] || { guests: 0, rooms: 0 }, G_ = wholePcts(a.map(x => x.guests)), R_ = wholePcts(a.map(x => x.rooms)), name = o => o === 'you' ? 'You' : o === 'ind' ? 'Independents' : CO[o], bar = k => `<div class="split" aria-hidden="true">${a.filter(x => x[k] > 0).map(x => `<i style="--own:${OWN[x.o]};flex-grow:${x[k]}"></i>`).join('')}</div>`;
    return `${sec('street', `Your part of ${CITY[c].n}`, `${at < 0 ? 0 : G_[at]}% of guests`)}<div class="splits"><span>Guests</span>${bar('guests')}<span>Rooms</span>${bar('rooms')}</div><table class="city"><thead><tr><th scope="col">Group</th><th scope="col">Guests</th><th scope="col">Rooms</th></tr></thead><tbody>${a.map((x, i) => `<tr class="${x.o === 'you' ? 'me' : ''}"><th scope="row">${mark(x.o)}<span>${name(x.o)}<small>${x.hotels} hotel${x.hotels === 1 ? '' : 's'}</small></span></th><td>${G_[i]}%</td><td>${R_[i]}%</td></tr>`).join('')}</tbody></table><p class="soft">${me.guests >= me.rooms + .005 ? 'You fill your rooms better than the city does.' : me.guests < me.rooms - .005 ? 'You have more of the rooms than of the guests. Rate, reputation and marketing win guests.' : 'You get your fair share of the guests.'}</p>`;
  };
  return { html: h => {
    const g = markSegs(U.S, h, segs(h, h.rate)), t = g.reduce((a, x) => a + x, 0), of = wholePcts(g), p = pastNow(h);
    return `${sec('money', 'Profit and loss', h.name)}${sheet(h)}
      ${sec('money', 'Profit each week', `Last ${wks(Math.max(1, p.p.length))}`)}${weeksHtml(p.p)}<p class="soft">${yearly(h)}</p>
      ${sec('money', 'Money in each week')}${bars(p.r)}${part(h)}
      ${sec('house', 'Who stays here')}<div class="mix" aria-hidden="true">${SEG.map((n, i) => `<i class="g${i}" style="flex-grow:${Math.max(.001, g[i] / t)}"></i>`).join('')}</div><dl class="mixl">${SEG.map((n, i) => `<div><dt><i class="g${i}"></i>${n}</dt><dd>${of[i]}%</dd></div>`).join('')}</dl>`;
  }, act: { why1: v => { on = on === v ? '' : v; } } };
};
