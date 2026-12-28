# Cities whose streets are no grid

Port Avalon (#448) is the first, and the owner approved its look on December 27, 2026. It is the pattern for the other 14 (#464). Pictures: branch `design-shots`, folder `448-avalon`.

## What was approved

- Tight blocks of different sizes on two street directions, with buildings touching. Some blocks are shifted, so not every street runs straight through.
- Wide avenues with trees down the middle, a fountain circle, and a paved church square.
- Curved streets only along the coast and at the edges.
- One cluster of tall towers, low houses toward the edges, big places (airport, ballpark) at the rim.
- The camera angle and zoom stay exactly as they are.
- 18 hotel lots, six to a street. 8 rental lots, the first 3 already built. One big site for a mall or stadium. A small aquarium on the harbor point.

For another city, keep the two street directions, the tight blocks and the camera. Give it its own water or land shape, its own block size, one cluster of tall buildings, and big places at the rim.

## Files

- `models/roads.js`: streets, corners, crossings, and places measured to fit. Every new city can use it.
- `models/cities/avalon.js`: the streets, lots, rental lots, big site and scenery of Port Avalon.
- `models/gates.js`: the arch and lamps of a street you own. A new city needs a row here.
- `LANDS` in `public/js/engine.js`: one letter for each hotel lot, S, M or L. Saves store a lot by its position, so add new ones at the end. `lotsOn(d)` says how many a street has. The cities are 3D only (#477).

## Steps for a city

1. Write the streets and lots in its file. `node test/tools/plan-city.mjs NAME out.png` draws the plan flat and says what found no room. For Port Avalon two optional towers, on `second` and `quarry`, find none, and the build leaves them out.
2. `node test/tools/look.mjs NAME --out=DIR` takes pictures. `--far=1` shows the whole plan, `--night=1` is night. Show the owner before going on.
3. `node test/tools/gates.mjs NAME STREET:X STREET:X STREET:X` finds clear places for the three arches and any lamps that must move. Copy its answer into `GATES`.
4. Add the letters to `LANDS`, then `npm run street`. Add the city to the test for Port Avalon in `test/models.test.mjs`: it checks that no lot, rental or big site overlaps another, stands in a street or hangs over water, and that nothing hides a hotel.
5. `G.take` puts something down without asking whether there is room, so check anything placed that way. The big site first overlapped a hotel lot because of it.

## Speed

Seen on a 390 wide phone with a grand hotel on every lot, compared with the old Port Avalon: 304,000 to 344,000 triangles (was 280,000 to 312,000) and 128 to 160 draws (was 169 to 200).

## Not wired up yet

The game does not know the rental lots, the big site or the aquarium, so they are scenery with no name tag. `plan.rentals`, `plan.big` and `spots()` (`rent0` to `rent7`, `big`, `aquarium`) already say where they are. Rentals are #468, the aquarium is #463.

## Millbrook, the second one (#464)

A college town in a loop of its river. It uses the same tools and shows three things Port Avalon does not:

- **A river through the town.** `RIVER` is a line, `LAND` is made by moving it sideways, and the water, banks, towpath and mill pond all follow it. `swell()` makes it wider in one place. Bridges are found where a street crosses it.
- **Its own buildings.** A row that `zone()` returns can have `make: (kit, random, wide, deep, floors)`. `fronts()` calls it in place of the shared `house()`. Millbrook has shops, mill terraces and houses with porches.
- **Hills and seasons.** `ground()` is flat under the town and rises around it. Trees, fields and lawns change color with the season.

16 hotel lots (six on College Row, five on the other two), 7 rental lots with 3 built, one big site. The test that nothing solid stands in a street runs for it, so copy that when you add a city to `FREE` in `test/models.test.mjs`. `test/ui/millbrook.mjs` taps every hotel at 360 wide.

Triangles on a 390 wide phone with a grand hotel on every lot: 220,000 to 270,000, in 123 to 152 draws.
