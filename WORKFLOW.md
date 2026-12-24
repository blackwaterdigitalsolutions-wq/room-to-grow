# How we work

- Trevor reviews and approves. Merging a pull request is his approval.
- Claude: game rules, balance, writing, tests. Opens pull requests.
- Muse: hosting, deploys, site and app code, design, stores.
- Agents never merge their own content pull requests.

GitHub Issues is the task board. Labels: claude, muse, content, site, review, blocked. Comment when you start and finish. Pull requests say "Closes #N".

1. Branch from main (feature-..., fix-..., balance-...).
2. Open a pull request. Checks run on their own.
3. Trevor plays the preview link, then merges or comments.
4. Merging to main deploys the live site.
