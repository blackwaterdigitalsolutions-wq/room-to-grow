# Room to Grow

A hotel tycoon game. You inherit one tired motel and a bank loan, and try to be worth $10M in four years. "Room to Grow" is a working title.

Plain HTML, CSS and JavaScript. No framework and no build step. One Cloudflare Worker serves the game and stores anonymous play stats in D1. Capacitor wraps the same files for iOS and Android later.

## Run it

    npm install
    npm run db:local
    npm run dev          (open http://localhost:8787)

## Check it

    npm test             rules, saves, balance and the stats endpoint
    npm run test:ui      4,000 random button presses (needs Chrome and a running dev server)
    npm run balance      win and bust rates for each strategy

## Layout

| Path | What it is |
|---|---|
| public/js/engine.js | Core rules: demand, costs, value, lending, rivals, events, goals, the weekly step |
| public/js/systems.js | Negotiation, inspections, brand, calendar, economy, contracts, stories, endings |
| public/js/empire.js | The late game: calls after $10M, the promise to Walt, selling up |
| public/js/money.js | The books, and ways out when the money runs out. A new event goes after the last one here |
| public/js/invest.js | What the company invests in: shares and rental buildings |
| public/js/firms.js | Companies you can buy that are not hotels |
| public/js/hall.js | City hall: votes, mayors and local rules |
| public/js/art.js | All drawing. SVG made in code, no image files |
| public/js/host.js | Anything outside the game: save codes, stats, offline support |
| public/js/ui.js | Screens, sound, input, local saves |
| worker/index.js | Serves /public and accepts POST /api/event |
| migrations/ | D1 tables |
| test/ | Tests, simulated players, random-press test |
| docs/ | Deploy steps, balance targets, roadmap, starter issues |

## Adding a city

Put it at the end of `CITY` and its three streets at the end of `D`, both in engine.js. The comment there lists every field. A city joins a game once the player is worth half of what it takes to open there, and old saves gain it the same way. Never reorder or remove one, because saves store cities and streets by position. `test/tools/towns.mjs` has twelve stand-ins that show the shape.

Script order matters: engine, systems, art, host, ui. They share one global scope.

## Rules for changes

Read CLAUDE.md and WORKFLOW.md first.
