// Room to Grow: the landmark of the city on screen: its picture, its legend, the three steps, and what to do about its secret. Drawing only; numbers come from markView() in landmarks.js.
TABS.landmarks = U => {
  const { sec, usd, wks, priceBtn, sfx } = U, NEXT = ['Nobody has touched it yet', 'Made safe', 'Rebuilt', 'Open'];
  const state = v => v.open ? 'Open' : v.w ? `${wks(v.w)} left` : v.st ? NEXT[v.st] : 'A ruin', alt = v => `${v.n}, ${v.open ? 'open to visitors' : v.w ? 'with a crew at work' : v.st ? NEXT[v.st].toLowerCase() : 'in ruins'}`;
  const row = (v, x, i) => { const q = x.next ? U.finance.plan(x.cost) : null; return `<li class="${x.done ? 'done' : x.on || x.next ? 'now' : ''}"><i aria-hidden="true">${x.done ? '<svg viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.500l3.500 3.500L13 4.500" fill="none" stroke="currentColor" stroke-width="2.600" stroke-linecap="round" stroke-linejoin="round"/></svg>' : i + 1}</i><p><b>${x.n}</b><span class="soft">${x.done ? 'Done.' : x.on ? `${wks(v.w)} to go.` : x.d}</span></p>${x.done || x.on ? '' : x.next && (!v.why || v.why === 'cash') ? priceBtn(q.cash, 'markgo', v.c, U.S.co.you.cash, q.amt && !buyOk(U.S, x.cost) && 'Needs the board') : `<b class="cost">${usd(x.cost)}</b>`}</li>`; };
  const stop = v => v.why === 'own' ? `Own ${v.need} open hotels in ${v.city} to take it on. You have ${v.have || 'none'}.` : v.why === 'crew' ? `Your crew is busy at ${v.at} in ${v.atCity}. One landmark at a time.` : '';
  const pick = (v, on, t, d) => `<button data-a="markad" data-v="${v.c},${on}" aria-pressed="${v.ad === on}"><b>${t}</b><span>${d}</span></button>`;
  return {
    pic: c => { const v = markView(U.S, c); return markPic(c, v.st, v.w > 0, alt(v)); }, state: c => { const v = markView(U.S, c); return `${v.n}. ${v.open || v.w ? state(v) : v.st ? NEXT[v.st] : 'In ruins'}`; }, alt: c => alt(markView(U.S, c)),
    html: () => {
      const c = U.city, v = markView(U.S, c), why = stop(v), more = U.S.cities.filter(x => x !== c && (markShown(U.S, x))), tix = v.ad ? v.tixAd : v.tix;
      return ['Landmark', `<p class="marksay"><b>${v.n}</b> was ${v.city}'s ${v.kind}. ${v.was}</p>
        ${v.open ? `${sec('street', 'What it brings', 'Open')}<p>${v.pull}% more guests look at every hotel you own in ${v.city}. Visitors buy about ${usd(tix)} of tickets a week, ${usd(v.took)} so far.</p>`
          : `${sec('street', 'Bring it back', v.st || v.w ? `Step ${v.st + 1} of 3` : `${usd(v.total)} in all`)}<p>When it opens, ${v.pull}% more guests look at every hotel you own in ${v.city}, and it sells about ${usd(v.tix)} of tickets a week. There is no rush. It stays as it is until you are ready.</p>${why ? `<p class="markwhy">${why}</p>` : ''}${v.steps.some(x => x.next) && (!v.why || v.why === 'cash') ? U.finance.html(false) + '<p class="soft">' + U.finance.line(v.steps.find(x => x.next).cost) + '</p>' : ''}<ol class="marksteps">${v.steps.map((x, i) => row(v, x, i)).join('')}</ol><p class="soft hint">Each step takes ${wks(v.steps[0].w)}. You pay for one at a time, and can wait as long as you like in between.${v.st || v.w ? '' : ' A company worth over $30M or so pays more and sells more tickets. The price is fixed once you start.'}</p>`}
        ${v.secret ? `${sec('house', v.secret.t, 'Its secret')}<p>${v.secret.d}</p><div class="markad" role="group" aria-label="What to do about the secret">${pick(v, 0, 'Keep it quiet', v.open ? `The usual guests. About ${usd(v.tix)} of tickets a week.` : 'Nobody hears about it.')}${pick(v, 1, 'Advertise it', `"${v.secret.ad}." ${v.fun}% more vacationers and ${v.biz}% fewer business guests${v.open ? `, with about ${usd(v.tixAd)} of tickets a week` : ' once it opens, and more tickets'}.`)}</div><p class="soft hint">You can change your mind any week.</p>` : ''}
        ${more.length ? `${sec('street', 'Your other cities')}<div class="gocard">${more.map(x => { const o = markView(U.S, x); return U.goRow('markin', x, markPic(x, o.st, o.w > 0, ''), o.n, `${o.city}. ${state(o)}`); }).join('')}</div>` : ''}`];
    },
    act: {
      markgo: c => { if (markStart(U.S, +c, U.finance.pick())) { sfx.deal(); U.toast(`Work starts at ${LEGENDS[+c].n}.`); } },
      markad: v => { const [c, on] = v.split(',').map(Number); if (markAd(U.S, c, on)) sfx[on ? 'up' : 'tap'](); },
    },
  };
};
