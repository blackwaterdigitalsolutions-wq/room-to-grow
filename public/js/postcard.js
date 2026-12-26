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

  // The drawn street, painted shape by shape with the colors it has on screen now. No picture of the page is needed, so nothing is blocked and the letters are the right ones
  const num = (e, k) => e[k].baseVal.value, rounded = (x, y, w, h, r) => `M${x + r} ${y}h${w - 2 * r}a${r} ${r} 0 01${r} ${r}v${h - 2 * r}a${r} ${r} 0 01${-r} ${r}h${2 * r - w}a${r} ${r} 0 01${-r} ${-r}v${2 * r - h}a${r} ${r} 0 01${r} ${-r}z`;
  const SHAPE = {
    path: e => e.getAttribute('d'), circle: e => rounded(num(e, 'cx') - num(e, 'r'), num(e, 'cy') - num(e, 'r'), num(e, 'r') * 2, num(e, 'r') * 2, num(e, 'r')),
    ellipse: e => { const x = num(e, 'cx'), y = num(e, 'cy'), a = num(e, 'rx'), b = num(e, 'ry'); return `M${x - a} ${y}a${a} ${b} 0 11${2 * a} 0a${a} ${b} 0 11${-2 * a} 0z`; },
    rect: e => { const w = num(e, 'width'), h = num(e, 'height'); return w > 0 && h > 0 ? rounded(num(e, 'x'), num(e, 'y'), w, h, Math.min(num(e, 'rx') || num(e, 'ry'), w / 2, h / 2)) : ''; }
  };
  function street(g, svg, box, w, h) { // box is the part to paint, in the units of the drawing
    const root = svg.getScreenCTM().inverse(), kx = w / box.w, ky = h / box.h;
    const ink = (e, v) => { // a plain color, or a gradient from top to bottom of the shape
      const id = /^url\(["']?[^#]*#([^"')]+)/.exec(v); if (!id) return v; const d = svg.querySelector(`[id="${id[1]}"]`); if (!d) return '#0000'; const b = e.getBBox(), at = k => num(d, k), l = g.createLinearGradient(b.x + at('x1') * b.width, b.y + at('y1') * b.height, b.x + at('x2') * b.width, b.y + at('y2') * b.height);
      for (const s of d.children) { const c = getComputedStyle(s), n = c.stopColor.match(/[\d.]+/g).map(Number); l.addColorStop(s.offset.baseVal, `rgba(${n[0]},${n[1]},${n[2]},${(n[3] ?? 1) * c.stopOpacity})`); } return l;
    };
    const paint = (e, alpha) => {
      const c = getComputedStyle(e), a = alpha * c.opacity; if (c.display === 'none' || a < .01) return; if (e.tagName === 'g' || e === svg) { for (const x of e.children) paint(x, a); return; }
      if (!SHAPE[e.tagName] && e.tagName !== 'text' || c.visibility === 'hidden') return; const m = root.multiply(e.getScreenCTM()); g.setTransform(kx, 0, 0, ky, -box.x * kx, -box.y * ky); g.transform(m.a, m.b, m.c, m.d, m.e, m.f);
      const fill = c.fill !== 'none' && a * c.fillOpacity, line = c.stroke !== 'none' && parseFloat(c.strokeWidth) > 0 && a * c.strokeOpacity;
      if (e.tagName === 'text') { g.font = `${c.fontWeight} ${c.fontSize} ${c.fontFamily}`; g.textAlign = 'left'; g.fillStyle = c.fill; g.globalAlpha = fill || 0; const t = e.textContent; for (let i = 0; i < Math.min(t.length, e.getNumberOfChars()); i++) { const p = e.getStartPositionOfChar(i); g.fillText(t[i], p.x, p.y); } return; }
      const d = SHAPE[e.tagName](e); if (!d) return; const p = new Path2D(d);
      if (fill) { g.globalAlpha = fill; g.fillStyle = ink(e, c.fill); g.fill(p); }
      if (line) { g.globalAlpha = line; g.strokeStyle = ink(e, c.stroke); g.lineWidth = parseFloat(c.strokeWidth); g.lineCap = c.strokeLinecap; g.lineJoin = c.strokeLinejoin; g.setLineDash(c.strokeDasharray === 'none' ? [] : c.strokeDasharray.split(/[\s,]+/).map(parseFloat)); g.stroke(p); }
    };
    g.save(); paint(svg, 1); g.restore();
  }

  // the finished card. shot(w, h) gives the picture on a canvas
  function print(shot, o) { const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d'), f = document.createElement('canvas'), p = shot(PIC.w, PIC.h); if (!p) return null; f.width = W; f.height = H; frame(f.getContext('2d'), o); g.drawImage(p, PIC.x, PIC.y); g.drawImage(f, 0, 0); return c; }
  return { W, H, PIC, fonts, words, fileName, frame, street, print };
})();
