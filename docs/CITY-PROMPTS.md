# Build prompts: twelve cities in 3D

One prompt for each city in `public/js/cities.js` (PR 90). Part of #62.

How to use this: give the builder of a city the Shared brief, that city's prompt,
`docs/DESIGN.md`, and `models/pine.js` as the worked example. The numbers in the
prompts are starting points in meters. Move things if the picture is better for it.
Do not trade away the parts under "Must have".

The owner has not reviewed these designs yet. They are Claude's suggestions, built from
the names, blurbs, streets, seasons and festivals already in `cities.js`.

---

# Shared brief

## What we are making

A small, living model town seen from one fixed angle, like a tabletop. The player
only slides and zooms. Nobody ever turns the camera, so spend effort on the south
and east faces and the roofs. Skip backs.

A player who has seen all fifteen cities should name this one from a thumbnail with
the text covered. That is the test for every choice.

## The ground plan every city shares

x runs left to right on the plan, z runs back to front. The camera looks from the
front right corner. On screen, the back (-z) is upper right, the west (-x) is upper
left, the front (+z) is lower left and the east (+x) is lower right.

| Part | Where | Use |
|---|---|---|
| Rows | `ROW(r) = -128 + 51 * r`, r from 0 to 5 | Two rows for each street |
| Columns | x = -86, 0, 86 | Hotel plots, 71.6 x 36.8 each |
| Street blocks | first street x = 86, second x = -86, third x = 0, always in that street's second row | One 74 x 39 pad. One half stays open for the gift |
| West pads | x = -184, rows 0 to 3 | Four 74 x 39 pads, yours to fill |
| Southwest block | about x = -195, z = 100, 98 x 78 | One big set piece |
| Back | z below -164 | Open land. Tall things go here |
| Far west | x below -238 | Open land. Tall things go here |
| Front | z above 170 | Low things only |
| East | x above 135 | Low things only |

- The town itself is flat: height 0 for x -220 to 125 and z -145 to 170. A test
  checks this for Pine Summit. Do the same here.
- "Street order" in each prompt says which street sits at the back. Buttons and data
  keep their order. Only the picture changes.
- Something h meters tall hides about 1.4 x h meters of ground behind it. So in
  front of or east of the plots, keep a thing lower than 0.7 x its distance to the
  nearest plot. Behind and west, go as tall as you like.
- Hotels reach about 90 m. A landmark needs a clear shape to hold its own.
- The land must run past the edge of the view at full zoom out. No bare edge.

## What each city file provides

Same shape as `pine.js`. The session lead sets the final names in the foundation step.

- Land, water and roads out of town, in its own colors
- Scenery on the west pads, the southwest block and the open half of each block
- Moving parts, in one `move(time, dt, x, z)`
- `mood`: season (0 winter, 1 spring, 2 summer, 3 fall) and day or night
- Spots for the place tags: bank, city hall, property office
- Spots for the three gifts: school on the first street, library, hospital wing
- Street order, and a list of hotel styles for each of the three streets
- The opening view: the spot to look at when the player owns nothing there

Every city uses its own version of the city hall. That building is the quickest way to
say where you are. Bank and property office may reuse the shared models.

## Hotel styles

Ready now, each in small, medium and flagship: `starter`, `old` (old money), `modern`,
`city`, `resort`, `alpine`. Each prompt gives a mix for each street.

Some prompts ask for a new signature style. A new style must have all three sizes, so a
hotel keeps its look as it grows. It needs the same parts as the others: walls that
take the paint colors, a sign that takes the hotel's name with `brand()`, `lit`
windows, and the 42 x 32 lot. The flagship must be truly grand: a tall or commanding
outline, a real entrance and a detailed roof. Do the scenery first. If time runs short,
ship without the new style and use the fallback mix. Keep a new style in its city's own
file.

Sign text on a model may only use hotel names from the game or plain words such as
BAKERY. A test keeps the list, so give the session lead any new words.

## Light, season and night

- Night comes from the player's dark mode. Lamps and windows light up by themselves.
  Each prompt adds one night idea that belongs only to that city.
- Say no to snow unless the prompt asks for it. Most cities mark winter another way.
- Falling things (rain, petals, leaves) are one `Points` or one instanced mesh.

## Limits

- At 360 wide, no more than about 185,000 triangles and 91 draws in the opening view.
  Port Avalon sets this. Pine Summit measured 264,630 and 146, so it is over.
  Report the number for each city.
- Merge still scenery by area. Use instanced meshes for anything repeated: trees,
  vines, boats, containers. Trees in the distance use 100 triangles or fewer.
- Reduced motion: nothing moves and nothing falls. The scene must still look finished.
- All shapes come from code. No image files, no downloads.
- No real places, brands, people or copies of real landmarks. No gambling: no casino,
  no slot signs, no race betting. No bar as a landmark.
- No religious services or symbols. The old church-like buildings below are shown as
  architecture and tourist sights only: towers, bells, clocks and gardens.
- Plain ASCII in code and text.
- No change to rules, numbers, prices or saves.
- Tags must stay readable over the ground color, in light and dark.

## Who owns which idea

So that no two cities feel alike, each idea below belongs to one city.

| City | Water | Skyline | Moves | Season or weather |
|---|---|---|---|---|
| Port Avalon (done) | Sea at the front | Lighthouse, pier | Sailboats | None |
| Pine Summit (done) | Small lake | Snowy peaks | Ski lift, skiers | Heavy snow |
| Kingsbridge (later) | City river | Clock tower, towers | Tram on a viaduct | Autumn rain |
| Millbrook | Narrow river, weir | Bell tower, brick mill | Rowing crews | Orange fall leaves |
| Fort Calder | Deep dock basin | Cranes, chimneys | Containers, a cargo ship | Gray drizzle |
| Lake Merrin | Lake on two sides | Low wooded hills | Canoes, a small ferry | Morning mist, fireflies |
| Red Mesa | None, dry wash | Flat red mesas | Hot air balloons | Heat, desert bloom |
| Halden Junction | None | Great train shed | Trains, all day | Steam and wet platforms |
| Frosthaven | Dark fjord | Black cliffs | Dog sleds, whales | Northern lights |
| Vinehurst | Farm pond | Rows of vines, an abbey | Harvest tractors | Golden harvest |
| Santa Brisa | Ocean on the east | White beach towers | Surfers, kites | Summer crowds |
| Old Carrow | Old river, stone bridge | Walls, twin towers | River barges, rooks | Lamplight and fog |
| Silver Bay | Bay at the back | Long white bridge | Delivery robots, ferry | Rolling fog bank |
| Coral Key | Water on every side | Palms, reef | Yachts, dolphins | Full moon, warm rain |
| Aurelia | Park lake only | Towers on every side | Searchlights, traffic | Holiday lights |

