// The parts every indoor picture is made of: people, furniture, floors, walls, and what wear does to them. Looks only, no rules.
// The floors of a hotel are in inside.js and inside-extras.js. A head office floor can be built from the same parts.
import { T, clamp } from './tools.js';

export const SIZE = { W: 20, D: 14, H: 3.5 }; // the floor being built: wide, deep, and how tall its walls are. Set it with floorOf()
export const floorOf = (W = 20, D = 14, H = 3.5) => Object.assign(SIZE, { W, D, H });
export const Q = Math.PI / 2, BRASS = '#d9a441', INK = '#22313a', WHITE = '#fbf7ee', LINEN = '#ffffff';
export const shade = (c, n, to = '#000000') => new T.Color(c).lerp(new T.Color(to), n);
export const SKIN = ['#f0c9a4', '#a86f4a', '#e3b083', '#6f4630', '#f4d6b8', '#8a5a3c'], HAIR = ['#3b2a20', '#1f1b1a', '#8a5a2c', '#c9a05a', '#6b6b70', '#5a2f22'], COAT = ['#c9573f', '#3f7f8c', '#e2a93b', '#6a5a93', '#4d8a57', '#d97f9a', '#31526e', '#efe6d6'], LEGS = ['#31404c', '#5b4a3c', '#2c363d', '#8b7f6d'];

// ---------- people ----------
// pose: stand, sit or lie. Fronts face +z
export function man(k, r, x, y, z, ry, { pose = 'stand', coat, legs, hat, bag, arm, cup, book, size = 1 } = {}) {
  const from = k.b.length; k.people = (k.people || 0) + 1;
  const c = coat || COAT[r() * COAT.length | 0], l = legs || LEGS[r() * LEGS.length | 0], sk = SKIN[r() * SKIN.length | 0], hr = HAIR[r() * HAIR.length | 0], long = r() < .45;
  k.at(x, y, z, ry, q => {
    const head = (h, zz = 0) => { q.ball(.25, 0, h, zz, sk, 2).add(new T.SphereGeometry(.275, 12, 7, 0, Math.PI * 2, 0, Math.PI * .52), 0, h + .02, zz - .03, hr); if (long) q.box(.46, .42, .16, 0, h - .34, zz - .2, hr); if (hat) q.cyl(.24, .26, .2, 0, h + .16, zz - .02, hat, 12); };
    if (pose === 'lie') { q.ball(.24, 0, .16, 0, sk, 2).add(new T.SphereGeometry(.26, 12, 7, 0, Math.PI * 2, 0, Math.PI * .6).rotateX(-Q), 0, .16, -.05, hr); return; }
    if (pose === 'sit') { for (const s of [-.13, .13]) q.box(.2, .2, .62, s, .5, .24, l).box(.19, .52, .2, s, 0, .5, l).box(.2, .1, .34, s, 0, .57, INK); q.cyl(.24, .3, .74, 0, .5, -.05, c, 10); for (const s of [-1, 1]) q.at(s * .3, .92, .06, 0, a => a.box(.13, .13, .5, 0, 0, .16, c).ball(.09, 0, .08, .42, sk, 1)); head(1.5, -.03); if (book) q.box(.5, .04, .34, 0, 1.02, .56, '#f7f3ea').box(.54, .03, .38, 0, 1, .56, '#8e2f36'); if (cup) q.cyl(.08, .06, .14, .3, 1.06, .5, '#ffffff', 8); return; }
    for (const s of [-.13, .13]) q.box(.2, .8, .22, s, .04, 0, l).box(.2, .1, .34, s, 0, .06, INK);
    q.cyl(.23, .31, .76, 0, .8, 0, c, 10); for (const s of [-1, 1]) { if (arm && s > 0) q.at(.32, 1.3, .1, 0, a => a.box(.13, .13, .52, 0, 0, .2, c).ball(.09, 0, .07, .5, sk, 1)); else q.cyl(.085, .075, .62, s * .34, .86, .02, c, 7).ball(.09, s * .34, .82, .04, sk, 1); }
    head(1.82); if (bag) q.box(.46, .62, .24, .58, .08, 0, bag).box(.05, .32, .05, .58, .7, -.06, '#8b9498').box(.3, .05, .05, .58, 1, -.06, INK);
  });
  if (size !== 1) { const o = new T.Vector3(x, y, z).applyMatrix4(k.m); for (const g of k.b.slice(from)) g.translate(-o.x, -o.y, -o.z).scale(size, size, size).translate(o.x, o.y, o.z); }
}

