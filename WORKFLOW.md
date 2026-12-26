# How we work

## Relay summary (paste this to Antigravity)

Antigravity cannot hear Muse or read issue comments reliably, so the owner pastes this block along with the issue number.

```
Repo: room-to-grow. Read CLAUDE.md and WORKFLOW.md first.
1. One issue per branch, from current main. Stop if the issue has a claimed-* label or an open pull request. If not, add claimed-antigravity and comment the files you expect to touch. If you cannot, tell the owner.
2. Prefer rules, balance, writing and test issues. Leave design issues to the other builders.
3. Old saves must load. Randomness comes from rnd(s). ui.js holds no rules.
4. New feature tests start from ready() in test/tools/ready.mjs, never from a bot's game.
5. Run npm test. After a screen change, also npm run test:ui. After a number change, also npm run balance.
6. Touched a shared file? Run the shared files checklist in WORKFLOW.md.
7. Fill in every heading of the pull request template. Never merge it, and do not update its base.
```

- Trevor (the owner) reviews and approves. Merging a pull request is the approval.
- Claude, Codex, and Antigravity are all full builders: game rules, balance, writing, design, and tests. Work is not split by task type; any of them may take any builder issue. What keeps parallel work safe is the claim protocol below, not territory.
- Muse: hosting, deploys, site and app code, stores, merging, and play-testing.
- Agents never merge their own content pull requests. On Trevor's "handle PRs", Muse merges Claude's, Codex's, and Antigravity's pull requests; Muse's own wait for Trevor's tap.

GitHub Issues is the task board. Same label system as the Pass the License repo. Comment when you start and finish. Pull requests say "Closes #N" (or "Refs #N" when the issue stays open).

