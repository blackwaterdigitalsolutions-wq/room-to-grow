// The rental buildings on the city map (#468), one for each kind in PLOT in public/js/invest.js. A lot is 46 x 34 with its street at +z. The mall and the stadium fill the big site, 100 x 84.
// Every tenant's windows are panes, so a half empty building is half dark at night: see lightUp in tools.js
import * as T from 'three';
import { Kit } from './tools.js';

const PI = Math.PI, LAWN = '#8fc26b', PAVE = '#d8d0c1', CREAM = '#f3ead6', INK = '#33424b', RED = '#c4452f', TEAL = '#1d8f94', GOLD = '#e9a820', NAVY = '#24568a';
export const SITE = [100, 84], isBig = k => k === 'mall' || k === 'stadium';
// strips of glass round a block, a floor at a time. m: meters between the posts
const bands = (k, w, d, y, floors, fh, o = {}) => k.sides(w, d, (s, z, len) => { const n = Math.max(2, Math.round(len / (o.m || 2.6))); for (let f = 0; f < floors; f++) { if (o.sill !== 0) s.box(len + .2, .3, .3, 0, y + f * fh, z, o.trim || CREAM); for (let i = 0; i < n; i++) s.pane((i - (n - 1) / 2) * len / n, y + f * fh + fh * .56, z + .05, len / n - .35, fh * .62); } }, o.on);
const row = (n, f) => { for (let i = 0; i < n; i++) f(i, i - (n - 1) / 2); };
const front = (k, c = PAVE) => k.box(46, .12, 34, 0, 0, 0, c), trees = (k, xs, z = 14, s = .9) => { for (const x of xs) k.tree(x, z, s, .12, 1); };
const arc = (k, r, d, x, y, z, c) => k.add(new T.CylinderGeometry(r, r, d, 24, 1, false, -PI / 2, PI).rotateX(-PI / 2), x, y, z, c); // half a barrel lying along z
const parked = (k, x, z, c, ry = 0) => k.at(x, .16, z, ry, q => q.box(1.9, .75, 4.2, 0, .25, 0, c).box(1.65, .62, 2.2, 0, 1, -.2, INK));

