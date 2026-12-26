// Shows the inside of a hotel: every floor cut open, one above the other, seen from the same side as the city. It slides and zooms but never turns.
// Holds no rules and no controls of the game. ui.js says what the hotel is like, inside.js draws it
import { T, clamp, mats, faceCamera, drop, setNight, nightNow, setFont, EYE } from './tools.js';
import { plan, build } from './inside.js';
import { room } from './office.js';
import { place as far } from './places.js';

const UP = EYE.y, FLAT = Math.SQRT1_2, TALL = Math.hypot(EYE.x, EYE.z), GAP = 1.1; // how much of a meter along the ground, and up a wall, shows on screen
const SPAN = { office: [14, 11, 3.6], lobby: [20, 14, 3.5], grand: [24, 16, 5], open: [20, 14, 3] };
export const spanOf = (F, t) => SPAN[F.k === 'lobby' && t === 3 ? 'grand' : F.k] || SPAN.lobby;
// where the middle of each floor is, going up the screen, so that none covers another
export function stack(list, t) { let at = 0; return list.map((F, i) => { const [w, d, h] = spanOf(F, t), half = (w + d) / 2 * FLAT * UP, down = half + .72 * TALL, up = half + h * TALL; at += i ? down + GAP : 0; const o = { u: at, mid: at + (up - down) / 2, wide: (w + d) * FLAT }; at += up; return o; }); }

