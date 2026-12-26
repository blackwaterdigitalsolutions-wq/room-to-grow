// The lobby pet (#192): a cat or an old dog, on a cushion in the hotel's color. Looks only, no rules: public/js/pets.js says what a pet can be.
// The pictures on the Run tab, public/img/pet-*.webp, are made from these: node test/tools/pets.mjs
import { T } from './tools.js';
import { INK } from './indoor.js';

// back, then belly and muzzle, then stripes, ears and patches
export const COATS = {
  cat: { ginger: ['#d9853b', '#f7e3c6', '#b5631f'], black: ['#2e2c31', '#f6f3ec', '#2e2c31'], gray: ['#8d959c', '#dfe3e4', '#6b747c'], calico: ['#f6f0e4', '#ffffff', '#d9853b'] },
  dog: { gold: ['#d6a45c', '#f3dfb8', '#bd8740'], brown: ['#7a4c30', '#d9b48a', '#5f3822'], spots: ['#f4efe4', '#ffffff', '#8a5636'], gray: ['#8b8780', '#d9d6cd', '#6d6962'] },
};
const egg = (k, a, b, c, x, y, z, col, rx = 0, rz = 0, ry = 0) => k.add(new T.SphereGeometry(1, 14, 10).scale(a, b, c).rotateX(rx).rotateZ(rz).rotateY(ry), x, y, z, col, .8);
const ear = (k, x, y, z, c, inner, s, tip) => k.at(x, y, z, 0, q => q.add(new T.ConeGeometry(.115, .23, 4).rotateY(Math.PI / 4).scale(1, 1, .55).rotateZ(-s * tip), 0, 0, 0, c).add(new T.ConeGeometry(.065, .15, 4).rotateY(Math.PI / 4).scale(1, 1, .4).rotateZ(-s * tip), 0, -.015, .04, inner));
const tail = (k, pts, r, c) => k.add(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(p => new T.Vector3(...p))), 14, r, 7), 0, 0, 0, c).ball(r * 1.02, ...pts.at(-1), c, 1).ball(r, ...pts[0], c, 1);
export const cushion = (k, c, trim, s = 1) => { k.add(new T.CylinderGeometry(.92 * s, .98 * s, .14, 26), 0, .07, 0, c).add(new T.TorusGeometry(.84 * s, .13, 9, 28).rotateX(Math.PI / 2), 0, .2, 0, c).add(new T.CylinderGeometry(.76 * s, .76 * s, .06, 24), 0, .17, 0, trim); };

// sitting up, tail around its feet. Faces +z
export function cat(k, [a, b, c], collar, coat) {
  egg(k, .29, .33, .34, 0, .3, -.08, a); egg(k, .22, .36, .22, 0, .52, .04, a, .18); egg(k, .15, .27, .1, 0, .5, .2, b, .1);
  for (const s of [-1, 1]) { egg(k, .13, .2, .22, s * .22, .2, .02, a); egg(k, .075, .24, .08, s * .1, .25, .24, a); egg(k, .085, .055, .11, s * .1, .05, .3, b); }
  tail(k, [[.12, .1, -.36], [.4, .09, -.24], [.46, .08, .1], [.26, .08, .4]], .065, coat === 'black' ? a : c);
  k.add(new T.TorusGeometry(.175, .04, 7, 18).rotateX(Math.PI / 2 - .12), 0, .79, .08, collar).ball(.05, 0, .74, .27, '#e8b84b', 1);
  egg(k, .27, .235, .235, 0, 1.0, .1, a); egg(k, .135, .095, .09, 0, .935, .285, b); for (const s of [-1, 1]) { ear(k, s * .165, 1.25, .08, a, '#e8a798', s, .22); egg(k, .042, .056, .025, s * .1, 1.04, .318, coat === 'black' ? '#d9c94a' : '#2b3a30'); if (coat === 'black') egg(k, .016, .046, .012, s * .1, 1.04, .34, INK); }
  egg(k, .032, .024, .022, 0, .975, .372, '#d9798a');
  if (coat === 'ginger' || coat === 'gray') { for (const s of [-1, 0, 1]) egg(k, .022, .02, .1, s * .075, 1.2 - Math.abs(s) * .012, .16, c, .55); }
  if (coat === 'calico') { egg(k, .15, .13, .2, .14, 1.1, .08, c); egg(k, .13, .12, .16, -.15, 1.13, .03, '#3a3430'); egg(k, .16, .2, .22, .17, .42, -.14, c); egg(k, .15, .15, .2, -.16, .56, -.1, '#3a3430'); }
}
// lying down with its head up, front paws out. Faces +z. Old: gray around the mouth and over the eyes
export function dog(k, [a, b, c], collar, coat) {
  egg(k, .33, .29, .6, 0, .3, -.2, a); egg(k, .3, .33, .32, 0, .4, .22, a); egg(k, .2, .24, .14, 0, .36, .43, b);
  for (const s of [-1, 1]) { egg(k, .16, .22, .28, s * .29, .23, -.48, a); egg(k, .09, .07, .22, s * .37, .07, -.24, b); egg(k, .095, .085, .34, s * .19, .09, .6, a); egg(k, .1, .075, .12, s * .19, .08, .88, b); }
  tail(k, [[0, .3, -.76], [.18, .14, -.95], [.42, .1, -.86], [.6, .1, -.66]], .07, a);
  k.add(new T.TorusGeometry(.235, .045, 7, 20).rotateX(Math.PI / 2 - .35), 0, .66, .28, collar).ball(.06, 0, .56, .53, '#e8b84b', 1);
  egg(k, .28, .26, .28, 0, .92, .36, a); egg(k, .155, .125, .2, 0, .84, .62, '#efebe2'); egg(k, .06, .045, .04, 0, .905, .81, INK); egg(k, .1, .02, .09, 0, .765, .67, '#5a3a33');
  for (const s of [-1, 1]) { egg(k, .07, .23, .15, s * .28, .85, .3, c, .1, s * .22); egg(k, .038, .044, .025, s * .115, .985, .606, INK); egg(k, .055, .025, .025, s * .115, 1.065, .575, '#efebe2'); }
  if (coat === 'spots') { egg(k, .2, .17, .26, .2, .44, -.3, c); egg(k, .14, .14, .16, -.24, .4, -.02, c); egg(k, .13, .13, .14, .15, 1.02, .4, c); }
}
export const pet = (k, v, trim) => { const w = v.pet; if (!w || !Object.hasOwn(COATS, w.k)) return; const c = Object.hasOwn(COATS[w.k], w.c) ? COATS[w.k][w.c] : Object.values(COATS[w.k])[0]; cushion(k, v.color, trim, w.k === 'dog' ? 1.12 : .8); k.at(0, .19, w.k === 'dog' ? -.12 : .02, 0, q => { q.at(0, 0, 0, w.k === 'dog' ? .35 : -.15, u => (w.k === 'dog' ? dog : cat)(u, c, w.k === 'dog' ? '#2f6f7c' : '#c93a26', w.c)); }); };
