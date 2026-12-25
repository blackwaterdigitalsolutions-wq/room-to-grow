# How we work

- The owner reviews and approves. Merging a pull request is the approval.
- Claude: game rules, balance, writing, tests. Opens pull requests.
- Muse: hosting, deploys, site and app code, design, stores.
- Agents never merge their own content pull requests.

GitHub Issues is the task board. Same label system as the Pass the License repo. Comment when you start and finish. Pull requests say "Closes #N".

Labels:
- Owners: for-claude (game rules, balance, writing, tests), for-muse (hosting, deploys, site and app code, design, stores), for-owner (the owner's own task; agents do not triage or work it), for-codex. The short claude and muse labels mean the same as for-claude and for-muse.
- Priorities: priority-1-high (do next; blocks something, time-sensitive, or the live game is wrong), priority-2-medium (normal; the default when no priority label is set), priority-3-low (whenever there is room).
- Workflow: review (needs the owner's review), blocked (waiting on the owner), site, content, master-plan (a plan issue that expands into sub-issues), created-by-owner (filed by the owner; read these first), bug, documentation, enhancement.

Every issue gets an owner label and a priority label. Anything that needs doing gets its own issue; a comment is not tracking. Close finished issues right away, citing the evidence.

1. Branch from main (feature-..., fix-..., balance-...).
2. Open a pull request. Checks run on their own.
3. The owner plays the preview link, then merges or comments.
4. Merging to main deploys the live site.

Design and UI work follows docs/DESIGN.md (no AI slop). Read it before changing any screen.
