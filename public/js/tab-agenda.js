// Room to Grow: the agenda of a board meeting. Five seats for every item, with the votes you can already see. Drawing only: the rules are in agenda.js and board.js, and U is what ui.js lends it
TABS.agenda = U => {
  const { usd, wks, btn, face, sfx } = U, first = i => SEAT[i].name.split(' ')[0];
  const SAY = { pay: () => 'Set it at your home, under Life.', out: () => 'Pay it out at your home, under Life.', sell: () => 'Sell them on this page.', buy: s => `Anything over ${usd(bigDeal(s))}.` };
  // v: 1 for, 0 against, -1 you do not know them yet
  const seats = (s, v, past) => `<ul class="seats"><li class="y"><i><b>You</b></i><span>For</span></li>${s.board.seats.map((x, i) => `<li class="${v[i] < 0 ? 'u' : v[i] ? 'y' : 'n'}"><i>${face(SEAT[x.p], 40)}</i><span>${v[i] < 0 ? 'Not known' : v[i] ? 'For' : 'Against'}</span><small>${first(x.p)}</small></li>`).join('')}</ul>`;
  const lean = (s, k) => s.board.seats.map(x => x.k ? +boardLean(s, x, k) : -1);
  const count = (s, v) => { const y = 1 + v.filter(x => x === 1).length, u = v.filter(x => x < 0).length; return y >= 3 ? 'This would pass.' : y + u < 3 ? 'This would fail.' : `${3 - y} more ${3 - y === 1 ? 'vote' : 'votes'} would pass it.`; };
  const item = (s, k) => {
    const b = s.board, w = agendaWhy(s, k), on = b.ag.includes(k), v = lean(s, k), say = SAY[k] ? SAY[k](s) : '';
    if (w) return `<div class="ballot shut"><p><b>${BASK[k].n}</b><span class="${w === 'ok' ? 'good' : 'soft'}">${w === 'ok' ? `Approved for ${wks(b.ok[k] - s.week)}. ${say}` : `They said no. Ask again in ${wks(b.no[k] - s.week)}.`}</span></p></div>`;
    return `<div class="ballot${on ? ' on' : ''}"><button role="checkbox" aria-checked="${on}" data-a="agenda" data-v="${k}"><i aria-hidden="true"></i><b>${BASK[k].n}</b><span>${k === 'buy' ? say + ' ' : ''}${count(s, v)}</span></button>${seats(s, v)}</div>`;
  };
  const html = () => {
    const s = U.S, b = s.board, w = callWhy(s), n = agendaOf(s).length, reg = Math.max(1, b.next - s.week), m = b.min;
    return `<h3 data-k="money"><span>The next meeting</span>${n ? `<em>${n} on the agenda</em>` : ''}</h3><p>Tick what you want decided. Each item gets a vote of its own, and three of five win.</p>${Object.keys(BASK).map(k => item(s, k)).join('')}${btn('Call the meeting', 'callboard', '', !!w, 'go full')}<p class="soft">${w === 'soon' ? `You called one a short while ago, so the next has to wait ${wks(b.call - s.week)}. ` : ''}The regular meeting is in ${wks(reg)}. It votes on whatever is ticked too.</p>
      ${m ? `<h3>The minutes</h3><p class="soft">Week ${m.w}, ${m.called ? 'a meeting you called' : 'the regular meeting'}.</p>${m.r.map(x => `<div class="ballot past"><p><b>${BASK[x.k].n}</b><span class="${x.won ? 'good' : 'bad'}">${x.won ? 'Approved' : 'Refused'}, ${x.yes} to ${5 - x.yes}</span></p>${seats(s, x.v.map(Number))}</div>`).join('')}` : ''}`;
  };
  return { html, act: { agenda: k => { if (setAgenda(U.S, k)) sfx.tap(); }, callboard: () => { U.S.fresh = []; if (callMeeting(U.S)) { const r = U.S.board.min.r; if (r.some(x => x.won)) sfx.deal(); else sfx.down(); U.goals(); } } } };
};