## Every city is done when

1. It passes the thumbnail test at 360 wide.
2. The street order, style mix and "Must have" parts are in.
3. Day, night and all four seasons look right. Take one picture of each at 360 and 1280.
4. Every hotel, lot and place tag can be tapped, and nothing hides a plot.
5. It works in reduced motion.
6. Triangles and draws are reported.
7. You removed anything that is there only because it was easy to make.

---

# 1. Millbrook

**Data:** city 3, streets 9 to 11. "A college town. Cheap and steady, with a few
sold-out weekends."

**In one line:** red brick, orange maples and a rowing crew sliding past the old mill.

**Feeling:** Saturday morning in October. Small, proud and a little worn.

**Palette:** brick `#a8513a`, slate roof `#4e5a66`, cream trim `#f4ead2`, lawn
`#8bb35c`, maple `#d9772b` and `#c4452f`, river `#4f8a8b`, college navy `#26405e` with
gold `#e0a83a` for banners.

**Street order:** College Row at the back, Mill Street in the middle, Boathouse Lane at
the front on the river.

**Land**
- Gentle green all round, with low stone walls and hedges at the back.
- A narrow river, 26 m wide, runs along the front from x = -420 to 420 at about
  z = 200. It curves softly. Grass banks and willows, no sand.
- A weir beside the mill, at x = -150: a white line of water 1.5 m high.
- A stone footbridge with three arches at x = 40. Keep it under 8 m tall.

**Must have**
1. The quad. Use the open land behind College Row, centered on x = 0, z = -205: three
   long brick halls around a lawn, crossing paths, and a 46 m bell tower in the middle
   of the back hall. Four-sided clock, slate cap.
2. The mill. On the southwest block: a five-floor brick mill with rows of tall windows,
   a round chimney and a turning water wheel, 11 m across. A short channel brings the river to it.
3. Boathouse. By the river at x = 86: long, white, with three open doors, racks of
   narrow boats and a small dock.

**West pads, back to front:** student houses with porches and bicycles; a used
bookshop, a bakery and a print shop in one row; the town hall, small, brick, with a
white cupola; a sports field with one low stand and a scoreboard.

**Street blocks:** College Row gets the campus gate with two stone posts and banners.
Mill Street gets workers' cottages turned into shops. Boathouse Lane gets a riverside
cafe with string lights.

**Hotel styles**
- College Row: starter, old, city
- Mill Street: city, starter, city
- Boathouse Lane: old, starter, old
- Never alpine or resort here.
- No new style. Brick is already strong in `city` and `old`.

**Moves**
- Two rowing crews of eight on the river, oars in time, one faster than the other.
- The water wheel turns slowly.
- Students on foot and on bicycles between the quad and College Row. More people when
  the street is busy.

**Seasons**
- Fall is the star: orange and red trees, leaves drifting, small piles by the walls.
- Winter: bare branches, thin frost on lawns, smoke from two chimneys. No deep snow.
- Spring: pink blossom on the quad, white tents on the lawn for graduation.
- Summer: deep green, few students, folding chairs by the river.

**Night:** library windows glow late, long after the shops go dark. The bell tower clock
is lit. String lights over the boathouse dock.

**Opening view:** College Row with the bell tower behind it, river just showing at the
lower left.

**Avoid:** real college crests or mottos, football logos, a castle look. It is modest.

---

# 2. Fort Calder

**Data:** city 4, streets 12 to 14. "A working port. Long business stays, and hardly a
tourist in sight."

**In one line:** cranes against a gray sky, stacked containers in every color, and men
in orange vests.

**Feeling:** 6 a.m. on a weekday. Loud, useful and not trying to be pretty.

**Palette:** wet concrete `#8f979b`, steel blue `#37536b`, rust `#a8492c`, safety orange
`#ef7d22`, warning yellow `#e8b923`, dock water `#2f4f58`, brick soot `#6b4238`.
Containers in rust, teal `#1d7f86`, navy, mustard and white. Ground stays gray so they
stand out.

**Street order:** Furnace Hill at the back, Customs Square in the middle, Dock Road at
the front on the quay.

**Land**
- Hard edges only. The front is a straight concrete quay at z = 172 with black
  bollards, tire fenders and rails. Dock water from z = 176.
- The far west is a second basin, so the port wraps the corner of the map. Leave the
  west pads on land.
- Behind Furnace Hill, the ground steps up 10 m in two terraces to the works.
- No beach, no grass verge, no palms. Weeds and a few thin trees.

**Must have**
1. Two ship-to-shore gantry cranes at the west basin, 62 m tall, orange, with long
   booms. They stand west of the pads, so they hide nothing.
2. A container yard on the southwest block: about 160 boxes in rows, two to four high,
   with a yellow straddle carrier between them. One instanced mesh with color per box.
3. The works on the terraces: a long sawtooth roof, three brick chimneys (48 m, 42 m,
   36 m) and a round gas holder in an iron frame.
4. A cargo ship along the west basin, 150 m long, dark red hull, with a white bridge
   and half its deck loaded.

**West pads, back to front:** brick row houses with washing lines; a truck stop with a
diner and six parked trucks; the Customs House as city hall, square stone with a copper
roof and a time ball on a mast; a fish market shed and a chandler's shop.

