// Room to Grow: the hotel academy, on People at your office. Drawing only: the rules are in aca.js, and U is what ui.js lends it
TABS.aca = U => {
  const { usd, wks, btn, face, stars, meter, sfx, empty, item } = U; let on = '', pick = '';
  // department heads are marked out of 5, everybody else out of 10, and stars are drawn out of 10
  const start = (p, c) => U.starWord(nextSkill(p, c) * (c === 'head' ? 2 : 1));
  const first = n => n.split(' ')[0], at = x => x.h ? x.r ? `${POST[x.r].n} at ${x.h.name}` : `Runs ${x.h.name}` : ROLE[x.r] ? `Head of ${ROLE[x.r].n.toLowerCase()}` : '';
  const LADDER = '<svg class="rungs" viewBox="0 0 340 74" aria-hidden="true"><path d="M8 66h72V52h84V38h84V24h84" fill="none" stroke="#2f7f86" stroke-width="6" stroke-linejoin="round"/>' + [[44, 60], [122, 46], [206, 32], [290, 18]].map(([x, y], i) => `<g transform="translate(${x} ${y})"><circle cy="-16" r="6" fill="${['#c98a4e', '#e0b084', '#a8673c', '#8a5638'][i]}"/><path d="M-8 0v-4q0-6 8-6t8 6v4z" fill="${['#e2604a', '#2a55a5', '#7b3560', '#26343a'][i]}"/></g>`).join('') + '<path d="M318 24V4l14 5-14 5" fill="#ffd34d" stroke="#8a6a1f" stroke-width="2"/></svg>';
  // one course: what it takes, who could go, and the way to send them
  const course = (s, c) => {
    const A = ACA[c], why = acaWhy(s, c), f = c === 'lead' ? null : acaFit(s, c), open = on === c, sub = `${A.w} weeks, ${usd(A.c)}.`, who = c === 'lead' ? 'Somebody from housekeeping, ready any week.' : f.length ? `${f.length} could go.` : `Nobody is ready. They need ${U.starWord(A.min * (c === 'exec' ? 2 : 1))}${c === 'exec' ? '' : ` and ${wks(TENURE)} in the job`}.`;
    const wait = why === 'full' ? 'Every place is taken.' : why === 'cash' ? 'Not enough cash.' : '';
    return `<div class="rung"><div class="item"><p><b>${A.n}</b><br><span class="soft">${A.d} ${sub} ${who}</span></p>${c === 'lead' ? btn('Send', 'acago', c, !!why) : `<button data-a="acaopen" data-v="${c}" aria-expanded="${open}" ${f.length ? '' : 'disabled'}>${open ? 'Close' : 'Choose'}</button>`}</div>${wait ? `<p class="soft hint">${wait}</p>` : ''}${open && f.length ? f.slice(0, 6).map(x => `<div class="item">${face(x.p)}<p><b>${x.p.name}</b>${stars(x.p.k * (c === 'exec' ? 2 : 1))}<span class="soft">${at(x)}. Would start with ${start(x.p, c)}.</span></p>${btn('Send', 'acago', `${c},${x.h ? x.h.id : ''},${x.r || ''}`, !!why)}</div>`).join('') : ''}</div>`;
  };
  const student = (s, x) => { const p = acaWho(s, x) || x, A = ACA[x.c], h = x.h && s.hotels.find(h => h.id === x.h); return `<div class="stud">${face(p, 48)}<div><b>${x.name}</b><span class="soft">Learning to be ${x.c === 'exec' ? 'an executive' : `a ${A.n.toLowerCase()}`}${x.c === 'lead' ? ', from housekeeping' : `. ${at({ h, r: x.r })}`}.</span>${meter((A.w - x.w) / A.w * 100)}<span class="soft">${wks(x.w)} left</span></div></div>`; };
  // where somebody who has finished can go. Each choice is one button
  const places = (s, g) => {
    if (g.c === 'lead') return mine(s).flatMap(h => Object.keys(POST).filter(r => canPost(h, r)).map(r => [`${POST[r].n}, ${h.name}`, `lead,${g.i},${h.id},${r}`]));
    if (g.c === 'gm') return openDesks(s).map(h => [h.name, `gm,${g.h.id},${g.r},${h.id}`]);
    if (g.c === 'head') return Object.keys(ROLE).map(r => [s.team[r] ? `${ROLE[r].n}, replacing ${s.team[r].name}` : ROLE[r].n, `head,${g.h.id},${r}`]);
    const q = acaSeat(s, g.r); return q.ok ? [[q.old ? `${EXEC[q.e].n}, replacing ${q.old.name}` : EXEC[q.e].n, `exec,${g.r}`]] : [];
  };
  const NONE = { lead: 'Every post is filled. They will wait.', gm: 'Every hotel has a manager. They will wait.', exec: 'No executive seat is free. They will wait.' };
  const grad = (s, g) => { const key = `${g.c}${g.p.name}`, open = pick === key, a = places(s, g); return `<div class="rung done"><div class="item">${face(g.p)}<p><b>${g.p.name}</b><br><span class="soft">Ready to be ${g.c === 'exec' ? 'an executive' : `a ${ACA[g.c].n.toLowerCase()}`}. ${g.c === 'lead' ? `Starts with ${U.starWord(FLOORK)}` : `${at(g)} until then. Would start with ${start(g.p, g.c)}`}.</span></p><button data-a="acapick" data-v="${key}" aria-expanded="${open}">${open ? 'Close' : 'Move up'}</button></div>${open ? a.length ? `<div class="row">${a.slice(0, 9).map(([n, v]) => btn(n, 'acaup', v)).join('')}</div>` : `<p class="soft hint">${NONE[g.c]}</p>` : ''}</div>`; };
  return {
    html: () => {
      const s = U.S, a = s.aca; if (!s.hq.lv) return ''; const h3 = x => `<h3>Hotel academy${x ? `<em>${x}</em>` : ''}</h3>`;
      if (!acaCan(s)) return `${h3('')}${empty(a.on || a.list.length ? 'The school is closed until the People team is back. Everyone keeps their place.' : 'Start the People team, above, to open a school for your own people.')}`;
      const pitch = `Your own people learn the next job up, and keep working while they study. It is slower than hiring. But they ask for ${Math.round((1 - HOMEPAY) * 100)}% less pay for good, mind it less, and rivals cannot tempt them.`;
      if (!a.on) return `${h3('')}${LADDER}<p>${pitch}</p>${item('Open the academy', `${acaPlaces(s)} places at a time, more with a bigger People team. ${usd(ACARUN * priceNow)} a week to run, and a fee for each course.`, U.moneyBtn(usd(ACAOPEN * priceNow), 'acastart', '', s.co.you.cash < ACAOPEN * priceNow, 'price', ACAOPEN * priceNow))}`;
      const done = acaDone(s), n = homeAll(s);
      return `${h3(`${a.list.length} of ${acaPlaces(s)} places taken`)}${LADDER}<p class="soft">${pitch}${n ? ` <b>${n} home-grown ${n === 1 ? 'person works' : 'people work'} for you.</b>` : ''}</p>${done.length ? `<h4>Ready to move up</h4>${done.map(g => grad(s, g)).join('')}` : ''}${a.list.length ? `<h4>In class</h4>${a.list.map(x => student(s, x)).join('')}` : ''}<h4>Courses</h4>${Object.keys(ACA).map(c => course(s, c)).join('')}<div class="row">${btn('Close the academy', 'acashut')}</div>`;
    },
    act: {
      acastart: () => { if (openAca(U.S)) sfx.deal(); }, acashut: () => { if (U.S.aca.list.length && pick !== 'shut') { pick = 'shut'; U.toast('Everyone in class would lose their place. Press again to close it.'); return; } pick = ''; if (shutAca(U.S)) sfx.down(); },
      acaopen: c => { on = on === c ? '' : c; }, acapick: k => { pick = pick === k ? '' : k; },
      acago: v => { const [c, id, r] = v.split(','); if (enroll(U.S, c, id, r)) { on = ''; sfx.up(); } },
      acaup: v => { const [c, a, b, d] = v.split(','), s = U.S, by = id => s.hotels.find(h => h.id === +id), ok = c === 'lead' ? acaLead(s, +a, by(b), d) : c === 'gm' ? acaGm(s, by(a), b, by(d)) : c === 'head' ? acaHead(s, by(a), b) : acaExec(s, a); if (ok) { pick = ''; sfx.win(); U.goals(); } },
    } };
};
