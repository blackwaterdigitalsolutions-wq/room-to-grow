# Rules for any AI working on this repo

Claude, Codex, and Antigravity are all full builders here (rules, balance, writing, design, tests); Muse handles hosting, deploys, stores, merging, and play-testing; Trevor approves, and merging is the approval. Work is not split by task type. Collisions are prevented by claiming: before starting any issue, check it has no claimed-* label and no open pull request, then add your claimed-<name> label and comment "Claiming: <name>, starting now, files I expect to touch: ..." before writing code. First claim wins. Antigravity cannot hear Muse and does not read issue comments or labels reliably; Trevor relays instructions to it, and its claim is recorded on the issue by Antigravity if it can, otherwise by Trevor or Muse when relaying. Full protocol in WORKFLOW.md; read it first.

1. Read WORKFLOW.md. `main` is the source of truth. Work on a branch and open a pull request. One issue per branch, small pull requests, branch from current main. Once your pull request is open, do not rebase or update it over other open pull requests; Muse owns rebranching in queue order (rule 15).
2. Do not rewrite the game in another engine or framework. Change what is here.
3. Old saves must keep loading. Add new state with a default in `hydrate()` in systems.js. Never rename or reuse existing keys. Goals are stored by index, so add new ones at the end.
4. Randomness in rules comes from `rnd(s)`, never Math.random, so a seed always replays the same game.
5. engine.js and systems.js never touch the page. ui.js never holds rules.
6. Any text a player typed or imported is untrusted. Strip markup before it reaches innerHTML.
7. After changing numbers, run `npm run balance` and compare with docs/BALANCE.md.
8. Run `npm test` before every pull request, and `npm run test:ui` after any screen change. New feature tests build state with `ready()` (test/tools/ready.mjs), never from a bot's game.
9. Must work at 360px wide, in light and dark, and with reduced motion.
10. When a file in public/ is added or renamed, update the list and version in public/sw.js. Shared files (public/sw.js, package.json, test/load.mjs, public/index.html) get union merges; public/js/street3d.js is generated, so rebuild it with `npm run street` and never hand-merge it or commit conflict markers. Run the shared files checklist in WORKFLOW.md, and say in the pull request body if you touched a shared file.
11. No real hotel brands, real people, or gambling. No secrets in the repo. No ads, payments, accounts, or trackers.
12. Plain ASCII in docs and game text.
13. Design and UI changes follow docs/DESIGN.md. Every visual pull request carries real screenshots: phone and iPad, light and dark.
14. Pull request body: fill in every heading of .github/pull_request_template.md. Work is finished when its "Done means" list in WORKFLOW.md is. Comment on the issue when starting and finishing, and unclaim (remove your claimed-* label, comment why) when done or blocked. Never merge your own content pull request.
15. PR queue: pull requests merge strictly lowest-number-first; the lowest number has branch priority. After each merge, Muse rebases/rebranches the next-lowest pull request onto new main and resolves mechanical conflicts. Builders do not rebase over each other. A pull request failing on substance is held with a diagnosis and the queue moves to the next number. Muse's own pull requests: Muse rebases them mergeable in number order, Trevor merges them.