**Street blocks:** Furnace Hill gets a union hall and a steel yard. Customs Square gets
a paved square with an old anchor on a plinth. Dock Road gets a tug office and a canteen.

**Hotel styles**
- Dock Road: starter, starter, city
- Customs Square: city, old, modern
- Furnace Hill: starter, city, starter
- No new style. Plain hotels are right for this town.

**Moves**
- A crane trolley picks a box from the ship, carries it over and sets it down. One
  cycle takes about 14 seconds. This is the thing people will watch.
- A tug pushes slowly across the front water.
- Double the trucks in traffic. Almost no strolling guests, more workers in vests.
- Slow smoke from one chimney.

**Seasons**
- Fall and winter: drizzle, darker ground, puddles that catch the light.
- Spring and summer: dry, pale concrete, gulls on the roofs.
- No snow.

**Night:** the port never sleeps. White floodlights on tall masts pool on the yard,
red lamps blink on top of the cranes, and an orange glow shows in the furnace doors.

**Opening view:** Dock Road with cranes and ship at the upper left.

**Avoid:** anything cute, shipping company names on boxes, military ships. "Fort" is
only a name. A low broken wall by Customs Square is enough of a hint.

---

# 3. Lake Merrin

**Data:** city 5, streets 15 to 17. "Cabins on a lake. Small hotels, full summers and
very quiet winters."

**In one line:** a quiet wooded point with water on two sides and canoes pulled up on
the grass.

**Feeling:** the first hour after sunrise in July. Nobody is in a hurry.

**Palette:** lake `#3f7f8c` going to pale `#a9cdd0` at the edge, fir `#2f5d46`, birch
leaf `#9dbb5a`, cedar cabin `#94613a`, canoe red `#c4452f`, canoe green `#2f7350`, mist
`#e4ebea`, dirt road `#b79a74`.

**Street order:** Pinewood at the back in the trees, Ferry Landing in the middle,
Lakeshore at the front.

**Land**
- The lake covers the front and the whole far west. The town sits on a rounded point.
- Soft, uneven shoreline with reeds, flat rocks and small pebble coves. Not a straight
  edge, and no resort beach.
- Low round hills across the water, 25 to 45 m, thick with trees. No peaks, no rock.
- Two small islands with four or five firs each.
- Streets keep their size, but the ground between plots is grass and dirt. Curbs are
  timber colored, not white.

**Must have**
1. Docks. Eight wooden docks of different lengths along the front, with rowing boats,
   canoes and two swim rafts.
2. The ferry landing. On the southwest block: a green and white ferry house, a ramp and
   a small two-deck car ferry that docks there.
3. A fire tower on the back hill: a timber lookout on tall legs, 34 m, the only tall
   thing in town.
4. A forest of mixed fir and birch behind Pinewood. Dense, dark at the bottom, with a
   clear trail winding into it.

**West pads, back to front:** a sawmill turned general store with a porch and firewood;
summer camp cabins around a fire ring; the town hall, a white clapboard hall with a green
roof and a flagpole; a bait shop, a boat repair shed and a row of canoes on racks.

**Street blocks:** Pinewood gets three tiny cabins and a tire swing. Ferry Landing gets
an ice cream stand and picnic tables. Lakeshore gets a bandstand on the grass.

**Hotel styles**
- Lakeshore: alpine, old, alpine
- Ferry Landing: starter, alpine, starter
- Pinewood: alpine, starter, alpine
- Keep glass towers out.

**Moves**
- Five canoes with two people each, slow, with a faint wake.
- The ferry crosses, waits, and comes back.
- A heron lifts off from the reeds now and then.
- Camp smoke, very thin.

**Seasons**
- Summer: full docks, towels, bright boats.
- Fall: gold birches against dark firs. The best looking season here.
- Winter: the lake freezes to pale gray, docks are pulled in, boats lie upside down
  under covers, two ice fishing huts, thin snow on roofs and ice only. Quiet on purpose.
- Spring: high water, new green, ducks.

**Weather:** low mist over the water in spring and fall, as wide flat see-through
sheets just above the lake, never over the plots.

**Night:** fireflies in the grass in summer, small groups of paper lanterns
on the water, one campfire. Far fewer street lamps than any other city. It should feel dark.

**Opening view:** Lakeshore and its docks, lake filling the lower left.

**Avoid:** looking like Pine Summit. No ski things, no peaks, no stone lodges in
scenery. Wood, water and round hills only.

---

# 4. Red Mesa

**Data:** city 6, streets 18 to 20. "A desert resort. Packed all winter, empty all
summer."

**In one line:** red flat-topped mesas, turquoise pools and striped balloons in a huge
clear sky.

**Feeling:** late afternoon, long shadows, warm stone.

**Palette:** sand `#e2bd8b`, red rock `#b5522f` with bands `#d07a48` and `#8d3b26`,
adobe `#d99a6c`, pale stucco `#f2dcc0`, turquoise `#2aa5a0`, sage `#93a07a`, cactus
`#4f7f52`, asphalt faded to `#77706c`.

**Street order:** Canyon Road at the back under the rock, Oasis Drive in the middle,
Route Nine at the front along the highway.

**Land**
- Sand everywhere. No lawns outside hotel plots.
- Behind Canyon Road, three great mesas with flat tops and steep banded sides, 70 to
  120 m, with rubble slopes at the foot. One has a natural arch on its shoulder.
- A slot canyon opens at x = 20, z = -175: a dark, winding cut with a trail into it.
- A dry wash crosses the far west: pale stones, a few cottonwoods.
- The front has a long straight two-lane highway to the horizon on both sides.

**Must have**
1. The mesas, with clear color bands. Faceted, warm on the sunny side, violet in shade.
2. The oasis. On the southwest block: a spring-fed pool with rocks, about 30 tall
   desert palms and shaded seats. The only dense green in the city.
3. Route Nine: a restored gas station with a sweeping canopy, a giant neon arrow sign
   (plain shapes and the word EAT), a diner in the shape of a train car, and vintage cars.
