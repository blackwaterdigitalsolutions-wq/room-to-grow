// Founder cash distributions. The rules, limits and votes live in dividends.js.
TABS.dividends = U => {
  const { usd, wks, btn, sec, sfx, esc } = U;
  const html = () => {
    const s = U.S, d = s.divPolicy, max = divMax(s), rate = Math.round(own1(s) * 85), advice = dividendAdvice(s);
    const choose=(id,cap,act,word,dis=false)=>U.moneySlider(id,cap,x=>U.figs([['Your share after tax',usd(Math.round(x*own1(s)*.85))]])+U.moneyBtn(`${word} ${usd(x)}`,act==='div'?'divamount':'divregularamount',x,dis||(!x&&act==='div'),'go full',act==='div'?x:0),{initial:Math.min(cap,Math.max(10000,advice)),compact:true});
    const wait = k => cashVoteWait(s, k), retry = k => wait(k) ? `<p class="soft">Ask again in ${wks(wait(k))}.</p>` : '';
    if (!s.pub.on) return `${sec('money', 'Take money out')}<p class="soft">${max ? `Quarterly allowance remaining: ${usd(privateLeft(s))}.` : ""} Up to 25% of company cash when you first withdraw this quarter. You keep ${rate}% after tax.</p>${choose('private-withdraw',max,'div','Take out')}${max > 0 ? '' : `<p class="soft">Blocked: ${payoutWhy(s) || "The quarterly allowance has been used."}</p>`}`;
    const next = 13 - (s.week - s.pub.since) % 13, chief = s.hq.exec?.cfo;
    return `${sec('money', 'Quarterly dividend')}<span id="quarterly" tabindex="-1"></span><p><b>${d.regular ? usd(d.regular) : 'None set'}</b> per quarter. Next payment in ${wks(next)}.</p><p class="soft">Your share after 15% tax: ${usd(Math.round(d.regular * own1(s) * .85))}. The board weighs profit, cash and debt. A cut can lower the share price.</p><p>${chief?.on?.dividend ? 'Finance chief recommends' : 'Suggested sustainable payout'}: <b>${usd(chief?.on?.dividend ? d.advice : advice)}</b>.</p>${choose('regular-dividend',Math.max(max,d.regular),'setdividend','Propose',!!wait('regular'))}${retry('regular')}${sec('money', 'Special dividend')}<p class="soft">One payment only. You keep ${rate}% after tax and other shareholders. Each proposal needs three of five votes, even if you own most shares.</p>${!max ? `<p class="soft">Blocked: ${payoutWhy(s)}</p>` : ''}${choose('special-dividend',max,'div','Propose',!!wait('special'))}${retry('special')}${s.board.log ? `<p class="say">${esc(String(s.board.log))}</p>` : ''}`;
  };
  return { html, act: { divamount: v=>{U.S.fresh=[];if(payOut(U.S,+v)){U.goals();sfx.deal();}else sfx.down();}, divregularamount:v=>{U.S.fresh=[];if(setDividend(U.S,+v))sfx.deal();else sfx.down();}, setdividend: v => { U.S.fresh = []; if (setDividend(U.S, +v)) sfx.deal(); else sfx.down(); } } };
};
