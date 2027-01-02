// What things are made of, close up (#862): roof tiles, slate, brick, boards, paving, tar and grass, and the curtains behind the windows. All of it is worked out where it is painted, dot by dot,
// so it costs no triangles and no pictures to download. A color says what it is made of after a bar: k.box(4, 3, 4, 0, 0, 0, '#a9573d|brick'). Lines too fine for the zoom fade away on their own.
// The kind travels in the alpha of the painted color, just below 1: 254 is the first. Rooms that are lit at night have their alpha below .9, and .96 is a floor indoors (inside.js), so 244 and 245 stay free, and 240 is a mark of Carrow's own (carrow.js)
const KINDS = ['tile', 'slate', 'seam', 'brick', 'log', 'deck', 'slab', 'tar', 'felt', , , 'lawn', 'sand', 'thatch', , 'stone', 'plaster', 'panel', 'gravel'];
export const markOf = n => { const i = KINDS.indexOf(n); if (i < 0) throw new Error(`no surface called ${n}`); return 254 - i; };
// made: what a drawing's plain colors are made of, for a hotel that is drawn without the bars: { '#b8935f': 'thatch' }
export const alphaOf = (c, made) => { const i = typeof c === 'string' ? c.indexOf('|') : -1; if (i > 0) return [c.slice(0, i), markOf(c.slice(i + 1))]; return [c, made && made[c] ? markOf(made[c]) : 255]; };
// The towns are drawn by some thirty small functions, one or two to a city. guess() looks at the shape and the color of each part instead, so a town needs no list:
// a big upright block is a wall, a wide slope up high is a roof, a wide flat sheet is a flat roof, a yard or a lawn. Glass, water, white things and small parts stay as they are
export function guess(type, box, up, [r, g, b]) {
  const { min, max } = box, w = max.x - min.x, h = max.y - min.y, d = max.z - min.z, y = min.y + up, thin = Math.min(w, d), red = r > b * 1.5 && r < 215, green = g > r * 1.04 && g > b * 1.15; if (thin < 2.5 || Math.max(w, d) < 4) return '';
  if (type !== 'BoxGeometry') return h > .8 && y > 2.2 && !green && Math.min(r, g, b) < 190 && /Taper|Extrude|Cone/.test(type) ? red ? 'tile' : 'slate' : '';
  if (b > r * 1.12) return ''; if (h > 2.6) return green ? '' : red ? 'brick' : 'plaster'; if (h > .55 || thin < 5) return ''; return green ? 'lawn' : y > 2.6 ? 'felt' : r + g + b < 380 ? 'tar' : 'slab';
}
// Every kind is one row of numbers for the same small sum, so a dot costs the same whatever it is made of:
// how wide and how tall a piece is, how far each row slips sideways, how much pieces differ | the line between columns, how strong and how wide, and the one between rows
// | darker toward the bottom of a row, waves across, waves up, and slow blotches
const LOOK = {
  tile: [.82, 1.15, 0, .16, 0, .1, -.2, .16, .1, -.13, 0, 0], slate: [1.4, .95, .7, .24, -.1, .09, -.17, .13, .12, 0, 0, 0], seam: [9, 1.5, 0, 0, 0, .1, .18, .16, -.14, 0, 0, .06],
  brick: [1.2, .5, .6, .26, 0, .1, .16, .07, 0, 0, 0, .12], log: [5, .62, 0, .13, 0, .1, -.2, .08, 0, 0, -.12, 0], deck: [3.6, .55, 1.7, .22, -.14, .08, -.2, .07, 0, 0, 0, 0],
  slab: [2, 2, 0, .075, -.1, .09, -.1, .09, 0, 0, 0, .06], tar: [.3, .3, 0, .12, 0, .1, 0, .1, 0, 0, 0, .19], felt: [3.1, 9, 1.55, .12, -.17, .14, -.12, .14, 0, 0, 0, .17],
  lawn: [4.6, 99, 0, 0, 0, .1, 0, .1, 0, .04, 0, .2], sand: [99, 99, 0, 0, 0, .1, 0, .1, 0, 0, 0, .16], thatch: [.3, 1.5, .1, .26, 0, .1, -.16, .2, .16, 0, 0, .1],
  stone: [1.7, .85, .63, .24, -.12, .09, -.15, .09, 0, 0, 0, 0], plaster: [99, 99, 0, 0, 0, .1, 0, .1, 0, 0, 0, .09], panel: [3, 1.6, 0, .06, -.1, .08, -.1, .08, 0, 0, 0, 0], gravel: [.36, .36, 0, .2, 0, .1, 0, .1, 0, 0, 0, .1]
}, table = (name, at) => `const vec4 ${name}[${KINDS.length + 1}] = vec4[${KINDS.length + 1}](${['', ...Array.from(KINDS)].map(k => `vec4(${(LOOK[k] || Array(12).fill(1)).slice(at, at + 4).map(v => v.toFixed(3)).join(', ')})`).join(', ')});`;