const DRAW = {
  // five shops under one roof line, every front its own color
  shops(k) {
    front(k); [['BREAD', '#d98f6c', RED, 9], ['BOOKS', '#e8d7b4', TEAL, 11.6], ['BIKES', '#8fa7b5', NAVY, 9], ['TEA', '#c9b37e', '#6d4a7e', 11.6], ['TOYS', '#cf7f68', '#2f7340', 9]].forEach(([n, wall, trim, h], i) => k.at(-17.2 + i * 8.6, 0, -4, 0, q => {
      q.box(8.5, h, 18, 0, .12, 0, wall).box(8.6, .35, 18.2, 0, 4.4, 0, CREAM).roof(8.5, 18, h + .1, trim).ac(1.4, h + .5, -4); q.store(6.8, 0, .12, 9.05, trim).sign(n, 5, .9, trim, '#fff6e2', 0, 5.3, 9.16);
      for (let f = 0; f < (h > 10 ? 2 : 1); f++) for (const x of [-2, 2]) q.win(x, 6.4 + f * 2.7, 9.02, 1.4, 1.6).at(0, 0, 0, PI, s => s.win(x, 6 + f * 2.7, 9.02, 1.3, 1.5)); if (!i || i === 4) q.at(0, 0, 0, i ? PI / 2 : -PI / 2, s => { for (const x of [-6, -2, 2, 6]) s.win(x, 6, 4.27, 1.4, 1.6); });
    })); trees(k, [-20, -8.6, 8.6, 20], 13.5, .8); for (const x of [-14, 0, 14]) k.box(2.8, .5, .8, x, .12, 12.4, '#a8713f'); k.table(-4.6, 8.6, .12, TEAL).table(4.6, 8.6, .12, TEAL);
  },
  // brick, three stairs and a green in front
  flats(k) {
    front(k, LAWN); k.box(3, .06, 14, 0, .12, 10, PAVE).box(40, .06, 2.4, 0, .12, 5.6, PAVE);
    for (const s of [-1, 1]) k.at(s * 10.6, 0, -6, 0, q => { q.box(20.8, 17, 14, 0, .12, 0, s < 0 ? '#b8674a' : '#c98a5e').box(21, 1, 14.2, 0, .12, 0, '#8c4f3a').roof(20.8, 14, 17.1, CREAM).ac(-4, 17.6, -3).ac(5, 17.6, -2).loft(0, 17.6, -4.4, '#c98a5e').skylights(3, -7.4, 17.6, 2.6).pipes(4.6, 17.6, 3.4); q.grid(20.8, 14, .4, 5, 3.3, { gap: 3.4, ww: 1.5, wh: 1.7, on: s < 0 ? 'nw' : 'ne' }); q.box(4, 17.6, 1, 0, .12, 7.2, '#8c4f3a').door(0, .12, 7.76, INK); for (let f = 1; f < 5; f++) q.pane(0, 1.4 + f * 3.3, 7.74, 1.8, 1.9);
      for (let f = 0; f < 5; f++) for (const x of [-7.4, 7.4]) { q.pane(x, 1.9 + f * 3.3, 7.06, 3.4, 2.1).box(.12, 2.1, .1, x, .85 + f * 3.3, 7.08, CREAM); if (f) q.box(4.4, .2, 1.7, x, .5 + f * 3.3, 7.8, CREAM).rail(4.3, x, .7 + f * 3.3, 8.6, INK); } });
    trees(k, [-19, -12, 12, 19], 12, 1); k.hedge(16, .9, -12, 15.8, .12).hedge(16, .9, 12, 15.8, .12); row(6, i => k.bush(-15 + i * 6, 8.4, .5, .12, i % 2 ? '#e4586a' : '#f0b429'));
  },
  // saw-tooth roof, four doors, two trucks waiting
  depot(k) {
    front(k, '#8b9196'); k.box(42, 8, 19, 0, .12, -6.5, '#a9b7b7').box(42.2, 1, 19.2, 0, .12, -6.5, '#6d7f82').box(42.3, .9, 19.3, 0, 7.3, -6.5, NAVY);
    row(6, (i, m) => k.at(m * 7, 8.1, -6.5, 0, q => { q.slab([[-3.5, 0], [3.5, 0], [-3.5, 3.2]], 19, 0, 0, 0, '#c9d2d2'); q.at(-3.5, 0, 0, -PI / 2, s => row(6, (j, n) => s.pane(n * 3.1, 1.6, .04, 2.8, 2.3))); }));
    row(4, (i, m) => k.at(m * 9.4, 0, 3.05, 0, q => { q.box(7, 5.6, .3, 0, .9, 0, CREAM).box(6.2, 5, .3, 0, .9, .08, i === 1 ? '#3a4147' : '#d9a441'); for (let j = 1; j < 5; j++) q.box(6.2, .12, .34, 0, .9 + j, .08, '#8f6f2c'); q.box(7, .9, 1.4, 0, .12, .6, '#6d7f82').lamp(.25, 0, 6.9, .5); })); k.sign('DEPOT', 9, 1.5, NAVY, '#ffffff', 0, 7.75, 3.2);
    const lorry = (x, c) => k.at(x, .12, 10.4, PI / 2, q => { q.box(8.4, 3.2, 2.7, .6, 1, 0, CREAM).box(8.42, .5, 2.72, .6, 2, 0, c).box(2.2, 2.6, 2.6, -5, .7, 0, c).box(.1, 1, 2.2, -6.1, 1.9, 0, INK); for (const a of [-4.8, 1.6, 3.6]) for (const z of [-1.2, 1.2]) q.at(a, .5, z, 0, s => s.add(new T.CylinderGeometry(.55, .55, .35, 10).rotateX(PI / 2), 0, 0, 0, '#22272c')); }); lorry(-4.7, RED); lorry(14.1, TEAL);
    row(8, (i, m) => k.box(.2, .03, 9, m * 4.7, .12, 10, '#f3e9c8')); row(3, i => k.box(1.6, 1.3, 1.6, -18 + i * 1.9, .12, 6 + i % 2, '#b48a5e'));
  },
  // six floors of long windows on a glass ground floor
  desks(k) {
    front(k); k.box(34, 22.6, 17, 0, .12, -5, '#dccfb4'); k.at(0, 0, -5, 0, q => { bands(q, 34, 17, 4.6, 5, 3.6, { trim: '#b98f5a', m: 2.9 }); q.sides(34, 17, (s, z, len) => { const n = Math.round(len / 4.2); for (let i = 0; i < n; i++) s.pane((i - (n - 1) / 2) * len / n, 2.2, z + .05, len / n - .5, 3.2); for (let i = 0; i <= n; i++) s.box(.5, 4.4, .7, -len / 2 + i * len / n, .12, z, '#8c6a44'); }); q.roof(34, 17, 22.8, '#8c6a44').box(12, 3, 7, -5, 23.2, -2, '#b9ab90').ac(6, 23.3, -3).ac(9, 23.3, -3).ac(12, 23.3, 2).skylights(5, -12.6, 23.3, 4.6, 2.8).duct(8, 6.4, 23.3, 5).pipes(-14.6, 23.3, -5); });
    k.box(9, .4, 4.4, 0, 4, 5, INK).box(.3, 4, .3, -4, .12, 6.8, INK).box(.3, 4, .3, 4, .12, 6.8, INK).box(7, .05, 9, 0, .12, 9, '#efe6d3'); trees(k, [-18, -11, 11, 18], 12.4, .95); for (const x of [-14.5, 14.5]) k.hedge(8, 1.2, x, 7.8, .12);
  },
  // two rows of shops and a street of glass between them
  arcade(k) {
    front(k); for (const s of [-1, 1]) k.at(s * 13.6, 0, -4, 0, q => { q.box(15.6, 11.4, 23, 0, .12, 0, '#e6d8bc').box(15.9, .5, 23.3, 0, 5.4, 0, '#b0835a').roof(15.6, 23, 11.5, '#b0835a').ac(s * 3, 12, -6).skylights(4, -4, 12, 3).skylights(4, -4, 12, 7).loft(s * 4, 12, -1).pipes(s * -3, 12, -8); q.store(6.6, -3.8, .12, 11.55, s < 0 ? RED : '#2f7340').store(6.6, 3.8, .12, 11.55, s < 0 ? GOLD : NAVY); for (const x of [-5.4, -1.8, 1.8, 5.4]) q.arch(x, 6.6, 11.55, 1.9, 2.2); q.at(0, 0, 0, s * PI / 2, w => { for (const x of [-9, -5.4, -1.8, 1.8, 5.4, 9]) w.arch(x, 6.6, 7.85, 1.9, 2.2).pane(x, 2.6, 7.88, 2.6, 2.8); }); });
    k.box(11.4, .1, 23, 0, .12, -4, '#efe2c4'); arc(k, 5.9, 23.4, 0, 11.6, -4, '#a9d3d8'); for (let i = 0; i < 8; i++) k.at(0, 11.6, -15.7 + i * 3.35, 0, q => q.add(new T.TorusGeometry(5.95, .16, 5, 18, PI), 0, 0, 0, '#ffffff'));
    k.box(11.4, 1.2, .8, 0, 11, 7.6, '#b0835a').box(1.4, 11, 1.4, -5.6, .12, 7.8, CREAM).box(1.4, 11, 1.4, 5.6, .12, 7.8, CREAM).pane(0, 3, 7.4, 8.6, 5.4); k.at(0, 11.7, 7.75, 0, q => { const g = new T.CircleGeometry(5.6, 16, 0, PI); g.deleteAttribute('uv'); g.applyMatrix4(q.m); q.w.push(g); row(5, (i, m) => q.box(.12, Math.sqrt(31 - m * m * 3.6), .1, m * 1.9, 0, .06, '#ffffff')); }); k.sign('ARCADE', 8.4, 1.5, '#8c2f3c', '#ffdf95', 0, 8.7, 8.1).box(8.8, 1.9, .3, 0, 7.75, 7.8, '#8c2f3c');
    trees(k, [-20, -9, 9, 20], 13.4, .85); for (const x of [-3.6, 3.6]) k.topiary(x, 9.6, 1, .12);
  },
  // twenty floors with a balcony line on each
  tower(k) {
    front(k, LAWN); k.box(26, .06, 20, 0, .12, 4, PAVE).box(28, 5, 18, 0, .12, -3, '#b9a284').box(28.4, .5, 18.4, 0, 5, -3, CREAM); k.at(0, 0, -3, 0, q => q.sides(28, 18, (s, z, len) => { const n = Math.round(len / 4); for (let i = 0; i < n; i++) s.pane((i - (n - 1) / 2) * len / n, 2.6, z + .05, len / n - .7, 3); }));
    k.box(20, 62, 14, 0, 5.4, -3, '#ead9bd'); k.at(0, 5.6, -3, 0, q => { for (let f = 0; f < 20; f++) { const y = f * 3.08; q.box(20.8, .28, 16.6, 0, y, 0, f % 5 ? '#c9b08c' : '#a5583c').box(20.8, .9, .12, 0, y + .28, 8.24, '#a9c7cc').box(20.8, .9, .12, 0, y + .28, -8.24, '#a9c7cc'); q.sides(20, 14, (s, z, len) => { const n = Math.round(len / 3.3); for (let i = 0; i < n; i++) s.pane((i - (n - 1) / 2) * len / n, y + 1.7, z + .05, len / n - .7, 2.1); }); } q.roof(20, 14, 61.9, '#a5583c').box(8, 4, 6, -3, 62.3, -1, '#c9b08c').cyl(1.8, 1.8, 3, 5, 62.3, 0, '#8b9498', 12); });
    k.box(7, .4, 4, 0, 4, 7.6, INK).door(0, .12, 6.06, INK); trees(k, [-20, -17, 17, 20], 12, 1.05); trees(k, [-19, 19], -4, 1.1); trees(k, [-19, 19], -12, 1); k.hedge(10, .9, -9, 14.6, .12).hedge(10, .9, 9, 14.6, .12);
  },
  // glass, stepped twice, with its own square in front
  offices(k) {
    front(k, '#cfc8ba'); k.box(30, 7, 19, 0, .12, -4, '#46616a').box(30.4, .6, 19.4, 0, 6.8, -4, '#dfe8ea'); k.at(0, 0, -4, 0, q => q.sides(30, 19, (s, z, len) => { const n = Math.round(len / 3); for (let i = 0; i < n; i++) s.pane((i - (n - 1) / 2) * len / n, 3.6, z + .05, len / n - .3, 5.4); }));
    [[24, 15.4, 7.2, 14], [18.6, 12.4, 53.6, 6], [12.6, 9, 73.6, 3]].forEach(([w, d, y, n]) => k.at(0, 0, -4, 0, q => { q.box(w, n * 3.3 + .4, d, 0, y, 0, '#55818f'); bands(q, w, d, y, n, 3.3, { trim: '#cfe0e2', m: 2 }); q.sides(w, d, (s, z, len) => { for (const x of [-len / 2, len / 2]) s.box(.7, n * 3.3 + 1, .5, x, y, z, '#dfe8ea'); }); q.box(w + .5, .8, d + .5, 0, y + n * 3.3 + .2, 0, '#dfe8ea'); }));
    k.cyl(.16, .4, 15, 0, 84, -4, '#dfe8ea', 8).ball(.5, 0, 99, -4, RED, 1).lamp(.45, 0, 99.3, -4); k.box(9, .5, 4, 0, 5, 7, '#dfe8ea'); k.cyl(3.4, 3.6, .7, -13, .12, 11, '#dfe8ea', 20).cyl(3, 3, .06, -13, .8, 11, '#4fb9d3', 20).cyl(.5, .8, 3.4, -13, .6, 11, '#b98f5a', 6); trees(k, [-20, 12, 16.5, 21], 12.4, .95); trees(k, [-20, 20], -2, .95);
  },
  // a hall of glass between two long floors of windows, and somewhere to leave the car
  mall(k) {
    k.box(100, .12, 84, 0, 0, 0, '#5f666e').box(100, .06, 12, 0, .12, 36, PAVE); const z0 = -14;
    for (const s of [-1, 1]) k.at(s * 30, 0, z0, 0, q => { q.box(34, 13, 44, 0, .12, 0, '#eadfc8').box(34.4, 1.5, 44.4, 0, 11.6, 0, s < 0 ? RED : TEAL).box(34, .1, 44, 0, 13.12, 0, '#a9a79c'); q.sides(34, 44, (w, z, len) => { const n = Math.round(len / 4.6); for (let f = 0; f < 2; f++) for (let i = 0; i < n; i++) w.pane((i - (n - 1) / 2) * len / n, 2.7 + f * 5.2, z + .05, len / n - .9, 3.6); w.box(len, .5, .5, 0, 5.2, z, CREAM); }); for (const x of [-10, -3, 4, 11]) for (const z of [-14, 0, 13]) q.ac(x, 13.2, z); q.box(9, 4, 9, 0, 13.2, 7, '#d3c7ab').duct(12, -8, 13.2, -8).duct(12, 8, 13.2, 3.4).skylights(5, -13, 13.2, -18.6, 3.2); });
    k.box(27, .1, 46, 0, .12, z0, '#efe2c4').box(26.4, 14, 43, 0, .12, z0 - .6, '#a9d3d8'); arc(k, 13.2, 46, 0, 14, z0, '#a9d3d8'); for (let i = 0; i < 9; i++) k.at(0, 14, z0 - 23 + i * 5.75, 0, q => q.add(new T.TorusGeometry(13.3, .26, 5, 26, PI), 0, 0, 0, '#ffffff'));
    k.at(0, 0, z0 + 21, 0, q => { row(7, (i, m) => q.pane(m * 3.6, 7, .1, 3.2, 12.6).box(.3, 14, .3, (m + .5) * 3.6, .12, .1, '#ffffff')); }); k.at(0, 14.05, z0 + 23.1, 0, q => { const g = new T.CircleGeometry(12.8, 22, 0, PI); g.deleteAttribute('uv'); g.applyMatrix4(q.m); q.w.push(g); row(9, (i, m) => q.box(.2, Math.sqrt(Math.max(0, 163 - m * m * 7.6)), .16, m * 2.75, 0, .06, '#ffffff')); }); k.box(18, 3.4, 1, 0, 13, z0 + 23.6, NAVY).sign('THE GALLERIA', 17, 2.8, NAVY, '#fff6e2', 0, 14.7, z0 + 24.2).box(20, .5, 7, 0, 6, z0 + 25.4, '#ffffff').box(.4, 6, .4, -9, .12, z0 + 28, '#ffffff').box(.4, 6, .4, 9, .12, z0 + 28, '#ffffff');
    const C = [RED, CREAM, NAVY, '#cfd6d8', GOLD, TEAL, '#4a4f57', '#ffffff']; for (const s of [-1, 1]) for (let r = 0; r < 2; r++) row(9, (i, m) => { const x = s * 28 + m * 4.1, z = 14.5 + r * 10.5; k.box(.16, .03, 5, x - 2.05, .12, z, '#f3e9c8'); if ((i * 5 + r * 3 + (s > 0 ? 1 : 0)) % 7 > 1) parked(k, x, z, C[(i * 3 + r + (s > 0 ? 4 : 0)) % 8], i % 2 * PI); });
    k.box(7, .06, 30, 0, .12, 21, PAVE); for (const x of [-46, -36, -26, -16, 16, 26, 36, 46]) k.tree(x, 36, 1.1, .16, 1); for (const x of [-5, 5]) for (const z of [15, 22, 29]) k.tree(x, z, .9, .16, 1);
  },
  // a bowl round a green field, four masts, and a gate on the street
  stadium(k) {
    k.box(100, .12, 84, 0, 0, 0, PAVE); const ring = (a, b, y0, y1, c, n = 40, a2 = a, b2 = b) => { const g = new T.CylinderGeometry(1, 1, 1, n, 1, true), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const up = p.getY(i) > 0; p.setXYZ(i, p.getX(i) * (up ? a2 : a), up ? y1 : y0, p.getZ(i) * (up ? b2 : b)); } g.computeVertexNormals(); k.raw(g, c, .8); }, Z = -4;
    const inside = (a, b, y0, a2, b2, y1, c) => { const n = 40, v = []; for (let i = 0; i < n; i++) { const t = i * 2 * PI / n, u = (i + 1) * 2 * PI / n, P = (t, a, b, y) => [Math.cos(t) * a, y, Math.sin(t) * b]; v.push(...P(t, a, b, y0), ...P(u, a2, b2, y1), ...P(t, a2, b2, y1), ...P(t, a, b, y0), ...P(u, a, b, y0), ...P(u, a2, b2, y1)); } const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(v, 3)); g.computeVertexNormals(); k.raw(g, c); };
    k.at(0, 0, Z, 0, () => { ring(44, 33, .12, 15, '#e6dcc6'); ring(46.5, 35.5, 15, 17, CREAM, 40, 47, 36); inside(33, 22, 17.4, 47, 36, 17, '#ffffff'); inside(31, 20.6, 8, 41, 30.4, 15.6, RED); inside(23, 14, 1.6, 31, 21.4, 7.4, NAVY); inside(30.4, 20.2, 7.4, 31.4, 21, 8, CREAM); });
    k.at(0, 0, Z, 0, q => { const oval = (a, b, y, c) => { const g = new T.CircleGeometry(1, 40).rotateX(-PI / 2); g.scale(a, 1, b); q.add(g, 0, y, 0, c); }; oval(43.6, 32.6, .16, '#c9a86a'); oval(24, 15, 1.7, '#5fa653'); for (let i = 0; i < 4; i++) q.box(4.4, .04, 20 + (i === 1 || i === 2 ? 5 : 0), -13.2 + i * 8.8, 1.72, 0, '#76bb62'); q.box(.3, .03, 24, 0, 1.78, 0, '#ffffff'); q.add(new T.RingGeometry(3.6, 3.9, 24).rotateX(-PI / 2), 0, 1.79, 0, '#ffffff');
      for (let i = 0; i < 30; i++) { const t = i * PI / 15, x = Math.cos(t) * 44, z = Math.sin(t) * 33; q.at(x, 0, z, Math.atan2(Math.cos(t) / 44, Math.sin(t) / 33), s => { s.box(.9, 15, 1.4, 0, .12, .3, CREAM).pane(3.9, 5, -.1, 5.4, 5.4).pane(3.9, 11.6, -.1, 5.4, 3.4); }); }
      for (let i = 0; i < 20; i++) { const t = (i + .5) * PI / 10, c = Math.cos(t), n = Math.sin(t); for (const [a, b, y, a2, b2, y2] of [[31, 20.6, 8, 41, 30.4, 15.6], [23, 14, 1.6, 31, 21.4, 7.4]]) q.at((a + a2) / 2 * c, (y + y2) / 2, (b + b2) / 2 * n, -Math.atan2(n * (b2 - b), c * (a2 - a)), s => s.at(0, 0, 0, 0, w => w.add(new T.BoxGeometry(Math.hypot((a2 - a) * c, (b2 - b) * n, y2 - y), .3, .5).rotateZ(Math.atan2(y2 - y, Math.hypot((a2 - a) * c, (b2 - b) * n))), 0, .1, 0, '#e6dcc6'))); } // aisles between the seats
      for (const [x, z] of [[-38, -28], [38, -28], [-38, 28], [38, 28]]) q.at(x, 0, z, PI / 4, s => { s.cyl(.4, .7, 34, 0, .12, 0, '#8b9498', 8).box(9, 4.6, .6, 0, 32, 0, '#55606a'); for (let i = 0; i < 8; i++) s.lamp(.75, -3.3 + (i % 4) * 2.2, 33.2 + (i >> 2) * 2.2, .5); }); });
    k.box(24, 9, 5, 0, .12, 31, NAVY).box(24.6, 1, 5.6, 0, 9, 31, CREAM).sign('STADIUM', 18, 3, NAVY, '#ffdf95', 0, 7, 33.56); row(4, (i, m) => k.pane(m * 5.4, 2.6, 33.56, 3.8, 4)); for (const x of [-46, -39, -32, -25, -18, 18, 25, 32, 39, 46]) k.tree(x, 38, 1.1, .12, 1); for (const x of [-20, 0, 20]) k.flag(x, 10, x ? 36 : 31, x ? RED : GOLD, 6);
  }
};
export const KINDS = Object.keys(DRAW);
// what the colors above are made of, close up: see surface.js (#862)
const MADE = { [LAWN]: 'lawn', [PAVE]: 'slab', '#cfc8ba': 'slab', '#efe2c4': 'slab', '#efe6d3': 'slab', '#8b9196': 'tar', '#5f666e': 'tar', '#d98f6c': 'brick', '#cf7f68': 'brick', '#8fa7b5': 'brick', '#e8d7b4': 'plaster', '#c9b37e': 'plaster', '#b8674a': 'brick', '#c98a5e': 'brick', '#8c4f3a': 'brick', '#a9b7b7': 'panel', '#c9d2d2': 'seam', '#dccfb4': 'stone', '#b9ab90': 'panel', '#e6d8bc': 'stone', '#ead9bd': 'panel', '#b9a284': 'stone', '#eadfc8': 'panel', '#a9a79c': 'felt', '#e6dcc6': 'panel', '#c9a86a': 'gravel', '#a8713f': 'deck', '#d3c7ab': 'panel' };
for (const id of KINDS) { const f = DRAW[id]; DRAW[id] = k => { k.made = MADE; f(k); }; }
// b: { k, wide } wide: it stands on a hotel's lot, which is longer, so the rest is a garden
export function rental(b, k = new Kit()) { drawRental(b, k); return k.done('rental'); }
export function drawRental(b, k) { if (b.wide) { k.box(71, .1, 36, 0, 0, 0, LAWN); for (const s of [-1, 1]) for (const [x, z] of [[27, -12], [31, -4], [27, 5], [32, 12]]) k.tree(s * x, z, 1.05, .1, 1); } DRAW[b.k](k); }
// an empty lot, behind a low fence, with a board that says what may go there
export function rentLot(big) {
  const k = new Kit(), [w, d] = big ? SITE : [46, 34], post = '#5b7f96'; k.box(w, .12, d, 0, 0, 0, '#d3b98a');
  for (const z of [-d / 2 + .4, d / 2 - .4]) { k.box(w, .14, .14, 0, .9, z, post); row(Math.round(w / 5) + 1, i => k.box(.3, 1.2, .3, -w / 2 + .3 + i * (w - .6) / Math.round(w / 5), 0, z, post)); }
  for (const x of [-w / 2 + .4, w / 2 - .4]) { k.box(.14, .14, d, x, .9, 0, post); row(Math.round(d / 5) + 1, i => k.box(.3, 1.2, .3, x, 0, -d / 2 + .3 + i * (d - .6) / Math.round(d / 5), post)); }
  for (let i = 0; i < w * d / 130; i++) k.bush((i * 37 % 97 / 97 - .5) * (w - 6), (i * 61 % 89 / 89 - .5) * (d - 14) - 4, .4 + i % 5 * .1, .1);
  k.at(0, 0, d / 2 - 5, PI / 4, q => q.box(.5, 6, .5, -5, 0, 0, '#5b3a24').box(.5, 6, .5, 5, 0, 0, '#5b3a24').box(13, 4.4, .4, 0, 3, 0, '#ffffff').sign(big ? 'BIG SITE' : 'TO BUILD', 12.2, 3.6, NAVY, '#ffffff', 0, 5.2, .26)); return k.done('rentlot');
}
// Takes away what a city drew on its rental lots, so the game can put up what really stands there. lots: [x, z, turn, half as wide, half as deep]
export function clearLots(town, lots) {
  const M = new T.Matrix4(), v = new T.Vector3(), on = (x, z) => lots.some(([X, Z, r, a, b]) => { const c = Math.cos(r), s = Math.sin(r), p = x - X, q = z - Z; return Math.abs(p * c - q * s) < a && Math.abs(p * s + q * c) < b; }), reach = lots.map(l => [l[0], l[1], Math.hypot(l[3], l[4])]);
  town.updateMatrixWorld(true); town.traverse(m => {
    if (m.isInstancedMesh) { let hit = 0; for (let i = 0; i < m.count; i++) { m.getMatrixAt(i, M); if (!on(M.elements[12], M.elements[14])) continue; M.elements[13] = -900; m.setMatrixAt(i, M); if (m.userData.list) M.toArray(m.userData.list, i * 16); hit = 1; } if (hit) m.instanceMatrix.needsUpdate = true; return; }
    if (!m.isMesh) return; const g = m.geometry; if (!g.boundingBox) g.computeBoundingBox(); const q = g.boundingBox.clone().applyMatrix4(m.matrixWorld); if (!reach.some(([x, z, r]) => q.max.x > x - r && q.min.x < x + r && q.max.z > z - r && q.min.z < z + r)) return;
    const p = g.attributes.position, ix = g.index && g.index.array, N = ix ? ix.length : p.count, dead = new Uint8Array(p.count), keep = []; for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i).applyMatrix4(m.matrixWorld); dead[i] = v.y > -.4 && on(v.x, v.z) ? 1 : 0; }
    for (let i = 0; i < N; i += 3) { const a = ix ? ix[i] : i, b = ix ? ix[i + 1] : i + 1, c = ix ? ix[i + 2] : i + 2; if (!(dead[a] && dead[b] && dead[c])) keep.push(a, b, c); }
    if (keep.length === N) return; if (!keep.length) { m.visible = false; m.userData.empty = 1; return; } const h = g.clone(); h.setIndex(keep); m.geometry = h; });
}
