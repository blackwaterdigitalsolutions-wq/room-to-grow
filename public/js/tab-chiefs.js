// Room to Grow: your desk. What your executives need a yes for, and the line they decide under alone. It sits on top of the executives' floor. Drawing only: the rules are in chiefs.js, and U is what ui.js lends it
TABS.chiefs = U => {
  const { usd, btn, face, hint, sec, wks } = U;
  // one sheet for each decision: who asks, what they want to do, why, what it does to the account, and a line to sign above
  const sheet = a => {
    const s = U.S, cash = Math.max(0, s.co.you.cash), few = a.cash > cash, left = ASKFOR - (s.week - a.w);
    return `<article class="memo"><div class="from">${face(a.x, 48)}<p><b>${a.x.name}</b><br>${EXEC[a.r].n}</p></div><h4 class="ask">${a.n}</h4><p>${a.why}</p>
      <p class="sum">${a.wk ? `Costs <b>${usd(a.wk)}</b> a week` : a.in ? `Brings in <b>${usd(a.size)}</b>` : `Takes <b>${usd(a.cash)}</b> of our ${usd(cash)}`}</p><div class="sign">${a.in ? btn(a.k === 'borrow' ? 'Yes, borrow' : 'Yes, sell', 'askyes', a.r, false, 'go') : btn(few ? `Yes<small>${usd(a.cash - cash)} short</small>` : 'Yes, go ahead', 'askyes', a.r, few)}${btn('No', 'askno', a.r)}</div>${left > 8 ? '' : `<p class="soft">They drop it in ${wks(Math.max(1, left))}.</p>`}</article>`;
  };
  // some of them stop sooner, because their whole year is smaller than the line
  const under = s => execs(s).filter(x => soloMax(s, x) < s.hq.big), line = s => { const few = under(s); return few.length ? `${few.length === execs(s).length ? 'All of them stop' : `${few.map(x => x.name).slice(0, 3).join(', ')}${few.length > 3 ? ` and ${few.length - 3} more` : ''} stop${few.length === 1 ? 's' : ''}`} sooner, at the yearly limit you set on their page.` : ''; };
  return {
    html: () => {
      const s = U.S; if (!execs(s).length) return ''; const a = asksNow(s);
      return `${sec('money', 'On your desk', a.length ? `${a.length} to decide` : 'Clear')}${a.length ? `<div class="memos">${a.map(sheet).join('')}</div>` : `<p class="soft">Nothing waits for a yes.</p>`}
        <h4>They decide alone up to</h4><div class="seg lims six" role="group" aria-label="The most they may decide without you">${BIGS.map((n, i) => `<button data-a="bigline" data-v="${i}" aria-pressed="${n === s.hq.big}">${LIM.find(l => l.y === n).n}</button>`).join('')}</div>${hint(`Anything bigger comes here first, and never happens without you. ${line(s)}`)}`;
    },
    // the row in the list of what needs you
    rows: () => asksNow(U.S).map(a => [a.n, `${a.x.name}, your ${EXEC[a.r].s}, needs a yes.`, a.x, a.in ? 0 : a.cash]),
    act: {
      askyes: r => { const s = U.S, a = asksNow(s).find(a => a.r === r); U.free(); s.fresh = []; if (!a) return U.toast('That is no longer possible.'); if (sayYes(s, r)) { U.sfx.up(); U.bought(); U.toast(`${a.x.name} is on it.`); } },
      askno: r => { if (sayNo(U.S, r)) U.sfx.down(); },
      bigline: i => { if (setBig(U.S, +i)) U.sfx.tap(); } } };
};
