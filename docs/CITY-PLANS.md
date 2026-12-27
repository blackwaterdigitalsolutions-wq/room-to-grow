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
- `LANDS` in `public/js/engine.js`: one letter for each hotel lot, S, M or L. Saves store a lot by its position, so add new ones at the end. `lotsOn(d)` says how many a street has. The 2D street, the fallback when 3D cannot run, makes room for more than five by itself. The owner does not need 2D designs, so do no 2D work for a city.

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
