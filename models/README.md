# 3D model pack

83 models for the 3D street (#62). `models.js` draws them all in code, so there
are no binary files here.

`street.js` builds the cities from the game's state. Each city is one file in
`cities/`, see "Adding a city". `npm run street` packs `street.js`, the models and
three.js into `public/js/street3d.js`, and each city into `public/js/city-NAME.js`,
which loads the first time a player goes there. Run it after any change here, or the
tests fail.

    import { make, list, setNight, setOccupancy } from './models.js';
    scene.add(make('corner'));

It needs `three`, version 0.170.0. The site blocks scripts from other sites, so the
library ships inside the packed file.

## Setup

- 1 unit is 1 meter. Y is up. Fronts face +Z. Vehicles face +X.
- Every hotel fits the same 42 x 32 lot, so styles can be swapped. A few roofs
  and palms hang over the edge by up to 2 meters.
- Add-ons sit on 18 x 15 pads. A few palms hang over the edge.
- The ballpark takes a 2 x 2 block, 98 x 78.

## Hotels

Styles line up with the three sizes in `engine.js`. See `size` in `models.js`.

| Style | 1 Motel | 2 Hotel | 3 Grand hotel |
|---|---|---|---|
| Starter | motelWorn, motelNew | inn | business |
| Old money | gatehouse | manor | grand, chateau |
| Modern | designMotel | stacked | skybridge |
| City | walkUp | corner | deco |
| Resort | bungalows | palazzo | resort |
| Alpine | skiInn | lodge | summitLodge |

Five cities have a style of their own, kept in the city's file: adobe (Red Mesa), nordic
(Frosthaven), villa (Vinehurst), timber (Old Carrow) and island (Coral Key).

The player picks a style per hotel under Improve (`h.look`, rules in `systems.js`). Without one, a
hotel wears what its city gave it. The picker's pictures are taken of these models by `pics()` in
`street.js`. A new city style also needs a line in `STYLES` and `LOCALS`.

## What things are made of

`surface.js` draws roof tiles, slate, brick, boards, paving, tar, grass and the
curtains behind the windows. It is worked out dot by dot while the picture is
painted, so it adds no triangles, no draws and nothing to download. Lines that are
too fine for the zoom fade away on their own.

Say it after a bar in the color, anywhere a color goes:

    k.box(30, 13, 13, 0, .15, -3, '#a9573d|brick');

The kinds: tile, slate, seam (metal roofs), brick, log, deck, slab, tar, felt (flat
roofs), lawn, sand, thatch, stone, plaster, panel, gravel.

A hotel style of a city lists its colors once instead, as `made: { '#b8935f': 'thatch' }`
beside its `draw`. The ordinary town buildings, drawn through `B.kit`, need nothing: `guess()`
reads the shape and the color of each part. `roof()`, `loft()`, `skylights()`, `pipes()`,
`duct()`, `ridge()`, `dentils()` and `quoins()` on the Kit draw what stands on a roof or
trims a wall.

The kind travels in the alpha of a corner's color, from 254 down. Below 230 still means a
room that is lit at night. 240, 244 and 245 are taken.

## Add-ons

All 13 amenities in `engine.js`. The basic model uses the same key and the
improved one adds a 2, so `gym2` can replace `gym` in place.

bfast, pool, conf, dine, roof, spa, gym, park, kids, lounge, ball, garden, shop

`plot(id, h.am, h.plus)` builds a hotel with its add-ons. Every hotel gets the same
plot, 71.6 x 36.8: its lot plus a strip on the right with six places. Places fill
from back to front and never move, so building one thing leaves the rest alone.
The rooftop bar goes on the roof where the roof is flat. The other hotels, like
the chateau, get a raised terrace on the strip.

## Names and companies

Pass `who` to `plot()`, or call `dress(model, who)` on anything from `make()`:

    plot('corner', h.am, h.plus, { name: h.name, ...COMPANY.mer });
    plot('corner', h.am, h.plus, { name: h.name, color: OWN.you, mark: { d: MARKS.you } });

- Hotel signs show `who.name`. Offices, gifts and event signs show `who.company`.
- A plate on the pavement carries the company mark. Each company has its own plate
  shape, so owners can be told apart without color.
- `who.flag` adds a second, smaller plate for a franchise.
- `COMPANY` holds the four rivals and independents, checked against `art.js`.
- Call `drop(model)` when a dressed model leaves the street.

## Night

`setNight(1)` lights signs, lamps, and the inside of open-roof add-ons, rooftop
bars and parking. How lit a surface is sits in the alpha of its vertex color.

## Snow

`setSnow(1)` turns everything that faces up white: roofs, lawns, trees. Pools stay
blue, and open rooms stay clear. The game uses it for Pine Summit in fall and
winter, the same seasons as the drawn city.

## Other issues it covers

- #63 offices: officeShop, officeFloor, towerRent, towerOwn
- #64 places and moments: bank, ballpark, chalet, auction, cityHall, ribbon, moving, signLift
- #39 gifts: library, hospital

## Meshes in each model

- `body`: the painted model.
- `glass`: window panes.
- `lit`: glowing panes in random order. Hide it by day. `setOccupancy(model, 0.7)`
  lights 70 percent of them. It changes every copy that shares the geometry.
- `lamps`: bulbs and floodlights. `setNight(1)` turns them on everywhere.
- `sign`: sign faces. `dress()` puts a name and colors on them.

## Building work, week by week

`building.js` draws every kind of building work (#861). It has no models of buildings. It draws the finished one, takes it apart, and puts
it together again in the order builders would, so a hotel grows into its own shape and a new style needs no work here.

- `site(id, p, n, who, o)` is a new building. `p` is how much of the job is done, 0 to 1. `n` is the week, so the crane and the trucks
  are never in the same place twice. The order: pegs and chalk lines, a pit, footings, the frame floor by floor, bare walls behind a
  scaffold, the real walls and roof, then paths, trees and the sign. The times are at the top of the file.
- A motel gets a timber frame, a middle-sized hotel concrete, a tower steel and screens that climb with it. It goes by height.
- The solid blocks are found by `Plan`: any `box`, `cyl` or straight `taper` big enough to hold a room. A building with none, like a
  bowl or a curved hall, goes up in its own ribs and rings.
- `wrap()` is work on a hotel that stays: a scaffold for more rooms or before a bigger hotel, painters who move along every week.
- `extraSite()` is an extra on its pad. `barred()` is for a hotel the inspector shut.
- `street.js` gets `job: { k, a, w, of }` from the save: what it is, for what, weeks left, weeks in all.

To see one week: `node test/tools/look.mjs avalon --full=2 --job=build::7`. To see several kinds at once: `--job=build::3,wing:20:4,amen:pool:2`.

## The street

- All fifteen cities are in 3D.
- `ui.js` sends plain data to `street.js`, which holds no rules. Name tags are real buttons.
- A hotel gets its style from its district and id, so it keeps it when it is sold.
- Big moments last three weeks and are yours only: a ribbon cutting when a building, upgrade or new wing
  opens, a crane with your sign when you buy a hotel, and a moving truck when your office moves in. `h.grand`,
  `h.hung` and `hq.since` in the save say when. Three hotels at most in one city.
- There is no other picture of a city (#477). While one loads, or when 3D cannot start, `plainCity` in `ui.js` says so
  and lists the hotels and lots as buttons. A device that cannot keep up gets a softer picture (`lean`).

## A street you own

`gates.js` puts an arch with the street's name over the road and lamps with your banner in front of your
hotels (#208). `data()` takes `own: [{ d, name, who, slots }]`, one for each street that is yours. `GATES` says
where each arch stands. A new city needs a row there, and the tests fail if a foot or a lamp is in a road, on a
crossing, on a lot or in a tree. To see it: `node test/tools/look.mjs mesa --own=1`.

## Landmarks

`landmarks.js` holds one landmark for each city (#210), each in four stages: a ruin, two stages of work, and open.
`SITES` says where it stands, how high the land is and what ground it brings along. `clearSite()` takes away the
scenery on that spot; a mesh with `userData.fixed` stays, such as a sea. `data()` takes `mark: { stage, busy, name, say }`, and
the crane stands there only while a crew is at work. A new city needs a row in `SITES` and a building in `HOUSE`. The
tests fail if a site touches a block, a street or a lot, hides a hotel, is out of the camera's reach, or if a boat or
cart passes through it. To see one: `node test/tools/look.mjs avalon --mark=0,1,2,3`.

## The lobby pet

`pets.js` draws the cat or dog that sits by the front desk (#192). `inside.js` places it when `v.pet` is
`{ k, c }`. What a pet can be is in `public/js/pets.js`, and a test checks the two lists match. The pictures
on the Run tab are made from the same models: `node test/tools/pets.mjs`.

`car-shapes.js` holds the sixteen cars you can own (#275), and `cars.js` is the little studio that photographs
them. Neither is in the game: `node test/tools/cars.mjs` makes `public/img/car-*.webp`, one per car, and you can
name the ones you changed. All are made up. Keep it that way: no real makes, badges or copies.

`benefits.js` holds the thirteen scenes on the staff benefits cards (#452), built from the parts in `indoor.js`. It is
not in the game either: `node test/tools/benefits.mjs` makes `public/img/ben-*.webp`, and you can name the ones you changed.

## Keeping it light

- The camera never turns, so `faceCamera()` skips the faces it can never see. They stay
  in the data for the shadow. The picture does not change, and about 40 percent of the
  triangles go. `street.js` does this for everything that stands still, and `spread()`
  for its copies. If the camera is ever allowed to turn, take this out.
- Use `bag()` for still scenery, so a street of trees is a few draws and not a hundred.
- Compare pictures from `look.mjs` with `--calm=1` before and after a change like this.
  Two runs of the same code match to the pixel.

## Adding a city

One file, `models/cities/NAME.js`. Add NAME to `FILES` in `street.js`, and add `js/city-NAME.js` to `public/sw.js`. Everything comes from
`../tools.js`, never straight from three.js, so the library ships once.
`cities/mesa.js` is the worked example. It exports `ground(x, z)`, the height of the
land, and `city`:

| Key | What it is |
|---|---|
| `order` | Where each street sits, 0 at the back, 2 at the front. `[1, 0, 2]`: the first street is in the middle |
| `styles` | A list of hotel styles for each street |
| `hotels` | Optional. The city's own style: `{ name: [small, medium, flagship] }`, each `{ id, name, wall, roof, draw(k) }`. `wall` is the exact color the paint job replaces. A shared hotel can stand in by its name |
| `open` | Where the view starts: a street, or `[x, z, meters wide]` |
| `rise` | How many pixels to lower the opening view on a phone, so its landmark clears the goal and event cards at the top. Below zero moves it up |
| `lim` | How far the camera slides, `{ x: [-200, 118], z: [-138, 190] }` |
| `spots(b)` | Place tags: `bank`, `hall`, `deals`, each `[x, z, height]`. `b(d)` is the middle of a street's block |
| `gifts(b)` | `school`, `library`, `wing`, each `[x, z]`. They need 34 x 32 |
| `dest` | The destination that belongs to the city: `k` its key, `at` `[x, z, turn]`, `down` how far its own ground is let into the city's, `size`, `lit` pools of light, `land` the color of the ground around it, or four of them from winter to fall, if it brings hills of its own, `draw(v, F)`. It is drawn with `bare: 1`, so it leaves out its own land and sea. Leave it out until the place has a spot |
| `green(k)` | Optional. What stands there before the gift, 34 x 32 |
| `road`, `curb`, `dash`, `lot` | Ground colors. `dash: null` for no lane lines |
| `cars`, `folk` | How busy, 1 is normal |
| `main` | `{ 5: [-520, 420] }` lets cars drive on past the town on that row's front road. Row 4 stops short of the southwest block |
| `snow(season)` | True when roofs and lawns turn white. A part, such as .3, is a light frost |
| `sky(season, night)` | `{ bg, hemi: [sky, ground, power], sun: [color, power] }`, all optional |
| `build(x)` | Makes it all. Returns `{ group, curb, move, mood, rides, walker }` |

`build` gets `{ town, scene, slab, streets, put, again, bag, seeded, block, calm }`.
Still things go in `town`, moving things in a `group` it adds to `scene`.
`move(time, dt, x, z, busy)` runs every frame, and once with 0 when motion is reduced.
`mood({ season, night, snow, calm })` sets the look, season 0 is winter. `rides` swaps the
shape of the five vehicles, `walker` the people.

### A street plan of its own

Every city has a plan (#150). The view and the two lines everything stands on never change. What
makes a city its own is the size of its blocks, where streets stop, and what cuts through. `plan.js`
has the parts, `cities/avalon.js` is the worked example.

Cities drawn since #448 have streets that bend, from `roads.js`. Since #464 they also share `parts.js`:
water, shores, hills, rows of buildings, trees that change with the seasons, lamps. See
`docs/CITY-PLANS.md`.

- `BLOCKS` are `[x0, z0, x1, z1]`. `STREETS` are `[x0, z0, x1, z1, width, which street it counts for]`.
- `lots[street][slot]` is made with `south(x, z)` or `east(x, z)`, the way the hotel faces. Give a
  hotel facing +z a block 94 x 44, and one facing +x 44 x 88. Both can share a bigger block.
- Lots show the neighbors from `doors.js`: three shops on a small lot, two on a medium, one on a large.
- `islands()` lays land with a quay, `blocksOf()` the blocks, `paint()` the lines and crossings,
  `homes()` rows of ordinary buildings in the city's own style, `dressed()` lamps and trees.
- `replan(oldBuild, SPEC)` carries scenery that was drawn around the old shared grid to its new
  place, then calls `SPEC.draw()` for the new ground. `to` is where each old block goes, `out` how
  far the surroundings move, `gap` where old ground is cut away, `extra` one-off areas to keep or drop.
  `draw()` may return `tint`, the color of its ground in each season.
- `winding()` makes a lane that curves, for a city with no straight streets. See `cities/merrin.js`.
- When old land is moved sideways its hills must move too: see the first line of `ground()` in `mesa.js`.
- The tests check that lots stand on blocks, that nothing overlaps, that no two plans match, and that
  nothing in front hides more than the first floors of a hotel.

Look at it without starting the game, and see what it costs:

    node test/tools/look.mjs mesa --out=/tmp/look --w=360,1280 --s=0,1,2,3 --night=0,1

What the camera shows: at 360 wide on a phone, 160 meters across and 570 meters of
ground from bottom to top. At 1280 wide, 360 across and 360 from bottom to top. Up the
screen is toward -x and -z together, so a landmark for the top of a phone screen belongs
up and to the left of the street, not only behind it.

## Inside a hotel

`npm run street` also packs `public/js/inside3d.js` (about 80 KB), the cutaway a player opens from the
picture on the Run tab (#188). It is only to look at. It holds no rules and no controls of the game, and
it draws the numbers it is given: occupancy, condition, staffing, amenities, kinds of room, building work,
the interior that was paid for, and the building's style.

| File | What is in it |
|---|---|
| `indoor.js` | The parts: people, furniture, floors, walls, wear, dust sheets. Call `floorOf(wide, deep, tall)`, then `shell()` and `ground()`. |
| `inside.js` | `DECOR`, one palette for each style with its own hearth, centerpiece and seating. The lobby, the motel office, guest rooms. `plan(v)` says which floors a hotel has, `build(v, floor, i)` draws one |
| `inside-extras.js` | The 13 amenities, basic and improved. `SPACE` is half a floor each, `OPEN` a floor of its own |
| `office.js` | Your head office (#194): `room(v, F)` draws one floor, `span(F)` says how big it is. Lobbies for each size of office, the four departments at sizes 1 to 3, executives with one office per seat, tenants, the museum hallway (#199, its pieces come from `musRoom`), and an empty floor |
| `indoors.js` | The viewer: slides, zooms, one floor built at a time with the lobby first. `picture(v)` is the still on the hotel page, `office(v, F)` a still of one head office floor |

A new style needs a line in `DECOR`. A new amenity needs a place in `SPACE` or `OPEN`, its name in `SAY`
and its turn in `ORDER`. The tests fail until both are there.

## Still missing

- A test on real phones, and simpler versions of the biggest hotels if they need it
- Extra rooms (`h.more`) do not change the building yet

The map of the country is a picture, not part of the 3D the game loads. `country.js` draws the land and cuts each destination out of its ground. After moving a city or a destination in `public/js/atlas.js`, or changing how a destination looks, run `node test/tools/country.mjs` and add any new picture to `public/sw.js`.
