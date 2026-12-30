// Room to Grow: one page for each executive, opened from People at your office. Drawing only: the rules are in execs.js and hq.js, and U is what ui.js lends it
TABS.execs = U => {
  const { btn, usd, meter, stars, face, moodWord, hint, about, pc } = U;
  const date = w => `Year ${Math.ceil(w / 52)}, week ${(w - 1) % 52 + 1}`, served = n => { if (n < 9) return `${n || 'less than one'} week${n > 1 || !n ? 's' : ''}`.replace('less than one weeks', 'less than a week'); if (n < 52) { const m = Math.round(n / 4.35); return `${m} month${m === 1 ? '' : 's'}`; } const y = +(n / 52).toFixed(1); return `${y} year${y === 1 ? '' : 's'}`; };
  const word = (x, a) => a[Math.min(a.length - 1, Math.floor(clamp(x, 0, 99.9) / 100 * a.length))], pts = n => { const v = +Math.abs(n).toFixed(1); return `${v} point${v === 1 ? '' : 's'}`; };
  // a bar, a word for it, and what it does for you today
  const bar = (n, at, w, fx) => `<div class="xbar"><div class="lab"><span>${n}</span><b>${w}</b></div>${meter(at)}<p>${fx}</p></div>`;
  const HELP = { coo: k => `Staff cost ${(k * .2).toFixed(1)}% less.`, cfo: () => 'The bank gives you a better rate.', cmo: () => 'More guests hear about you.', cto: () => 'Rooms and amenities work harder for you.', chro: k => `Works like a People team ${(k * .1).toFixed(1)} sizes bigger, so staff cost ${(k * .2).toFixed(1)}% less.`, cre: k => `Gets ${Math.round(clamp(k * .06, 0, .6) * 100)}% of the way from the asking price to the least a seller would take.`, cio: () => 'A better one misses fewer good weeks to buy.', cdo: () => 'A better one has the doors open again sooner after bad luck.' };
  const bars = (r, x) => {
    const often = Math.min(10, Math.round((.4 + x.k * .06) * 10)), lift = (x.lead - LEADMID) * LEADLIFT, q = Math.round(quitAt(x)), up = Math.round((matchPay(x) - 1) * 100);
    return bar('Leadership', x.lead * 10, word(x.lead * 10, ['Weak', 'Shaky', 'Steady', 'Strong', 'Inspiring']), Math.abs(lift) < .25 ? 'Managers and team leads feel about the same as without them.' : `Managers and team leads feel ${pts(lift)} ${lift > 0 ? 'better' : 'worse'} at every hotel.`)
      + bar('Expertise', x.k * 10, word(x.k * 10, ['New to it', 'Learning', 'Solid', 'Expert', 'Among the best']), `Gets to their jobs about ${often} weeks in 10. ${HELP[r](x.k)}`)
      + bar('Loyalty', x.loy, word(x.loy, ['Keeps a packed bag', 'Watching the door', 'Settled', 'Loyal', 'Yours for good']), `Quits only if their mood drops under ${q} of 100. If a rival calls, about ${up}% more pay keeps them.`);
  };
  const pay = (r, x) => { const f = execPay(x.k, U.S), aim = execAim(U.S, x), d = x.pay / f - 1; return `<h3>Salary</h3><div class="step"><button data-a="expay" data-v="${r},-1" aria-label="Pay 10% less" ${canPay(U.S, r, -1) ? '' : 'disabled'}>&minus;</button><p><b>${usd(x.pay)}</b> a week</p><button data-a="expay" data-v="${r},1" aria-label="Pay 10% more" ${canPay(U.S, r, 1) ? '' : 'disabled'}>+</button></div>
    <div class="lab"><span>Mood</span><b class="${x.mood < 36 ? 'bad' : ''}">${moodWord(x.mood)}</b></div>${meter(x.mood)}<p class="soft hint">People this good earn about ${usd(about(f))}, so this is ${Math.abs(d) < .03 ? 'a fair wage' : `${pc(Math.abs(d))} ${d > 0 ? 'over' : 'under'}`}. Mood is ${Math.abs(aim - x.mood) < 4 ? 'steady' : `heading ${aim > x.mood ? 'up' : 'down'}, to ${moodWord(aim).toLowerCase()}`}. A cut hurts more than a raise pleases.</p>`; };
  // the tax job shows this person's own numbers, so you can weigh them against their pay
  const taxSays = () => {
    const j = taxJob(U.S), pt = n => (n * 100).toFixed(1); if (j.free) return 'This company pays no income tax, so there is nothing to plan.';
    const rate = `${j.on ? 'Cuts' : 'Would cut'} the income tax rate by ${pt(j.cut)} points, from ${pt(j.from)}% to ${pt(j.to)}%.`;
    return `${rate} ${!j.on ? '' : j.saved === null ? 'Your next tax bill shows what that saves.' : j.saved ? `It saved ${usd(j.saved)} last quarter, about ${usd(j.week)} a week. They are paid ${usd(j.pay)} a week.` : 'It saved nothing last quarter, because there was no tax to pay.'}`.trim();
  };
  const training = r => { const q = execTraining(U.S, r); return `<h3>Executive training</h3><p>${q.left ? `Coaching finishes in ${U.wks(q.left)}.` : q.why === 'max' ? 'Expertise is at five stars.' : q.wait ? `Another course is available in ${U.wks(q.wait)}.` : `Four weeks of coaching while they keep working. Expertise rises by up to ${q.gain.toFixed(1)} out of 10.`}</p>${q.left || q.wait || q.why === 'max' ? '' : U.priceBtn(q.cost, 'extrain', r, U.S.co.you.cash, q.why === 'board', 'Train for')}`; };
  const jobs = (r, x) => { const js = EXEC[r].jobs; return `<h3>Jobs they run<em>${jobsOn(x)} of ${Object.keys(js).length}</em></h3>${jobsLeft(x).length > 1 ? `<div class="row">${btn('Hand over every job', 'exall', r)}</div>` : ''}${Object.keys(js).map(j => `<button class="switch" role="switch" data-a="exjob" data-v="${r},${j}" aria-checked="${!!x.on[j]}"><span>${js[j][0]}<small>${r === 'cfo' && j === 'tax' ? taxSays() : js[j][1]}</small></span><b aria-hidden="true">${x.on[j] ? 'Theirs' : 'Yours'}</b><i aria-hidden="true"></i></button>`).join('')}${`<h4>Most they may spend in a year</h4><div class="seg lims" role="group" aria-label="Yearly limit for ${x.name}">${LIMSHOW.map(i => `<button data-a="exlim" data-v="${r},${i}" aria-pressed="${i === x.lim}">${LIM[i].n}</button>`).join('')}</div>${hint(`${usd(execSpent(U.S, x))} spent this year.${r === 'cfo' ? ' Paying down debt does not count.' : ''}${benHeld(U.S, x) ? ` Staff benefits take ${usd(benHeld(U.S, x))} more.` : ''}${execLeft(U.S, x) < LIM[x.lim].y * .05 ? ' That is about the limit, so work that costs money waits or comes to you.' : ''} One thing over ${usd(soloMax(U.S, x))} always comes to you first.`)}`}`; };
  // what the investment chief is waiting for. Without this a quiet year looks broken (#724)
  const waits = () => {
    const w = cioWaits(U.S), held = `Of ${usd(Math.max(0, U.S.co.you.cash))} in the account, ${usd(w.keep)} stays in reserve${w.due > 0 ? ` and ${usd(w.due)} is for taxes and debts due within a year` : ''}.`;
    const [head, say] = { off: ['No jobs yet', 'Hand over a job below and they start looking.'], crisis: ['Not investing now', 'They wait until the loans are paid on time and the account is out of the red.'], cash: [`Waiting for ${usd(w.short)} more spare cash`, `${held} They start buying with ${usd(w.need)} left over.`], limit: ['Yearly limit used up', 'They buy again when the year turns, or when you raise the limit below.'], '': [`${usd(w.free)} to invest`, `${held} They buy a little at a time, when a price looks good.`] }[w.k];
    return `<h3>Investing now</h3><p><b>${head}.</b> ${say}</p>${w.k === 'cash' || !w.k ? hint('Whole companies and rivals need far more, because that money is hard to get back.') : ''}`;
  };
  // shares given outright from treasury stock
  const pct2 = v => `${+(v * 100).toFixed(2)}%`;
  const awards = (r, x) => {
    const s = U.S, g = x.gift; if (!s.pub.on || !g && !(s.tre.n > 0)) return ''; const ps = AWARD.map((a, i) => awardPlan(s, r, i));
    return `<h3>Share award</h3>${g ? `<div class="lab"><span>${usd(g.n * sharePrice(s))} in shares</span><b>Theirs in ${U.wks(Math.max(1, AWARDW - (s.week - g.w)))}</b></div>${meter((s.week - g.w) / AWARDW * 100)}${hint('If they leave before then, the shares stay with the company.')}` : U.item('Give them shares from your treasury stock', ps[0].why === 'few' ? 'You do not have enough treasury stock left.' : 'Their mood lifts now, and they have to stay a year to get them.', btn('See awards', 'exaward', r, !!ps[0].why))}`;
  };
  return {
    html: r => {
      const s = U.S, x = s.hq.exec[r], e = EXEC[r], opt = U.optHtml(r, x);
      return `<button class="back" data-a="exshow" data-v="">Executives</button><div class="xdoor"><div class="xface">${face(x, 132)}</div><div class="xname"><b>${x.name}</b><span>${e.n}</span></div><p>${stars(x.k)}<span>Joined ${date(x.since).toLowerCase()}.</span><span>With you for ${served(s.week - x.since)}.</span></p></div>
        <div class="xbars">${bars(r, x)}</div>${pay(r, x)}${training(r)}${U.S.pub.on ? `<div class="lab"><span>Target yearly bonus</span><b>${usd(execBonusTarget(x))}</b></div><p class="soft hint">Paid when the company's profit and share-price targets are met, subject to cash. The CHRO reviews bonus payroll when hired. Last bonus: ${usd(x.yearBonus || 0)}.</p>` : ''}${r === 'cio' ? waits() : ''}${jobs(r, x)}
        <h3>Stock options</h3>${opt.replace('<h4>Stock options</h4>', '') || hint('At hiring, you can offer options even while private. They can only exercise options after an IPO.')}
        ${awards(r, x)}
        <h3>Lately</h3>${x.log.length ? x.log.map(l => `<p class="say"><span class="soft">Week ${l.w}.</span> ${l.t.replace(/^./, c => c.toUpperCase())}${l.c ? `, ${usd(l.c)}` : ''}.</p>`).join('') : hint('Nothing done yet. Give them a week or two.')}
        <div class="row">${btn('Let go', 'exoff', r)}</div>`;
    },
    act: { extrain: r => { if (trainExec(U.S, r)) U.sfx.up(); }, exaward: r => { const s = U.S, x = s.hq.exec[r]; if (!x || x.gift) return; const ps = AWARD.map((a, i) => awardPlan(s, r, i)), ok = AWARD.map((a, i) => i).filter(i => !ps[i].why); if (!ok.length) return;
      U.ask(`Shares for ${x.name}`, `They get the shares after a year. You own ${pct2(s.pub.own)} now.${ok.some(i => ps[i].own >= .5 && ps[i].after < .5) ? ' Under half, the board has the last word.' : ''}<span class="opts">${ok.map(i => `<span><b>${AWARD[i].n}</b> ${usd(ps[i].worth)} in shares. Mood up ${ps[i].mood}. You would own ${pct2(ps[i].after)}.</span>`).join('')}</span>`, [...ok.map(i => [`${AWARD[i].n} award`, 'exawardok', `${r},${i}`]), ['Not now', 'x', '']]); },
      exawardok: v => { U.free(); U.S.fresh = []; const [r, i] = v.split(','); if (award(U.S, r, +i)) U.sfx.up(); }, expay: v => { const [r, d] = v.split(','); if (payStep(U.S, r, +d)) (+d > 0 ? U.sfx.up : U.sfx.down)(); } } };
};
