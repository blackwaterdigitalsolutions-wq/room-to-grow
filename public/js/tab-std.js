// Room to Grow: the company menu, opened from Your hotels, and the product cards for signatures. Drawing only: the rules are in std.js, the design page is tab-sigs.js, and U is what ui.js lends it
TABS.std = U => {
  const { usd, btn, about, sfx, star } = U; let on = false, all = '';
  const esc = t => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`), n_ = (n, a, b = a + 's') => `${n} ${n === 1 ? a : b}`, range = a => { const lo = Math.min(...a), hi = Math.max(...a); return lo === hi ? `$${lo}` : `$${lo} to $${hi}`; };
  const STEP = ['Free', 'Low', 'Middle', 'High'], pct = v => `${v > 0 ? '+' : ''}${v}%`, NAME = { rate: 'Room rate', surge: 'During events', deal: 'What each group pays' }, nameOf = k => NAME[k] || EXTRA[k].n;
  // what a hotel does itself, for the list of exceptions
  const does = (h, k) => { const v = stdRead(h, k); return k === 'rate' ? v === 'mgr' ? `$${h.rate}, set by ${h.gm ? h.gm.name.split(' ')[0] : 'the agency'}` : `$${v}` : k === 'surge' ? v ? `adds ${v}%` : 'same rate' : k === 'deal' ? v === '0,0,0' ? 'one price for all' : 'its own prices' : v < 0 ? 'not on the list' : v ? `$${extraPrice(h, k, v)}` : 'free'; };
  const who = (k, x) => {
    if (x.v === undefined) return ''; const few = all === k ? x.off : x.off.slice(0, 4), says = [x.on.length ? `${n_(x.on.length, 'hotel follows', 'hotels follow')}` : 'No hotel follows yet', ...x.cant.length ? [`${n_(x.cant.length, 'hotel')} ${k === 'rate' ? 'cannot right now' : x.cant.length === 1 ? 'has none to offer' : 'have none to offer'}`] : []];
    return `<p class="fol">${says.join(', ')}.</p>${x.off.length ? `<div class="excs"><div class="exh"><b>${n_(x.off.length, 'exception')}</b>${x.off.length > 1 ? btn('All follow the menu', 'stdall', k) : ''}</div>${few.map(h => `<div class="exc"><span><b>${esc(h.name)}</b> ${does(h, k)}</span><button data-a="stdback" data-v="${h.id},${k}" aria-label="${esc(h.name)}: follow the company menu for ${nameOf(k).toLowerCase()}">Follow menu</button></div>`).join('')}${x.off.length > few.length ? btn(`Show all ${x.off.length}`, 'stdmore', k) : ''}</div>` : ''}`;
  };
  const seg = (k, opts, cur) => `<div class="seg" role="group" aria-label="${nameOf(k)}">${opts.map(([n, v]) => `<button data-a="std" data-v="${k},${v}" aria-pressed="${String(cur ?? '') === String(v)}">${n}</button>`).join('')}</div>`;
  const row = (k, body, x) => `<section class="mrow ${x.v === undefined ? '' : 'on'}"><h4>${nameOf(k)}${x.v === undefined ? '<em>Each hotel decides</em>' : ''}</h4>${body}${who(k, x)}</section>`;
  const rate = s => {
    const x = stdView(s, 'rate'), v = x.v, num = Number.isInteger(v), near = num && x.rates.length ? [-5, 5].filter(d => stdOk('rate', v + d)).map(d => ({ d, g: x.at(v + d) - x.at(v) })) : [];
    return row('rate', `<div class="seg" role="group" aria-label="Who sets the room rate">${[['Each hotel', ''], ['Managers', 'mgr'], ['The company', num ? v : 100]].map(([n, w]) => `<button data-a="std" data-v="rate,${w}" aria-pressed="${w === '' ? v === undefined : w === 'mgr' ? v === 'mgr' : num}">${n}</button>`).join('')}</div>${num ? `<div class="step"><button data-a="std" data-v="rate,${v - 5}" aria-label="5 percent less" ${v <= STDRATE.lo ? 'disabled' : ''}>&minus;</button><p><b>${v}%</b> of a fair price</p><button data-a="std" data-v="rate,${v + 5}" aria-label="5 percent more" ${v >= STDRATE.hi ? 'disabled' : ''}>+</button></div><p class="soft">${x.rates.length ? `${range(x.rates)} a night at the hotels that follow. ` : ''}A fair price is what guests think a stay there is worth. It moves with the street, the condition and the reputation, and the rate moves with it.${near.map(o => Math.abs(o.g) < 50 ? '' : ` At ${v + o.d}% they would make about ${usd(about(Math.abs(o.g)))} a week ${o.g > 0 ? 'more' : 'less'}.`).join('')}</p>` : v === 'mgr' ? '<p class="soft">Managers move the rate each week with how full the hotel is. Where there is no manager, an agency does it for $350 a week.</p>' : ''}${num && s.hq.exec.coo && s.hq.exec.coo.on.rates ? '<p class="bad">Your chief operating officer runs the room rate job and hands rates to managers. Take that job back, or hotels will keep dropping out.</p>' : ''}`, x);
  };
  const deal = s => {
    const x = stdView(s, 'deal'), v = x.v || [0, 0, 0];
    return row('deal', `${SEG.map((g, i) => { const j = DEALS.indexOf(v[i]); return `<div class="grp"><i class="g${i}"></i><p><b>${g}</b></p><button data-a="stddeal" data-v="${i},-1" aria-label="${g}: 5 percent less" ${j <= 0 ? 'disabled' : ''}>&minus;</button><b class="pct">${v[i] ? pct(v[i]) : 'Usual'}</b><button data-a="stddeal" data-v="${i},1" aria-label="${g}: 5 percent more" ${j >= DEALS.length - 1 ? 'disabled' : ''}>+</button></div>`; }).join('')}${x.v === undefined ? '' : `<div class="row">${btn('Each hotel decides', 'std', 'deal,')}</div>`}`, x);
  };
  const extra = (s, k) => {
    const x = stdView(s, k), v = x.v, price = i => [...new Set(mine(s).map(h => h.t))].sort().map(t => `$${Math.max(1, Math.round(EXTRA[k].p[i - 1] * T[t].m))} at a ${T[t].n.toLowerCase()}`).join(', '), r = x.rep || 0;
    const tell = v === undefined ? '' : v < 0 ? 'Off the list. Guests find what the building has always offered.' : `${v ? `${price(v)}.` : 'Free for every guest.'}${x.on.length ? ` About ${x.sold} ${EXTRA[k].one} a week, ${x.margin < 0 ? `${usd(-x.margin)} spent` : `${usd(x.margin)} after what they cost`}. Reputation ${Math.abs(r) < .05 ? 'stays the same' : `${r > 0 ? '+' : ''}${r.toFixed(1)} on average`}.` : ''}`;
    return row(k, `${seg(k, [['Each hotel', ''], ['Off', -1], ...STEP.map((n, i) => [n, i])], v)}${tell ? `<p class="soft">${tell}</p>` : ''}`, x);
  };
  // ---------- signatures as product cards ----------
  const PIC = {
    bed: '<path d="M10 62V26h6v36zM84 62V34h6v28z" fill="#7a4a2a"/><rect x="14" y="42" width="72" height="14" rx="3" fill="#fffaf0"/><rect x="18" y="34" width="24" height="12" rx="5" fill="#fff"/><path d="M40 40h46v16H40z" fill="#2f7f86"/><path d="M40 40h46v5H40z" fill="#8fcbd0"/>',
    dish: '<ellipse cx="50" cy="54" rx="38" ry="10" fill="#d9e4e2"/><ellipse cx="50" cy="51" rx="29" ry="7" fill="#fff"/><path d="M30 48q2-18 20-18t20 18z" fill="#e0a02e"/><path d="M34 40q16-9 32 0" stroke="#fff3cf" stroke-width="3" fill="none"/><circle cx="50" cy="28" r="4" fill="#c93a26"/>',
    drink: '<path d="M32 16h36l-5 34q-2 8-13 8t-13-8z" fill="#cfe8ee"/><path d="M34 28h32l-3 21q-2 6-13 6t-13-6z" fill="#e2604a"/><path d="M48 58h4v8h-4zM38 66h24v3H38z" fill="#9fb4b8"/><path d="M58 8l-8 34" stroke="#ffd34d" stroke-width="3"/><circle cx="66" cy="18" r="7" fill="#f2ab2e"/>',
    bath: '<path d="M14 40h72l-6 20q-2 5-8 5H28q-6 0-8-5z" fill="#fff"/><path d="M12 36h76v6H12z" fill="#b8c9b8"/><path d="M28 32q-5-5 0-10t0-9M50 30q-5-5 0-10t0-9M70 32q-5-5 0-10t0-9" stroke="#8fb7bd" stroke-width="3" fill="none" stroke-linecap="round"/>',
    hello: '<path d="M22 66V24l28-14 28 14v42z" fill="#c4604a"/><path d="M38 66V36h24v30z" fill="#ffe6a6"/><path d="M50 36v30" stroke="#c79a3a" stroke-width="2"/><circle cx="46" cy="52" r="2" fill="#7a4a2a"/><path d="M50 14l5 10H45z" fill="#ffd34d"/>' };
  const card = (x, foot = '') => { const used = topSigs(U.S).includes(x), up = x.q * .6 * (1 + dept(U.S, 'prod') * .15); return `<article class="prod ${used ? 'on' : ''}">${x.a ? sigArt(x) : `<svg viewBox="0 0 100 72" aria-hidden="true">${PIC[x.k] || ''}</svg>`}<div><small>${SIG[x.k] ? SIG[x.k].n.replace(/^(The|A) /, '').replace(/^./, c => c.toUpperCase()) : ''}</small><b>${esc(x.n)}</b>${star(Math.round(x.q))}${Number.isInteger(x.q) ? '' : `<small>${x.q} of 5</small>`}<span>${used ? `Rooms are worth ${up.toFixed(1)}% more` : x.off ? 'Off the menu' : 'Three others score higher'}</span></div>${foot}</article>`; };
  const sigs = (a, foot = () => '') => a.length ? `<div class="prods">${a.map(x => card(x, foot(x))).join('')}</div>` : '';
  return {
    open: () => on && stdOpen(U.S), close: () => { on = false; all = ''; }, sigs,
    // one line on a hotel's Run page
    here: h => { const s = U.S, set = stdSet(s); if (!set.length) return ''; const off = stdOff(s, h); return `<div class="mhere"><p><b>${off.length ? `Breaks from the company menu: ${off.map(k => nameOf(k).toLowerCase()).join(', ')}.` : 'Follows the company menu.'}</b> ${off.length ? 'The company never changes these here.' : 'Change a price here and this hotel becomes an exception.'}</p>${off.length ? btn('Follow the menu', 'stdback', h.id + ',') : ''}</div>`; },
    html: () => {
      const s = U.S, set = stdSet(s).length, top = topSigs(s);
      return `<button class="back" data-a="stdshow" data-v="" id="stdtop" tabindex="-1">Your hotels</button><div class="menucard"><h3 class="first">Company menu</h3><p>Set a price once, and every hotel that follows moves with it. ${set ? 'A hotel you change by hand becomes an exception, and the menu leaves it alone.' : 'Nothing is set yet, so every hotel decides for itself. Your hotels keep their own prices until you bring them in. Hotels you buy later follow the menu from the start.'}</p>
        <h3>Rooms</h3>${rate(s)}${(x => row('surge', seg('surge', [['Each hotel', ''], ['Same rate', 0], ['Add 20%', 20], ['Add 40%', 40]], x.v), x))(stdView(s, 'surge'))}${deal(s)}
        <h3>Extras</h3><p class="soft">Low, middle and high follow the size of the hotel. A hotel without a pool simply sells no pool passes.</p>${Object.keys(EXTRA).map(k => extra(s, k)).join('')}
        <h3>Signatures<em>${top.length} of 3</em></h3><p class="soft">Your best three are on the menu at every hotel. Design new ones under Supply at your office.</p>${sigs(top)}</div>`;
    },
    act: {
      stdshow: v => { on = !!v; all = ''; U.jump('stdtop'); }, stdmore: k => { all = k; },
      std: v => { const i = v.indexOf(','), k = v.slice(0, i), x = v.slice(i + 1); if (setStd(U.S, k, x === '' ? undefined : x === 'mgr' ? x : +x)) sfx.tap(); },
      stddeal: v => { const [i, d] = v.split(',').map(Number), a = [...stdOn(U.S, 'deal') || [0, 0, 0]], j = DEALS.indexOf(a[i]) + d; if (!(j >= 0 && j < DEALS.length)) return; a[i] = DEALS[j]; if (setStd(U.S, 'deal', a)) sfx.tap(); },
      stdback: v => { const [id, k] = v.split(','), h = U.S.hotels.find(h => h.id === +id); if (h && stdBack(U.S, h, k)) sfx.up(); }, stdall: k => { if (stdAll(U.S, k)) sfx.up(); },
    } };
};
