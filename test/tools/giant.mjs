// A large company just before the giant (#780) arrives, and just after. For the screen tests and for pictures.
import { game as G } from '../load.mjs';
import { ready } from './ready.mjs';
const s = ready({ rivals: 4, week: 230, hotels: 14, cash: 4e7, openCities: [0, 1, 2, 3] }), on = until => { for (let i = 0; i < 60 && !until(); i++) { s.ev = null; s.over = null; G.step(s); s.report = null; } s.ev = null; s.fresh = []; return JSON.parse(JSON.stringify(s)); };
export const shots = { warn: on(() => G.giantComing(s)), here: on(() => !s.co.col.gone) };
