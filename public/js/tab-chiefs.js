// Room to Grow: your desk. What your executives need a yes for, and the line they decide under alone. It sits on top of the executives' floor. Drawing only: the rules are in chiefs.js, and U is what ui.js lends it
TABS.chiefs = U => {
  const { usd, btn, face, hint, sec, wks } = U;
  // one sheet for each decision: who asks, what they want to do, why, what it does to the account, and a line to sign above
  const sheet = a => {
    const s = U.S, cash = Math.max(0, s.co.you.cash), few = a.cash > cash, left = ASKFOR - (s.week - a.w);
    return `<article class="memo" id="ask-${a.r}" tabindex="-1"><div class="from">${face(a.x, 48)}<p><b>${a.x.name}</b><br>${EXEC[a.r].n}</p></div><h4 class="ask">${a.n}</h4><p>${a.why}</p>
      <p class="sum">${a.see ? `The company pays <b>${usd(a.size)}</b>` : a.wk ? `Costs <b>${usd(a.wk)}</b> a week` : a.in ? `Brings in <b>${usd(a.size)}</b>` : `Takes <b>${usd(a.cash)}</b> of our ${usd(cash)}`}</p><div class="sign">${a.see ? btn('See the full quote', 'asksee', a.see, false, 'go') : a.in ? btn(a.k === 'borrow' ? 'Yes, borrow' : 'Yes, sell', 'askyes', a.r, false, 'go') : U.moneyBtn(few ? `Yes<small>${usd(a.cash - cash)} short</small>` : 'Yes, go ahead', 'askyes', a.r, few, '', a.wk ? 0 : a.cash)}${btn('No', 'askno', a.r)}</div>${left > 8 ? '' : `<p class="soft">They drop it in ${wks(Math.max(1, left))}.</p>`}</article>`;
  };
  // some of them stop sooner, because their whole year is smaller than the line
  const under = s => execs(s).filter(x => soloMax(s, x) < bigLine(s)), line = s => { const few = under(s); return few.length ? `${few.length === execs(s).length ? 'All of them stop' : `${few.map(x => x.name).slice(0, 3).join(', ')}${few.length > 3 ? ` and ${few.length - 3} more` : ''} stop${few.length === 1 ? 's' : ''}`} sooner, at the yearly limit you set on their page.` : ''; };
  // the finance chief's dividend is a proposal for the board, so it is a line here and not a sheet to sign
  const payout = s => { const d = dividendHint(s); return d ? `<div class="item"><p><b>${d.x.name} suggests a quarterly dividend of ${usd(d.amt)}</b><br><span class="soft">Now ${d.now ? usd(d.now) : 'none'}. The board votes when you propose it.</span></p>${btn('See it', 'divgo')}</div>` : ''; };
  return {
    // what waits for a yes. It opens People, above everything else, so the badge leads straight to it (#725)
    desk: () => { const s = U.S; if (!execs(s).length) return ''; const a = asksNow(s), p = payout(s); return a.length || p ? `${sec('money', 'On your desk', a.length ? `${a.length} to decide` : '')}<span id="desk" tabindex="-1"></span>${a.length ? `<div class="memos">${a.map(sheet).join('')}</div>` : ''}${p}` : ''; },
    html: () => {
      const s = U.S; if (!execs(s).length) return ''; const a = asksNow(s);
      return `${sec('money', 'What comes to you', a.length ? '' : 'Clear')}${a.length ? '' : '<p class="soft">Nothing waits for a yes.</p>'}
        <h4>They decide alone up to <em>${usd(bigLine(s))}</em></h4><div class="seg lims six" role="group" aria-label="The most they may decide without you">${BIGS.map((n, i) => `<button data-a="bigline" data-v="${i}" aria-pressed="${!s.hq.bigAuto && n === s.hq.big}">${LIM.find(l => l.y === n).n}</button>`).join('')}</div><div class="seg" role="group" aria-label="Automatic decision limit"><button data-a="bigline" data-v="${BIGS.length}" aria-pressed="${s.hq.bigAuto}">Scale with company: ${usd(autoBig(s))}</button></div>${hint("Automatic: 2% of the lower of company cash and net worth, with a $1M minimum. Yearly limits still apply.")}${hint(`Anything bigger comes here first, and never happens without you. ${line(s)}`)}${U.backlog.html()}`;
    },
    act: {
      askyes: r => { const s = U.S, a = asksNow(s).find(a => a.r === r), q = s.hq && s.hq.asks && s.hq.asks[r]; if (a && a.k === 'office' && q && U.gate(s, q.a[0])) return; U.free(); s.fresh = []; if (!a) return U.toast('That is no longer possible.', 'dn'); if (sayYes(s, r)) { U.sfx.up(); U.bought(); if (!s.fresh.length) U.toast(`${a.x.name} is on it.`); } else { U.sfx.down(); U.toast(`${a.x.name} could not do it: things changed since they asked.`, 'dn'); } },
      asksee: y => { U.stock(y); U.jump('foldin-' + y); },
      askno: r => { const x = U.S.hq.exec[r]; if (sayNo(U.S, r)) { U.sfx.down(); if (x) U.toast(`${x.name} drops it for a year.`); } },
      bigline: i => { if (setBig(U.S, +i)) U.sfx.tap(); } } };
};
