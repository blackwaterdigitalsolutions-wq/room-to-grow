// Twelve stand-in cities for tests, so the rules and screens are tried with fifteen before the real ones exist. Never part of the game.
export function standIns(CITY, D) {
  for (let c = CITY.length; c < 15; c++) {
    CITY.push({ n: `Test City ${c}`, open: (c - 1) * 4e6, fee: 4e5 + c * 5e4, look: c % 3, blurb: 'A stand-in.', fest: [[`Fair ${c}`], [`Cup ${c}`], [`Week ${c}`]], start: [[`Inn ${c}`, 'ind', 0, 0, 1, 40, 60, 58], [`Rest ${c}`, 'ind', 1, 2, 2, 60, 55, 60], [`Meridian ${c}`, 'mer', 1, 4, 2, 80, 74, 68, ['bfast']], [`Crown ${c}`, 'cro', 2, 1, 3, 60, 76, 72, ['pool']], [`House ${c}`, 'ind', 2, 3, 2, 50, 62, 64]] });
    for (let d = 0; d < 3; d++) D.push({ name: `Street ${c * 3 + d}`, ref: 130 + d * 25, dem: 1100 - d * 120, amp: .2, pk: c * 4, mix: [.35, .5, .15], land: 1.4 + d * .2, motel: .8 });
  }
}
