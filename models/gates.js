// The look of a street you own (#208): an arch with the street's name over the road, and lamps with your banner in front of each hotel there.
// Where they stand is measured, not guessed: both feet of an arch are on a pavement, away from corners and crossings, and lamps keep clear of trees, signs
// and doors. The tests check every one against the city's own streets and scenery. A new city needs a row here.
import { T, Kit, mergeGeometries } from './tools.js';
import { crest } from './models.js';

const INK = '#2c363d', GOLD = '#e9b949', CREAM = '#fff6e2', STONE = '#d8cbb0', Q = Math.PI / 2;
// arch: for each street [x, z, 1 when the road runs up the screen to the right, meters between its feet]. On a street that bends, the third is the arch's own turn
// lamps: only the lots that need them moved, as 'street,lot': meters along the front of the lot
export const GATES = {
  avalon: { arch: [[-76.2, -236, 0, 19.4], [-150, -55.1, 0, 25.4], [-31.3, 81.5, 1.73, 18.4]] },
  pine: { arch: [[-56.2, 71.5, 0, 20.5], [-67.2, 11.5, 0, 20.5], [82.8, -106.5, 0, 16.4]], lamps: { '1,3': [-6, 15, 37], '2,3': [-7, 15] } },
  kings: { arch: [[-5.2, -55.5, 0, 18.4], [-150.2, 50.5, 0, 14.5], [131.8, 99.5, 0, 12.4]], lamps: { '0,1': [-7, 15, 41], '0,4': [-7, 15, 37.5], '1,1': [-7, 15, 37.5], '2,1': [-7, 15, 37.5], '2,2': [-7, 15, 37.5] } },
  millbrook: { arch: [[-38.2, -48, 0, 17.4], [-160.2, -3, 0, 11.5], [-278.2, -54, 0, 11.4]], lamps: { '0,0': [-4.5, 16, 39], '0,1': [-4.5, 16, 39], '0,2': [-5, 16, 39], '0,3': [-4.5, 15.5, 39], '1,1': [-4.5, 15.5, 39], '1,2': [-5.5, 15.5, 39], '1,3': [-5, 15.5], '1,4': [-7, 15, 39], '2,0': [-5, 16.5, 39], '2,1': [-4.5, 15.5, 39], '2,2': [-5, 15.5, 39], '2,3': [-5.5, 15.5, 39], '2,4': [-4.5, 16.5, 39] } },
  calder: { arch: [[-20.2, 16, 0, 13.5], [38.8, -104.5, 0, 12.4], [275.8, 16, 0, 13.5]], lamps: { '1,3': [-7, 15, 41] } },
  merrin: { arch: [[-140.2, -32.5, 0, 20.5], [97.8, -95.5, 0, 26.4], [232.8, 53.5, 0, 24.5]], lamps: { '2,2': [-7, 19, 37] } },
  mesa: { arch: [[119.8, -103.5, 0, 10.4], [365.8, 16.5, 0, 22.5], [119.8, 79.5, 0, 28.5]], lamps: { '0,0': [-7, 13, 37], '0,1': [-7, 13, 37], '1,0': [-7, 13, 37], '1,1': [-7, 13, 37], '1,2': [-7, 13, 37], '1,3': [-7, 13, 37], '1,4': [-7, 13, 37], '2,0': [-7, 13, 37], '2,1': [-7, 13, 37], '2,2': [-7, 13, 37], '2,3': [-7, 13, 37], '2,4': [-7, 13, 37] } },
  halden: { arch: [[-58.2, -100.5, 0, 12.4], [224.8, 70.5, 0, 14.5], [-36.2, 70.5, 0, 14.5]], lamps: { '0,0': [-7, 15, 36], '0,2': [-7, 15, 37.5], '1,1': [-7, 15, 37.5], '2,2': [-7, 15, 43.5], '2,3': [-7, 15, 37.5] } },
  frost: { arch: [[-156.2, -108.5, 0, 12.4], [-37.2, -108.5, 0, 12.4], [-11.2, 93.5, 0, 12.4]], lamps: { '2,1': [-7, 14, 37] } },
  vine: { arch: [[-6.2, -82.5, 0, 12.4], [49.8, 132.5, 0, 14.4], [229.8, 25.5, 0, 12.5]], lamps: { '0,2': [-7, 15, 38], '2,1': [-7, 14, 37] } },
  brisa: { arch: [[67.8, 18.5, 0, 14.5], [-72.2, -108.5, 0, 12.4], [-47.2, 148.5, 0, 14.4]], lamps: { '1,2': [-7, 16, 37], '2,3': [-7, 15, 41] } },
  carrow: { arch: [[59.5, -122, 1, 12.5], [-56.2, -10.5, 0, 12.5], [43.5, 22, 1, 12.5]], lamps: { '0,0': [-7, 13, 37], '0,1': [-7, 13, 37], '0,2': [-7, 13, 37], '0,4': [-7, 13, 37], '1,0': [-7, 13, 37], '1,2': [-7, 13, 37], '1,3': [-7, 13, 37], '1,4': [-7, 13, 37], '2,0': [-7, 13, 37], '2,1': [-7, 13, 37], '2,3': [-7, 13, 37], '2,4': [-7, 13, 37] } },
  silver: { arch: [[-13, -44, 1, 21], [240.5, -101, 1, 26.4], [-115, 81, 1, 21]] },
  coral: { arch: [[-38.2, -96.5, 0, 12.4], [131.8, 97.5, 0, 12.4], [381.8, -76.5, 0, 12.4]], lamps: { '0,0': [-7, 15, 40] } },
  aurelia: { arch: [[-60.2, -108.5, 0, 12.4], [-40.2, 46, 0, 15.5], [188.8, -56.5, 0, 12.4]], lamps: { '0,4': [-7, 15, 37.5], '1,3': [-7, 15, 37.5], '2,0': [-7, 15, 37.5] } }
};
export const LAMPS = [-7, 15, 37], FRONT = 19.7; // along the lot, and out from its middle to the pavement
// the feet of an arch, [x, z] each
export const turnOf = up => up === 1 ? 0 : up || Q;
export const feet = ([x, z, up, span]) => [-span / 2, span / 2].map(o => up === 1 ? [x + o, z] : up ? [x + o * Math.cos(up), z - o * Math.sin(up)] : [x, z + o]);
export const lampsOf = (city, lots, d, slot) => { const [x, z, ry = 0] = lots[d][slot]; return ((GATES[city].lamps || {})[d + ',' + slot] || LAMPS).map(u => ry === Q ? [x + FRONT, z - u, ry] : ry ? [x + u * Math.cos(ry) + FRONT * Math.sin(ry), z - u * Math.sin(ry) + FRONT * Math.cos(ry), ry] : [x + u, z + FRONT, ry]); };

