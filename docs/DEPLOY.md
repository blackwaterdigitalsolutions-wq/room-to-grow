# Deploy to Cloudflare

First time:

1. `npm install`
2. `npx wrangler login`
3. `npx wrangler d1 create room-to-grow`, then paste the id into wrangler.jsonc in place of REPLACE_WITH_D1_ID.
4. `npm run db:remote`
5. `npm run deploy`

After that, connect the repo in the Cloudflare dashboard (Workers Builds) so main deploys live and pull requests get preview links. Previews write to their own database, room-to-grow-preview, so test games never show up in the live stats.

When you add a migration, run it on both:

    npm run db:remote
    npx wrangler d1 execute room-to-grow-preview --remote --file migrations/NAME.sql

Test after each deploy: the title screen loads, a week plays, `/privacy.html` opens, and a row shows up:

    npx wrangler d1 execute room-to-grow --remote --command "SELECT kind, count(*) FROM events GROUP BY kind"

## Where players stop

    SELECT max_week, count(*) AS sessions FROM (SELECT session, max(week) AS max_week FROM events GROUP BY session) GROUP BY max_week ORDER BY max_week;

Second visits: `SELECT visit, count(DISTINCT session) FROM events GROUP BY visit;`

The same numbers are on `/stats`, behind a Cloudflare Access login. The worker checks the login itself, using ACCESS_TEAM and ACCESS_AUD in wrangler.jsonc. If the Access application is ever recreated, copy its new audience tag into ACCESS_AUD or the page will refuse everyone. The page is always shut on previews.

`/api/event` accepts 60 requests a minute from one address.
