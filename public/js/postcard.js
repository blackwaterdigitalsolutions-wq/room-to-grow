// Room to Grow: the postcard. A picture of your city on a printed card, six inches by four at 300 dots an inch.
// Drawing only, and nothing here changes a game. tab-postcard.js frames the view and saves the card.
const CARD = (() => {
  const W = 1800, H = 1200, EDGE = 72, PIC = { x: EDGE, y: EDGE, w: W - EDGE * 2, h: 880 }; // PIC is where the city shows
  // the card is printed on one paper in light and dark, in the inks of the page it was made on
  const PAPER_ = '#fbf4e4', INK = '#0f3d46', SOFT = '#4d6b71', SCRIPT = '"Oleo Script", cursive', PLAIN = 'Figtree, system-ui, sans-serif';
  const fonts = () => Promise.all([`700 120px ${SCRIPT}`, `800 60px ${PLAIN}`, `600 32px ${PLAIN}`].map(f => document.fonts.load(f).catch(() => { })));
  // what the card says. The company may have no name yet, and then the card comes from your brand or your hotel in this city. All three can be typed by a player, so markup is taken out again here
  const words = (s, c) => { const own = s.hotels.filter(h => h.o === 'you'), h = own.find(h => cityOf(h) === c) || own[0]; return { city: CITY[c].n, co: [s.founder && s.founder.co, s.brand && s.brand.n, h && h.name].map(t => tidy(t, 24)).find(Boolean) || '', by: 'Inn Charge' }; };
  const fileName = c => `inn-charge-${CITY[c].n.toLowerCase().replace(/[^a-z]+/g, '-')}.png`;
  // the largest size, from n down, that fits in w
  const fit = (g, t, weight, n, face, w) => { for (; ; n -= 2) { g.font = `${weight} ${n}px ${face}`; if (n < 28 || g.measureText(t).width <= w) return n; } };

  // specks of picture shut in between the letters and the edge would look like a printing fault, so they are filled with paper
  function specks(g) {
    const x0 = PIC.x, y0 = 820, w = PIC.w, h = PIC.y + PIC.h - y0, d = g.getImageData(x0, y0, w, h).data, seen = new Uint8Array(w * h), clear = i => !seen[i] && d[i * 4 + 3] < 250; g.fillStyle = PAPER_;
    for (let i = 0; i < w * h; i++) { if (!clear(i)) continue; const a = [i]; seen[i] = 1; let open = false; for (let k = 0; k < a.length; k++) { const q = a[k], x = q % w; if (q < w) open = true; for (const n of [x && q - 1, x < w - 1 && q + 1, q - w, q + w]) if (n > 0 && n < w * h && clear(n)) { seen[n] = 1; a.push(n); } } if (!open && a.length < 2600) for (const q of a) g.fillRect(x0 + q % w, y0 + (q / w | 0), 1, 1); }
  }
  // Everything but the city. The middle stays clear, so one drawing frames both the live view and the saved picture
  function frame(g, o) { // o: words, plus mark (a path 11 units wide) and color
    const left = PIC.x, right = PIC.x + PIC.w, base = 1124;
    g.save(); g.clearRect(0, 0, W, H); g.beginPath(); g.rect(0, 0, W, H); g.rect(PIC.x, PIC.y, PIC.w, PIC.h); g.fillStyle = PAPER_; g.fill('evenodd');
    g.strokeStyle = o.color; g.lineWidth = 6; g.strokeRect(EDGE / 2, EDGE / 2, W - EDGE, H - EDGE);
    // the city stands across the edge of the picture, with a rim of paper around it
    g.lineJoin = 'round'; fit(g, o.city, 700, 196, SCRIPT, PIC.w - 260); const x = left + g.measureText(o.city).actualBoundingBoxLeft; g.strokeStyle = PAPER_; g.lineWidth = 36; g.strokeText(o.city, x, 1006); specks(g); g.fillStyle = o.color; g.fillText(o.city, x, 1006);
    // the company under it, with the mark it has on its buildings. The game's name is the printer's line
    g.strokeStyle = g.fillStyle = o.color; g.lineWidth = 12; g.strokeRect(left + 6, base - 52, 52, 52); g.fillRect(left + 6, base - 52, 52, 52); g.save(); g.translate(left + 32, base - 26); g.scale(4.8, 4.8); g.fillStyle = '#fff'; g.fill(new Path2D(o.mark)); g.restore();
    fit(g, o.co, 800, 60, PLAIN, 1240); g.fillStyle = INK; g.fillText(o.co, left + 84, base - 5);
    g.textAlign = 'right'; g.fillStyle = SOFT; g.font = `600 32px ${PLAIN}`; g.fillText(o.by, right, base - 5); g.restore();
  }

  // the finished card. shot(w, h) gives the picture on a canvas
  function print(shot, o) { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), f = document.createElement('canvas'), p = shot(PIC.w, PIC.h); if (!p) return null; f.width = W; f.height = H; frame(f.getContext('2d'), o); g.drawImage(p, PIC.x, PIC.y); g.drawImage(f, 0, 0); return c; }
  return { W, H, PIC, fonts, words, fileName, frame, print };
})();