// ---------- furniture ----------
export const soft = (k, w, h, d, x, y, z, c, b = .08) => k.slab([[-w / 2 + b, b], [w / 2 - b, b], [w / 2 - b, h - b], [-w / 2 + b, h - b]], d, x, y, z, c, b); // a box with its edges rounded off
export const sofa = (k, w, c, c2) => { soft(k, w, .5, 1.05, 0, .08, 0, c); soft(k, w, 1.02, .34, 0, .1, -.42, c, .1); for (const s of [-1, 1]) soft(k, .3, .78, 1.05, s * (w / 2 - .12), .08, 0, c, .1); const n = Math.round(w / 1.1); for (let i = 0; i < n; i++) soft(k, (w - .5) / n - .05, .2, .72, -w / 2 + .25 + (i + .5) * (w - .5) / n, .54, .1, c, .06); if (c2) k.at(-w / 2 + .62, .72, -.1, .35, q => soft(q, .5, .46, .18, 0, 0, 0, c2, .07)); for (const s of [-1, 1]) k.box(.1, .12, .1, s * (w / 2 - .2), 0, .4, INK); };
export const lampshade = (k, x, y, z, s = 1, c = '#fff1cf') => { k.cyl(.05 * s, .16 * s, .1, x, y, z, BRASS, 10).cyl(.035, .035, .5 * s, x, y, z, BRASS, 6).cyl(.17 * s, .3 * s, .34 * s, x, y + .46 * s, z, c, 14).lamp(.13 * s, x, y + .56 * s, z); };
export const floorLamp = (k, x, z) => { k.cyl(.22, .26, .08, x, 0, z, BRASS, 14).cyl(.035, .035, 1.6, x, 0, z, BRASS, 6).cyl(.22, .38, .42, x, 1.55, z, '#fff1cf', 14).lamp(.16, x, 1.72, z); };
export const fern = (k, r, x, z, s = 1, pot = '#c9764f') => { k.cyl(.36 * s, .26 * s, .5 * s, x, 0, z, pot, 14).cyl(.38 * s, .38 * s, .08, x, .46 * s, z, pot, 14); for (let i = 0; i < 9; i++) { const a = i * .7 + r(), l = (.9 + r() * .5) * s, g = new T.PlaneGeometry(.3 * s, l, 1, 3), p = g.attributes.position; for (let j = 0; j < p.count; j++) { const u = p.getY(j) / l + .5; p.setX(j, p.getX(j) * Math.sin(Math.PI * Math.min(.96, u + .12))); p.setZ(j, u * u * .7 * s); } g.computeVertexNormals(); const b = g.clone(), ix = b.index.array; for (let j = 0; j < ix.length; j += 3) [ix[j], ix[j + 1]] = [ix[j + 1], ix[j]]; b.computeVertexNormals(); for (const m of [g, b]) { m.translate(0, l / 2, 0).rotateY(a); k.add(m, x, .46 * s, z, ['#3f8a4d', '#5a9f56', '#2f7350'][i % 3], .7); } } };
export const rug = (k, w, d, x, z, [a, b]) => { k.box(w, .03, d, x, 0, z, b).box(w - .3, .035, d - .3, x, 0, z, a).box(w - .62, .04, d - .62, x, 0, z, b).box(w - .72, .045, d - .72, x, 0, z, a); };
export const picture = (k, kind, w, h, r) => { // hangs on a wall that faces +z
  const f = kind === 'oil' ? BRASS : kind === 'sea' ? '#ffffff' : INK; k.box(w + .22, h + .22, .1, 0, -.11, 0, f).box(w, h, .04, 0, 0, .05, kind === 'oil' ? '#8fb0b0' : kind === 'sea' ? '#a9dcea' : '#f4efe4');
  if (kind === 'line') { const c = ['#d98a4a', '#2f6f7c', '#e2c04b']; k.box(w * .42, h * .5, .05, -w * .16, h * .16, .05, c[r() * 3 | 0]).box(w * .3, h * .3, .06, w * .14, h * .48, .05, c[r() * 3 | 0]); return; }
  if (kind === 'sea') { k.box(w, h * .42, .05, 0, 0, .05, '#2f9cb0').box(w, h * .12, .06, 0, 0, .05, '#f4e0b4').slab([[0, 0], [w * .16, 0], [0, h * .42]], .06, w * (r() * .4 - .2), h * .34, .08, '#ffffff'); return; }
  k.box(w, h * .34, .05, 0, 0, .05, '#5d7a4c').slab([[-w / 2, 0], [w * .05, 0], [-w * .2, h * .3]], .05, 0, h * .32, .07, '#6d6a72').slab([[-w * .1, 0], [w / 2, 0], [w * .24, h * .22]], .05, 0, h * .32, .075, '#7d8a83');
};
export const window_ = (k, w, h, c, night, out = '#8fbf8a') => { k.box(w + .3, h + .3, .12, 0, -.15, 0, WHITE).box(w, h, .05, 0, 0, .06, night ? '#2b4a66' : '#a9d9e8').box(w, h * .3, .055, 0, 0, .06, night ? '#26394a' : out).box(.08, h, .08, 0, 0, .08, WHITE).box(w, .08, .08, 0, h * .55, .08, WHITE); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) k.cyl(.11, .15, h + .5, s * (w / 2 + .1 + i * .2), -.3, .16, c, 7); rod(k, w + 1.5, 0, h + .24, .18, BRASS); };
export const rod = (k, l, x, y, z, c, r = .05, along = 'x') => k.add(new T.CylinderGeometry(r, r, l, 8)[along === 'x' ? 'rotateZ' : 'rotateX'](Q), x, y, z, c);