// The spot on the thing itself, in meters, and the way it faces. A moving or repeated thing carries its pattern along
export const VERT = 'varying vec3 vSpot;\nvarying vec3 vFace;';
export const VERT_AT = 'vSpot = position; vFace = normal;';
export const FRAG = `varying vec3 vSpot;
varying vec3 vFace;
float hash2(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float soft2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash2(i), hash2(i + vec2(1., 0.)), f.x), mix(hash2(i + vec2(0., 1.)), hash2(i + 1.), f.x), f.y); }
${table('PIECE', 0)}
${table('EDGE', 4)}
${table('SHADE', 8)}
// how much lighter or darker this dot is
float made(int kind) {
  vec3 n = normalize(vFace); vec2 h = abs(n.y) > .985 ? vec2(1., 0.) : normalize(vec2(n.z, -n.x)); bool bent = fwidth(n.x) + fwidth(n.z) > 1e-4;
  vec2 p = vec2(dot(vSpot.xz, h), bent ? vSpot.y : abs(n.y) > .985 ? -vSpot.z : dot(vSpot, vec3(n.y * h.y, n.z * h.x - n.x * h.y, -n.y * h.x))), w = max(fwidth(p), vec2(1e-4)), on = vec2(bent ? 0. : 1., 1.); // across, and up the slope. Something round has no columns
  if (${KINDS.indexOf('seam') + 1} == kind) { p = p.yx; w = w.yx; on = on.yx; }
  vec4 a = PIECE[kind], e = EDGE[kind], c = SHADE[kind]; vec2 q = p / a.xy; q.x += floor(q.y) * a.z / a.x; vec2 f = fract(q), d = (.5 - abs(f - .5)) * a.xy, see = on * (1. - smoothstep(.3, .62, w / a.xy)); // see: 0 once a piece is only a dot or two wide
  vec2 line = clamp((min(d + w * .5, e.yw * .5) - max(d - w * .5, -e.yw * .5)) / w, 0., 1.) * see, wave = cos(q * 6.2832) * see;
  float k = (hash2(floor(q)) - .5) * a.w * see.x * see.y + dot(line * vec2(see.y, 1.), e.xz) + (f.y - .5) * c.x * see.y + dot(wave, c.yz);
  if (c.w > 0.) k += (soft2(p * .3) + .6 * soft2(p * 1.3) - .8) * c.w;
  return k;
}`;
// alpha says what it is made of. Below .9 it is a lit room, with nothing on its walls. The walls of a building are a little darker near the ground, so it stands on its street and does not float. Rooms, people, cars and trees have no kind and stay as they were
export const KIND = 'int kind = vColor.a > .9 ? int(floor((1. - vColor.a) * 255. + .5)) : 0;\nif (kind > 0 && kind != 10 && kind != 11) diffuseColor.rgb *= 1. + made(kind);\nif (kind > 0 && kind != 10 && kind != 11 && abs(vFace.y) < .5) diffuseColor.rgb *= 1.03 - .2 * exp(-max(vSpot.y, 0.) * .32);';
export const OUTDOORS = '(kind == 10 || kind == 11 ? 0. : step(.9, vColor.a))', GLOW = '(kind > 0 && kind != 10 && kind != 11 ? 0. : 1. - vColor.a)';

// ---------- windows ----------
// Each pane carries where it is on the window (red and green) and a number of its own (blue). Alpha 1 means a sheet of glass that says nothing, like the glass of a car
export const paned = (g, own) => { const p = g.attributes.uv, n = g.attributes.position.count, a = new Uint8Array(n * 4); for (let i = 0; i < n; i++) { a[i * 4] = p.getX(i) * 255; a[i * 4 + 1] = p.getY(i) * 255; a[i * 4 + 2] = own * 255; a[i * 4 + 3] = 128; } g.deleteAttribute('uv'); return a; };
export const PANE_VERT = 'attribute vec4 color;\nvarying vec4 vPane;';
export const PANE_FRAG = `varying vec4 vPane;
// 1 where a curtain or a blind hangs
float drawn(vec2 q, float own) { float kind = fract(own * 7.31), side = min(q.x, 1. - q.x), e = max(fwidth(q.x), .02); if (kind < .42) return 1. - smoothstep(-e, e, side - (.12 + .16 * fract(own * 13.7))); if (kind < .62) return smoothstep(-e, e, q.y - (.35 + .5 * fract(own * 17.3))); return 0.; }`;
export const GLASS = `if (vPane.a < .9) { vec2 q = vPane.xy; float own = vPane.b, c = drawn(q, own); diffuseColor.rgb *= .74 + .5 * fract(own * 5.17) + .28 * (q.y - .5); diffuseColor.rgb = mix(diffuseColor.rgb, fract(own * 23.) < .7 ? vec3(.8, .75, .65) : vec3(.62, .66, .68), c * .72); }`;
export const LIT = `if (vPane.a < .9) { float own = vPane.b, c = drawn(vPane.xy, own); totalEmissiveRadiance *= mix(vec3(1.), vec3(1.05, .82, .62), step(.55, fract(own * 3.7))) * (.72 + .5 * fract(own * 5.17)) * mix(1., .72, c) * (.86 + .28 * vPane.y); }`;