4. A golf green behind Oasis Drive's west end: three bright patches with flags and
   white bunkers, sharp against the sand.

**West pads, back to front:** a trading market with striped shade cloths and pottery;
adobe houses with rounded corners and wooden beams; the city hall, a low adobe building
with a square tower and a blue door; an open-air film screen with rows of chairs.

**Street blocks:** Canyon Road gets a trailhead with a jeep and a map board. Oasis Drive
gets a cactus garden with paths. Route Nine gets a car show lot.

**Hotel styles**
- New signature style, `adobe`: small, a courtyard motel with a shaded walk and a blue
  gate. Medium, stepped adobe blocks with roof terraces and ladders. Flagship, a grand
  stepped pueblo-like resort of six setbacks, 40 m tall, with a palm court, a long
  reflecting pool and deep arches lit from inside. Take the general building method,
  not any real community's buildings or sacred symbols.
- Oasis Drive: adobe, resort, modern
- Canyon Road: adobe, adobe, starter
- Route Nine: starter, starter, adobe
- Fallback: resort, modern and starter.

**Moves**
- Seven hot air balloons, each with its own pattern, rising and drifting over the
  mesas. They stay behind the town and never cross a tag.
- A lone hawk circling.
- Dust behind one jeep on the canyon trail.
- Two tumbleweeds on the highway. Two, not twenty.

**Seasons** (the city is busiest in winter)
- Winter: the best light, clear and gold, full pools, all seven balloons.
- Spring: desert bloom, patches of yellow, pink and purple low flowers.
- Summer: bleached and empty. Paler sand, one balloon, closed umbrellas, fewer cars.
- Fall: cottonwoods in the wash turn yellow.
- No snow, no rain.

**Night:** the neon on Route Nine is the star: pink, turquoise and amber. Balloons glow
from inside, tied to the ground. Very dark desert around it.

**Opening view:** Oasis Drive with the mesas across the top of the screen.

**Avoid:** cartoon western props, tepees, skulls, sacred or tribal designs. Any hint of a
gambling town.

---

# 5. Halden Junction

**Data:** city 7, streets 21 to 23. "Every train stops here. Big groups, big hotels and
thin profits."

**In one line:** a giant glass train shed with four trains always coming or going.

**Feeling:** ten minutes before departure. Crowds, clocks and rolling suitcases.

**Palette:** iron green `#2f4f45`, soot brick `#7d4a3a`, limestone `#d8cbb0`, glass
`#a9c6cf`, signal red `#d63d2a`, signal amber `#efb02e`, ballast `#8a8279`, express train
cream `#f3ead6` with burgundy `#7c2636`.

**Street order:** Terminus Square at the back facing the station, Exhibition Way in the
middle, Signal Street at the front by the freight line.

**Land**
- Flat, urban and gray-brown. The green is only in the square.
- Eight tracks run along the whole back of the map, x = -700 to 700, z = -240 to -180,
  with ballast, sleepers, signal gantries and overhead lines.
- A single freight line crosses the front at z = 190, below street level in a brick
  cutting, so passing trains hide nothing.
- Brick arches carry one line away to the far west. Shops fill the arches.

**Must have**
1. The train shed. Over the tracks behind Terminus Square, x = -90 to 90: three long
   glass and iron arched roofs side by side, the middle one 38 m high. Leave the front
   end open so trains show inside.
2. The station front, limestone, facing the square: a wide central arch, two wings and
   a big round clock. This is the city's face. Do not add a tall clock tower, because
   that belongs to Kingsbridge.
3. The exhibition hall on the southwest block: one huge low vaulted roof, 90 x 60, with
   a glass front, flags and coaches lined up outside.
4. A signal box on stilts by the freight line, with a row of levers in the window.

**West pads, back to front:** railway workers' terraces; a roundhouse, half circle, with
a turntable and three old steam engines as a museum; the city hall in the old railway
company office, brick with stone stripes; a parcel depot with vans.

**Street blocks:** Terminus Square gets a formal square with plane trees, benches and a
taxi rank. Exhibition Way gets a food court of kiosks. Signal Street gets a model railway
shop and a pie shop.

**Hotel styles**
- Terminus Square: old, city, old
- Exhibition Way: modern, city, modern
- Signal Street: starter, city, starter
- No new style. Lean to the big sizes here.

**Moves**
- Trains are the point. A long express, two local trains and a freight, each on its own
  timing. They slow, stop under the shed for about eight seconds, then pull out. At
  least one is in view at all times.
- The turntable turns now and then.
- Signals change from red to green as a train nears.
- Crowds: more walkers than any other city, many with suitcases, in clumps after a
  train arrives.

**Seasons**
- Winter: steam from vents and wet, shining platforms. A tall fir with lights in the
  square. No snow.
- Spring: window boxes and pale new leaves in the square.
- Summer: striped sun blinds on the kiosks.
- Fall: brown plane leaves on the square, light rain.

**Night:** the shed glows like a lantern from inside. Train windows make moving strips of
warm light. Red and green signal dots along the tracks.

**Opening view:** Terminus Square, with the station front and the shed roof behind.

**Avoid:** real railway names or liveries, a famous steam engine from a story, graffiti.

---

# 6. Frosthaven

**Data:** city 8, streets 24 to 26. "The far north. Tiny, dear, and dark until the
lights come."

**In one line:** bright painted houses on black rock, with green light moving across the
sky.

**Feeling:** silence, cold air, one warm window.

**Palette:** snow `#e6edf3`, blue shade `#9db6cf`, black rock `#2f363d`, fjord `#1f3e52`,
house red `#b23a2e`, house yellow `#e6b23c`, house blue `#2f6390`, house white, aurora
green `#5cf0a8` into violet `#8a6cf0`.

**Street order:** Aurora Point at the back on the headland, Weather Station in the
middle, Harbor Steps at the front on the fjord. Note this differs from the data order.

