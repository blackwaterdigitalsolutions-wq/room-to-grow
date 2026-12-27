// Room to Grow: the investment house. Any amount of shares, and every buyout on one list with one offer sheet. Drawing only: the rules are in house.js, engine.js and firms.js, and U is what ui.js lends it
TABS.house = U => {
  const { $, usd, pc, wks, btn, face, sfx, seg, item, hint, empty, figs } = U; let side = 'sell', part = { sell: 10, buy: 5 }, pick = '', bid = {};
  const line = (l, v, c = '') => `<dt${c ? ` class="${c}"` : ''}>${l}</dt><dd${c ? ` class="${c}"` : ''}>${v}</dd>`, pct1 = x => `${+(x * 100).toFixed(1)}%`;
  // ---------- shares ----------
  const top = s => Math.max(1, Math.floor((side === 'sell' ? sellMost(s) : backMost(s)) * 100 + 1e-6)), at = s => clamp(part[side], 1, top(s));
  const sums = s => {
    const f = at(s) / 100; if (side === 'sell') { const p = saleOfShares(s, f); return line('Investors pay', usd(p.gross)) + line('The house keeps', '-' + usd(p.fee)) + line('The company gets', usd(p.get), 'tot') + line('You would own', `${pct1(p.own)}, now ${pct1(s.pub.own)}`) + line('Next sale or buyback', `in ${wks(p.wait)}`); }
    const p = buyOfShares(s, f); return line('Shares cost', usd(p.price)) + line('The house keeps', usd(p.fee)) + line('The company pays', usd(p.cost), 'tot') + line('You would own', `${pct1(p.own)}, now ${pct1(s.pub.own)}`) + line('Next sale or buyback', `in ${wks(p.wait)}`);
  };
  const SELL = s => ({ soon: `You can sell or buy back again in ${wks(s.pub.cool)}.`, board: 'The board votes on new shares.' }), BACK = s => ({ soon: SELL(s).soon, all: 'You own every share.', cash: 'Not enough company cash.', board: `The board has to approve anything over ${usd(bigDeal(s))}.` });
  const whyNow = s => side === 'sell' ? sellWhy(s, at(s) / 100) : backShareWhy(s, at(s) / 100), says = s => (side === 'sell' ? SELL : BACK)(s)[whyNow(s)] || (side === 'sell' && s.pub.own >= .5 && s.pub.own * (1 - at(s) / 100) < .5 ? 'This takes you under half. Then the board has the last word.' : '');
  const label = s => side === 'sell' ? `Sell ${at(s)}% for ${usd(saleOfShares(s, at(s) / 100).get)}` : `Buy back ${at(s)}% for ${usd(buyOfShares(s, at(s) / 100).cost)}`;
  const shares = s => { const w = whyNow(s); return `<h3>Shares</h3>${seg('hside', ['Sell new shares', 'Buy back'], side, ['sell', 'buy'])}${w === 'all' ? empty(BACK(s).all) : `<div class="lab"><label for="hpart">${side === 'sell' ? 'New shares, as a part of the company' : 'Part of the company to buy'}</label><b id="hpartlab">${at(s)}%</b></div><input type="range" id="hpart" min="1" max="${top(s)}" step="1" value="${at(s)}"><dl class="paysum" id="hsum">${sums(s)}</dl><p class="soft" id="hsay">${says(s)}</p>${w === 'board' ? btn('Go to the board', 'toboard') : ''}${btn(label(s), 'hgo', '', !!w, 'go full')}${hint(side === 'sell' ? 'The more you sell at once, the less each share brings.' : 'The more you buy at once, the more each share costs.')}`}`; };
  // ---------- buyouts ----------
  const pctOf = o => bid[o] || Math.round(OFFER0 * 100);
  const rivSum = (s, o) => { const g = group(s, o), p = takePlan(s, o, pctOf(o) / 100), full = Math.round(g.eq * pctOf(o) / 100), h = heldPct(s, o); return line(`Full price, ${pctOf(o)}% of net worth`, usd(full)) + line(h > .0005 ? `Less your ${pct1(h)} of the shares` : 'Shares you own', h > .0005 ? '-' + usd(full - p.price) : 'none') + line('You pay', usd(p.price), 'tot') + line('Bank loan', usd(p.loan)) + line('Company cash', usd(p.cash)) + line('Debt you take on', usd(p.debt)); };
  const offerLabel = (s, o) => { const p = takePlan(s, o, pctOf(o) / 100); return s.co[o].cool ? `No talks for ${wks(s.co[o].cool)}` : p.cash > s.co.you.cash ? `Short ${usd(p.cash - s.co.you.cash)} in company cash` : 'Make the offer'; };
  const offerBlocked = (s, o) => !!s.co[o].cool || takePlan(s, o, pctOf(o) / 100).cash > s.co.you.cash;
  const sheet = s => {
    const [k, id] = pick.split(','), back = `<div class="row">${btn('Back to the list', 'hpick', '')}</div>`;
    if (k === 'firm') { const F = OUTFIT[id]; if (!F || firmOf(s, id)) { pick = ''; return list(s); } const q = newFirm(s, id), P = F.pol[q.pol], x = firmPrice(s, id), short = s.co.you.cash < x; return `${back}<h3>${F.n}</h3><p>${F.d} It earns about ${usd(firmEarn(s, id, q.pol))} a week. ${F.fx(P.x, P)}.</p><dl class="paysum">${line('Full price', usd(x)) + line('Shares you own', 'none') + line('You pay', usd(x), 'tot') + line('Company cash', usd(s.co.you.cash))}</dl>${short ? `<p class="soft">You are ${usd(x - s.co.you.cash)} short.</p>` : U.bigWarn(x)}${btn(`Buy it for ${usd(x)}`, 'hfirm', id, short || !buyOk(s, x), 'go full')}`; }
    const c = s.co[id]; if (!c || c.gone) { pick = ''; return list(s); } const p = takePlan(s, id, pctOf(id) / 100), n = mine(s, id).length, cities = [...new Set(mine(s, id).map(cityOf))].map(i => CITY[i].n);
    return `${back}<div class="who">${face({ ...CEO[id], c: U.OWN[id] }, 56)}<p><b>${CO[id]}</b><br><span class="soft">${CEO[id].name}. ${n} hotel${n === 1 ? '' : 's'} in ${cities.length > 2 ? `${cities.length} cities` : cities.join(' and ')}.</span></p></div><p class="soft">${WAYS[id].d}</p><div class="lab"><label for="hbid">Your offer</label><b id="hbidlab">${pctOf(id)}% of net worth</b></div><input type="range" id="hbid" min="90" max="160" value="${pctOf(id)}"><dl class="paysum" id="hbidsum">${rivSum(s, id)}</dl>${U.tkLaw(id)}${U.bigWarn(p.price)}${btn(offerLabel(s, id), 'hbidgo', id, offerBlocked(s, id), 'go full')}${c.cool ? '' : hint(`Bid too low and their board will not talk for 13 weeks.${heldPct(s, id) < .25 ? ' Own a quarter of their shares and they settle for less.' : ''}`)}${U.reply()}`;
  };
  const list = s => { const a = buyouts(s); return `<h3 class="first">Buyouts</h3><p class="soft">Rivals and companies you could own whole. Shares you already hold come off the price.</p>${a.length ? a.map(x => `<div class="item">${x.k === 'riv' ? face({ ...CEO[x.id], c: U.OWN[x.id] }, 44) : ''}<p><b>${x.n}</b><br><span class="soft">${x.k === 'riv' ? `${x.hotels} hotel${x.hotels === 1 ? '' : 's'}. About ${usd(x.full)}${x.have > .0005 ? `, less your ${pct1(x.have)}: ${usd(x.pay)}` : ''}.${x.cool ? ` No talks for ${wks(x.cool)}.` : ''}` : `${OUTFIT[x.id].d} ${usd(x.full)}.`}</span></p>${btn('See the offer', 'hpick', `${x.k},${x.id}`)}</div>`).join('') : empty('There is nothing left to buy.')}`; };
  const esc = x => String(x).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
  const trust = s => {
    const held = trustHotels(s), heading = U.sec('money', 'Property trust', held.length ? usd(trustValue(s)) : '');
    if (!trustOpen(s)) return heading + '<p class="soft">Opens in year three with four hotels and $8M in company worth.</p>';
    const offers = mine(s).filter(h => !h.trustLease);
    return heading + `<p>Sell the buildings, keep running the hotels. Your company keeps ${pc(REIT.share)} of the trust. Rent is due every week, even when rooms are empty. The sale is permanent.</p>` +
      (held.length ? figs([['Trust stake', usd(trustValue(s))], ['Weekly dividend', usd(trustDividend(s))], ['Weekly rent on your hotels', usd(mine(s).reduce((a, h) => a + trustRent(h), 0))]]) + held.map(h => item(esc(h.name), `${h.o === 'you' ? 'You run it' : 'Another operator runs it'}. ${usd(trustRent(h))} rent a week.`, '')).join('') : '') +
      U.sec('street', 'Buildings you can add') + (offers.map(h => {
        const why = trustWhy(s, h), q = trustPlan(s, h);
        return item(esc(h.name), why || `${usd(q.cash)} cash now, ${usd(q.cost)} net cost a week.`, btn('See terms', 'reitask', h.id, !!why));
      }).join('') || empty('No buildings left to add.'));
  };
  return {
    trust, shares, buyouts: () => pick ? sheet(U.S) : list(U.S), open: k => { pick = k; }, at: () => pick,
    // the sliders write only the lines that change, so your finger keeps its place
    input: (i, v) => { const s = U.S; if (i === 'hpart') { part[side] = +v; $('hpartlab').textContent = `${at(s)}%`; $('hsum').innerHTML = sums(s); $('hsay').textContent = says(s); const b = document.querySelector('[data-a=hgo]'); if (b) { b.textContent = label(s); b.disabled = !!whyNow(s); } } if (i === 'hbid') { const o = pick.split(',')[1]; bid[o] = +v; $('hbidlab').textContent = `${v}% of net worth`; $('hbidsum').innerHTML = rivSum(s, o); const b = document.querySelector('[data-a=hbidgo]'); if (b) { b.textContent = offerLabel(s, o); b.disabled = offerBlocked(s, o); } } },
    act: {
      reitask: id => { const s = U.S, h = s.hotels.find(x => x.id === +id); if (trustWhy(s, h)) return; const q = trustPlan(s, h); U.ask('Transfer the building?', `<strong>${esc(h.name)}</strong><br>Building value: ${usd(q.building)}<br>Retained stake: ${usd(q.stake)}<br>Fee: ${usd(q.fee)}<br>Bank repaid: ${usd(q.bank)}<br><b>Cash you receive: ${usd(q.cash)}</b><br>Rent each week: ${usd(q.rent)}<br>Dividend each week: ${usd(q.dividend)}<br><b>Net weekly cost: ${usd(q.cost)}</b><br>The hotel stays open. The building is no longer yours to sell or pledge. This cannot be undone.`, [['Keep it', 'x', ''], ['Transfer building', 'reitgo', id]]); },
      reitgo: id => { U.free(); if (trustTransfer(U.S, +id)) sfx.deal(); },
      hside: k => { side = k; }, hgo: () => { const s = U.S, f = at(s) / 100; if (side === 'sell' ? sellShares(s, f) : buyShares(s, f)) sfx.deal(); }, hpick: k => { pick = k; U.note(''); },
      hfirm: k => { if (buyFirm(U.S, k)) { pick = ''; sfx.deal(); U.goals(); } }, hbidgo: o => { const r = takeover(U.S, o, pctOf(o) / 100); U.ok(r); if (U.S.co[o].gone !== 'bought') return; pick = ''; U.bought(o); U.goals(); },
    } };
};
