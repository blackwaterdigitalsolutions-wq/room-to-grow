# Rules for any AI working on this repo

1. Read WORKFLOW.md. `main` is the source of truth. Work on a branch and open a pull request.
2. Do not rewrite the game in another engine or framework. Change what is here.
3. Old saves must keep loading. Add new state with a default in `hydrate()` in systems.js. Never rename or reuse existing keys. Goals are stored by index, so add new ones at the end.
4. Randomness in rules comes from `rnd(s)`, never Math.random, so a seed always replays the same game.
5. engine.js and systems.js never touch the page. ui.js never holds rules.
6. Any text a player typed or imported is untrusted. Strip markup before it reaches innerHTML.
7. After changing numbers, run `npm run balance` and compare with docs/BALANCE.md.
8. Run `npm test` before every pull request, and `npm run test:ui` after any screen change.
9. Must work at 360px wide, in light and dark, and with reduced motion.
10. When a file in public/ is added or renamed, update the list and version in public/sw.js.
11. No real hotel brands, real people, or gambling. No secrets in the repo.
12. Plain ASCII in docs and game text.
13. Design and UI changes follow docs/DESIGN.md.
