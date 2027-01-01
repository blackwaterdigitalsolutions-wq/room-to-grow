// Room to Grow: the work your hotels still need, and why each job waits (#819). On the executives' floor. Drawing only: the rules are in appetite.js, and U is what ui.js lends it
TABS.backlog = U => {
  const { usd, btn, moneyBtn, hint, sec, wks } = U, FEW = 5; let all = false, memo = { k: '', l: [] };
  // working the list out plays every hotel forward, so it is kept until something about the hotels changes
  const list = s => { const k = [s.seed, s.week, ...mine(s).map(h => [h.id, h.t, h.rooms, h.am.length, (h.plus || []).length, h.work ? 1 : 0, Math.round(h.cond)].join(':'))].join(); if (memo.k !== k) memo = { k, l: backlog(s) }; return memo.l; };
  const what = o => o.k === 'refresh' ? 'Refresh' : o.k === 'upgrade' ? 'Upgrade' : o.k === 'wing' ? `${addN(o.a)} more rooms` : o.k === 'better' ? `Better ${AM[o.a].n.toLowerCase()}` : AM[o.a].n;
  const who = r => { const x = U.S.hq.exec[r]; return x ? x.name : `a ${EXEC[r].n.toLowerCase()}`; }, page = r => U.S.hq.exec[r] ? btn('Their page', 'exshow', r) : '';
  const why = (w, r, j) => ({ seat: `Waits for ${who(r)}. Nobody has that seat.`, job: `${who(r)} does not have the job "${EXEC[r].jobs[j][0]}".`, crisis: 'No work starts while the company is short of money.', desk: `${who(r)} asked for your yes.`, no: 'You said no to this one.', cash: 'It would take too much of the spare cash.', fine: 'Still good enough to wait.',
    slow: 'Pays back too slowly for them.', line: `Over the amount ${who(r)} may decide alone, so it will come to you.`, queue: `Over the amount ${who(r)} may decide alone. They ask one thing at a time.`, limit: `${who(r)} has used up the yearly limit.`, crew: 'Enough hotels have builders in already.', '': `Next in turn for ${who(r)}.` })[w];
  const pays = o => o.k === 'refresh' ? 'The rooms are getting tired.' : `Earns ${usd(o.g)} a week, pays back in ${o.y > 1 ? 'under a year' : `${(1 / o.y).toFixed(1).replace(/\.0$/, '')} years`}.`;
  const line = o => { const s = U.S, h = hotelBy(s, o.h); return `<div class="item"><p><b>${what(o)}, ${U.esc(h.name)}</b><br><span class="soft">${usd(o.c)}. ${pays(o)}</span><br>${why(jobWait(s, o), ...WHOSE[o.k])}</p>${moneyBtn('Start', 'workgo', o.h, o.c > Math.max(0, s.co.you.cash), '', o.c)}</div>`; };
  const grown = s => growWaits(s).map(o => {
    const n = o.n, [t, ok] = o.j === 'buy' ? [n ? `${n} hotel${n === 1 ? '' : 's'} worth a look` : 'Hotels to buy', 'They look again within the month, and buy if the price is right.'] : o.j === 'build' ? [o.c === undefined ? 'New cities' : `An office in ${CITY[o.c].n}`, 'Next on the list.'] : [n ? `${n} rival${n === 1 ? '' : 's'} to buy out` : 'Rivals to buy out', 'They bring you one when the price is worth it.'];
    const say = { none: o.j === 'buy' ? 'None in our cities earns its price today.' : 'Nobody is left.', done: 'We have an office in every city open to us.', few: `Once we have ${o.need} hotels. We have ${mine(s).length}.`, desk: `${who(o.r)} is waiting for your answer on something else first.`, cash: 'There is not enough spare cash yet.', '': ok }[o.w] || why(o.w, o.r, o.j);
    return `<div class="item"><p><b>${t}</b><br>${say}</p>${['limit', 'job'].includes(o.w) ? page(o.r) : ''}</div>`; }).join('');
  return {
    html: () => {
      const s = U.S; if (!execs(s).length) return ''; const l = list(s), go = startable(s, l), spareNow = Math.max(0, idle(s)), held = heldBack(s), busy = mine(s).filter(h => h.work).length;
      return `${sec('house', 'Work your hotels need', l.length ? `${l.length} job${l.length === 1 ? '' : 's'}` : 'Nothing')}<p>${usd(spareNow)} is spare after reserves, taxes and debts due.${busy ? ` Builders are in ${busy} of ${mine(s).length} hotels.` : ''}</p>
        ${held.length ? `<div class="item"><p><b>Yearly limits hold back ${held.length === 1 ? held[0].name : `${held.length} executives`}</b><br>Let the limit grow with spare cash: now ${usd(limOf(s, { lim: LIMUP }))} a year each.</p>${btn('Let it grow', 'limscale')}</div>` : ''}
        ${l.length ? `${go.length > 1 ? `<div class="row startall">${btn(`Start ${go.length} jobs, ${usd(go.reduce((a, o) => a + o.c, 0))}`, 'workall', '', false, 'go')}</div>` : ''}${(all ? l : l.slice(0, FEW)).map(line).join('')}${l.length > FEW ? `<div class="row">${btn(all ? 'Show fewer' : `Show all ${l.length}`, 'workmore')}</div>` : ''}` : '<p class="soft">No job here would pay for itself right now.</p>'}
        <h3>Growing the company</h3>${grown(s)}${hunger(s) > 0 ? hint('With this much to spare, your executives look at more hotels each week and accept slower paybacks.') : ''}`;
    },
    act: {
      workmore: () => { all = !all; },
      workgo: id => { const s = U.S, o = list(s).find(o => o.h === +id); if (!o) return; U.free(); s.fresh = []; if (doWork(s, hotelBy(s, o.h), o.k, o.a)) { U.sfx.up(); U.bought(); } else U.toast('That is no longer possible.', 'dn'); },
      workall: () => { const s = U.S, go = startable(s, list(s)); if (!go.length) return; U.ask(`Start ${go.length} jobs?`, `They cost ${usd(go.reduce((a, o) => a + o.c, 0))} in all. The reserve stays, and at least half of your hotels stay free of builders.`, [['Start them', 'workallok'], ['Not now', 'x', '']]); },
      workallok: () => { U.free(); const s = U.S; s.fresh = []; if (startAll(s, list(s))) { U.sfx.up(); U.bought(); } },
      limscale: () => { if (scaleLims(U.S)) U.sfx.tap(); } } };
};
