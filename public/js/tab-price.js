// Room to Grow: why the share price is what it is, on the page about your shares (#818). Drawing only: the rules are in shareprice.js, and U is what ui.js lends it
TABS.price = U => {
  const cash = x => (x < 0 ? '-$' : '$') + Math.abs(x).toFixed(Math.abs(x) >= 1000 ? 0 : 2), plus = x => Math.abs(x) < .005 ? '$0.00' : (x > 0 ? '+' : '') + cash(x);
  const cell = x => `<td class="${x > .005 ? 'good' : x < -.005 ? 'bad' : ''}">${plus(x)}</td>`;
  return { why: () => {
    const s = U.S; if (!s.pub.on) return ''; const b = worth(s) / shares(s), m = priceMoves(s), f = s.pub.f || {}, moved = m && m.weeks > 0;
    const row = (n, d, now, k) => `<tr><th scope="row">${n}<small>${d}</small></th>${now}${moved ? cell(m[k]) : ''}</tr>`;
    return `${U.sec('money', 'Why this price')}<table class="vs pricewhy"><thead><tr><td></td><th scope="col">Now</th>${moved ? `<th scope="col">Past ${U.wks(m.weeks)}</th>` : ''}</tr></thead><tbody>
      ${row('Net worth', `${cash(b)} a share, times ${VALUED.base}`, `<td>${cash(b * VALUED.base)}</td>`, 'book')}
      ${Object.keys(PRICED).map(k => row(PRICED[k].n, PRICED[k].d(s), cell(b * (f[k] || 0)), k)).join('')}
      ${row('Mood', 'Quarters met or missed, news, and shares bought or sold', cell(b * priceMood(s)), 'mood')}</tbody>
      <tfoot><tr><th scope="row">A share</th><td>${cash(b * s.pub.sent)}</td>${moved ? cell(m.to - m.from) : ''}</tr></tfoot></table>${U.hint('A change in your company reaches the price over about four months.')}`;
  } };
};
