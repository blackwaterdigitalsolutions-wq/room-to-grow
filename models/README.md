# 3D model pack

84 models for the 3D street (#62). `models.js` draws them all in code, so there
are no binary files here.

`street.js` builds the cities from the game's state. `pine.js` holds Pine Summit's
mountain, ski run, lift and lake. `npm run street` packs it, the
models and three.js into `public/js/street3d.js`, which the game loads by itself.
Run it after any change here, or the tests fail.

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

## The street

- Port Avalon and Pine Summit. Kingsbridge is still drawn.
- Pine Summit runs from Slopeside at the back to Highway Exit at the front, so the
  slope hotels sit under the mountain.
- `ui.js` sends plain data to `street.js`, which holds no rules. Name tags are real
  buttons with the same actions as the drawn street.
- A hotel gets its style from its district and id, so it keeps it when it is sold.
- The drawn street is used when motion is reduced, 3D cannot start, the phone is too
  slow, or the player turns 3D off in the menu.

## Still missing

- A test on real phones, and simpler versions of the biggest hotels if they need it
- Extra rooms (`h.more`) do not change the building yet
