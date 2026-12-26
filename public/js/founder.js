// Room to Grow: who you are. Your name, your company's name, your portrait, and the logo and color on every sign.
const LOGOS = { star: 'Star', bell: 'Front desk bell', key: 'Room key', sun: 'Sun', wave: 'Wave', tree: 'Tree', moon: 'Moon', heart: 'Heart', leaf: 'Leaf', flame: 'Flame', hills: 'Mountains', boat: 'Sailboat', anchor: 'Anchor', bolt: 'Lightning', cup: 'Coffee cup', bed: 'Bed', brolly: 'Umbrella', bloom: 'Flower' };
const COLORS = { red: 'Red', teal: 'Teal', rose: 'Rose', copper: 'Copper', burgundy: 'Burgundy', orchid: 'Orchid', cobalt: 'Cobalt', sky: 'Sky', moss: 'Moss', chocolate: 'Chocolate', navy: 'Navy', black: 'Black' };
const PORTRAITS = 8, NAMELEN = 24, COLEN = 20;
// Typed names end up in signs, news and save codes. Markup never gets in, and "Smith & Co" becomes "Smith and Co".
const tidy = (t, n) => typeof t === 'string' ? [...t.replace(/&/g, ' and ').replace(/[<>"`]|\p{C}/gu, '').replace(/\s+/g, ' ').trim()].slice(0, n).join('').trim() : '';
const has_ = (o, k) => typeof k === 'string' && Object.hasOwn(o, k);
// Games from before this existed keep the red star and stay "You". set: 1 once the player has been asked
function founderOf(f) { f = f && typeof f === 'object' ? f : {}; return { n: tidy(f.n, NAMELEN), co: tidy(f.co, COLEN), p: Number.isInteger(f.p) && f.p >= 0 && f.p < PORTRAITS ? f.p : 0, logo: has_(LOGOS, f.logo) ? f.logo : 'star', c: has_(COLORS, f.c) ? f.c : 'red', set: f.set ? 1 : 0 }; }
function setFounder(s, f) { s.founder = founderOf({ ...s.founder, ...f, set: 1 }); return s.founder; }
const youName = s => s.founder.n || 'You', coName = s => s.founder.co || 'You';