**Land**
- Black cliffs behind and to the west, 60 to 130 m, sheer and streaked with snow. Shape
  them as walls with flat tops, not peaks, so they never read as Pine Summit.
- The front is a deep, dark fjord with ice plates near the shore.
- Almost no trees: a few low bent birches. The bareness is the point.
- Rocks break through the snow at the edges of plots.
- A glacier tongue comes down between two cliffs at x = 120, pale blue, with cracks.

**Must have**
1. The harbor. Along the front: a row of nine narrow wooden houses on stilts in red,
   yellow, blue and white, fish drying racks, and four small working boats.
2. The weather station: two white radar domes, a tall thin mast with red lights, a wind
   vane and instrument boxes on a rock shelf west of the pads, level with Weather Station
   street.
3. The aurora. See Night.
4. The sculpture garden on the southwest block: eight big ice sculptures (whale, bear,
   ship, tower, arch, owl, fish, star) on a square with low blue lamps.

**West pads, back to front:** glass-roofed viewing cabins in a half circle; a dog sled
yard with kennels and sleds; the town hall, dark timber with a steep roof and a bright
yellow door; a wool shop and a bath house with steam rising from an outdoor pool.

**Street blocks:** Aurora Point gets a lookout deck with telescopes. Weather Station gets
a post office and snowmobiles. Harbor Steps gets real steps down to the water and a
soup kitchen stall.

**Hotel styles**
- New signature style, `nordic`: small, a long red timber house with white window
  frames and a turf roof. Medium, three joined painted houses with steep gables.
  Flagship, a dark timber and glass hall shaped like an upturned boat, 45 m, with a wall
  of glass to the north and warm light all through it.
- Aurora Point: nordic, modern, nordic
- Harbor Steps: nordic, nordic, starter
- Weather Station: starter, nordic, starter
- Fallback: alpine, modern and starter, painted in the house colors.

**Moves**
- Two dog sleds with six dogs each on a loop across the back.
- A whale: a back and a tail rise from the fjord about every 20 seconds, with a spout.
- The harbor boats bob. Radar dish turns.

**Seasons**
- Snow all year. Winter is deepest and bluest.
- Summer: snow only on roofs and high ground, moss green and rust red ground, low gold
  light, sea birds. Still cold looking.
- Spring and fall: patchy snow, ice breaking up or forming.

**Night (the most important picture in this city):** ribbons of green and violet light
above and behind the cliffs. Build them as three or four tall wavy see-through sheets
that glow and shift slowly. Snow picks up a faint green tint. By day in winter, keep the
light dim and pink, as if the sun is just under the horizon. With reduced motion the
ribbons hold still.

**Opening view:** Aurora Point with cliffs across the top, so the ribbons fill the sky.

**Avoid:** igloos, penguins, Santa, Viking helmets, ski lifts, pine forest.

---

# 7. Vinehurst

**Data:** city 9, streets 27 to 29. "Wine country. High rates, and land that is never
cheap."

**In one line:** golden hills combed with vines, and a honey-colored village in the
middle.

**Feeling:** a very long lunch.

**Palette:** honey stone `#dcb878`, terracotta `#bf6a43`, vine green `#6e8f3c`, vine gold
`#d8a531`, grape `#5d3557`, lavender `#8f7fc0`, dry grass `#d8c27a`, cypress `#35533b`,
shutter blue `#6f93a6`.

**Street order:** Vineyard Lane at the back among the vines, Market Cross in the middle,
Abbey Lane at the front.

**Land**
- Rolling round hills on all four sides, 12 to 40 m at the back, under 6 m in front.
- Vine rows cover them, following the slope, each field at its own angle. This pattern
  is the city's fingerprint. Build a row as one long low instanced hedge, not leaf by
  leaf.
- Between fields: white gravel lanes, lines of cypress, two olive groves.
- One farm pond with ducks at the front left. No river, no sea.

**Must have**
1. The vines, clearly striped at every zoom. Check them at full zoom out for flicker
   and widen the rows if they shimmer.
2. The estate. On the hill behind Vineyard Lane at x = 30, z = -230: a stone house with
   a round corner tower and a drive lined with cypress, 90 m long, coming straight down
   toward the street.
3. The abbey ruin on the southwest block: a roofless stone nave with five tall empty
   arches, a round window with no glass, a cloister lawn and lavender beds. A sight for
   visitors, not a working church.
4. The market cross: an open eight-sided stone market hall with a tiled roof on the
   Market Cross block, with cheese and bread stalls.

**West pads, back to front:** a barrel yard with stacked barrels and a cooper's shed; a
long table for sixty under a vine arbor; the town hall, stone, with an outside stair, a
bell and a sundial; a painter's studio garden with easels.

**Street blocks:** Vineyard Lane gets a tasting room terrace. Abbey Lane gets a walled
garden with beehives. Market Cross has the market hall above.

**Hotel styles**
- New signature style, `villa`: small, a stone farmhouse with shutters and a vine porch.
  Medium, a three-wing manor around a gravel court. Flagship, a hilltop wine palace,
  long and low rather than tall: two square towers, a grand double stair, a terrace with
  arches below, 34 m at the towers.
- Vineyard Lane: villa, old, villa
- Market Cross: villa, city, old
- Abbey Lane: villa, starter, old
- Fallback: old, and `palazzo` sizes from resort.

**Moves**
- Two small tractors pull carts between the rows. In fall the carts are full of grapes.
- About 14 pickers with baskets in fall.
- Swallows over the roofs in spring and summer.
- Four people on bicycles with baskets.

**Seasons**
- Fall is the star: vines go gold and red field by field, not all at once.
- Winter: bare brown rows, bonfire smoke, pale sun. No snow.
- Spring: bright new green, wild flowers between rows, blossom.
- Summer: full green, dry gold grass, lavender in flower.

**Night:** hundreds of small warm lights strung over the long table, lamps along the
cypress drive, and the abbey arches lit from below.

**Opening view:** Vineyard Lane with the estate and striped hills behind.

**Avoid:** drunkenness as a joke, real wine names or labels, a copy of a real region's
famous house.

