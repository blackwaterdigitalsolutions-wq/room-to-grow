// Exact road vertices must not select different tangents because of floating point roundoff.
import test from 'node:test';
import assert from 'node:assert/strict';
import { winding } from '../models/plan.js';

test('winding uses the outgoing tangent at an exact sample and its roundoff neighbors', () => {
  const lane = winding(0, [[0, 0], [35, 0], [52, 21], [44, 55], [92, 77]]), { P, len } = lane, n = P.length - 1;
  for (let i = 1; i < n; i++) {
    const [x, z] = P[i], [nextX, nextZ] = P[i + 1], [prevX, prevZ] = P[i - 1], out = Math.atan2(z - nextZ, nextX - x), incoming = Math.atan2(prevZ - z, x - prevX), u = i / n * len, eps = Number.EPSILON * u;
    for (const distance of [u - eps, u, u + eps]) {
      const [X, Z, turn] = lane.at(distance, 6);
      assert.ok(Math.abs(turn - out) < 1e-12, 'outgoing tangent at sample ' + i);
      assert.ok(Math.hypot(X - x - 6 * Math.sin(out), Z - z - 6 * Math.cos(out)) < 1e-10, 'offset point at sample ' + i);
    }
    // A real position just before or after the vertex must still use the correct segment.
    assert.ok(Math.abs(lane.at(u - 1e-5, 0)[2] - incoming) < 1e-12, 'incoming tangent before sample ' + i);
    assert.ok(Math.abs(lane.at(u + 1e-5, 0)[2] - out) < 1e-12, 'outgoing tangent after sample ' + i);
  }
  assert.deepEqual(lane.at(-1, 0), lane.at(0, 0));
  assert.deepEqual(lane.at(len + 1, 0), lane.at(len, 0));
});

test('Mesa survey uses the same outgoing tangent at the Oasis Drive sample from #538', async () => {
  const { N } = await import('../models/cities/mesa.js'), road = N.roads.oasis;
  const [, distance] = N.near(road, -374.7665940288702, 35.35533905932738), i = Math.round(distance / road.len * (road.lane.P.length - 1)), [x, z] = road.lane.P[i], [X, Z] = road.lane.P[i + 1];
  assert.equal(i, 108);
  assert.ok(Math.abs(road.at(distance, 0)[2] - Math.atan2(z - Z, X - x)) < 1e-12);
});
