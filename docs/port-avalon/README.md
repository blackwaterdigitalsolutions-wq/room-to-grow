# Port Avalon: the approved design (#448)

The owner approved this look on 2026-12-27. It is the sample for the other 14 cities (#464). The pictures here are the target; the working design is on branch `claude/project-thread-lhwtlm`.

![Whole map by day](whole-map-day.jpg)

More: [center by day](center-day.jpg), [center by night](center-night.jpg), [old town and marina](old-town-day.jpg), [on a phone](on-phone.jpg), [whole map by night](whole-map-night.jpg).

## What was approved

- Tight blocks of different sizes, on two street directions, with buildings touching. Some blocks are shifted, so not every street runs straight through.
- Wide avenues with trees down the middle, a fountain circle, and a paved church square.
- Curved streets only along the coast and at the edges.
- One cluster of tall towers in the center, low houses toward the edges, the airport and ballpark at the rim.
- The camera angle and zoom stay exactly as they are in the game. `models/street.js` is unchanged. The whole-map pictures were zoomed out past the game's limit only to show the plan.
- 18 hotel lots (6 on each of the three streets), 8 rental lots (the first 3 already built), one big site for a mall or stadium east of the river, and the small aquarium on the harbor point.

## Files

- `models/roads.js` (new): streets, corners, crossings, and lots measured to fit. Reuse it for the other cities.
- `models/cities/avalon.js`: the city. Its streets, hotel lots, rental lots, and big site are all here.
- `models/landmarks.js`: the landmark now stands on its own island at `[-292, 342]`.
- `test/tools/plan-city.mjs`: draws the plan flat and lists what has no room. "NO ROOM" for the optional towers on `second` and `quarry` is expected; the build leaves those out.
- `test/tools/look2.mjs`: takes the 3D pictures. `--far=1` zooms out for a whole map, `--night=1` is night. Fold it into `look.mjs` or remove it before the pull request.

## Left to do

The design builds and draws, but the game does not use it yet. No tests have been run on this branch, and some are expected to fail.

1. Lot rules in `public/js`: 6 hotel lots per street here instead of 5, plus the rental lots and the big site. Playing on rental lots is #468; only the places are needed now.
2. Street arches and lamps in `gates.js`, which still expect the old streets.
3. Tests written for grid blocks and 5 lots per street.
4. The drawn 2D street, so it matches the new city.
5. Speed on phones. The usual close view is about 290,000 to 430,000 triangles and 155 to 221 draws.
6. `npm run street`, the version in `public/sw.js`, `npm test`, `npm run test:ui`, and the balance check, since the number of lots changes.
7. Real screenshots for the pull request: phone and iPad, light and dark.