---

# 8. Santa Brisa

**Data:** city 10, streets 30 to 32. "Eleven miles of beach. Big hotels and bigger
summers."

**In one line:** white towers and a wall of colored umbrellas facing real surf.

**Feeling:** noon in July, music somewhere, sand in everything.

**Palette:** white `#ffffff`, flamingo `#f2788f`, mango `#f6a12d`, lagoon `#33c1b8`,
ocean `#1686b8` to `#7fdcd8` in the shallows, foam `#f4fbfb`, sand `#f6dfae`, palm
`#3f9a56`. The loudest colors in the game.

**Street order:** Lagoon Side at the back, Boardwalk in the middle, Ocean Mile at the
front.

**Land**
- The ocean is on the EAST side, lower right of the screen, not the front. Port Avalon
  already has its sea at the front, so this one must run along the other diagonal.
- Beach from x = 160 to 205, 45 m wide, from z = -420 to 420, dead straight, going off
  both ends of the view. Ocean from x = 205.
- The paving ends at x = 145. The camera has to slide a little farther east here than in
  other cities, so ask the session lead for that limit.
- Three lines of surf roll toward the beach and break. This is a surf beach, so waves
  are visible.
- Behind the town: a still turquoise lagoon with mangroves, small green islands and a
  wooden walkway.
- The front is a palm-lined coast road that leads away along the shore.

**Must have**
1. The umbrella field: 220 or more parasols in ordered blocks of color, coral, mango,
   turquoise and white, with loungers. One instanced mesh. It should make a pattern when
   zoomed out.
2. The boardwalk: a wide timber walk the full length of the beach at x = 152, with
   low kiosks, surfboard racks, showers and six lifeguard huts, each painted differently.
   Keep everything on it under 6 m.
3. A carnival square on the southwest block: a carousel, a small Ferris wheel (26 m),
   striped tents and a bandstand. No betting games.
4. Lagoon dock with paddle boats shaped like flamingos.

**West pads, back to front:** a fish restaurant on stilts at the lagoon edge; pastel row
houses; the city hall, white with curved corners, a flat roof and a wave-shaped canopy; a
salsa plaza with a tiled dance floor and string lights.

**Street blocks:** Ocean Mile gets a surf school. Boardwalk gets an ice cream parlor
with a giant cone sign. Lagoon Side gets a kayak yard.

**Hotel styles**
- Ocean Mile: resort, modern, resort
- Boardwalk: resort, starter, city
- Lagoon Side: resort, old, modern
- No new style. This is the home of `resort`. Paint walls white, flamingo, mango and
  aqua so the row reads as a colorful beach front.

**Moves**
- Surf lines roll in and fade. About nine surfers ride them, one falls now and then.
- Six kites in different shapes over the beach, on strings.
- The carousel and wheel turn.
- Beach crowd of small figures, thick in summer.

**Seasons** (tie the crowd to the season)
- Summer: every umbrella open, beach full.
- Spring and fall: about half open.
- Winter: umbrellas closed in neat rows, a few walkers, big gray-blue waves, two brave
  surfers. No snow.
- Fall: one lobster fair tent row on the boardwalk.

**Night:** pink and turquoise lines of light along hotel balconies, the wheel lit up,
bonfires on the sand, white foam still visible in the dark.

**Opening view:** Ocean Mile, beach and surf along the lower right.

**Avoid:** repeating Port Avalon's lighthouse, pier or sailboats. Swimwear stays simple
at this size. No bars as features.

---

# 9. Old Carrow

**Data:** city 11, streets 33 to 35. "A thousand years old. Guests all year, and
nothing is cheap to build."

**In one line:** a walled stone town of crooked roofs under two great towers.

**Feeling:** dusk, wet cobbles, a bell far off.

**Palette:** old stone `#b9b0a0`, dark stone `#7f7a72`, black beam `#33291f`, plaster
`#eadfc6`, red clay tile `#9c4f3a`, moss `#6d7f4d`, river `#41605f`, lamp gold `#f2b84b`.

**Street order:** Cathedral Close at the back, Butchers Row in the middle, Bridge Street
at the front by the river.

**Land**
- The town sits inside a stone wall with walkway and battlements. It runs along the back
  and far west, 9 m tall, with five round towers and one great gate. At the front and
  east it survives only as low broken stretches under 4 m, so it hides nothing.
- Cobbles, not asphalt: use a warm gray road with a worn, uneven tone.
- An old slow river along the front, 40 m wide, with stone banks and willows.
- Outside the walls: sheep fields, hedges and a green mound with a small ruined keep in
  the far upper left.

**Must have**
1. The minster behind Cathedral Close, x = -10, z = -215: a long gray building with two
   square west towers 64 m tall, a steep lead roof, side buttresses and one big round
   window. Shown as a landmark. No crosses or services.
2. The stone bridge across the front river at x = 0 with six arches and a few tiny
   houses built on it. Keep it under 10 m tall and beyond z = 185.
3. Crooked houses: a set of five timber-framed houses with upper floors leaning out over
   the lane, none quite straight. Use them on the west pads and blocks.
4. The market square on the southwest block: a stone well, a covered corn hall on oak
   posts, a cobbled ring and stalls.

**West pads, back to front:** scholars' garden with a sundial and clipped yews; a crooked
row with a bookbinder, a clockmaker and a baker; the guildhall as city hall, half timber
on a stone arcade with a small bell turret; an antiques yard and a puppet theater.

**Street blocks:** Cathedral Close gets a cloister garden. Butchers Row gets a lane of
hanging shop signs (pictures only: boot, key, loaf, fish). Bridge Street gets a mill and
a ferryman's steps.

**Hotel styles**
- New signature style, `timber`: small, a leaning coaching inn with a carriage arch.
  Medium, a long galleried inn around a cobbled yard. Flagship, a royal lodging: stone
  ground floor, three timber floors, a forest of tall brick chimneys, a gatehouse and a
  great hall window, 40 m.
