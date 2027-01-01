// Room to Grow: Your estate cutaway view (#215). Drawing only: rules live in estate.js.
// Echoes the hotel interior cutaway style with warm walls, timber floors, rugs, frames, and your real cars, craft and art.
TABS.estate = U => {
  const { sec, btn, priceBtn, usd, wks, figs } = U;
  const esc = x => String(x || '').replace(/&/g, '&amp;').replace(/[<>"]/g, '');

  const box = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
  // the list under the picture has the levels, so the label is only the name, large enough to read on a phone
  const roomShell = (x, y, w, h, wall, floor, title, wLeft) => {
    const badge = wLeft > 0 ? `<rect x="${x + w / 2 - 38}" y="${y + h - 17}" width="76" height="16" rx="3" fill="#8f4e14"/><text x="${x + w / 2}" y="${y + h - 5}" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">BUILDING</text>` : '';
    return `<g>${box(x, y, w, h, wall)}${box(x, y + h - 18, w, 18, floor)}<path d="M${x} ${y + h - 18}h${w}" stroke="#6b4a33" stroke-width="1.5"/>` +
      `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="#3b2f26" stroke-width="2.5"/>` +
      // the sky outside changes with the time of day, so a label out there gets a plate of its own
      (wall.startsWith('var(') ? box(x + 3, y + 3, title.length * 6.9 + 8, 16, '#fff6e0', 'rx="2"') : '') + `<text x="${x + 6}" y="${y + 15}" font-size="12.5" font-weight="800" fill="#2d2620">${esc(title)}</text>${badge}</g>`;
  };

  const drawHall = (x, y, w, h, r, S) => {
    let g = roomShell(x, y, w, h, '#f0dfc4', '#a87b4c', 'Main hall', r.w);
    // Warm tall window, chandelier, rug, portrait
    g += box(x + 10, y + 20, 32, 42, '#fff') + box(x + 13, y + 23, 26, 36, 'var(--s2)');
    g += `<path d="M${x + 26} ${y + 23}v36M${x + 13} ${y + 41}h26" stroke="#fff" stroke-width="2"/>`;
    // Staircase
    g += `<path d="M${x + w - 42} ${y + h - 18}v-12h10v-10h10v-10h10v-10h12v42z" fill="#8b6240" opacity=".8"/>`;
    // Rug
    g += `<rect x="${x + 36}" y="${y + h - 15}" width="${w - 80}" height="10" rx="2" fill="#9c3528" opacity=".8"/>`;
    // Chandelier
    g += `<path d="M${x + w / 2} ${y}v14" stroke="#6b4a33" stroke-width="1.5"/><path d="M${x + w / 2 - 14} ${y + 18}q14 7 28 0" fill="none" stroke="#d9a441" stroke-width="2"/>`;
    g += `<circle cx="${x + w / 2 - 11}" cy="${y + 16}" r="2.2" fill="#ffe28a"/><circle cx="${x + w / 2}" cy="${y + 19}" r="2.2" fill="#ffe28a"/><circle cx="${x + w / 2 + 11}" cy="${y + 16}" r="2.2" fill="#ffe28a"/>`;
    // Owner portrait in gold frame
    const px = x + Math.round(w / 2 - 18), py = y + 28;
    g += box(px - 3, py - 3, 42, 42, '#b98f3c', 'rx="2"') + box(px, py, 36, 36, '#f7f0df');
    g += `<svg x="${px}" y="${py}" width="36" height="36" viewBox="0 0 60 60">${youFace(S.founder, 60).replace(/^<svg[^>]*>/, '').replace(/<\/svg>$/, '')}</svg>`;
    return g;
  };

  const drawWing = (x, y, w, h, r) => {
    let g = roomShell(x, y, w, h, '#e8d7c5', '#9e7348', 'Living wing', r.w);
    // Bookshelf
    g += box(x + 12, y + 22, 34, 52, '#6b4a33');
    for (let row = 0; row < 3; row++) {
      const by = y + 28 + row * 15;
      g += `<path d="M${x + 14} ${by + 11}h30" stroke="#4a3120" stroke-width="2"/>`;
      g += box(x + 16, by, 5, 10, '#c93a26') + box(x + 22, by + 2, 5, 8, '#2f7f86') + box(x + 28, by, 6, 10, '#d9a441') + box(x + 35, by + 1, 6, 9, '#5f8a62');
    }
    // Hearth / fireplace
    const fx = x + w - 52;
    g += box(fx, y + 36, 40, 38, '#7a726a', 'rx="2"') + box(fx + 9, y + 48, 22, 26, '#2b221e', 'rx="8"');
    g += `<path d="M${fx + 14} ${y + 72}q6-18 12 0z" fill="#e8742c"/><path d="M${fx + 17} ${y + 72}q3-10 6 0z" fill="#ffd34d"/>`;
    // Sofa & lamp
    const sx = x + 56, sy = y + h - 34;
    g += box(sx, sy, 58, 16, '#2f7f86', 'rx="4"') + box(sx + 4, sy - 9, 50, 11, '#3b959e', 'rx="3"');
    g += box(sx + 10, sy - 11, 12, 8, '#f0dfc4', 'rx="2"') + box(sx + 36, sy - 11, 12, 8, '#f0dfc4', 'rx="2"');
    g += `<rect x="${x + 64}" y="${y + h - 13}" width="46" height="8" rx="2" fill="#b86b42" opacity=".7"/>`;
    return g;
  };

  const drawGarage = (x, y, w, h, r) => {
    let g = roomShell(x, y, w, h, '#d7dde0', '#737d82', 'Garage', r.w);
    // one row of bays, then a second floor of them, so a parked car keeps to its own bay
    const bays = r.cap || 2, rows = bays > 2 ? 2 : 1, cols = bays / rows, bw = (w - 12) / cols, bh = (h - 22) / rows, z = Math.min(.8, (bw - 8) / 82, (bh - 5) / 51);
    for (let i = 0; i < bays; i++) {
      const bx = x + 6 + (i % cols) * bw, by = y + 18 + Math.floor(i / cols) * bh, k = r.items[i];
      g += box(bx, by + bh - 3, bw, 2, '#9aa5aa');
      if (k) g += `<g class="est-car" data-k="${k}" transform="translate(${aNum(bx + (bw - 82 * z) / 2)} ${aNum(by + bh - 3 - 44 * z)}) scale(${aNum(z)})">${AUTO[k]()}</g>`;
      else g += box(bx + 3, by + 3, bw - 6, bh - 8, 'none', 'stroke="#9aa5aa" stroke-dasharray="3 2" rx="2"');
    }
    return g;
  };

  const drawGallery = (x, y, w, h, r) => {
    let g = roomShell(x, y, w, h, '#f4efe6', '#8d6642', 'Gallery', r.w);
    const slots = r.cap || 4, rows = slots > 4 ? 2 : 1, cols = slots / rows, sw = (w - 14) / cols, sh = (h - 38) / rows;
    for (let i = 0; i < slots; i++) {
      const fx = aNum(x + 9 + (i % cols) * sw), fy = aNum(y + 19 + Math.floor(i / cols) * sh), fw = aNum(sw - 4), fh = aNum(sh - 4), a = r.items[i];
      if (a) g += box(fx, fy, fw, fh, '#b98f3c', 'rx="1"') + box(fx + 2, fy + 2, fw - 4, fh - 4, '#fff') + `<svg class="est-art" x="${fx + 2}" y="${fy + 2}" width="${fw - 4}" height="${fh - 4}" viewBox="0 0 120 100" preserveAspectRatio="xMidYMid slice">${piece(a)}</svg>`;
      else g += box(fx + 1, fy + 1, fw - 2, fh - 2, 'none', 'stroke="#c7b89c" stroke-dasharray="3 2" rx="2"');
    }
    return g;
  };

  const drawDeck = (x, y, w, h, r) => {
    let g = roomShell(x, y, w, h, 'var(--s2)', '#4898a6', 'Boathouse and pad', r.w);
    // Pier strip
    g += box(x, y + h - 22, w, 5, '#8a5d38');
    const slots = Math.min(3, Math.max(1, r.cap || 1));
    const sw = Math.floor((w - 16) / slots);
    for (let i = 0; i < slots; i++) {
      const bx = x + 8 + i * sw, k = r.items[i];
      if (k && CRAFT[k]) {
        const sc = k === 'jet' ? .36 : k === 'yacht' ? .38 : .52;
        const dy = k === 'jet' ? y + 26 : y + 32;
        g += `<g transform="translate(${bx + 4} ${dy}) scale(${sc})">${CRAFT[k]()}</g>`;
      } else {
        g += box(bx + 3, y + 30, sw - 6, h - 56, 'none', 'stroke="#1d444d" stroke-dasharray="3 2" rx="2"');
      }
    }
    return g;
  };

  const drawGarden = (x, y, w, h, r) => {
    let g = roomShell(x, y, w, h, 'var(--s1)', '#5e9664', 'Grounds and garden', r.w);
    // Clipped hedges, fountain, stone path, lamps
    g += `<ellipse cx="${x + w / 2}" cy="${y + h - 22}" rx="28" ry="8" fill="#dfe6e6" stroke="#8a9ba0" stroke-width="1.5"/>`;
    g += `<ellipse cx="${x + w / 2}" cy="${y + h - 23}" rx="21" ry="5" fill="#5fb3bd"/>`;
    g += `<path d="M${x + w / 2} ${y + h - 23}v-14M${x + w / 2 - 7} ${y + h - 33}q7-9 14 0" fill="none" stroke="#eef8fa" stroke-width="1.8" stroke-linecap="round"/>`;
    g += `<circle cx="${x + 26}" cy="${y + h - 26}" r="14" fill="#467a4e"/><circle cx="${x + 48}" cy="${y + h - 22}" r="10" fill="#538f5b"/>`;
    g += `<circle cx="${x + w - 26}" cy="${y + h - 26}" r="14" fill="#467a4e"/><circle cx="${x + w - 48}" cy="${y + h - 22}" r="10" fill="#538f5b"/>`;
    g += `<path d="M${x + 80} ${y + h - 18}v-18M${x + w - 80} ${y + h - 18}v-18" stroke="#3b2f26" stroke-width="2"/>`;
    g += `<circle cx="${x + 80}" cy="${y + h - 38}" r="4" fill="#ffe28a"/><circle cx="${x + w - 80}" cy="${y + h - 38}" r="4" fill="#ffe28a"/>`;
    return g;
  };

  const mansionSvg = (v, S) => {
    const built = v.rooms.filter(r => r.lv > 0);
    const byKey = Object.fromEntries(built.map(r => [r.k, r]));
    const W = 380;
    const rows = [];
    if (byKey.wing || byKey.gallery) rows.push([byKey.wing, byKey.gallery].filter(Boolean));
    rows.push([byKey.hall, byKey.garage].filter(Boolean));
    if (byKey.deck || byKey.garden) rows.push([byKey.deck, byKey.garden].filter(Boolean));
    const rh = 94, roof = 28, H = roof + rows.length * rh + 12;
    let body = `<defs><linearGradient id="est-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="var(--s1)"/><stop offset="1" stop-color="var(--s2)"/></linearGradient></defs>`;
    body += `<rect width="${W}" height="${H}" fill="url(#est-sky)" rx="8"/>`;
    // Roofline
    body += `<path d="M12 ${roof}L${W / 2} 6L${W - 12} ${roof}z" fill="#6b3e2e" stroke="#3b2f26" stroke-width="2"/>`;
    body += `<rect x="12" y="${roof}" width="${W - 24}" height="4" fill="#3b2f26"/>`;
    const drawers = { hall: drawHall, wing: drawWing, garage: drawGarage, gallery: drawGallery, deck: drawDeck, garden: drawGarden };
    rows.forEach((row, ri) => {
      const y = roof + 4 + ri * rh;
      const cw = Math.floor((W - 36) / row.length);
      row.forEach((r, ci) => {
        const x = 18 + ci * cw;
        body += drawers[r.k](x, y, cw, rh, r, S);
      });
    });
    return `<svg class="est-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(v.name)} cutaway">${body}</svg>`;
  };

  const WHAT = { garage: ['car', 'cars'], gallery: ['piece', 'pieces'], deck: ['boat or jet', 'boats and jet'] };
  // what is on show, and what waits for a bigger room
  const shows = r => { if (!r.cap) return ''; const [one, many] = WHAT[r.k], n = r.items.length; return r.owned > n ? ` ${r.k === 'garage' ? `Your ${n} dearest cars are` : `The first ${n} ${n === 1 ? one : many} ${n === 1 ? 'is' : 'are'}`} on show. ${r.next ? 'A bigger room fits more.' : `The other ${r.owned - n} ${r.owned - n === 1 ? 'is' : 'are'} in storage.`}` : ` Holds ${r.cap}, and ${n || 'none'} in it now.`; };
  // what the next level changes, in the rules' own numbers
  const adds = r => { const a = r.gain, more = [a.fame && U.S.me.fame < 100 ? `${aNum(Math.min(a.fame, 100 - U.S.me.fame))} fame` : '', a.cap ? `room for ${a.cap}${r.cap ? ' more' : ''}` : ''].filter(Boolean).join(' and '); return `<span class="est-gain">${r.next === 1 ? 'Building it' : `Level ${r.next}`} takes ${wks(r.weeks)}${more ? `, adds ${more}` : ''}, and costs ${usd(a.up)} more a week to keep.${U.S.me.fame >= 100 ? ' You are at the fame limit today.' : a.fame ? '' : ' The house already has all the fame a house can bring.'}</span>`; };
  const roomRow = r => {
    const act = r.w > 0 ? `<span class="soft">Builders are in for ${wks(r.w)}</span>` : r.next ? priceBtn(r.cost, 'estbuild', r.k, U.S.me.cash, false, r.next === 1 ? 'Build' : `Level ${r.next}`, false, 'me') : '<span class="good">Finished</span>';
    const now = r.doneLv ? ` Level ${r.doneLv}, ${usd(r.up)} a week in upkeep.` : '';
    return `<div class="est-row"><div><b>${r.n}</b><span class="soft">${r.d}${shows(r)}${now}</span>${r.next && !r.w ? adds(r) : ''}</div><div class="est-act">${act}</div></div>`;
  };

  const html = () => {
    const S = U.S, v = estateView(S);
    if (!v.on) return `${sec('build', 'Your estate', 'Not started')}<p class="soft">Buy land on the hill with your own cash and build a mansion room by room. It shows the cars, art, boats and jet you own. Every room costs money to keep, and the house cannot be sold.</p>${priceBtn(v.land, 'estbuy', '', S.me.cash, false, 'Buy the land', false, 'me')}`;
    return `${sec('build', v.name, `Worth ${usd(v.worth)}`)}${mansionSvg(v, S)}${v.dark ? '<p class="bad">You could not pay the upkeep last week. The lights are off, so the house brings no fame until you can.</p>' : ''}${figs([['Fame', '+' + aNum(v.fame)], ['Upkeep a week', usd(v.upkeep)]])}<div class="est-list">${v.rooms.map(roomRow).join('')}</div><label for="estname">Name of the house</label><div class="row"><input type="text" id="estname" maxlength="${ESTATE_NAME_LEN}" autocomplete="off" value="${esc(v.name)}">${btn('Rename', 'estname')}</div>`;
  };

  return {
    html,
    act: {
      estbuy: () => {
        if (buyEstate(U.S)) {
          U.S.fresh = [];
          U.sfx.deal();
          U.toast('The land is yours, and the main hall is ready.');
        }
      },
      estname: () => { const e = document.getElementById('estname'); if (e) setEstateName(U.S, e.value); },
      estbuild: k => {
        if (buildEstateRoom(U.S, k)) {
          U.S.fresh = [];
          U.sfx.up();
        }
      },
    },
  };
};
