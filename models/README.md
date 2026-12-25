# 3D model pack

80 models for the 3D street (#62). `models.js` draws them all in code, so there
are no binary files here. Nothing in the game loads this folder yet.

    import { make, list, setNight, setOccupancy } from './models.js';
    scene.add(make('corner'));

It needs `three`, version 0.170.0. The site blocks scripts from other sites, so
the 3D street has to ship the library from `public/`.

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
| Resort | bungalows | palazzo, lodge | resort |

## Add-ons

All 13 amenities in `engine.js`. The basic model uses the same key and the
improved one adds a 2, so `gym2` can replace `gym` in place.

bfast, pool, conf, dine, roof, spa, gym, park, kids, lounge, ball, garden, shop

`plot(id, h.am, h.plus)` builds a hotel with its add-ons. Every hotel gets the same
plot, 71.6 x 36.8: its lot plus a strip on the right with six places. Places fill
from back to front and never move, so building one thing leaves the rest alone.
The rooftop bar goes on the roof where the roof is flat. The other hotels, like
the chateau, get a raised terrace on the strip.

## Other issues it covers

- #63 offices: officeShop, officeFloor, towerRent, towerOwn
- #64 places and moments: bank, ballpark, auction, cityHall, ribbon, moving, signLift
- #39 gifts: library, hospital

## Meshes in each model

- `body`: the painted model.
- `glass`: window panes.
- `lit`: glowing panes in random order. Hide it by day. `setOccupancy(model, 0.7)`
  lights 70 percent of them. It changes every copy that shares the geometry.
- `lamps`: bulbs and floodlights. `setNight(1)` turns them on everywhere.
- `sign`: sign faces. Names are drawn when the model is made.

## Still missing for #62

- Company signs and colors for Meridian, Crownline, Pikestaff and Marrowby
- Your own hotel name on a sign: names are fixed in the code today
- Room lighting: open-roof add-ons (breakfast, meetings, gym, lounge) look dark at night
- Simpler versions of the biggest hotels for older phones