export async function create({ calm, onLost }) {
  setFont('Figtree, sans-serif'); await document.fonts.load('800 40px Figtree').catch(() => { });
  const el = document.createElement('div'); el.className = 'in3'; el.innerHTML = '<div class="view"><canvas tabindex="0" role="img"></canvas><b class="now" aria-hidden="true"></b><div class="zoom"><button aria-label="Zoom in">+</button><button aria-label="Zoom out">&minus;</button></div></div><div class="levels" role="group" aria-label="Floors"></div>';
  const [box, panel] = el.children, [canvas, now_, zoomBox] = box.children, R = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'low-power' }); R.toneMapping = T.NeutralToneMapping; R.shadowMap.enabled = true; R.shadowMap.type = T.PCFSoftShadowMap; R.shadowMap.autoUpdate = false;
  const scene = new T.Scene(), cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 900), hemi = new T.HemisphereLight(), sun = new T.DirectionalLight(), SUN = new T.Vector3(34, 70, 62); scene.background = new T.Color(); scene.add(hemi, sun, sun.target);
  sun.castShadow = true; sun.shadow.mapSize.set(1536, 3072); sun.shadow.bias = -.0004; sun.shadow.normalBias = .05; sun.shadow.camera.up.set(-1, 0, -1); Object.assign(sun.shadow.camera, { left: -21, right: 21, top: 47, bottom: -47, near: 1, far: 260 }); sun.shadow.camera.updateProjectionMatrix();
  // u is how far up the building the camera looks, x how far to the side, s how many pixels a meter takes
  let v = null, list = [], at = [], floors = [], queue = [], W = 1, H = 1, u = 0, x = 0, s = 12, fly = null, on = false, running = false, dirty = false, shade = false, shadeAt = 1e9, now = 0, clock = 0, touched = 0, moves = !calm, slow = 0, frames = 0, lit = -1;
  const world = (to, a, b = 0) => to.set(-a / UP * FLAT + b * FLAT, 0, -a / UP * FLAT - b * FLAT), P = new T.Vector3();
  const mood = night => { scene.background.set(night ? '#10252e' : '#dcebe6'); hemi.color.set(night ? '#ffe9c8' : '#ffffff'); hemi.groundColor.set(night ? '#a58a6a' : '#cdbfa6'); hemi.intensity = night ? 1.55 : 1.75; sun.color.set(night ? '#ffdca6' : '#fff1d6'); sun.intensity = night ? 1.9 : 2.1; };
  const fixed = G => { G.updateMatrixWorld(true); for (const m of G.children) if (!G.userData.live.includes(m) && m.material === mats.body) faceCamera(m); return G; };
  const free = G => { scene.remove(G); drop(G); G.traverse(m => { if (m.geometry) m.geometry.dispose(); }); };
  const render = night => { const was = nightNow(); setNight(night ? 1 : .55); R.render(scene, cam); setNight(was); }; // the city outside shares these lamps
  const aim = (cu, cx, w, h, k) => { world(P, cu, cx); cam.position.copy(P).addScaledVector(EYE, 420); cam.lookAt(P); Object.assign(cam, { left: -w / 2 / k, right: w / 2 / k, top: h / 2 / k, bottom: -h / 2 / k }); cam.updateProjectionMatrix(); };
  const light = a => { world(P, a); sun.target.position.copy(P); sun.position.copy(P).add(SUN); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); shadeAt = a; R.shadowMap.needsUpdate = true; };

  // ---------- moving around ----------
  const near = () => { let b = 0; at.forEach((a, i) => { if (Math.abs(a.mid - u) < Math.abs(at[b].mid - u)) b = i; }); return b; }, base = () => Math.min(W / 29.8, H / 21), hold = () => { if (!at.length) return; s = clamp(s, base() * .6, base() * 4); u = clamp(u, at[0].mid - 3, at[at.length - 1].mid + 3); const m = Math.max(0, 15 - W / 2 / s); x = clamp(x, -m, m); dirty = true; };
  const mark = () => { const i = near(); if (i === lit) return; lit = i; [...panel.children].forEach(b => { const me = +b.dataset.i === i; b.setAttribute('aria-pressed', me); }); if (list[i]) now_.textContent = list[i].name; if (list[i]) canvas.setAttribute('aria-label', `${list[i].name}. ${v.say || ''}`); };
  function go(to, k = s, cx = 0) { if (calm || !on) { u = to; s = k; x = cx; fly = null; hold(); } else fly = { k: 0, u0: u, s0: s, x0: x, u: to, s: clamp(k, base() * .6, base() * 4), x: cx }; wake(); }
  const floor = i => { if (at[i]) go(at[i].mid, Math.max(s, base())); }, zoom = k => go(u, s * k, x);
  function size() { const r = box.getBoundingClientRect(); if (!r.width || !r.height) return; const k = s / base(); W = r.width; H = r.height; R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.setSize(W, H, false); s = k * base(); hold(); wake(); }
  new ResizeObserver(() => { if (on) size(); }).observe(box);
  const fingers = new Map(); let gap = 0; const apart = () => { const [a, b] = [...fingers.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); }, stir = () => { touched = now = performance.now(); wake(); };
  canvas.addEventListener('pointerdown', e => { if (e.button) return; canvas.setPointerCapture(e.pointerId); fingers.set(e.pointerId, [e.clientX, e.clientY]); fly = null; if (fingers.size === 2) gap = apart(); stir(); });
  canvas.addEventListener('pointermove', e => { const f = fingers.get(e.pointerId); if (!f) return; const n = fingers.size, dx = e.clientX - f[0], dy = e.clientY - f[1]; fingers.set(e.pointerId, [e.clientX, e.clientY]); x -= dx / n / s; u += dy / n / s; if (n === 2) { const g = apart(); if (gap) s *= g / gap; gap = g; } hold(); stir(); });
  for (const k of ['pointerup', 'pointercancel']) canvas.addEventListener(k, e => { fingers.delete(e.pointerId); gap = 0; });
  canvas.addEventListener('wheel', e => { e.preventDefault(); fly = null; if (e.ctrlKey || e.metaKey) s *= Math.exp(-e.deltaY * .01); else { u -= e.deltaY / s; x += e.deltaX / s; } hold(); stir(); }, { passive: false });
  panel.addEventListener('click', e => { const b = e.target.closest('button'); if (b) { floor(+b.dataset.i); stir(); } });
  zoomBox.children[0].addEventListener('click', () => zoom(1.4)); zoomBox.children[1].addEventListener('click', () => zoom(1 / 1.4));
  canvas.addEventListener('keydown', e => { const k = { ArrowUp: () => floor(Math.min(at.length - 1, near() + 1)), ArrowDown: () => floor(Math.max(0, near() - 1)), ArrowLeft: () => { x -= 2; hold(); wake(); }, ArrowRight: () => { x += 2; hold(); wake(); }, '+': () => zoom(1.4), '=': () => zoom(1.4), '-': () => zoom(1 / 1.4) }[e.key]; if (k && !e.altKey && !e.ctrlKey && !e.metaKey) { e.preventDefault(); k(); stir(); } });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); if (onLost) onLost(); });

  // ---------- drawing. One floor is built at a time, the lobby first, so it opens at once ----------
  function tick(t) {
    if (!running) return; const dt = Math.min(.1, (t - now) / 1000);
    if (!on || document.hidden) { running = false; return; }
    if (queue.length) { const i = queue.shift(), G = build(v, list[i], i); world(G.position, at[i].u); floors[i] = fixed(G); scene.add(G); dirty = shade = true; }
    const live = moves && t - touched < 45e3; if (live && !fly && !queue.length && !dirty && t - now < 30) return requestAnimationFrame(tick);
    if (live && !queue.length && !fly && ++frames > 12) { slow += t - now > 110 ? 1 : 0; if (frames > 50) { if (slow > 32) moves = false; frames = slow = 0; } } // a phone that cannot keep up gets a picture that stands still
    now = t; if (fly) { fly.k = Math.min(1, fly.k + Math.max(.016, dt) / .55); const q = 1 - (1 - fly.k) ** 3; u = fly.u0 + (fly.u - fly.u0) * q; x = fly.x0 + (fly.x - fly.x0) * q; s = fly.s0 * (fly.s / fly.s0) ** q; hold(); if (fly.k === 1) fly = null; }
    if (live) { clock += dt; const seen = H / 2 / s + 14; floors.forEach((G, i) => { if (G && Math.abs(at[i].mid - u) < seen) for (const m of G.userData.live) m.userData.go(clock); }); }
    if (live || dirty) { aim(u, x, W, H, s); if (shade || Math.abs(u - shadeAt) > 9) { light(u); shade = false; } dirty = false; render(v.night); mark(); }
    if (live || fly || queue.length || dirty) requestAnimationFrame(tick); else running = false;
  }
  function wake() { if (on && !running) { running = true; requestAnimationFrame(tick); } }
  document.addEventListener('visibilitychange', wake);
  const empty = () => { for (const G of floors) if (G) free(G); floors = []; queue = []; };
  function show(next) {
    empty(); v = next; list = plan(v); at = stack(list, v.t); on = true; lit = -1; fly = null; moves = !calm; frames = slow = 0; clock = 0; touched = now = performance.now(); mood(v.night); const home = list.findIndex(F => F.k === 'lobby' || F.k === 'office');
    panel.innerHTML = list.map((F, i) => `<button data-i="${i}" aria-pressed="false" aria-label="${F.name}"><b>${F.tag}</b><span aria-hidden="true">${F.name}</span></button>`).reverse().join('');
    queue = list.map((_, i) => i).sort((a, b) => Math.abs(a - home) - Math.abs(b - home) || a - b); size(); s = base(); x = 0; const span = H / s, all = at[at.length - 1].mid - at[0].mid + 22; u = all < span ? (at[0].mid + at[at.length - 1].mid) / 2 : at[home].mid; hold(); wake();
  }
  // a still of one floor that is not kept: the ground floor for the hotel page, and each floor of your head office
  function shoot(G, [a, b, c], night, w, h) {
    const k = Math.min(w / ((a + b) * FLAT + 1.2), h / ((a + b) * FLAT * UP + (c + .7) * TALL + .8)); scene.add(G); mood(night); light(0); R.setPixelRatio(1); R.setSize(w, h, false); aim((c - .7) * TALL / 2, 0, w, h, k); render(night); const url = canvas.toDataURL('image/jpeg', .86); free(G); shadeAt = 1e9; return url;
  }
  function picture(q, w = 1080, h = 675) { if (on) return null; const F = plan(q), i = F.findIndex(f => f.k === 'lobby' || f.k === 'office'); return shoot(fixed(build(q, F[i], i)), spanOf(F[i], q.t), q.night, w, h); }
  function office(v, F, w = 1000, h = 730) { if (on) return null; const G = fixed(room(v, F)); return shoot(G, G.userData.size, v.night, w, h); }
  // a still of a project far from any city (#214): outdoors, so it gets the sky and a sun that reaches all of it
  function place(v, F, w = 1000, h = 800) {
    if (on) return null; const G = fixed(far(v, F)), [a, b, c] = G.userData.size, night = v.night, S = sun.shadow.camera, was = [S.left, S.right, S.top, S.bottom, S.far, sun.shadow.normalBias, sun.shadow.mapSize.x, sun.shadow.mapSize.y];
    const map = (x, y) => { sun.shadow.mapSize.set(x, y); if (sun.shadow.map) { sun.shadow.map.dispose(); sun.shadow.map = null; } }; Object.assign(S, { left: -80, right: 80, top: 80, bottom: -80, far: 330 }); sun.shadow.normalBias = .12; map(3072, 3072); S.updateProjectionMatrix();
    scene.add(G); scene.background.set(night ? '#16293c' : '#bfe0ee'); hemi.color.set(night ? '#8fa9d6' : '#eef5ff'); hemi.groundColor.set(night ? '#5d6f96' : '#cfdcf0'); hemi.intensity = night ? 1.25 : 2.05; sun.color.set(night ? '#a9bfe6' : '#fff8ec'); sun.intensity = night ? .8 : 2.5; sun.target.position.set(0, 0, 0); sun.position.set(80, 126, 34); sun.updateMatrixWorld(); sun.target.updateMatrixWorld(); R.shadowMap.needsUpdate = true;
    const low = (a + b) / 2 * FLAT * UP + 7 * TALL, top = c, k = Math.min(w / ((a + b) * FLAT + 6), h / (low + top + 4)); R.setPixelRatio(1); R.setSize(w, h, false); aim((top - low) / 2, 0, w, h, k); const lit_ = nightNow(); setNight(night ? 1 : 0); R.render(scene, cam); setNight(lit_);
    const url = canvas.toDataURL('image/jpeg', .88); free(G); Object.assign(S, { left: was[0], right: was[1], top: was[2], bottom: was[3], far: was[4] }); sun.shadow.normalBias = was[5]; map(was[6], was[7]); S.updateProjectionMatrix(); shadeAt = 1e9; el.drew = R.info.render.triangles; return url;
  }
  el.info = () => ({ ...R.info.render, floors: list.map(F => F.name), built: floors.filter(Boolean).length, left: queue.length + (fly ? 1 : 0), at: list.length ? near() : -1, u, x, s, moves, running, people: floors.reduce((a, G) => a + (G ? G.userData.people : 0), 0) });
  return { el, show, picture, office, place, floor, close() { on = false; empty(); list = []; at = []; panel.innerHTML = ''; } };
}
