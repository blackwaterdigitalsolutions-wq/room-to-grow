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
- `models/parts.js`: what the later cities share (from Lake Merrin on): water, shores, hills, bridges, rows of buildings, trees that change with the seasons, lamps, boats. It holds the plumbing and no city's look, and it is packed into each city's own file, so a change here never touches `street3d.js`.
- `models/gates.js`: the arch and lamps of a street you own. From Lake Merrin on, a city carries its own row (`gates`) and the spot of its landmark (`site`) in its own file, so two cities in the works do not meet in a shared file.
- `LANDS` in `public/js/engine.js`: one letter for each hotel lot, S, M or L. Saves store a lot by its position, so add new ones at the end. `lotsOn(d)` says how many a street has. The cities are 3D only (#477).

## Steps for a city

1. Write the streets and lots in its file. `node test/tools/plan-city.mjs NAME out.png` draws the plan flat and says what found no room. For Port Avalon two optional towers, on `second` and `quarry`, find none, and the build leaves them out.
2. `node test/tools/look.mjs NAME --out=DIR` takes pictures. `--far=1` shows the whole plan, `--night=1` is night. Show the owner before going on.
3. `node test/tools/gates.mjs NAME STREET:X STREET:X STREET:X` finds clear places for the three arches and any lamps that must move. Copy its answer into `gates` in the city's own file.
4. Add the letters to `LANDS` (one line for each city), and its line to `RENTLOTS` (see Rental lots below), then `npm run street`. The tests find a redrawn city by themselves. The one in `test/models.test.mjs` checks that no lot, rental or big site overlaps another, stands in a street or hangs over water, and that nothing hides a hotel.
5. `G.take` puts something down without asking whether there is room, so check anything placed that way. The big site first overlapped a hotel lot because of it.

## Speed

Seen on a 390 wide phone with a grand hotel on every lot, compared with the old Port Avalon: 304,000 to 344,000 triangles (was 280,000 to 312,000) and 128 to 160 draws (was 169 to 200).

## Rental lots (#468)

The game puts real buildings on `plan.rentals` and `plan.big`: what the company owns, what you own, what is for sale, and what somebody in town owns. The rules are in `public/js/rentlots.js`, the nine buildings in `models/rentals.js`.

A redrawn city needs one line in `RENTLOTS` in `public/js/rentlots.js`, in the order of `plan.rentals`: which street each lot counts as (0, 1 or 2), the same for the big site, and what stands on the first few lots when the game starts. Keep the rental lots plus the big site at half the number of hotel lots, give or take one, so rentals are a third of the whole. The limit itself is half the hotel lots, or the number of sites if that is one more, so every site can be used. `test/rentlots.test.mjs` checks the line against the plan, and `test/ui/rentlots.mjs` taps every one.

Keep drawing the pre-built rentals and the empty big site in the city file. They show in the plan pictures, and `clearLots` takes everything inside those lots out before the game draws its own. So nothing that must stay (a street lamp, a road, a tree you care about) may stand inside a rental lot (46 by 34) or the big site (100 by 84).

Nothing tall may stand in front of a rental lot, seen from the camera. `P.high(x, z, w, d, ry, RENT, 4)` in `models/parts.js` says how high something may be there.

A city without its line works as before: its rentals are in the list only, held to the same third. `node test/tools/look.mjs NAME --lets=all` puts one of every kind on its lots.

The aquarium is #463.

## Millbrook, the second one (#464)

A college town in a loop of its river. It uses the same tools and shows three things Port Avalon does not:

- **A river through the town.** `RIVER` is a line, `LAND` is made by moving it sideways, and the water, banks, towpath and mill pond all follow it. `swell()` makes it wider in one place. Bridges are found where a street crosses it.
- **Its own buildings.** A row that `zone()` returns can have `make: (kit, random, wide, deep, floors)`. `fronts()` calls it in place of the shared `house()`. Millbrook has shops, mill terraces and houses with porches.
- **Hills and seasons.** `ground()` is flat under the town and rises around it. Trees, fields and lawns change color with the season.

16 hotel lots (six on College Row, five on the other two), 7 rental lots with 3 built, one big site. `test/ui/taps.mjs` taps every hotel at 360 wide, in this city and in every one redrawn after it (`PART=merrin node test/ui/taps.mjs` for one).

Triangles on a 390 wide phone with a grand hotel on every lot: 220,000 to 270,000, in 123 to 152 draws.

## The other 13 (#464)

The owner approved Millbrook on December 27, 2026 and asked for the rest: very detailed, every one unique and not a template, some kind of grid in each but never the whole city, with the maps of Coffee Inc. 2 as inspiration. What we take from those maps is how they work, never a layout or a picture: they are full from edge to edge, two street directions with block sizes that change all the time, streets that stop at a T, a few very wide avenues, water that shapes the town, one kind of building repeated in each part, and a landmark on every screen.

So no two cities may share a skeleton. This is the plan. Lots are hotels / rentals.

| City | Lots | Skeleton | Where the grid is |
|---|---|---|---|
| Lake Merrin | 16 / 6 | a drive like a horseshoe around a point in a lake, camp roads in the woods | six blocks at the ferry landing |
| Fort Calder | 19 / 9 | square docks cut into the land, a star fort with a ring road | brick blocks between the docks |
| Vinehurst | 17 / 7 | a fishbone: one S-shaped street with lanes like ribs | the new quarter by the cellars |
| Red Mesa | 17 / 7 | two loops off a highway, turned a quarter of the way | motel blocks on the highway |
| Halden Junction | 21 / 10 | a triangle of rail lines, three rays from the station | the brick quarter beyond the cutting |
| Frosthaven | 15 / 6 | half circles around a cove | four blocks by the church |
| Old Carrow | 18 / 8 | crooked lanes inside a round wall | the old Roman core, a little bent |
| Santa Brisa | 22 / 10 | a strip like a bow along the beach, canals like a comb | beach blocks behind the strip |
| Kingsbridge | 24 / 11 | a wide river through the middle, long diagonals, six bridges | the government quarter |
| Pine Summit | 18 / 8 | three valleys that meet, a road in hairpins | the old mining claim, nine blocks |
| Silver Bay | 22 / 10 | big round loops along a tram | the old foundry blocks |
| Coral Key | 16 / 7 | an island like a horseshoe, one ring road | the old port town |
| Aurelia | 28 / 12 | half ring boulevards and one long diagonal | blocks with cut corners, the outer city |

**Where the camera stands (#722).** The camera has one height and one zoom range for every city and never turns while you play. A city whose plan was drawn square to the screen says how many degrees to the right the camera stands (`turn` in its file, `eyeAt` in models/models.js), so its streets run at a slant like those of Port Avalon. Aurelia is at 42, and Kingsbridge, Red Mesa, Silver Bay, Coral Key, Frosthaven and Old Carrow are at 30. The light turns with it. Pass the same number to `survey`, so nothing tall lands in front of a hotel. A new city must show the corners of its hotels, which test/models.test.mjs checks.

**Lake Merrin.** The lake lies on three sides. The arm of the lake that cuts the point off from Pinewood has a red covered bridge. Hotels: six on Lakeshore, five on the other two streets. Two rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 140,000 to 280,000, in 126 to 180 draws.

**Fort Calder.** Stone quays, two square docks cut into the land, and a star fort in its own moat with a ring road around it. Side streets of the ring do not line up with the brick blocks between the docks. Cranes load a ship at the deep quay. Hotels: seven on Dock Road, six on Customs Square and six on Furnace Hill. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 134,000 to 217,000, in 90 to 153 draws.

**Vinehurst.** A wine village built like the bones of a fish. One street winds through it like an S, five lanes run off it on each side, and halfway it splits around a long market place. Between the lanes the vines come up to the garden walls. The grid is the cellar quarter in the east, turned 20 degrees. Hills of combed vines stand all around, each field at its own angle. The colors turn in fall. Hotels: six on Vineyard Lane, six on Market Cross, five on Abbey Lane. Three rentals are built on day one. Vines are drawn in thousands, so the city keeps only those on the screen and casts shadows only from those near it. Triangles on a 390 wide phone with a grand hotel on every lot: 127,000 to 202,000, in 94 to 172 draws.

**Red Mesa.** A desert town hung on its highway like two rings on a rod. Route Nine runs straight across the screen, turned an eighth from every other city. Oasis Drive loops around the only water, with a golf course and low modern houses. Canyon Road loops around the old adobe quarter, with walled courts, orchards, a round ruin and a chapel behind the houses. The grid is the motel blocks below the highway. A dirt race track, a solar field, a horse ranch and a row of old planes stand in the sand to the south. Balloons fly by day and glow on the ground at night. Hotels: six on Oasis Drive, five on Canyon Road, six on Route Nine. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 249,000 to 319,000, in 137 to 176 draws.

**Halden Junction.** A railway town in the angle between three lines. The main line runs along the top, with the great glass station on it. Three streets leave the station square like rays, and a street like a half moon ties them together. The freight line drops through a brick cutting straight down the screen, with iron bridges over it. The high line crosses everything on arches with shops in them. The grid is the brick quarter on the far side of the cutting, set at the angle of the freight line. Trains stop at the platforms, freight runs in the cutting and a yellow train crosses the arches. Hotels: seven on Terminus Square, seven on Exhibition Way, seven on Signal Street. Four rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 245,000 to 323,000, in 147 to 202 draws.

**Frosthaven.** A town in the far north that sits around its harbor like people around a fire. The cove is almost a full circle. Three streets bend around it, one behind the other, with short lanes between them that never line up. Painted houses stand on stilts in the water, and steps go down into it. An islet in the mouth of the cove holds the landmark, reached over a red bridge. The grid is the new quarter on the east shore, four blocks turned nineteen degrees. Black cliffs in two steps shut the north, with a glacier beside them. In winter the cove freezes, with a rink, skaters and fishing huts on the ice, and the northern lights hang over it at night. Hotels: five each on Quay Street, Midnight Street and Top Street. Two rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 135,000 to 208,000, in 108 to 166 draws.

**Old Carrow.** A walled stone town, almost as round as a plate. Five gates, and from each a lane wanders in to the loop around the minster, because every lane was a cow path first. Where the wall is missing, in the southwest, the river closes the ring, with an old bridge that has houses on it. The grid is the oldest corner: small blocks the Romans laid out, which have sagged a little by now. Crooked timber houses fill the town, straight stone fronts the Roman corner, brick terraces the roads outside the gates, thatch the country. Beyond the wall lies a quilt of fields, and no two have the same shape. Hotels: six on Cathedral Close, seven on Butchers Row, five on Bridge Street. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 210,000 to 318,000, in 89 to 158 draws.

**Santa Brisa.** A beach town on a thin strip of sand between the ocean and a lagoon. The beach is a bow, and Ocean Mile bends along it with its ice cream colored hotels. Behind the bow the beach blocks run dead straight. They are the one grid, turned about 27 degrees, so what is left between a bow and a straight line is two wedges: the carnival got one and salsa plaza the other. On the lagoon side the land ends in five fingers like the teeth of a comb, with a canal between every two and a boat behind every other house. The pier starts where a beach street ends and carries the big wheel out over the surf. South of the last boardwalk plank the beach goes quiet, with dunes, hammocks and fishing boats. A long bridge crosses the mangrove islands to the other shore. Hotels: eight on Ocean Mile, eight on the Boardwalk side, six by the Lagoon. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 128,000 to 323,000, in 95 to 188 draws.

**Kingsbridge.** A capital in a great bend of its river. Six bridges cross it square to the water, and the streets behind them open like the ribs of a fan. Then they run on as long diagonals that meet at squares. The one grid is the government quarter: nine ministries inside the bend, turned a little so that no street of it lines up with the river. Each bank has its own look. On the north side the Station Quarter is red brick, with a glass train shed and the Queen's Opera in front of it, and the Financial District is stone, glass towers and paved plazas. On the south side Embassy Park has cream terraces, the palace with its guards, a museum, a park with a lake and a palm house. A tram runs along the north embankment, boats go under the bridges and rowers train on the river. In fall it rains and the umbrellas come out, in winter there is a big tree with a market. Hotels: eight in the Station Quarter, eight in the Financial District, eight in Embassy Park. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 233,000 to 356,000, in 121 to 153 draws.

**Pine Summit.** A ski town where three valleys meet like the arms of a Y. The old mining claim lies in the west valley: nine blocks with painted board houses, the headframe of the mine and a ski jump above them. It is the one grid. In the northeast valley a street runs up one side of a creek, turns around at the top and comes back down the other. The highway comes in through the southeast valley, past a green lake with a chapel on its island. Where the valleys meet stand the painted houses of the old village, a church with an onion tower and a round square that is a rink in winter and a market the rest of the year. A road climbs the spur between two valleys in hairpins, up to the Stag Lodge on its terrace. A red train crosses the ravine on a stone viaduct, under a long waterfall. Firs grow up to the tree line, larches turn gold in fall, and in winter there are skiers on three runs, lit at night. Hotels: six at Highway Exit, six in the Old Village, six at Slopeside. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 94k to 198k triangles and 78 to 202 draws.

**Silver Bay.** A technology city on a cold bay with fog. Four round roads lie next to each other like beads, and a white tram runs through all of them. Each has something round of its own in the middle: a building like a ring, a tower of round floors that slide past each other, three glass domes on a pond, and an arena where robots play. Between the beads and the water is the old foundry, six blocks of brick halls with sawtooth roofs, and that is the one grid. Along the shore stand narrow painted houses with bay windows. A long white bridge leaves from the end of the foundry's middle street, bends to the left and goes into the fog, which rolls in and out by itself. The landmark stands on a round stone bastion in the bay, and slim towers stand on the point. Lanes with houses follow the hills in the south. Drones fly from roof to roof and robots walk the pavements. Poppies bloom on the hills in spring, banners hang in the foundry in fall, and cubes of light stand on the lawns in winter. Hotels: eight on Campus Drive, seven in Foundry Row, seven at Bayfront. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 149k to 282k triangles and 116 to 198 draws.

**Coral Key.** A festival island shaped like a horseshoe, what is left of an old volcano. One ring road goes all the way round the lagoon and crosses its mouth on a white bridge that bends with the street. The old port is the one grid: twelve small blocks with candy colored houses, a market hall, a square with a fountain, a church and the governor's house. In the northwest a green peak stands over it, with a waterfall that comes down in two arms to a pool and a brook. In the east the island has a long tail that curls back on itself, with a lighthouse at the tip. The landmark stands on an islet in the middle of the lagoon, at the end of a wooden walk, and two arms of huts on legs curl around it. The festival has a stage in the shape of a shell, with a crowd in front. Outside lie a reef where the sea breaks, green rocks that stand straight out of the water, a cruise ship, sailing boats that race, and an islet with a bonfire. At night the edge of the lagoon glows, the beam of the lighthouse turns, and the moon lies on the water. Trees bloom pink in spring and red in summer. Hotels: six on Palm Strand, five on Marina Walk, five at Lighthouse End. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 100k to 316k triangles and 60 to 146 draws.

**Aurelia.** The richest city, drawn like the sun coming up. Grand Avenue is the horizon: wide and straight, with an arch over it that the street goes through. Above it the Great Park is the half disk of the sun, with the landmark in the middle and beds of flowers that run out from it like rays. Two half rings of boulevards go around the park, with streets that go on as rays into the land, and behind them stand golden towers with room between them, a third boulevard that runs past their feet, and the Aurelian Spire. Below the avenue lie the outer blocks, fifteen of them, each with its corners cut off so that every crossing is a small square. They are the one grid. A long diagonal, the Broad, cuts past them, and in the points between the two stand the theaters, with lamps that chase around their signs. West of it is a garden quarter with the opera and the library, and at the ends of the avenue a racecourse and a hedge maze. The land around the city takes up the same sun: beyond the towers, fields of gold and green run out like rays with rows of poplars between them, and in the south strips of gold lie across the land the way light lies on water, with orchards in rows and rolls of hay. An airship drifts over the towers, balloons rise from the park in summer, searchlights turn at night, and in winter snow falls on the roofs, with strings of light over the avenue. Hotels: ten on Grand Avenue, nine at Exchange Place, nine in the Theater Quarter. Three rentals are built on day one. Triangles on a 390 wide phone with a grand hotel on every lot: 144k to 326k triangles and 101 to 202 draws.
