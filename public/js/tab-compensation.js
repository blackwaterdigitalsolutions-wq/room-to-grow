// CEO package on the You screen. The board's decisions live in compensation.js.
TABS.compensation = U => {
  const { sec, usd, wks, figs, btn } = U;
  const fmt = n => n.toLocaleString('en-US');
  const line = (k, v) => `<div class="lab"><span>${k}</span><b>${v}</b></div>`;
  const html = () => {
    const s = U.S, d = s.comp;
    if (!d) return '';
    const wait = compRaiseAt(s), offer = d.offer && d.offer.until > s.week ? d.offer : null, actual = compSalary(s);
    return `${sec('money', 'CEO compensation', `Review in ${wks(Math.max(0, d.next - s.week))}`)}
    ${figs([['Weekly salary', usd(d.salary)], ['After 30% tax', usd(personalNet('salary', actual))], ['Target yearly bonus', usd(d.salary * 52 * COMP.ceoBonus)]])}
    ${actual !== d.salary ? '<p class="bad">Salary is suspended while the company is overdrawn or loan payments are on hold.</p>' : ''}
    <h4>Annual bonus targets</h4>${line('Profit before company tax and bonuses', `${usd(d.profit)} / ${usd(d.target)}`)}${line('Share price', `$${sharePrice(s).toFixed(2)} / $${d.priceGoal.toFixed(2)}`)}
    <p class="soft hint">Both targets must be met. Bonuses depend on cash and profit; your bonus is taxed as salary.</p>
    ${d.last ? line('Last yearly bonus', usd(d.last.bonus)) : ''}
    <h4>Shares earned over four years</h4>${line('Earned', fmt(d.grant.earned))}${line('Still to come', fmt(compRemaining(s)))}
    ${compRemaining(s) ? `<p class="soft hint">A quarter after one year, then a sixteenth each quarter. Unvested shares are settled in cash if the company leaves the market.</p>` : ''}
    ${line('Comparable CEO salary', usd(compPeer(s)) + ' a week')}
    <p class="soft">Three of five votes decide your package, even if you own most of the company.</p>
    ${offer ? `<p>The board offered <b>${usd(offer.amount)} a week</b>. Accept within ${wks(offer.until - s.week)}.</p>${btn('Accept counter offer', 'ceoaccept', '', !!s.hold)}` : ''}
    ${d.result === 'refused' ? '<p class="soft">The board refused your last raise.</p>' : ''}
    ${wait ? `<p class="soft">Next raise request in ${wks(wait)}.</p>` : !d.last ? '<p class="soft">You can ask for a raise after the first annual review.</p>' : ''}
    ${btn(`Ask the board for ${usd(compRaiseAmount(s))} a week`, 'ceoraise', '', !!wait || !d.last || !!s.hold || d.salary >= 100000)}`;
  };
  return { html, act: {
    ceoraise: () => { U.S.fresh = []; if (requestRaise(U.S)) U.sfx.deal(); else U.sfx.down(); },
    ceoaccept: () => { U.S.fresh = []; if (acceptRaise(U.S)) U.sfx.deal(); else U.sfx.down(); }
  } };
};
