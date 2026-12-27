// Room to Grow: making a postcard. The card lies on the desk with the live city in its window: drag and zoom to frame it, take the picture, then share or save it. The card itself is drawn in postcard.js. U is what ui.js lends it
TABS.postcard = U => {
  const { $, sfx } = U, app = $('app'), el = document.createElement('section'), WIDE_ = [440, 1170]; // how much of the drawn street the window can show, in the units of the drawing
  el.id = 'snap'; el.hidden = true; el.setAttribute('aria-labelledby', 'snaph'); app.append(el);
  let on = false, shot = null, wide = 0, was = null, busy = false;
  const flat = () => !U.three, touch = () => HOST.app || matchMedia('(pointer:coarse)').matches;
  const look = () => ({ ...CARD.words(U.S, U.city), mark: MARKS.you, color: OWN.you });
  // the live city sits exactly in the window of the card, so what you see is what you get
  function place() {
    if (!on) return; const c = $('city'), a = $('card').getBoundingClientRect(), b = $('stage').getBoundingClientRect(), k = a.width / CARD.W, p = CARD.PIC, mid = flat() && wide ? c.scrollLeft + c.clientWidth / 2 : 0, old = c.clientWidth / (wide || 1);
    Object.assign(c.style, { left: a.left - b.left + p.x * k + 'px', top: a.top - b.top + p.y * k + 'px', width: p.w * k + 'px', height: p.h * k + 'px', right: 'auto', bottom: 'auto' }); U.size(); if (mid) c.scrollLeft = mid / old * c.clientWidth / wide - c.clientWidth / 2;
  }
  const X = '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>';
  function show() {
    const o = look(), send = shot && touch() && HOST.canShare(shot.file), keep = shot && HOST.canSave();
    el.innerHTML = `<header><button data-a="snapoff" aria-label="Close">${X}</button><h2 id="snaph" tabindex="-1">${shot ? 'Your postcard' : 'Frame a postcard'}</h2></header>
      <div class="desk">${shot ? `<img id="card" src="${shot.url}" alt="Postcard of ${o.city} from ${o.co}">` : `<canvas id="card" width="${CARD.W}" height="${CARD.H}" aria-hidden="true"></canvas>`}
      <div class="tools">${shot ? (send && keep ? '<button data-a="snapsave">Download</button>' : send || keep ? '' : '<p>Press and hold the picture to save it.</p>') : `<p>Drag the city to move it. Postcards are free.</p><button data-a="snapzoom" data-v="-" aria-label="Zoom out">&minus;</button><button data-a="snapzoom" data-v="+" aria-label="Zoom in">+</button>`}</div><p id="snapsay" role="status"></p></div>
      <div class="acts">${shot ? `<button data-a="snapagain">Take another</button>${send ? '<button class="go" data-a="snapshare">Save or share</button>' : keep ? '<button class="go" data-a="snapsave">Download</button>' : ''}` : '<button class="go" data-a="snaptake">Take the picture</button>'}</div>`;
    app.classList.toggle('shot', !!shot); if (!shot) CARD.frame($('card').getContext('2d'), o); place();
  }
  // the drawn street starts near enough to read the signs, and far enough back for the tallest hotel in the window
  const fits = mid => { const tops = [...$('bld').children].map(e => e.getBBox()); for (let w = 760; w < WIDE_[1]; w += 40) { const x = clamp(mid - w / 2, 0, 1560 - w); if (tops.every(b => b.x > x + w || b.x + b.width < x || b.y > 632 - w * CARD.PIC.h / CARD.PIC.w)) return w; } return WIDE_[1]; };
  async function enter() {
    if (on || !U.playing) return; await CARD.fonts(); if (on || U.open || !U.playing) return; const c = $('city'), full = c.clientWidth, mid = flat() ? (c.scrollLeft + full / 2) / +c.querySelector('svg').dataset.k : 0; was = U.view();
    on = true; shot = null; wide = flat() ? fits(mid) : 820; el.hidden = false; app.classList.add('snap'); U.street(); show();
    if (flat()) { c.scrollLeft = mid * c.clientWidth / wide - c.clientWidth / 2; for (const e of c.querySelectorAll('[tabindex]')) e.setAttribute('tabindex', '-1'); } else U.putBack({ ...was, s: was.s * c.clientWidth / full }); // the card starts with as much of the city as the screen had
    $('snaph').focus({ preventScroll: true });
  }
  function leave() {
    if (!on) return; on = false; shot = null; wide = 0; el.hidden = true; el.innerHTML = ''; app.classList.remove('snap', 'shot'); $('city').removeAttribute('style'); U.size(); U.putBack(was); U.draw(); $('cam').focus({ preventScroll: true });
  }
  function take() {
    const c = $('city'), svg = c.querySelector('svg');
    const pic = (w, h) => { if (!flat()) return U.shot(w, h); const p = document.createElement('canvas'), a = c.getBoundingClientRect(), b = svg.getBoundingClientRect(), k = b.width / 1560; p.width = w; p.height = h; CARD.street(p.getContext('2d'), svg, { x: (a.left - b.left) / k, y: (a.top - b.top) / k, w: a.width / k, h: a.height / k }, w, h); return p; };
    const card = CARD.print(pic, look()); if (!card) return say('The city is still loading. Try again in a moment.');
    const url = card.toDataURL('image/png'), bytes = Uint8Array.from(atob(url.split(',')[1]), x => x.charCodeAt(0)); shot = { url, file: new File([bytes], CARD.fileName(U.city), { type: 'image/png' }) }; sfx.page(); show(); el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); $('snaph').focus({ preventScroll: true });
  }
  const say = t => { const e = $('snapsay'); if (e) e.textContent = t; };
  const act = {
    snapoff: leave, snaptake: take, snapagain: () => { shot = null; show(); $('snaph').focus({ preventScroll: true }); }, snapsave: () => HOST.savePic(shot.file),
    snapshare: async () => { if (busy) return; busy = true; const ok = await HOST.sharePic(shot.file); busy = false; if (!ok) say('Sharing did not work. Press and hold the picture to save it.'); },
    snapzoom: v => { if (!flat()) return U.key({ key: v, preventDefault() { } }); const c = $('city'), mid = (c.scrollLeft + c.clientWidth / 2) / c.clientWidth * wide; wide = clamp(wide * (v === '+' ? .8 : 1.25), ...WIDE_); U.size(); c.scrollLeft = mid * c.clientWidth / wide - c.clientWidth / 2; }
  };
  // these buttons change nothing in the game, so they answer here and the game is not drawn or saved again
  el.addEventListener('click', e => { const b = e.target.closest('[data-a]'); e.stopPropagation(); if (b) act[b.dataset.a](b.dataset.v); });
  document.addEventListener('keydown', e => { if (on && e.key === 'Escape') { e.preventDefault(); shot ? act.snapagain() : leave(); } });
  new ResizeObserver(place).observe(el);
  return { on: () => on, wide: () => on ? wide : 0, act: { postcard: () => { U.shut(); setTimeout(enter); } } };
};