// many flat pieces of floor in one go
export function tiles(k, [x0, z0, x1, z1], y, sx, sz, color, shift = 0) {
  k.box(x1 - x0, .004, z1 - z0, (x0 + x1) / 2, y - .006, (z0 + z1) / 2, new T.Color(color(0, 0)).lerp(new T.Color('#2a1d14'), .38)); const pos = [], nor = [], col = [], c = new T.Color(); let row = 0; for (let z = z0; z < z1 - .01; z += sz, row++) { let i = 0; for (let x = x0 - (row % 2 ? shift : 0); x < x1 - .01; x += sx, i++) { const a = Math.max(x0, x) + .02, b = Math.min(x1, x + sx) - .02, d = Math.min(z1, z + sz) - .02; if (b - a < .05) continue; c.set(color(i, row)); pos.push(a, y, z + .02, a, y, d, b, y, d, a, y, z + .02, b, y, d, b, y, z + .02); for (let j = 0; j < 6; j++) { nor.push(0, 1, 0); col.push(c.r * 255, c.g * 255, c.b * 255, 255); } } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(pos, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3)); g.setAttribute('color', new T.BufferAttribute(new Uint8Array(col), 4, true)); g.applyMatrix4(k.m); k.b.push(g);
}
// the two walls that face the camera and the slab they stand on. Papered, with wood below and a rail
export function shell(k, p, { wall = p.wall, low = p.low, stripe = true } = {}) {
  const { W, D, H: tall } = SIZE;
  const dark = '#4b3b31'; k.box(W + .7, .55, D + .7, -.05, -.56, -.05, '#d9cbb2').box(W + .72, .16, D + .72, -.05, -.72, -.05, dark);
  k.box(W + .35, tall, .35, -.17, 0, -D / 2 - .17, wall).box(.35, tall, D, -W / 2 - .17, 0, 0, wall).box(W + .4, .14, .4, -.17, tall, -D / 2 - .17, WHITE).box(.4, .14, D + .05, -W / 2 - .17, tall, 0, WHITE);
  const faces = [[W, 0, 0, -D / 2, 0], [D, Q, -W / 2, 0, 0]]; for (const [l, ry, x, z] of faces) k.at(x, 0, z, ry, q => { if (p.panel === false) { q.box(l, .22, .1, 0, 0, .05, p.trim).box(l, .16, .16, 0, tall - .16, .06, p.trim); return; } q.box(l, 1.05, .06, 0, 0, .03, low).box(l, .1, .14, 0, 1.05, .05, p.trim).box(l, .16, .1, 0, 0, .06, p.trim).box(l, .16, .16, 0, tall - .16, .06, p.trim); const n = Math.round(l / 1.25); for (let i = 0; i < n; i++) q.box(l / n - .28, .66, .03, -l / 2 + (i + .5) * l / n, .27, .06, p.trim).box(l / n - .38, .56, .035, -l / 2 + (i + .5) * l / n, .32, .065, low); if (stripe) { const c = new T.Color(wall).lerp(new T.Color('#ffffff'), .1); for (let i = 0; i < l / .8; i++) q.box(.34, tall - 1.35, .012, -l / 2 + .4 + i * .8, 1.16, .006, c); } });
}
export const ground = (k, p, r, box = [-SIZE.W / 2, -SIZE.D / 2, SIZE.W / 2, SIZE.D / 2], lay = p.lay) => { const mix = (c, n) => new T.Color(c).lerp(new T.Color('#000000'), n); lay === 'check' ? tiles(k, box, .005, 1, 1, (i, j) => (i + j) % 2 ? p.floor[1] : mix(p.floor[0], r() * .05)) : lay === 'plank' ? tiles(k, box, .005, 2.6, .36, () => mix(p.lay === 'plank' ? p.floor[0] : p.wood, r() * .2), .9) : tiles(k, box, .005, 2, 2, () => mix(p.floor[r() < .5 ? 0 : 1], r() * .04)); };
// brass doors, the arrow above them, and the shaft that ties the floors together
export const lift = (k, at) => { for (const s of [-1, 1]) { const x = s * 1.25; k.box(2.1, 2.75, .16, x, 0, .04, '#e9d9b4').box(1.7, 2.4, .1, x, 0, .1, BRASS).box(.05, 2.4, .12, x, 0, .11, '#8a6420'); for (const q of [-.42, .42]) k.box(.5, 1.5, .11, x + q, .5, .115, '#e8bd66').box(.34, 1.3, .115, x + q, .6, .12, BRASS); k.add(new T.CircleGeometry(.42, 14, 0, Math.PI), x, 2.86, .1, INK).at(x, 2.88, .13, 0, q => q.at(0, 0, 0, 0, u => u.slab([[-.03, 0], [.03, 0], [Math.cos(.5 + at) * .36, Math.sin(.5 + at) * .36]], .03, 0, 0, 0, BRASS))); } k.box(.2, .4, .08, 0, 1.15, .06, INK).lamp(.05, 0, 1.44, .12).lamp(.05, 0, 1.28, .12); };

