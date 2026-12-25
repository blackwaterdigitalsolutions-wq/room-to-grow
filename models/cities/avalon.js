// Port Avalon's scenery: the beach, the pier, the lighthouse and the sailboats.
import { T, Kit, make, ROW, COL, WEST } from '../tools.js';

export const city = {
  order: [0, 1, 2], styles: [['starter', 'modern', 'city'], ['city', 'modern', 'old', 'starter'], ['resort', 'old', 'resort', 'modern']],
  spots: b => ({ bank: [b(1)[0] - 14, b(1)[1], 27], club: [WEST - 11, ROW(4) + 25, 22], hall: [WEST - 13, ROW(2), 44], exchange: [WEST - 20, ROW(0), 53], auction: [WEST + 14, ROW(0), 24], deals: [WEST + 13, ROW(1) - 8, 17], home: [WEST - 20, ROW(1) - 8, 19] }),
  gifts: b => ({ school: [b(0)[0] + 18, b(0)[1]], library: [b(2)[0] - 16, b(2)[1]], wing: [b(1)[0] + 15, b(1)[1]] }),
  build
};
function build({ town, scene, slab, streets, bag, seeded, block }) {
  const B = bag(110), kept = {}, put = (id, x, z, ry = 0, y = .2) => B.add(kept[id] = kept[id] || make(id), x, z, ry, y), again = put;
  slab(1400, 900, 0, -284, '#86b566', -.1); const curb = streets();
  slab(1400, 8, 0, 170, '#d8d0c1', .25, .8); slab(1400, 34, 0, 190, '#efdfb4', .05, .8); slab(1400, 6, 0, 208, '#dfcf9f', -.3, .8);
  const sea = slab(1400, 700, 0, 556, '#2f93b5', -.9, .4), foam = slab(1400, 1.2, 0, 211.4, '#e8f6f8', -.6, .4);
  again('office', WEST - 20, ROW(0)); put('auction', WEST + 14, ROW(0)); again('townhouses', WEST - 20, ROW(1) - 8); again('shops', WEST + 13, ROW(1) - 8); again('townhouses', WEST - 20, ROW(1) + 9); again('cafe', WEST + 6, ROW(1) + 9); again('bench', WEST + 20, ROW(1) + 9);
  put('cityHall', WEST - 13, ROW(2)); again('fountain', WEST + 23, ROW(2)); put('ballpark', WEST - 11, ROW(4) + 25); put('gas', block(0)[0] - 21, block(0)[1] + 6); again('flats', block(0)[0] - 20, block(0)[1] - 9); put('bank', block(1)[0] - 14, block(1)[1]); again('shops', block(2)[0] + 21, block(2)[1] - 6);
  for (let i = 0; i < 90; i++) { const x = seeded() * 560 - 320, z = -170 - seeded() * 90; again(i % 4 ? 'tree' : 'pine', x, z, 0, 0); } for (let i = 0; i < 46; i++) again(i % 5 ? 'tree' : 'pine', 156 + seeded() * 110, -150 + seeded() * 300, 0, 0);
  for (const x of [12, 21, 30]) again('tree', block(2)[0] + x, block(2)[1] + 12); for (let i = 0; i < 17; i++) again('palm', -232 + i * 24, 170, i, .3);
  for (let r = 0; r < 6; r++) for (const x of COL) again('lamp', x + 36, ROW(r) + 18.4); again('busstop', 4, ROW(1) + 33, Math.PI); again('busstop', 60, ROW(3) + 33, Math.PI);
  // beach, pier, lighthouse
  const shore = new Kit(); { const C = ['#d63d2a', '#1d8f94', '#e9a820', '#2c5d8f']; for (let i = 0; i < 26; i++) { const x = -225 + i * 14 + seeded() * 6, z = 184 + seeded() * 14; if (Math.abs(x + 60) > 9) shore.parasol(x, z, C[i % 4], .05).lounger(x + 1.7, z + .6, .05).lounger(x - 1.7, z + .6, .05); }
  shore.box(11, .7, 74, -60, .2, 212, '#b48a5e'); for (let i = 0; i < 9; i++) shore.box(.6, 5, .6, -65, -4, 182 + i * 8.4, '#7a5a3a').box(.6, 5, .6, -55, -4, 182 + i * 8.4, '#7a5a3a'); shore.box(9, 4, 9, -60, .9, 242, '#fbf0da').hip(11, 11.01, 3, .2, -60, 4.9, 242, '#1d8f94').lamp(.4, -60, 4.3, 247.6);
  for (let i = 0; i < 18; i++) shore.ball(2 + seeded() * 2.4, 112 + seeded() * 26, -.4, 212 + seeded() * 18, i % 2 ? '#8b918d' : '#a3a8a2', 0); shore.cyl(4.4, 4.8, 1.4, 125, .6, 220, '#c9c1b0', 20).cyl(3.1, 3.9, 8, 125, 2, 220, '#ffffff', 20).cyl(2.7, 3.1, 5, 125, 10, 220, '#d63d2a', 20).cyl(2.3, 2.7, 5, 125, 15, 220, '#ffffff', 20).cyl(3.1, 3.1, .5, 125, 20, 220, '#2c363d', 20).cyl(1.6, 1.6, 2.6, 125, 20.5, 220, '#dff0f5', 14).lamp(1.1, 125, 21.8, 220).cone(2.2, 2, 125, 23.1, 220, '#d63d2a', 16); } B.add(shore.done('shore'), 0, 0, 0, 0); B.done();
  const group = new T.Group(); scene.add(group); const boats = [[-150, 262, 2], [30, 246, -1.5], [70, 300, 1.8]].map(([x, z, v], i) => { const k = new Kit(); k.slab([[-6, 1.6], [6.4, 1.9], [4.6, 0], [-5.4, 0]], 3.4, 0, 0, 0, i === 2 ? '#24415c' : '#ffffff', .1).box(4, 1.2, 2.2, -2, 1.7, 0, i === 2 ? '#ffffff' : '#c4452f'); if (i < 2) k.cyl(.12, .12, 11, .6, 1.6, 0, '#7a5a3a', 6).slab([[1, 0], [5.4, 0], [1, 9]], .1, 0, 3, 0, '#fff8e8').slab([[.2, 0], [-4.4, 0], [.2, 8]].reverse(), .1, 0, 3, 0, '#f3ead6'); else k.box(6, 1.1, 2, -1, 2.9, 0, '#ffffff').cyl(.6, .7, 1.8, -2, 4, 0, '#d63d2a', 10); const g = k.done('boat'); g.position.set(x, -1.6, z); if (v < 0) g.rotation.y = Math.PI; g.userData.v = v; group.add(g); return g; });
  return { group, curb, move(clock, dt) { for (const b of boats) { b.position.x += b.userData.v * dt; if (b.position.x > 260) b.position.x = -260; if (b.position.x < -260) b.position.x = 260; b.position.y = -1.6 + Math.sin(clock + b.position.z) * .2; } }, mood({ night }) { sea.material.color.set(night ? '#1d4a72' : '#2f93b5'); foam.material.color.set(night ? '#6d8fb0' : '#e8f6f8'); } };
}