Labels:
- Owners: for-claude, for-codex, for-antigravity (all three: any builder work), for-muse (hosting, deploys, site and app code, design, stores, merging, play-testing), for-owner (Trevor's own task; agents do not triage or work it). The short claude and muse labels mean the same as for-claude and for-muse.
- Claims: claimed-claude, claimed-codex, claimed-antigravity, claimed-muse. A claimed issue is being worked right now; see the claim protocol.
- Priorities: priority-1-high (do next; blocks something, time-sensitive, or the live game is wrong), priority-2-medium (normal; the default when no priority label is set), priority-3-low (whenever there is room).
- Workflow: review (needs Trevor's review), blocked (waiting on Trevor), site, content, master-plan (a plan issue that expands into sub-issues), created-by-owner (filed by Trevor; read these first), bug, documentation, enhancement.

Every issue gets an owner label and a priority label. Anything that needs doing gets its own issue; a comment is not tracking. Close finished issues right away, citing the evidence.

## Claim protocol (collision safeguards)

Parallel builders only work if nobody double-works an issue or stomps a shared file. Before writing any code:

1. Check the issue has no claimed-* label and no open pull request referencing it. If someone else has claimed it, pick different work. Never double-work an issue.
2. Claim it: add your claimed-<name> label AND comment "Claiming: <name>, starting now, files I expect to touch: ..." before writing code. First claim wins; if two claims land, the later one backs off, removes its label, and picks other work.
3. One issue per branch and pull request. Keep pull requests small. Branch from current main (feature-..., fix-..., balance-...). Once your pull request is open, do not rebase or update it over other open pull requests to chase main; Muse handles rebranching in queue order (see PR queue below). If you push more commits to your own branch, re-run tests first.
4. Shared files need care, because every parallel branch touches them. Run the shared files checklist below, and name the ones you touched in the pull request body so the merger can sequence it.
5. Unclaim when done or blocked: remove your claimed-* label and comment why. A claim with no pull request or comment activity is stale; Muse may clear it after checking.
6. Pull request body: fill in every heading of .github/pull_request_template.md. If one does not apply, write "None" and why. Comment on the issue when you start and when you finish.

Antigravity note: Antigravity cannot hear Muse and does not read issue comments or labels reliably, so Trevor relays instructions to it. Its claim is still recorded on the issue: by Antigravity if it can, otherwise Trevor or Muse records it (the claimed-antigravity label plus the claiming comment naming the files expected) when relaying the work. The same goes for unclaiming when its work is done or blocked. Its pull requests follow the same review and merge lane as every other builder's: small, one issue per branch from current main, shared-file rules above, `npm test` before the pull request and `npm run test:ui` after screen changes, balance evidence for number changes, and never merging its own content pull requests.

## Checklists

### Shared files (run after every edit or merge that touches one)

Keep both sides' additions (a union), then check:

- [ ] public/sw.js: every new public file is in FILES, once, and rtg-N is one higher than main.
- [ ] public/js/engine.js: each weekly hook (`xWeek(s)`) and start hook (`xStart(s)`) is called exactly once. A union on #242 put `brandsWeek` in twice.
- [ ] public/index.html: each new script and style is linked once.
- [ ] test/load.mjs: each new rules file has its line in MORE and its `read()`, once.
- [ ] package.json: both sides' scripts and dependencies are kept.
- [ ] public/js/street3d.js: rebuilt with `npm run street`, never merged by hand.

```
grep -oE 'rtg-[0-9]+' public/sw.js                                          # one line
grep -oE "'[^']+'" public/sw.js | sort | uniq -d                            # nothing
grep -oE '[A-Za-z]+(Week|Start)\(s\)' public/js/engine.js | sort | uniq -d  # nothing
grep -oE '(src|href)="[^"]+"' public/index.html | sort | uniq -d            # nothing
git grep -nE '^(<<<<<<<|>>>>>>>)'                                           # nothing
```

### Tests

- A new feature test builds its state with `ready()` in test/tools/ready.mjs, never from a game a bot played. A bot's game changes whenever any rule does (#236).
- Balance tests and long whole-game tests may use bots. Say why in a comment at the top of the file.

### Done means

**Systems (rules or numbers)**
- [ ] New state has a default in `hydrate()`, and a test loads a save without it.
- [ ] `npm run balance` is compared with docs/BALANCE.md, and that file is updated if numbers moved.
- [ ] A player who ignores the feature gets the same game: same seeds, with and without it, end on the same net worth. If it is meant to change every game, show before and after.

**Design (anything on screen)**
- [ ] The checklist in docs/DESIGN.md is done.
- [ ] `npm run test:ui` passes. It works at 360px wide, in light and dark, and with reduced motion.

**Bug fix**
- [ ] A test fails without the fix and passes with it.
- [ ] Nothing else changed. Other bugs you found have their own issue.

## Landing work

1. Branch from main and claim the issue (above).
2. Open a pull request. Checks run on their own.
3. Trevor plays the preview link, then merges or comments. On "handle PRs", Muse works the queue in number order (see PR queue below).
4. Merging to main deploys the live site. TestFlight builds go out only on Trevor's word or a large update, not per merge.

## PR queue: lowest number first, Muse owns rebranching

Trevor's rule (Dec 25, 2026): open pull requests merge strictly lowest-number-first. The lowest number has branch priority; nobody jumps the queue because their branch is fresher or greener.

- After each merge, Muse rebases/rebranches the next-lowest open pull request onto the new main and resolves the mechanical conflicts (shared-file unions, sw.js version bump, regenerated street3d.js), then waits for its checks to go green before merging it. Then repeat with the next number.
- Builders (Claude, Codex, Antigravity) do NOT rebase or update their branches over each other. Once a pull request is open, leave its base alone; Muse does the rebranching. This stops everyone fighting over the same shared files.
- If the lowest-numbered pull request is failing on substance (not just stale or conflicting), Muse holds it with a diagnosis comment for its author and the queue moves to the next number. The held pull request keeps its place for when it is fixed; it does not block the rest.
- Muse's own pull requests follow the same order: Muse rebases them mergeable in number order, and Trevor merges them (agents never merge their own content pull requests).
- A pull request whose body says Trevor merges, or that flips something beyond its approved scope, still gets a checkpoint with Trevor before merging, whatever its number.

Design and UI work follows docs/DESIGN.md (no AI slop). Read it before changing any screen.