- Cathedral Close: old, timber, old
- Butchers Row: timber, timber, city
- Bridge Street: timber, old, starter
- Fallback: old, city and starter. Never modern.

**Moves**
- Two long painted barges and a rowing boat, very slow.
- Rooks circle the towers and settle.
- One horse and cart in place of some traffic. Fewer cars than anywhere else.
- A lamplighter who walks the front street at night.

**Seasons**
- Winter: a dusting of frost on roofs and wall tops, chimney smoke, short gold light.
- Fall: river fog, brown leaves on cobbles, wet shine.
- Spring: daffodils on the mound and wall banks.
- Summer: flags along the wall, tents for the medieval fair by the keep.

**Night (the star):** warm gas lamps on brackets, close together and low, soft fog between
houses, stained colors glowing from the round window. The opposite of neon.

**Opening view:** Cathedral Close, towers rising at the top of the screen.

**Avoid:** fantasy castles, dragons, plague jokes, copies of a real cathedral, and
cleaning it up. It should look repaired many times.

---

# 10. Silver Bay

**Data:** city 12, streets 36 to 38. "A tech city. Rich in a boom, rough in a slump."

**In one line:** clean white campuses, roof gardens and a long pale bridge walking into
the fog.

**Feeling:** optimistic, tidy, slightly unreal.

**Palette:** white `#f7f8f6`, glass `#9cc7d2`, silver `#c3ccd0`, soft wood `#c69a6b`, park
green `#7fb35a`, bay `#4d8fa8`, fog `#eef2f3`, one accent, tangerine `#ff7a45`. Brick
`#9a5644` only on Foundry Row.

**Street order:** Bayfront at the back on the water, Foundry Row in the middle, Campus
Drive at the front. Note this differs from the data order.

**Land**
- The bay fills the back, from z = -168 to the horizon. Low blue hills on the far side.
- A clean stone sea wall, a bicycle path and a strip of park along Bayfront.
- The west has steep green hills, 20 to 50 m, dotted with small pale houses in rows.
- The front and east are campus lawns with round tree clusters and curved paths. Curves
  belong to this city, since most others are square.

**Must have**
1. The bridge. Leaves the shore at x = -60 and runs back across the bay, white, with
   four slim single masts and fans of cables, 85 m tall, fading into the fog. It must
   look nothing like a famous red bridge.
2. The ring campus on the southwest block: a round two-floor glass building with a
   garden and a pond in the middle and solar roof panels.
3. Foundry Row's old iron works, now studios: sawtooth brick shed, a gantry with hanging
   plants, food trucks out front.
4. A launch pad for ideas, not rockets: a tilted outdoor stage with a big screen and
   steps to sit on, by Campus Drive.

**West pads, back to front:** a ferry building with a slender white mast and a food hall;
glass lab blocks with green roofs; the city hall, a white timber and glass civic hall with
a sweeping roof; a robotics yard with a test track and small machines.

**Street blocks:** Campus Drive gets a bicycle hub and a noodle stand. Foundry Row gets a
climbing gym in a silo. Bayfront gets a tide garden with stepping stones.

**Hotel styles**
- Campus Drive: modern, modern, starter
- Foundry Row: city, modern, city
- Bayfront: modern, resort, modern
- No new style. This is the home of `modern`. Prefer white and pale wood paint.

**Moves**
- Fourteen small white delivery robots with an orange flag, rolling along the sidewalks.
  This is the detail players will tell friends about.
- A quiet electric ferry crossing the bay, and a few sails far out.
- Driverless white pod cars mixed into the traffic.
- The fog bank slides slowly along the far shore.

**Economy touch (only if the shared data already includes it):** in a boom, two tower
cranes work behind Foundry Row. In a slump they stand still. Do not add a rule for this.

**Seasons**
- Summer: fog is thickest and covers the lower half of the bridge.
- Fall: clear, gold hills, the best view of the bridge.
- Winter: light rain, shining paths, bright green hills.
- Spring: orange poppies on the west hills.
- No snow.

**Night:** cool white path lights set in the ground, soft blue light under the bridge
cables, and office floors lit in scattered blocks. No signs brighter than the hotels.

**Opening view:** Bayfront with the bridge running to the top of the screen.

**Avoid:** real company campuses, logos, rainbow gradients, a skyline of generic glass
boxes. Aurelia has the towers.

---

# 11. Coral Key

**Data:** city 13, streets 39 to 41. "A festival island. The dearest land there is, and
wild peaks."

**In one line:** a small green island in glass-clear water, with a reef you can see
from the air.

**Feeling:** the day before the party, and then the party.

**Palette:** shallows `#7fe3d4`, reef `#2fb8b0`, deep `#0f6f95`, coral `#ff7f6b`, shell
`#ffe9d2`, sand `#fbeccb`, jungle `#2f8a55`, hibiscus `#e23e6b`, thatch `#c79a5b`.

**Street order:** Lighthouse End at the back, Marina Walk in the middle, Palm Strand at the
front. Note this differs from the data order.

**Land**
- Water on all four sides. This is the only city that is an island, and full zoom out
  must show the whole outline.
- The island is a soft bean shape around the town, with 20 to 40 m of beach or jungle
  outside the streets. Add a green hill 32 m high at the back left.
- Water in clear bands: pale shallows, turquoise reef flat with darker coral patches,
  a thin white line where waves meet the reef, then deep blue.
- A sandbar trails off the front right corner and ends in a tiny islet with three palms.
- Streets stay as they are, with crushed shell colored curbs.

**Must have**
1. The reef: about 60 coral patches seen through the water, in coral, purple and gold,
   strongest off Palm Strand.
2. The marina on the southwest block: curved docks, about 24 white yachts and sailboats
   of mixed size, a harbor master's hut.
3. The festival stage on the beach at the front left: a big thatched shell-shaped stage,
   bamboo towers, flags and a dance floor of sand. Low and to the side of the plots.
4. The lamp tower at Lighthouse End: a short, wide, coral-stone tower, 18 m, with an open
   fire-like lamp and a spiral outside stair. Not a red and white striped lighthouse.
   Port Avalon has that.

