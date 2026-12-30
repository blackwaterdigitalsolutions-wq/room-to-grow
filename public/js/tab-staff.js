// Room to Grow: one screen of a hotel. Drawing only: the rules are elsewhere, and U is what ui.js lends it
TABS.crew = U => {
  const { sec, wks, usd, btn, priceBtn, toggle, stat, face, star, stars, starWord, moodWord, about, gmPool, leadsHtml, staffHtml, careHtml, OPEN, sfx, toast } = U;
  const first = n => n.split(' ')[0], near = x => `about ${usd(about(Math.abs(x)))}`, head = x => Math.round(x);
  // the manager's name badge, what they do in numbers, their pay, and what you leave to them
  const badge = h => {
    const g = h.gm, d = gmDoes(U.S, h), n = first(g.name), why = cutWhy(U.S, h), cash = U.S.co.you.cash, low = lessPay(g), high = morePay(g), fair_ = fairPay(g.k);
    const does = [['Reputation', d.rep >= .05 ? `${d.rep.toFixed(1)} point${+d.rep.toFixed(1) === 1 ? '' : 's'} higher` : 'No change yet'], ['Payroll', d.staff > 0 ? `${usd(d.staff)} less a week` : 'No change'], ['Guests who look', `${+(d.pull * 100).toFixed(1)}% more`], ...g.t === 'handy' ? [['Wear', 'Rooms last a quarter longer']] : g.t === 'sharp' ? [['Rates', 'Raised sooner when it is busy']] : g.t === 'loyal' ? [['Rivals', 'Cannot hire them away']] : []];
    return `<div class="idcard"><div class="idtop">${h.name}</div><div class="idface">${face(g, 124)}</div><div class="idname"><b>${g.name}</b><span>General manager</span>${stars(g.k)}<span>${TRAIT[g.t].n}. ${TRAIT[g.t].d}</span>${g.tr ? `<span class="good">In training, ${wks(g.tr)} left</span>` : ''}</div></div>
      <div class="stat ${g.mood < 36 ? 'low' : g.mood <= 55 ? 'mid' : 'high'}"><div class="lab"><span>Mood</span><b class="${g.mood < 36 ? 'bad' : ''}">${moodWord(g.mood)}</b></div>${U.meter(g.mood)}</div>
      <h4>What ${n} does here</h4><dl class="does">${does.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>${Math.abs(d.net) < 50 ? '' : `<p class="${d.net > 0 ? 'good' : 'bad'}">${d.net > 0 ? `Worth ${near(d.net)} a week to you, after pay.` : `Costs ${near(d.net)} a week more than they bring in.`}</p>`}
      <h4>Pay</h4><div class="step"><button data-a="gmless" data-v="${h.id}" aria-label="Pay ${n} 10% less" ${why ? 'disabled' : ''}>-</button><p><b>${usd(g.pay)}</b><span class="soft">a week. Fair for this skill: ${usd(Math.round(fair_ / 10) * 10)}</span></p><button data-a="gmmore" data-v="${h.id}" aria-label="Pay ${n} 10% more">+</button></div>
      <dl class="does pay"><div><dt>Raise to ${usd(high)}</dt><dd>Mood up 10 today, then heads for ${head(moodAim(U.S, h, high))}</dd></div><div><dt>As it is</dt><dd>Mood is ${head(g.mood)} and heads for ${head(moodAim(U.S, h))}</dd></div><div><dt>${why === 'floor' ? 'No lower' : `Cut to ${usd(low)}`}</dt><dd>${why === 'wait' ? `They took a cut lately. Not again for ${wks(PAYCUT.wait - U.S.week + g.cut)}.` : why === 'floor' ? 'Nobody with this skill would stay for less.' : `Mood down ${PAYCUT.mood} today, then heads for ${head(moodAim(U.S, h, low))}`}</dd></div></dl><p class="soft hint">Mood runs from 0 to 100. Under 18 they quit. Rivals call the good ones when it is under 55.</p>
      <h4>What you leave to ${n}</h4>${toggle('Sets the room rate', 'mgr', h.mgr)}${OPEN.people(U.S) ? toggle('Looks after the team leads<small>For managers at every hotel you own.</small>', 'leadrun', U.S.crew.run) : ''}${toggle('Sets the staffing level<small>For managers at every hotel you own.</small>', 'levelrun', U.S.crew.lvl)}${careHtml(h)}
      <h4>Look after ${n}</h4><div class="row">${priceBtn(trainCost(g), 'train', h.id, cash, U.noSchool(g), 'Train')}${priceBtn(g.pay * 3, 'bonus', h.id, cash, U.noBonus(g), 'Bonus')}${canPromote(h) ? btn('Promote', 'promo', h.id) : ''}${btn('Let go', 'gmoff', h.id)}</div>${canPromote(h) ? '' : `<p class="soft hint">${g.k >= 5 ? `After ${wks(TENURE)} here they can run a whole department.` : `At ${starWord(5)} they can run a whole department.`}</p>`}`;
  };
  // four things guests rate, the weakest one and what would lift it, then what they wrote
  const row = (v, low) => `<div class="cat${low ? ' weak' : ''}"><span>${v.n}</span>${stars(v.x * 2).replace(/aria-label="[^"]*"/, `aria-label="${v.x} of 5 stars"`)}<b aria-hidden="true">${v.x.toFixed(1)}</b></div>`;
  const guests = h => {
    const v = votes(U.S, h), low = v.reduce((a, x) => x.x < a.x ? x : a), up = low.x < 4.5 ? lifts(U.S, h, low.k) : [], all = v.reduce((a, x) => a + x.x, 0) / 4;
    return `${sec('people', 'What guests say', `${all.toFixed(1)} of 5`)}<div class="cats">${v.map(x => row(x, x === low && low.x < 4.5)).join('')}</div>${up.length ? `<div class="lift"><p><b>${low.n} holds you back.</b></p>${up.map(u => `<p>${u.n}: ${u.x.toFixed(1)} stars.${u.go ? ` ${btn(u.go === 'fix' ? 'Open Improve' : 'Open Run', 'sub', u.go)}` : ''}</p>`).join('')}</div>` : ''}<div class="notes">${reviews(U.S, h).map(x => { const k = aboutOf(x.t); return `<blockquote>${star(x.stars)}<p>${x.t}</p><footer>${x.by}${k ? `<i>${CATS[k]}</i>` : ''}</footer></blockquote>`; }).join('')}</div>`;
  };
  // who picks the level here, and what they are waiting for
  const levelSays = h => { if (!levelled(U.S, h)) return ''; const n = first(h.gm.name), p = levelPlan(U.S, h); return `<p class="soft">${p && p.wait ? `${n} wants ${STAFF[p.to].n.toLowerCase()} staffing here, but is holding off until the company has ${U.S.hold || U.S.late ? 'its debts in order' : `${usd(p.need)} in cash`}.` : `${n} looks at this once a month and picks what earns the most, never lean. A level you pick yourself stays until then.`}</p>`; };
  const h_ = v => U.S.hotels.find(h => h.id === +v);
  // an executive who hires for you, and the way to their page to take the job back. Without this, filled seats look like hiring has gone (#646)
  const HIRES = { coo: ['staff', 'hires and trains managers for you'], chro: ['posts', 'fills empty lead posts for you'], cto: ['beds', 'picks the room types: a floor of standard rooms is rebuilt when it pays for itself within three years'] };
  const hirer = r => runsIt(U.S, r, HIRES[r][0]) ? `<div class="hirer">${face(U.S.hq.exec[r], 40)}<p><b>${U.S.hq.exec[r].name}</b>, your ${EXEC[r].s}, ${HIRES[r][1]}.</p>${btn('Change', 'exgo', r)}</div>` : '';
  // everybody who works here, and where to hire them. The rest of the page is these rows, opened up
  const line = (n, who, say, l, to) => `<div class="post"><p><b>${n}</b><span>${who}</span>${say ? `<span class="soft">${say}</span>` : ''}</p><button data-a="staffto" data-v="${to}" aria-label="${l}: ${n.toLowerCase()}">${l}</button></div>`;
  const roster = h => {
    const g = h.gm, all = postsOf(h).length, n = leads(h).length, posts = OPEN.people(U.S) && !(h.work && h.work.k === 'build');
    return `${sec('people', 'Hire for this hotel')}<div class="posts">${line('Regular staff', `${STAFF[h.staff].n}, ${usd(staffView(U.S, h)[h.staff].pay)} a week`, 'Front desk, cleaning and everyone else', 'Change level', 'staffing')}
      ${line('General manager', g ? g.name : 'Nobody yet', g ? 'The seat is full. Let them go to hire somebody else' : '', g ? 'Manage' : 'Hire', 'staffgm')}
      ${posts ? line('Team leads', `${n} of ${all} hired`, n === all ? 'Every post is full. Let one go to hire somebody else' : '', n === all ? 'Manage' : 'Hire', 'staffleads') : ''}</div>`;
  };
  const spot = id => `<span id="${id}" class="staffspot" tabindex="-1"></span>`;
  return { hirer, html: h => `${roster(h)}
      ${sec('people', 'Regular staff', `${STAFF[h.staff].n} now`)}${spot('staffing')}<p class="soft">Lean hires fewer people. Attentive hires more, and guests notice.</p>${levelSays(h)}${staffHtml(h)}${h.pledge > U.S.week ? `<p class="soft hint">You promised to keep the staff. No lean staffing for ${wks(h.pledge - U.S.week)}.</p>` : ''}
      ${sec('people', 'General manager')}${spot('staffgm')}${h.gm ? hirer('coo') + badge(h) : `<p class="soft">Nobody runs this place but you. A good manager lifts reputation, trims staff costs and can look after repairs.</p>${gmPool()}`}${OPEN.people(U.S) ? leadsHtml(h) : ''}
      ${h.work && h.work.k === 'build' ? '' : guests(h)}`,
    act: { staffto: id => { U.jump(id); }, levelrun: () => { setLevels(U.S, !U.S.crew.lvl); sfx.tap(); }, gmmore: v => { raiseGm(U.S, h_(v)); sfx.up(); }, gmless: v => { if (cutGm(U.S, h_(v))) { sfx.down(); toast(`${h_(v).gm.name} took it badly.`, 'dn'); } } } };
};