function arch(k, span, name, color, marks) {
  const w = span / 2, long = Math.min(span - 2.4, 17); // the name board stays in proportion over a wide road
  for (const x of [-w, w]) k.box(1.8, 1.4, 1.8, x, 0, 0, STONE).box(1.4, 9.6, 1.4, x, 1.4, 0, CREAM).box(2, .5, 2, x, 11, 0, GOLD).box(1, 3.2, .16, x, 6.4, .72, color).lamp(.75, x, 12.2, 0);
  k.box(span - 1.4, 1, .7, 0, 10.2, 0, INK).box(long, 3.4, .9, 0, 10.2, 0, INK).box(long + .4, .35, 1.2, 0, 13.6, 0, GOLD).box(long + .4, .35, 1.2, 0, 9.9, 0, GOLD).sign(name.toUpperCase(), long - .6, 2.9, color, CREAM, 0, 11.9, .5);
  k.slab([[-3.4, 0], [3.4, 0], [2.2, 1.5], [0, 2.3], [-2.2, 1.5]], .9, 0, 13.95, 0, color); marks(k, 1.8, 0, 14.95, .48); for (let i = 0; i < 9; i++) k.lamp(.2, (i - 4) * long / 9.5, 9.75, .3);
}
function lamp(k, color, marks) {
  k.cyl(.5, .7, 1.2, 0, 0, 0, INK, 8).cyl(.2, .26, 9, 0, 1.2, 0, INK, 8).box(3.4, .2, .2, 0, 9.6, 0, INK).ball(.3, 0, 10.4, 0, GOLD, 1);
  for (const e of [-1, 1]) { k.cyl(.4, .25, .3, e * 1.6, 9.8, 0, INK, 8).lamp(.85, e * 1.6, 10.8, 0).box(2.1, 4.6, .14, e * 1.45, 4.4, 0, color).box(2.1, .4, .2, e * 1.45, 8.9, 0, GOLD); marks(k, 1.9, e * 1.45, 6.7, .09); }
}
// everything for one street. own: { d, name, who: your company, slots: the lots with your hotels }
export function gate(city, lots, { d: street, name, who, slots }) {
  const d = street % 3;
  const k = new Kit(), [x, z, up, span] = GATES[city].arch[d], lit = [], faces = [], marks = (q, size, X, Y, Z) => faces.push(new T.PlaneGeometry(size, size).translate(X, Y, Z).applyMatrix4(q.m));
  k.at(x, .15, z, turnOf(up), q => arch(q, span, name, who.color, marks));
  for (const s of slots) for (const [X, Z, ry] of lampsOf(city, lots, d, s)) { k.at(X, .15, Z, ry, q => lamp(q, who.color, marks)); lit.push([X, Z, 9, '#ffc873']); }
  const G = k.done('gate'), m = new T.Mesh(mergeGeometries(faces), crest(who)); m.name = 'sign'; G.add(m); G.traverse(o => { o.userData.own = 1; }); return { group: G, lit };
}
