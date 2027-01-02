// Room to Grow: the lobby pet, at the end of a hotel's Improve tab. Drawing only; what a pet can be comes from PETS in pets.js.
TABS.pets = U => {
  const { sec, btn, sfx } = U, esc = x => String(x).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  let d = null; // what the player is choosing: { id, k, c, n }. Not saved until they bring it in
  const pic = (k, c) => `<img src="img/pet-${k}-${c}.webp" alt="" width="240" height="240">`, typed = () => { const e = document.getElementById('petname'); if (e && d) d.n = e.value; };
  const choose = h => { const P = PETS[d.k]; return `<div class="petpick">${Object.keys(P.coats).map(c => `<button data-a="petcoat" data-v="${c}" aria-pressed="${c === d.c}">${pic(d.k, c)}<b>${P.coats[c]}</b></button>`).join('')}</div>
    <label for="petname">Name</label><input type="text" id="petname" maxlength="${PETNAME}" autocomplete="off" value="${esc(d.n)}">
    <div class="row">${btn(h.pet ? 'Keep it like this' : `Bring the ${P.n} in`, 'petok')}${btn(`A ${d.k === 'cat' ? 'dog' : 'cat'} instead`, 'petkind', d.k === 'cat' ? 'dog' : 'cat')}${btn('Never mind', 'petback')}${h.pet ? btn('No pet here', 'petno') : ''}</div>`; };
  return {
    html: h => {
      if (!h || h.o !== 'you' || h.work && h.work.k === 'build') return ''; const p = h.pet; if (d && d.id !== h.id) d = null;
      if (d) return `${sec('house', 'Lobby pet')}<div class="pets">${choose(h)}</div>`;
      if (p) return `${sec('house', 'Lobby pet', esc(p.n))}<div class="pets"><div class="petin">${pic(p.k, p.c)}<div><p>${petIn(h) ? `${esc(p.n)} has a cushion by the front desk. Guests bring it up in reviews.` : `${esc(p.n)} is staying with one of your staff until the hotel opens again.`}</p>${btn('Change', 'petch')}</div></div></div>`;
      return `${sec('house', 'Lobby pet')}<div class="pets"><p>A cat or an old dog by the front desk. It costs nothing and changes no numbers.</p><div class="petpick">${Object.keys(PETS).map(k => `<button data-a="petkind" data-v="${k}">${pic(k, Object.keys(PETS[k].coats)[0])}<b>${k === 'cat' ? 'A cat' : 'An old dog'}</b></button>`).join('')}</div></div>`;
    },
    act: {
      petkind: k => { const h = U.H(); typed(); const own = d && d.n && !Object.values(PETS).some(P => P.names.includes(d.n)); d = { id: h.id, k, c: Object.keys(PETS[k].coats)[0], n: own ? d.n : petName(h, k) }; }, // a name you typed stays when you switch
      petcoat: c => { typed(); if (d) d.c = c; }, petch: () => { const h = U.H(); d = { id: h.id, ...h.pet }; }, petback: () => { d = null; },
      petok: () => { typed(); if (d && setPet(U.H(), d.k, d.c, d.n)) sfx.up(); d = null; }, petno: () => { dropPet(U.H()); d = null; },
    },
  };
};