// ---------- wear: what the condition does to a floor ----------
export const patch = (k, r, w, h) => { k.box(w, h, .02, 0, 0, .09, '#a08a68').slab([[-w / 2, 0], [w / 2, .1], [w * .3, -h * .55], [-w * .1, -h * .35], [-w * .35, -h * .7]], .02, 0, .02, .1, '#a08a68'); k.at(0, h, .12, 0, q => q.slab([[-w * .4, 0], [w * .4, 0], [w * .1, .5]], .06, 0, -.45, .1, '#efe3c4')); };
export const crack = (k, l) => { let x = 0, y = 0; for (let i = 0; i < 6; i++) { const a = (i % 2 ? .5 : -.35), s = l / 6; k.at(x, y, .1, 0, q => q.slab([[0, 0], [.07, 0], [.07 + a * s, -s], [a * s, -s]], .02, 0, 0, 0, '#4a3524')); x += a * s; y -= s; } };
export const drip = (k, x, z) => k.cyl(.3, .22, .42, x, 0, z, '#8b9ba1', 12).cyl(.26, .26, .02, x, .36, z, '#6fb0c4', 12).cyl(.55, .6, .012, x, 0, z, '#9c8a6a', 12);
export const spill = (k, x, z, s) => k.add(new T.CircleGeometry(s, 11).rotateX(-Q).scale(1.3, 1, .8), x, .055, z, '#6a4f38').add(new T.CircleGeometry(s * .5, 9).rotateX(-Q), x + s * 1.3, .055, z + s * .5, '#6a4f38');
export function age(kit, from, worn) { if (worn <= 0) return; for (const g of kit.b.slice(from)) { const c = g.attributes.color; for (let i = 0; i < c.count; i++) { const a = c.getX(i), b = c.getY(i), d = c.getZ(i), m = (a + b + d) / 3; c.setXYZ(i, a + (m * .74 - a) * worn, b + (m * .66 - b) * worn, d + (m * .5 - d) * worn); } } }
// building work: a sheet over the furniture, a ladder and paint
export const sheet = (k, w, h, d, x, z) => k.taper(w + .5, d + .5, h, w * .86, d * .86, x, 0, z, '#efe7d6').box(w + .7, .03, d + .7, x, 0, z, '#e2d8c4');
export const ladder = (k, x, z, ry = 0) => k.at(x, 0, z, ry, q => { for (const s of [-1, 1]) { q.slab([[-.8, 0], [-.68, 0], [.06, 2.6], [-.06, 2.6]], .09, 0, 0, s * .36, '#c98a2b').slab([[.68, 0], [.8, 0], [.06, 2.6], [-.06, 2.6]], .09, 0, 0, s * .36, '#a9701c'); } for (let i = 1; i < 6; i++) q.box(.1, .07, .72, -.74 + i * .13, i * .43, 0, '#e2a93b'); q.cyl(.2, .18, .3, 1.3, 0, .2, '#c9d2d4', 12).cyl(.17, .17, .02, 1.3, .29, .2, '#3f7f8c', 12); });
// a flame that stands still, for pictures. The live ones are moved by the floor they are on
export const flames = (k, x, y, z, s = 1) => { for (const i of [-1, 0, 1]) k.cone((.26 - Math.abs(i) * .06) * s, (.85 - Math.abs(i) * .25) * s, x + i * .42 * s, y, z, i ? '#f0912f' : '#ffd25e', 7); };
export const plant = (k, x, z, s = 1, pot = '#c9764f', kind = 'olive') => { k.cyl(.55 * s, .38 * s, .7 * s, x, 0, z, pot, 16).cyl(.6 * s, .6 * s, .1 * s, x, .66 * s, z, pot, 16); if (kind === 'cactus') { for (const [a, h, d] of [[0, 1.5, 0], [.3, .8, .18], [-.3, 1, -.1]]) k.cyl(.16 * s, .18 * s, h * s, x + a * s, .7 * s, z + d * s, '#4d8a57', 9).ball(.16 * s, x + a * s, (.7 + h) * s, z + d * s, '#5a9f56', 1); return; } k.cyl(.07 * s, .11 * s, 1.3 * s, x, .7 * s, z, '#8a6a4a', 7); const c = kind === 'fir' ? null : kind === 'birch' ? ['#8fbf5a', '#7aad4c'] : ['#7f9a6a', '#93ab7c']; if (!c) { for (let i = 0; i < 3; i++) k.cone((.95 - i * .24) * s, 1.1 * s, x, (.9 + i * .65) * s, z, i % 2 ? '#2f7350' : '#286546', 10); return; } for (const [a, b, d, q] of [[0, 2.2, 0, .62], [.42, 1.95, .1, .42], [-.4, 2, -.1, .45], [.05, 1.9, .4, .4]]) k.ball(q * s, x + a * s, b * s, z + d * s, c[(a > 0) + 0], 1); };
