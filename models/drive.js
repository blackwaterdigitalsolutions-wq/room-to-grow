// How a car gets around a city (#776). At the end of a street it turns into one that meets it there, or turns round where there is none, so it never vanishes in front of you.
// No drawing here. roads: { len, at(u, off) } gives [x, z, turn]. lim: how far the view can go
const LANE = 2.6, BEND = 9, clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export function driving(roads, lim) {
  const spans = new Map(), meets = new Map();
  // the part of a street that can come into view, and a little more
  function reach(q) {
    if (spans.has(q)) return spans.get(q); const M = 240; let a = null, b = 0;
    for (let u = 0; u <= q.len; u += 6) { const [x, z] = q.at(u, 0); if (!lim || x > lim.x[0] - M && x < lim.x[1] + M && z > lim.z[0] - M && z < lim.z[1] + M) { a ??= u; b = u; } }
    if (q.len - b < 6) b = q.len; spans.set(q, a === null || b - a < 40 ? [0, q.len] : [a, b]); return spans.get(q);
  }
  const pose = (q, u, way) => { const [x, z, a] = q.at(u, way * LANE), r = a + (way > 0 ? 0 : Math.PI); return [x, z, Math.cos(r), -Math.sin(r)]; };
  // the ways on from one end of a street: [street, where on it, which way]
  function ways(q, end) {
    if (!meets.has(q)) meets.set(q, {}); const m = meets.get(q); if (m[end]) return m[end]; const out = m[end] = [], [lo, hi] = reach(q), u0 = end > 0 ? hi : lo; if (u0 > 0 && u0 < q.len) return out;
    const [x, z] = q.at(u0, 0), [, , hx, hz] = pose(q, u0, end);
    for (const r of roads) if (r !== q) {
      const [a, b] = reach(r); let best = [11, 0]; for (let u = a; u <= b; u += 2) { const [X, Z] = r.at(u, 0), d = Math.hypot(X - x, Z - z); if (d < best[0]) best = [d, u]; } if (best[0] === 11) continue;
      for (const w of [1, -1]) { const u = clamp(best[1] + w * BEND, a, b), [, , X, Z] = pose(r, u, w); if ((w > 0 ? b - best[1] : best[1] - a) > BEND * 3 && X * hx + Z * hz > -.6) out.push([r, u, w]); }
    }
    return out;
  }
  // the curve from where a car is to where it will be on the next street
  function bend(c) {
    const a = pose(c.road, c.x, c.way), on = ways(c.road, c.way), next = on.length ? on[(c.i + (c.turns = (c.turns || 0) + 1)) % on.length] : [c.road, c.x, -c.way], b = pose(...next), d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = on.length ? Math.max(2, d * .5) : 8;
    c.turn = { p: [a, [a[0] + a[2] * q, a[1] + a[3] * q], [b[0] - b[2] * q, b[1] - b[3] * q], b], next, k: 0, len: on.length ? Math.max(4, d * 1.1) : 17 };
  }
  const curve = ({ p, k }) => { const j = 1 - k, w = [j * j * j, 3 * j * j * k, 3 * j * k * k, k * k * k], v = [j * j, 2 * j * k, k * k], at = i => p.reduce((s, q, n) => s + q[i] * w[n], 0), to = i => v.reduce((s, q, n) => s + q * (p[n + 1][i] - p[n][i]), 0); return [at(0), at(1), Math.atan2(-to(1), to(0))]; };
  // c: { road, x, way, v, i }. Moves it on and says where it is and which way it points
  function drive(c, dt) {
    const go = c.v * dt, [lo, hi] = reach(c.road);
    if (c.turn) { c.turn.k += go / c.turn.len; if (c.turn.k >= 1) { [c.road, c.x, c.way] = c.turn.next; c.turn = null; } } else { c.x = clamp(c.x + go * c.way, lo, hi); if (dt && (c.way > 0 ? hi - c.x : c.x - lo) < BEND) bend(c); }
    if (c.turn) return curve(c.turn); const [x, z, hx, hz] = pose(c.road, c.x, c.way); return [x, z, Math.atan2(-hz, hx)];
  }
  return { reach, drive };
}
