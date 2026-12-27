// Founder cash distributions. The rules, limits and votes live in dividends.js.
TABS.dividends = U => {
  const { usd, wks, btn, sec, sfx, esc } = U;
  const html = () => {
    const s = U.S, d = s.divPolicy, max = divMax(s), rate = Math.round(own1(s) * 85), advice = dividendAdvice(s);
    const amt = [...new Set([1e4, 5e4, 25e4, 1e6, 5e6, 25e6, 1e8, 5e8, 1e9, 5e9, max])].filter(x => x > 0 && x <= max).sort((a,b) => a-b).slice(-3);
    const amounts = [...new Set([0, divRound(d.regular / 2), advice, 1e4, 5e4, 25e4, 1e6, divRound(d.regular * 1.5), max])].filter(x => x !== d.regular && (x <= d.regular || x <= max)).sort((a,b) => a-b);
    const wait = k => cashVoteWait(s, k), retry = k => wait(k) ? `<p class="soft">Ask again in ${wks(wait(k))}.</p>` : '';
    if (!s.pub.on) return `${sec('money', 'Take money out')}<p class="soft">Quarterly allowance remaining: ${usd(privateLeft(s))}. Up to 25% of company cash when you first withdraw this quarter. You keep ${rate}% after tax.</p>${amt.length ? `<div class="row">${amt.map(x => btn(usd(x), 'div', x)).join('')}</div>` : '<p class="soft">No withdrawal available. Cash, loan coverage or bond promises may limit it.</p>'}`;
    const next = 13 - (s.week - s.pub.since) % 13, chief = s.hq.exec?.cfo;
    return `${sec('money', 'Quarterly dividend')}<p><b>${d.regular ? usd(d.regular) : 'None set'}</b> per quarter. Next payment in ${wks(next)}.</p><p class="soft">Your share after 15% tax: ${usd(Math.round(d.regular * own1(s) * .85))}. The board weighs profit, cash and debt. A cut can lower the share price.</p><p>${chief?.on?.dividend ? 'Finance chief recommends' : 'Suggested sustainable payout'}: <b>${usd(chief?.on?.dividend ? d.advice : advice)}</b>.</p><div class="row">${amounts.map(x => btn(x === 0 ? 'Propose stopping' : `Propose ${usd(x)}`, 'setdividend', x, !!wait('regular'))).join('')}</div>${retry('regular')}${sec('money', 'Special dividend')}<p class="soft">One payment only. You keep ${rate}% after tax and other shareholders. Each proposal needs three of five votes, even if you own most shares.</p><div class="row">${amt.map(x => btn(`Propose ${usd(x)}`, 'div', x, !!wait('special'))).join('')}</div>${!amt.length ? '<p class="soft">No payout available. Cash, coverage or bond promises prevent it.</p>' : ''}${retry('special')}${s.board.log ? `<p class="say">${esc(String(s.board.log))}</p>` : ''}`;
  };
  return { html, act: { setdividend: v => { U.S.fresh = []; if (setDividend(U.S, +v)) sfx.deal(); else sfx.down(); } } };
};
