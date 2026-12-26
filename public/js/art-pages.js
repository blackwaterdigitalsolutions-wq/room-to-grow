// Drawings for whole pages: the skyline on the rich list, and the ballpark's scoreboard. Only draws, from what it is given.
const TRADEIC = { // 24 by 24, what each fortune was made in
  Shipping: 'M2 15h20l-3 6H5zM5 9h4v5H5zM10 9h4v5h-4zM15 6h3v8h-3z', Chips: 'M6 6h12v12H6zM9 2h2v3H9zM13 2h2v3h-2zM9 19h2v3H9zM13 19h2v3h-2zM2 9h3v2H2zM2 13h3v2H2zM19 9h3v2h-3zM19 13h3v2h-3z', Medicine: 'M9 3h6v6h6v6h-6v6H9v-6H3V9h6z', Concrete: 'M3 19h18v2H3zM5 9l7-6 7 6v9H5zM9 12v6h6v-6z',
  Perfume: 'M9 3h6v3H9zM10 7h4v2h-4zM6 10h12v11H6z', Elevators: 'M5 3h14v18H5zM12 6l3.500 4h-7zM12 18l3.500-4h-7z', 'Coffee carts': 'M4 8h12v7a4 4 0 01-4 4H8a4 4 0 01-4-4zM17 9h2a3 3 0 010 6h-2zM7 3h2v3H7zM11 3h2v3h-2z', Orchards: 'M12 7q4-4 7 0t-2 11q-2 3-5 2-3 1-5-2-5-7-2-11t7 0zM12 6q0-3 3-4-1 4-3 4z',
  Ferries: 'M2 15h20l-3 5H5zM6 10h12v4H6zM9 6h6v3H9zM11 3h2v3h-2z', 'Parking lots': 'M4 3h16v18H4zM9 7v11h2.500v-4H13a3.500 3.500 0 000-7z', Laundromats: 'M4 3h16v18H4zM12 8a5 5 0 100 10 5 5 0 000-10z' };
const tradeIc = (w, sz = 24) => `<svg viewBox="0 0 24 24" width="${sz}" height="${sz}" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="${TRADEIC[w] || 'M3 21V8h6V4h12v17h-7v-4h-3v4zM6 11h2v2H6zM6 15h2v2H6zM12 7h2v2h-2zM16 7h2v2h-2zM12 11h2v2h-2zM16 11h2v2h-2z'}"/></svg>`;
// Everyone on the list has a tower. Each step up is ten times the money, or nobody but the first two would show
function richTowers(list) {
  const n = list.length, W = 720, gap = 8, w = (W - 32 - gap * (n - 1)) / n, tall = x => 26 + clamp((Math.log10(Math.max(x, 1e5)) - 5) / 6.4, 0, 1) * 176, C = ['#3f6f8f', '#7b5a86', '#2f7a72', '#9a6a3a', '#5a6570']; let s = '';
  list.forEach((p, i) => { const h = tall(p.x), x = 16 + i * (w + gap), y = 262 - h, c = p.you ? '#ffd34d' : C[i % 5], cut = [0, 8, 14][i % 3];
    s += `<path d="M${x} 262V${y + cut}h${w * .28}V${y}h${w * .44}v${cut}h${w * .28}V262z" fill="${c}"/>`; const rows = Math.floor((h - 34) / 13); for (let r = 0; r < rows; r++) for (let k = 0; k < 3; k++) s += `<rect x="${(x + w * .14 + k * w * .27).toFixed(1)}" y="${y + cut + 12 + r * 13}" width="${(w * .17).toFixed(1)}" height="7" fill="${p.you ? '#7a5c00' : (r * 7 + k * 5 + i * 3) % 4 ? '#ffe6a6' : '#22313b'}" opacity="${p.you ? .55 : .85}"/>`;
    s += `<rect x="${x + w * .36}" y="248" width="${w * .28}" height="14" fill="#22313b"/><g transform="translate(${x + w / 2 - 13} ${y - 30}) scale(1.08)" color="${p.you ? '#ffd34d' : '#fff6e0'}">${tradeIc(p.you ? '' : p.w).replace(/<\/?svg[^>]*>/g, '')}</g>`; });
  const you = list.findIndex(p => p.you);
  return `<svg class="skyline" viewBox="0 0 ${W} 280" role="img" aria-label="Towers for everyone on the list. Yours is number ${you + 1} of ${n}"><rect width="${W}" height="280" fill="var(--sky1)"/><path d="M0 170q120-40 240-10t260-14 220 6v128H0z" fill="var(--sky2)"/>${s}<rect y="262" width="${W}" height="18" fill="#22313b"/><path d="M0 271h${W}" stroke="#ffd98a" stroke-width="2" stroke-dasharray="18 16"/></svg>`;
}