**West pads, back to front:** stilt cottages over the water at the west shore; a fruit
market with a woven roof; the town hall, coral stone with a wide veranda and hibiscus
hedge; a drum circle clearing under a giant banyan tree.

**Street blocks:** Palm Strand gets a dive shop with tanks and masks. Marina Walk gets a
sail loft. Lighthouse End gets a turtle nursery with small sand pens.

**Hotel styles**
- New signature style, `island`: small, thatched huts around a deck. Medium, a two-floor
  veranda house with a wide roof and shutters. Flagship, a grand pavilion hotel: stacked
  open verandas, a huge layered thatch and timber roof, 38 m, a lagoon pool that wraps the
  front and torches at the entrance.
- Palm Strand: island, resort, island
- Marina Walk: resort, island, modern
- Lighthouse End: island, old, island
- Fallback: resort and old.

**Moves**
- Yachts come and go from the marina. Two race with colored sails.
- A pod of five dolphins arcs past the front every 25 seconds or so.
- Palms sway a little, all in one direction.
- Festival crowd that jumps when a street is busy.

**Seasons** (busiest in late winter and early spring)
- Winter and spring: brilliant, dry, full marina, flags up, stage lit.
- Summer: short warm rain with sun still out, deep green jungle, fewer yachts.
- Fall: quiet, darker water, some shutters closed, turtle tracks on the beach.
- No snow.

**Night (the star):** a full moon laid on the water as a long silver path, paper lanterns
over the sand, torches, and glowing blue sparkle where waves meet the shore. Slow
fireworks only when a street is busy, and never with reduced motion.

**Opening view:** Palm Strand and the reef, water around three sides of the screen.

**Avoid:** pirates, tiki masks, sacred figures, rum barrels as a theme, cruise ships with
names. The "Rum Trail" festival needs no scenery.

---

# 12. Aurelia

**Data:** city 14, streets 42 to 44. "The biggest city of all. Everyone wants in, and it
shows in the prices."

**In one line:** golden towers on every side, one great park, and a theater street that
never goes dark.

**Feeling:** stepping out of a taxi into the center of the world.

**Palette:** pale limestone `#e6dac0`, bronze `#a9763f`, gold `#e3b04b`, ink `#1e2a36`,
glass `#7f9fae`, park `#6fa253`, taxi in plum `#6b2f56`, theater red `#c22f3a`.

**Street order:** Exchange Place at the back, Theater Quarter in the middle, Grand Avenue
at the front.

**Land**
- No open country anywhere. City to the edge of the view on all four sides.
- Behind and far west: a skyline of 60 to 90 stepped stone and bronze towers, 40 to
  170 m, taller than any hotel. Three or four shapes, instanced, lit windows as one mesh.
  Vary heights so the top edge has a clear rhythm with one high point.
- Front and east: low blocks only, 4 to 12 m: townhouses, garden squares, rooftops with
  water tanks and terraces.
- Grand Avenue is wider than any other road: a tree-lined center strip and flags.

**Must have**
1. The Aurelian Spire, the tallest thing in the game: 210 m at x = -40, z = -260. Stone at
   the base, bronze ribs, stepping in five times to a gold crown. It should be visible
   from every street when zoomed out.
2. The great park on the southwest block and out to the far west: a lake, a boathouse,
   a bandshell, winding paths and 120 trees. The only calm place in the city.
3. Theater Quarter: six theaters across the pads and blocks with curved marquees, rows of
   bulbs and tall signs using plain words only (TONIGHT, MUSIC, COMEDY, OPERA).
4. Grand Avenue's arch: a triumphal arch at the west end, 24 m, on a round plaza with a
   ring of traffic.

**West pads, back to front:** the exchange hall with ten columns and a glass vault; the
great library with wide steps; the city hall, a domed stone palace with two wings and a
formal court, the grandest of the fifteen; the opera house with a curved front.

**Street blocks:** Grand Avenue gets a department store with festive windows and a
skating rink sized plaza. Exchange Place gets a sunken court with a bronze globe. Theater
Quarter gets an all-night diner and a flower stand.

**Hotel styles**
- Grand Avenue: old, city, old
- Exchange Place: city, modern, old
- Theater Quarter: city, old, city
- No new style. Flagships are at their best here: `grand`, `chateau`, `deco`,
  `skybridge`.

**Moves**
- The busiest traffic in the game: plum taxis, black cars, buses. Use the busy level, and
  keep the total number of instanced cars in budget.
- Crowds on every sidewalk.
- A slow silver airship with no text, high over the skyline. It must stay behind the
  plots.
- Small rowing boats on the park lake.

**Seasons**
- Winter is the star: gold lights in every tree on Grand Avenue, a huge lit fir on the
  plaza and a skating rink. A little snow on the park and ledges only.
- Spring: pink blossom through the park.
- Summer: green roofs, sun umbrellas on terraces.
- Fall: red and gold park, marathon banners across the avenue.

**Night (as important as day):** thousands of lit windows, a gold crown on the spire, four
searchlights sweeping slowly over Theater Quarter, and rows of marquee bulbs that chase.
With reduced motion the beams and bulbs stay still.

**Opening view:** Grand Avenue from the arch, with the skyline and spire across the top.

**Avoid:** copies of famous real towers, statues or squares, video ad walls, brand names,
and Kingsbridge's clock tower, river and tram.

---

# Build order

If time runs short, ship whole cities in this order. It gives the widest spread of
looks first: Red Mesa, Frosthaven, Coral Key, Halden Junction, Aurelia, Vinehurst, Old
Carrow, Santa Brisa, Fort Calder, Silver Bay, Lake Merrin, Millbrook.

Groups of three, mixed so one builder never makes two alike:

- A: Red Mesa, Halden Junction, Lake Merrin
- B: Frosthaven, Santa Brisa, Millbrook
- C: Coral Key, Old Carrow, Fort Calder
- D: Aurelia, Vinehurst, Silver Bay
