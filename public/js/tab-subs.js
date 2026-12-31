// Room to Grow: the page of a listed company you run that is not a hotel group, and of one folded into yours (#817). Drawing only: the rules are in subs.js, and U is what ui.js lends it
TABS.subs = U => {
  const { $, usd, btn, figs, hint, sfx, sec } = U, at = { pay: 0, put: 0 }; let on = ''; // where the two sliders are, and for which page
  const pct1 = x => `${+(x * 100).toFixed(1)}%`, line = (l, v, c = '') => `<dt${c ? ` class="${c}"` : ''}>${l}</dt><dd${c ? ` class="${c}"` : ''}>${v}</dd>`;
  const seg = (l, a, y, os, now) => `<div class="seg" role="group" aria-label="${l}">${os.map((t, i) => `<button data-a="${a}" data-v="${y},${i}" aria-pressed="${i === now}">${t}</button>`).join('')}</div>`;
  const slide = (id, l, v) => `<label class="soft" for="${id}">${l}</label><input type="range" id="${id}" min="0" max="100" step="1" value="${v}">`;
  // ---------- cash out ----------
  const payX = (s, y) => Math.floor(bankOf_(s, y) * at.pay / 100), bankOf_ = (s, y) => subOf(s, y).cash, payP = (s, y) => at.pay ? subPayPlan(s, y, payX(s, y)) : null;
  const paySlip = (s, y) => { const p = payP(s, y), c = heldBy(s, y, 'co'), m = heldBy(s, y, 'me'); if (!p) return line('It has in the bank', usd(bankOf_(s, y))); return (c ? line(`The company, for its ${pct1(c)}`, usd(p.co)) : '') + (m ? line(`You, for your ${pct1(m)}, after ${usd(p.tax)} tax`, usd(p.me)) : '') + (p.rest >= 1 ? line('Other shareholders', usd(p.rest)) : '') + line('Its shares fall by', pct1(p.drop)); };
  const payLabel = (s, y) => { const p = payP(s, y); return p ? `Pay out ${usd(p.all)}` : 'Choose an amount'; };
  // ---------- cash in ----------
  const putMost = (s, y, who) => Math.max(0, Math.min(subRoom(s, y), purse_(s, who).cash)), putX = (s, y, who) => Math.floor(putMost(s, y, who) * at.put / 100), putP = (s, y, who) => at.put ? subPutPlan(s, y, who, putX(s, y, who)) : null;
  const putSlip = (s, y, who) => {
    const p = putP(s, y, who); if (!p) return line(who === 'co' ? 'Company cash' : 'Your cash', usd(Math.max(0, purse_(s, who).cash))) + line('It can use now', usd(subRoom(s, y)));
    return (p.own ? '' : line('You and the company would own', `${pct1(p.to)}, now ${pct1(p.from)}`)) + line('Worth it adds in a year', usd(p.adds), p.adds < p.x ? 'bad' : '') + line('Profit it adds', `${usd(p.profit)} a year`);
  };
  const putLabel = (s, y, who) => { const p = putP(s, y, who); return p ? `Put in ${usd(p.x)}` : 'Choose an amount'; };
  const putSay = (s, y, who) => { const p = putP(s, y, who); return p && p.why === 'board' ? U.bigWarn(Infinity) : p && p.why === 'small' ? '<p class="soft">That is too little to make a difference.</p>' : ''; };
  const putBox = (s, y, who) => putMost(s, y, who) < SUBS.small ? `<p class="soft">${subRoom(s, y) < SUBS.small ? 'It has all the money it can put to work for now.' : `There is no ${who === 'co' ? 'company ' : ''}cash to put in.`}</p>` : `${slide('subput', who === 'co' ? 'Company money' : 'Your own money', at.put)}<dl class="rdt" id="subputslip">${putSlip(s, y, who)}</dl><div id="subputsay">${putSay(s, y, who)}</div>${btn(putLabel(s, y, who), 'subputgo', `${y},${who}`, !(putP(s, y, who) && !putP(s, y, who).why))}`;
  const working = (s, y) => { const b = subOf(s, y); return b.left ? hint(`${usd(b.left)} is still being put to work.`) : ''; };
  // ---------- folding it in ----------
  const foldSlip = (s, y) => { const p = subFoldPlan(s, y); return `<dl class="rdt">${p.others ? line(`Other shareholders' ${pct1(p.rest)}, 8% over the price`, usd(p.others)) : ''}${p.yours ? line(`Your own ${pct1(p.me)}, at today's price`, usd(p.yours)) : ''}${line('Its cash joins the company', `-${usd(p.cash)}`)}${line(p.need < 0 ? 'The company gets' : 'The company pays', usd(Math.abs(p.need)), 'tot')}${line('Company cash after', usd(p.after))}${line('Its profit, paid in every week', usd(p.week))}</dl>`; };
  const fold = (s, y) => { const p = subFoldPlan(s, y), w = mergeWhy(s, y); return `<h4>Fold it into your company</h4><p>It leaves the exchange and becomes a division.${p.yours ? ` You are paid ${usd(p.yours - p.tax)} for your own shares, after tax.` : ''}${p.debt ? ` It keeps its ${usd(p.debt)} of debt and pays it from its own profit.` : ''}</p>${foldSlip(s, y)}${w === 'cash' ? `<p class="bad">The company is ${usd(p.need - s.co.you.cash)} short in cash.</p>` : U.bigWarn(p.price)}${btn('Review the deal', 'rrest', y, !!w)}`; };
  const page = (s, y, who) => {
    const k = `${y},${who}`; if (on !== k) { on = k; at.pay = at.put = 0; } const b = subOf(s, y), L = LISTED[y];
    return `${sec('house', 'You run it', `${pct1(stakeOf(s, y))} yours`)}${figs([['Your part is worth', usd(capOf(s, y) * stakeOf(s, y))], ['Profit a year', usd(subProfit(s, y))], ['In its bank', usd(b.cash)]])}${L ? `<p>${L.d}. It pays out ${pct1(divOf(s, y))} a year instead of ${pct1(STOCK[y].d)}.</p>` : ''}
      <h4>Cash it keeps</h4>${seg('Cash it keeps, as a part of what it is worth', 'subkeep', y, SUBS.keep.map(x => x ? pct1(x) : 'None'), b.keep)}<p class="soft">${b.keep ? `Its managers aim for ${usd(subTarget(s, y))} in the bank.` : 'Its managers keep nothing back.'}</p>
      <h4>Anything over that</h4>${seg('Anything over that', 'subout', y, ['Grows the business', 'Paid out each quarter'], b.out)}
      <h4>Take cash out</h4>${b.cash >= 1 ? `${slide('subpay', 'Everyone who holds shares gets their part', at.pay)}<dl class="rdt" id="subpayslip">${paySlip(s, y)}</dl>${btn(payLabel(s, y), 'subpaygo', y, !payP(s, y))}` : '<p class="soft">There is nothing in the bank.</p>'}
      <h4>Put cash in</h4><p class="soft">It buys new shares at today's price, and is put to work over a year. A recession can lose some of it.</p>${putBox(s, y, who)}${working(s, y)}${fold(s, y)}`;
  };
  // ---------- a division ----------
  const division = (s, y) => {
    if (on !== y + ',co') { on = y + ',co'; at.pay = at.put = 0; } const L = LISTED[y], debt = debtFor(s, y);
    return `${sec('house', 'A division of your company')}${figs([['Worth', usd(capOf(s, y))], ['Pays in each week', usd(ownEarn(s, y))], ['Profit a year', usd(subProfit(s, y))]])}${L ? `<p>${L.d}.</p>` : ''}${debt ? `<p class="soft">It still owes ${usd(debt)}, which it pays from its own profit.</p>` : ''}
      <h4>Put cash in</h4><p class="soft">Company money, put to work over a year. A recession can lose some of it.</p>${putBox(s, y, 'co')}${working(s, y)}
      <h4>Let some of it go</h4>${SUBS.list.map(x => { const p = subListPlan(s, y, x); return U.item(`Sell ${pct1(x)} on the exchange`, `The company gets ${usd(p.get)}, keeps ${pct1(p.keep)} and still runs it.`, btn('Review', 'sublist', `${y},${x}`)); }).join('')}${U.item('Sell all of it', `The company gets ${usd(ownWorth(s, y))}, 5% under the price.`, btn('Review', 'rsell', y))}`;
  };
  // the companies you run, above the exchange. A division is not listed any more, so this is where it is found
  const rows = (s, logo) => {
    const ys = Object.keys(STOCK).filter(y => subOn(s, y)); if (!ys.length) return '';
    return `${sec('house', 'Companies you run', String(ys.length))}<div class="stks">${ys.map(y => { const d = isDiv(s, y); return `<button class="card stk" data-a="stk" data-v="${y}">${logo(y)}<span class="nm"><b>${nameOf(y)}</b><span class="held">${d ? 'A division of your company' : `${pct1(stakeOf(s, y))} yours`}</span><span class="soft">${d ? `Pays in ${usd(ownEarn(s, y))} a week` : `${usd(subOf(s, y).cash)} in its bank`}</span></span><span class="r"><b>${usd(capOf(s, y) * (d ? 1 : stakeOf(s, y)))}</b></span></button>`; }).join('')}</div>`;
  };
  const set = (id, h) => { const e = $(id); if (e) e.innerHTML = h; }, live_ = (a, l, off) => { const b = document.querySelector(`[data-a=${a}]`); if (b) { b.textContent = l; b.disabled = off; } };
  return {
    page, division, rows,
    // the sliders write only the lines that change, so your finger keeps its place
    input: (id, v) => {
      const s = U.S, [y, who] = on.split(',');
      if (id === 'subpay') { at.pay = +v; set('subpayslip', paySlip(s, y)); live_('subpaygo', payLabel(s, y), !payP(s, y)); $(id).setAttribute('aria-valuetext', payLabel(s, y)); }
      if (id === 'subput') { at.put = +v; const p = putP(s, y, who); set('subputslip', putSlip(s, y, who)); set('subputsay', putSay(s, y, who)); live_('subputgo', putLabel(s, y, who), !p || !!p.why); $(id).setAttribute('aria-valuetext', putLabel(s, y, who)); }
    },
    sure: (s, y) => { const p = subFoldPlan(s, y); U.ask(`Fold ${nameOf(y)} into your company?`, `The company ${p.need < 0 ? `gets ${usd(-p.need)}` : `pays ${usd(p.need)}`}, which leaves it ${usd(p.after)}.${p.yours ? ` ${usd(p.yours - p.tax)} of that is yours, for your own shares.` : ''} The listing closes.`, [['Fold it in', 'rrestok', y], ['Not now', 'x', '']]); },
    act: {
      subkeep: v => { const [y, i] = v.split(','); subKeep(U.S, y, +i); }, subout: v => { const [y, i] = v.split(','); subOut(U.S, y, +i); },
      subpaygo: y => { if (subPay(U.S, y, payX(U.S, y))) { at.pay = 0; sfx.deal(); U.goals(); } },
      subputgo: v => { const [y, who] = v.split(','), p = putP(U.S, y, who); if (!p || p.why) return; U.ask(`Put ${usd(p.x)} into ${nameOf(y)}?`, `It comes from ${who === 'co' ? 'company cash' : 'your own cash'}, which leaves ${usd(purse_(U.S, who).cash - p.x)}.`, [['Put it in', 'subputok', v], ['Not now', 'x', '']]); },
      subputok: v => { const [y, who] = v.split(','); U.free(); if (subPut(U.S, y, who, putX(U.S, y, who))) { at.put = 0; sfx.deal(); U.goals(); } },
      sublist: v => { const [y, x] = v.split(','), p = subListPlan(U.S, y, +x); if (p) U.ask(`Sell ${pct1(p.part)} of ${nameOf(y)}?`, `The company gets ${usd(p.get)}, 5% under the price. It keeps shares worth ${usd(p.worth)}. Any gain counts in the quarter's tax.`, [['Keep it all', 'x', ''], ['Sell that part', 'sublistok', v]]); },
      sublistok: v => { const [y, x] = v.split(','); U.free(); if (subList(U.S, y, +x)) sfx.deal(); },
    } };
};
