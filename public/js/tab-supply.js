// Room to Grow: the farm store under Side businesses: two shelves of crates, what is spare and what it would fetch, varieties and the farm manager. Drawing only; numbers come from farmView() in supply.js
TABS.supply = U => {
  const { usd, wks, btn, priceBtn, sfx } = U, n1 = x => { const v = Math.round(x * 10) / 10; return v % 1 ? v.toFixed(1) : String(v); }, weeks = x => `${n1(x)} week${n1(x) === '1' ? '' : 's'}`;
  // one crate is one week for your hotels, and a shelf is one season. f is how full it is, from 0 to 1, and what is in it: k is need or spare
  const crate = (i, need, spare) => {
    const x = 9 + i % 13 * 26, y = i < 13 ? 12 : 58, a = clamp(need - i, 0, 1), b = clamp(need + spare - i, 0, 1) - a, f = a + b, k = a >= b ? 'need' : 'spare', r = 4.1;
    const heap = f > .05 ? [[5, 0], [12, -1.5], [19, 0], [8.5, -5], [15.5, -5]].slice(0, Math.max(1, Math.ceil(f * 5))).map(([p, q]) => `<circle cx="${x + p}" cy="${y + 11 + q}" r="${r}"/>`).join('') : '';
    return `<g class="${f > .05 ? k : 'none'}">${heap}<path class="box" d="M${x} ${y + 12}h24v14h-24z"/><path class="slat" d="M${x} ${y + 19}h24M${x + 5} ${y + 12}v14M${x + 19} ${y + 12}v14"/></g>`;
  };
  const shelves = v => `<svg class="larder" viewBox="0 0 354 98" role="img" aria-label="The farm store holds ${weeks(v.weeks)} of supply. ${v.spare >= .1 ? `${weeks(v.spare)} of it is spare.` : 'None of it is spare.'}">${Array.from({ length: SHELF }, (_, i) => crate(i, v.need, v.spare)).join('')}<path class="plank" d="M2 38h350v6H2zM2 84h350v6H2z"/></svg>`;
  const store = v => {
    if (!v.on) return `<h4>A farm store</h4><p>Keep the harvest in one store. Your hotels eat first, and you sell or hold what is left over. Without one, a big harvest only takes more off your food costs.</p><div class="row">${btn('Open the store', 'fstore')}</div>`;
    return `<h4>The farm store</h4>${shelves(v)}<div class="larderkey"><p class="need"><b>${weeks(v.need)}</b> for your hotels, until the ${v.next} harvest</p><p class="spare"><b>${v.spare >= .1 ? weeks(v.spare) : 'Nothing'}</b> spare</p></div>
      ${v.empty ? '<p class="bad">The store is empty. Your hotels are buying food at full price.</p>' : ''}
      ${v.spare >= .1 && v.all > 0 ? `<p>Buyers pay ${usd(v.price)} for a week of supply. That is ${Math.abs(v.over) < 3 ? 'about what it saves you' : `${Math.abs(v.over)}% ${v.over > 0 ? 'more' : 'less'} than it saves you`}. Prices usually ${v.ahead > 0 ? 'rise' : 'fall'} in ${v.next}. Spare food spoils ${n1(v.spoil)}% a week.</p><div class="row">${btn(`Sell half, ${usd(v.half)}`, 'fsell', .5)}${btn(`Sell all of it, ${usd(v.all)}`, 'fsell', 1)}</div>`
        : `<p class="soft">Big harvests leave food to sell. Buyers pay most in winter and least in summer.</p>`}${v.sold ? `<p class="soft hint">Sold so far: ${usd(v.sold)}.</p>` : ''}`;
  };
  const pips = l => `<span class="pips" aria-hidden="true">${[0, 1, 2].map(i => `<i class="${i < l ? 'on' : ''}"></i>`).join('')}</span>`;
  const gene = (g, busy) => `<div class="item"><p><b>${g.n}</b> ${pips(g.l)}<br><span class="soft">${g.on ? `Growing now, ready in ${wks(g.on)}. ${g.then}` : g.then ? `${g.l ? `Now: ${g.now} Next: ` : ''}${g.then}${g.gain >= 50 ? ` Worth about ${usd(g.gain)} a week today.` : ''}` : g.now}</span></p>${g.on ? '' : g.then ? busy ? '' : priceBtn(g.cost, 'fbreed', g.k, U.S.co.you.cash) : '<span class="good">Finished</span>'}</div>`;
  return {
    html: () => {
      const v = farmView(U.S); if (!v) return '';
      return `${store(v)}<h4>Better varieties</h4><p class="soft">Each step takes a year. The farm works on one at a time.</p>${v.genes.map(g => gene(g, v.busy)).join('')}
        ${v.on && v.chief ? `<h4>Who runs it</h4><p>${v.chief}, your operations chief, runs the farm: planting, selling spare food and starting varieties. That is one of the chief's jobs, so there is no manager to pay.</p><div class="row">${btn('Your operations chief', 'go', 'hq')}</div>` : v.on ? `<h4>Who runs it</h4><button class="switch" role="switch" data-a="fboss" data-v="" aria-checked="${!!v.boss}"><span>Farm manager<small>Plants, sells the spare food and starts varieties that pay back within three years. ${usd(v.pay)} a week. A crop you pick yourself stays.</small></span><b aria-hidden="true">${v.boss ? 'Theirs' : 'Yours'}</b><i aria-hidden="true"></i></button>` : ''}`;
    },
    act: {
      fstore: () => { if (openStore(U.S)) sfx.up(); }, fsell: p => { const x = sellSpare(U.S, +p); if (x) { sfx.deal(); U.toast(`Sold for ${usd(x)}.`); } },
      fbreed: k => { if (startBreed(U.S, k)) sfx.up(); }, fboss: () => { if (setBoss(U.S)) sfx.tap(); },
    },
  };
};
