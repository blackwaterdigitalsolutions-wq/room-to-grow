// Room to Grow: destinations (#214, #463). The map of the country with every one of them, then for each one big picture, the stage you are at and its two choices, then what it earns and what can go wrong. Drawing only; every number comes from destView() in destinations.js.
TABS.destinations = U => {
  const { sec, usd, wks, btn, priceBtn, sfx } = U, STATE = ['', 'One stage done', 'Two stages done', 'Open'];
  let on = '', near = '', opt = 0, was = '';
  const state = v => v.fix ? 'Shut until it is repaired' : v.mend ? `Shut for ${wks(v.mend)}` : v.open ? `Earned ${usd(v.week)} last week` : v.w ? `${v.stages[v.st].n}, ${wks(v.w)} left` : v.own ? `${STATE[v.st]}. Waiting for you` : v.kind;
  const alt = v => `${v.n}, your ${v.kind.toLowerCase()}${v.open ? '' : v.own ? ', being built' : ', as it could look'}`;
  // before you start, the picture is the finished place with the choice you are looking at. After that it is the site as it stands
  // the real thing in 3D where the device can draw it, and a painting of the finished place where it cannot
  const pic = (v, live) => `<figure class="farpic" style="aspect-ratio:1000/${v.h}">${live ? U.farShot({ dest: v.k, st: v.own ? v.st : 3, busy: v.w ? 1 : 0, pick: v.own ? v.pick : [opt, 0, 0], shut: v.fix || v.mend ? 1 : 0, name: v.n, h: v.h }) : U.farPic(v.k).replace('width="64" height="44"', `width="720" height="${v.h * .72}"`)}<span class="vh">${alt(v)}</span></figure>${live && (!v.own || !v.open && !U.farShows()) ? `<div class="farcap">${v.open ? '' : '<span class="soft">How it could look when it is done.</span>'}</div>` : ''}`;
  // the map of the country with every destination where it lies: a dot until it is open, then the real thing. It is on this screen and behind the city map.
  // act and pre: what a tap on one does, go: what the button on its card does, sel: the one that is picked, which brings the map closer and shows its card
  const price = v => usd(v.from).replace(/\.0+(?=[MB]$)/, ''), tag = v => !v.own || v.open && !v.fix && !v.mend ? '' : v.fix ? 'Shut' : v.mend ? 'Under repair' : v.w ? `${wks(v.w)} left` : 'Waiting';
  const map = (act, pre, go, sel) => {
    const vs = DESTKEYS.map(k => destView(U.S, k)), one_ = vs.find(v => v.k === sel), at = v => { const [x, y] = DESTXY[v.k]; return `left:${x / 10}%;top:${y / 14}%`; }, name = v => v.own ? v.n : DEST[v.k].tag || v.kind;
    // close up, the sheet is Z times as wide as the window, which is square, and slides so the picked one is in the middle
    const Z = 1.9, slide = (p, long) => Math.round(Math.max(1 - Z * long, Math.min(0, .5 - Z * p / 1000)) * 1000) / 10, [X, Y] = one_ ? DESTXY[sel].map((p, i) => slide(p, i ? 1.4 : 1)) : [0, 0];
    // how far the pin is from each side of the window, in hundredths of the sheet's width. The name slides in by what it would lose there (#748)
    const room = v => { const x = DESTXY[v.k][0] / 10, l = one_ ? -X / Z : 0; return `--l:${aNum(x - l)}cqw;--r:${aNum(l + 100 / (one_ ? Z : 1) - x)}cqw`; };
    const inside = v => !one_ || DESTXY[v.k].slice(0, 2).every((p, i) => { const q = p / 1000 * Z + (i ? Y : X) / 100; return q > .1 && q < .9; }); // close up, names cut off at the edge are left out
    return `<div class="mapview${one_ ? ' near' : ''}"><div class="sheet"${one_ ? ` style="--x:${X}%;--y:${Y}%"` : ''}>${U.landPic()}${vs.filter(v => v.open).sort((a, b) => DESTXY[a.k][1] - DESTXY[b.k][1]).map(v => `<img class="spot" src="${U.spotPic(v.k)}" alt="" style="${at(v)}">`).join('')}${vs.filter(inside).map(v => `<button class="pin${v.own ? ' own' : ''}${v.open ? ' built' : ''}${v.why === 'city' ? ' far_' : ''}" data-a="${act}" data-v="${pre}${v.k}" style="${at(v)};${room(v)}"${v === one_ ? ' aria-current="true"' : ''}><i></i><b>${name(v)}</b>${tag(v) ? `<span>${tag(v)}</span>` : ''}</button>`).join('')}</div></div>${one_ ? `<div class="mapcard"><div><h3>${name(one_)}</h3><p>${one_.city === undefined ? '' : `${CITY[one_.city].n}. `}${one_.own ? `${state(one_)}.` : one_.why === 'city' ? `Opens after chapter ${partFor(one_.city) + 1}.` : `${price(one_)}, earns about ${usd(one_.year)} a year.`}</p></div><div class="row"><button class="go" data-a="${go}" data-v="${sel}">Look closer</button><button data-a="${act}" data-v="${pre}${act === 'maplayer' ? 1 : ''}">Whole map</button></div></div>` : ''}`;
  };
  const NUM = ['', 'one', 'two', 'three'], and = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`, over = n => n < 2 ? 'a year' : `${NUM[n]} years`;
  const list = () => {
    const vs = DESTKEYS.map(k => destView(U.S, k)).filter(v => v.own), n = destCrews(U.S), up = destSites(U.S).length;
    return ['Destinations', `${vs.length ? `${sec('money', 'Yours', vs.length)}<div class="gocard">${vs.map(v => U.goRow('destsee', v.k, U.farPic(v.k), v.n, `${v.kind}. ${state(v)}`)).join('')}</div>` : ''}
      ${sec('street', 'Where to build', `${up} of ${n} under way`)}<div class="destmap">${map('destmap', '', 'destsee', near)}</div>${near ? '' : `<p class="soft hint">Tap one to see what it takes. ${n < 3 ? `You can build ${NUM[n]} at a time, and ${NUM[n + 1]} once the company is worth ${usd(destCrewAt(n))}.` : 'You can build three at a time.'}</p>`}`];
  };
  const choice = (v, i) => {
    const g = v.stages[i], c = g.o[opt], q = U.finance.plan(c.cost), stop = v.why === 'other' ? `Your builders are at ${and(v.at)}. ${v.crews < 3 ? `You can have ${NUM[v.crews + 1]} under way once the company is worth ${usd(destCrewAt(v.crews))}.` : 'Three at a time is the most you can have.'}` : v.why === 'city' ? `${CITY[v.city].n} opens after chapter ${partFor(v.city) + 1}. You can build here after that.` : '';
    return `${sec('build', `Stage ${i + 1}: ${g.n.replace(/^The /, 'the ')}`, `${v.st} of 3 built`)}<div class="plans" role="group" aria-label="Choose one">${g.o.map((o, j) => `<button data-a="destopt" data-v="${j}" aria-pressed="${opt === j}"><b>${o.n}</b><span>${o.d}</span><span class="cost">${usd(o.cost)}, ${o.wks === 52 ? 'a year' : wks(o.wks)} of work</span><em>Once open: about ${usd(o.year)} a year</em></button>`).join('')}</div>${stop ? `<p class="farwhy">${stop}</p>` : `${U.finance.html()}<p class="soft">Total stage cost: ${usd(c.cost)}.${U.finance.line(c.cost)} ${q.amt ? "Cash at start: " + usd(q.cash) + ". Loan shares the borrowing limit." : ""}</p><div class="row farpay">${priceBtn(q.cash, 'destgo', v.k, U.S.co.you.cash, !!q.amt && !buyOk(U.S,c.cost), 'Start for')}</div>`}<p class="soft hint">You pay for one stage at a time, and it can wait between stages for as long as you like. The choice stays.</p>`;
  };
  const one = v => {
    const key = v.k + v.st; if (key !== was) { was = key; opt = 0; } const built = v.stages.filter(g => g.done || g.on), i = v.st;
    return [v.own ? v.n : v.kind, `<div class="row farback">${btn('All destinations', 'destsee', '')}</div>${pic(v, 1)}<p class="farsay">${v.open ? `<b>${v.n}</b> is open. ${v.runs ? `${v.by} looks after it.` : 'A destinations chief could look after it for you.'}` : v.own ? `<b>${v.n}</b> will be your ${v.kind.toLowerCase()}.` : `${v.d} From ${usd(v.from)} over ${over(v.years)}.`}</p>
      ${v.fix ? `${sec('build', 'Shut for repairs', usd(v.fix))}<p>${v.bad} did the damage. It earns nothing until a crew has fixed it, which takes ${wks(DEST[v.k].weeks)}. ${v.runs ? `${v.by} pays for this when it fits their yearly limit.` : ''}</p><div class="row">${priceBtn(v.fix, 'destfix', v.k, U.S.co.you.cash, false, 'Repair for')}</div>` : ''}
      ${v.w ? `${sec('build', v.stages[i].n, `${wks(v.w)} left`)}<p>The crew is building: ${v.stages[i].pick.replace(/^./, c => c.toLowerCase())}. ${i < 2 ? 'You choose the next stage when they are done.' : 'It opens when they are done.'}</p>` : v.open ? '' : choice(v, i)}
      ${v.open ? `${sec('money', 'What it earns', v.fix || v.mend ? 'Shut' : `${usd(v.week)} a week`)}<p>About ${usd(v.year)} in a normal year, bad luck included. So far it has earned ${usd(v.took)}, and it cost you ${usd(v.paid)} to build.${DEST[v.k].best ? ` ${DEST[v.k].best}` : ''}</p>` : ''}
      ${sec('house', 'Your hotels send it guests', `${v.have} of ${v.need}`)}<p>${v.have < v.need ? `It earns up to ${v.fitMax}% more with ${v.fit}. You are at ${v.fitUp}%.` : `You have ${v.fit}, so it earns ${v.fitUp}% more.`}${v.marked ? ` ${LEGENDS[v.city].n} ${v.marked > 1 ? 'is open again, and sends a few more.' : 'would send a few more once it is restored.'}` : ''}</p>
      ${sec('street', 'What could go wrong', v.dry ? 'It happened' : `${v.odds}% a year`)}<p>${v.dry ? `${v.bad}. It earns less, and it will pass in about ${wks(v.dry)}.` : `${v.bad}. ${v.badD}${v.dryLuck ? '' : ` Repairs cost ${usd(v.bill)}.`}`}</p>
      ${built.length ? `${sec('build', 'What you chose', '')}<ul class="farbuilt">${built.map(g => `<li><b>${g.pick}</b><span class="soft">${g.on ? 'Being built' : g.n}</span></li>`).join('')}</ul>` : ''}
      ${v.own ? `${sec('money', v.open ? 'Sell it' : 'Stop here', usd(v.held))}<p>${v.open ? 'A buyer pays for what it earns in a normal year.' : `Somebody else would finish it. You have put in ${usd(v.paid)} and would get ${usd(v.held)} back.`}</p><div class="row">${btn(`Sell for ${usd(v.held)}`, 'destsell', v.k)}</div>` : ''}`];
  };
  return {
    say: () => { const vs = DESTKEYS.filter(k => destAt(U.S, k)).map(k => destView(U.S, k)), v = vs.find(v => v.fix) || vs.find(v => !v.open) || vs[0]; return v ? `${v.n}. ${state(v)}` : ''; },
    html: () => !U.OPEN.dest(U.S) ? ['Destinations', ''] : on && Object.hasOwn(DEST, on) ? one(destView(U.S, on)) : list(), map, at: () => on, cost: () => { const v = on && Object.hasOwn(DEST, on) ? destView(U.S, on) : null, g = v && v.stages[v.st]; return g ? g.o[opt].cost : 0; }, see: k => { on = k; near = ''; },
    act: {
      destmap: k => { near = k; sfx.tap(); },
      destsee: k => { on = k; was = ''; document.getElementById('body').scrollTop = 0; }, destopt: v => { opt = +v; sfx.tap(); },
      destgo: k => { if (destStart_(U.S, k, opt, U.finance.pick())) { sfx.deal(); U.toast(`The builders are on their way to ${DEST[k].n}.`); } }, destfix: k => { if (destMend(U.S, k)) sfx.up(); },
      destsell: k => { const v = destView(U.S, k); U.ask(`Sell ${v.n}?`, `You get ${usd(v.held)}. You put in ${usd(v.paid)}. It cannot be undone.`, [['Sell it', 'destgone', k], ['Keep it', 'x', '']]); },
      destgone: k => { U.free(); if (destSell(U.S, k)) { on = ''; sfx.deal(); } },
    },
  };
};
