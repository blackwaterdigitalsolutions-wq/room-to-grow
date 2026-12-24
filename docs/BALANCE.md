# Balance

Goal: slow and safe should usually work, heavy debt should be faster and often fatal, and doing nothing should never win.

| Strategy on Standard | Win target | Bust target |
|---|---|---|
| steady (moderate debt, brand, contracts) | 60 to 90% | under 15% |
| full (steady, plus managers, side businesses, a salary and a life) | 60 to 90% | under 15% |
| credit (seller credit and the biggest loan on every deal) | 75 to 95% | 25 to 50% |
| everything (credit, plus takeovers and going public) | 75 to 95% | 35 to 65% |
| reckless (maximum debt, little else) | 20 to 60% | over 55% |
| idle | 0% | any |

Win means $10M by the end of year 4. Bust is counted over five years, so a player can win and still go bust later. The simulated players know every seller's lowest price, so real players do worse.

Speed: the median win for credit and everything on Standard should come around week 90 to 120, and very few before week 60.

Two targets changed when every purchase started to need 25% of the price in cash. Before that, credit could buy hotels for nothing, which made fast wins and early collapses equally common. Everything now wins more often (it was 65 to 85%) because the early collapses are rarer, but it takes longer and nearly half still go bust. Reckless wins less often (it was 40 to 70%) because pure debt no longer buys a hotel.

The table is for The Starlite. In The mess and First snow, steady play should also win 60 to 90% (the mess may run a few points over) and go bust under 15%. The mess starts with three small hotels and a loan 10% bigger than they are worth, so you begin with almost nothing, like The Starlite. Careful play should usually win after week 100. A newcomer who only follows the first goal should survive, even on Tough. Adding cash or bigger debt here makes games end early either way, in a quick win or a quick bust.

Rivals: their combined net worth should peak below 2.8 times its starting level after year 3 (median). It still rises in booms and falls in recessions on purpose.

## One to four rivals

Two rivals, Meridian and Crownline, is the default, and every target above is for that game. The Starlite on Standard, 60 games each, with players who never answer a rival's plan:

| Rivals | Steady wins | Steady busts | Full wins | Full busts |
|---|---|---|---|---|
| 1, Crownline | 88% | 3% | 92% | 2% |
| 2 | 95% | 3% | 92% | 3% |
| 3, adds Pikestaff | 75% | 12% | 60% | 8% |
| 4, adds Marrowby | 67% | 2% | 45% | 3% |

- Big moves (price wars, purchases, new buildings, sales, upgrades and going after your guests) are planned 3 to 6 weeks ahead and shown on the Rivals screen.
- A rival holds one plan at a time, so the odds of starting one are higher than the old weekly odds. Over 100 steady games that gives 5.4 price wars, 4.4 purchases and 1.2 new hotels a game. Before plans it was 5.2, 4.3 and 1.2.
- Extra rivals bring new hotels, and each new hotel brings some guests to its street (s.pull). Without that, grand hotels lose money for everyone.

## Limits on size

A city warns you when you own 40% of its rooms. Past half, and at least 8 weeks after the warning, it opens an inquiry: settle, fight or sell. The numbers are in the limits section of life.js.

- Winners own 30% or less of any city at $10M in 4 games out of 5, so a normal game never meets the limit. Before it, companies that kept growing often ended up owning a whole city.
- Adding an event reshuffles every random roll, so the tables here moved by chance. With the old rolls kept, win rates and win weeks were identical in all five tables. Only debt-heavy busts moved.

## Debt

- Every hotel and every takeover takes at least 25% of the price in cash (DOWN). A bank loan and seller credit share the rest.
- Money owed to sellers counts in loan to value, in coverage and in how much more the bank will lend.
- Loans cost more as loan to value passes 40%.
- The banker's extra point cannot come in the first 26 weeks (GRACE).

## The newer systems

| What | Target | Measured |
|---|---|---|
| First home (room above the bakery) | year 1 or 2 | median week 57, 30 of 30 games |
| Personal wealth at the end of year 4 | over $240k, enough for a cottage, a sailboat or a vintage car | median $500k |
| General manager, skill 5, fair pay, 40 room motel | worth hiring, under 12% more profit | about 2 to 7% more after their pay |
| First level of a side business, five hotels | 1 to 3 years to pay back | laundry 1.3, farm 2.5, booking app 1.5, club 2.5 |
| Managers with a yearly budget for repairs and refreshes | about as good as doing it by hand | by hand wins 85%, $500k a year wins 90%, never refreshing wins 63% (40 games each) |
| Startups | lose more often than they win, average slightly over 1.0 | 31% make money, 54% return nothing, average 1.11 times |
| Startups with four or five team stars | better, not safe | 36% make money, average 1.37 times |
| Auctions, bidding with an expert | a hobby, not an income | about 0.2% of personal wealth per lot |

Shares, median yearly return over five years: cash 3.5%, City Bonds 4.6%, Main Street Fund 6.1%, single companies 3 to 9%, Meridian 13%, Crownline -28%. The best trading rules we tried: following the economy 24%, buying dips 15%, chasing winners -7%. A steady hotel company grows its worth many times over in the same period, so no trading rule should beat it.

Moving money in circles (salary, payouts, putting money in, shares, homes, interiors) must never make a player richer. test/life.test.mjs checks this with random moves.

## Last run, 60 games each

    easy, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 5%   | 1.9    |
    | tidy       | 2%  | 199  | 0%   | 5      |
    | steady     | 97% | 157  | 3%   | 29.2   |
    | full       | 95% | 168  | 7%   | 17.9   |
    | reckless   | 43% | 177  | 72%  | 4.4    |
    | credit     | 92% | 87   | 32%  | 40.4   |
    | everything | 95% | 79   | 45%  | 45.9   |
    +------------+-----+------+------+--------+
    normal, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 7%   | 1.3    |
    | tidy       | 0%  | -    | 2%   | 4.1    |
    | steady     | 83% | 169  | 8%   | 17.7   |
    | full       | 88% | 182  | 5%   | 14.3   |
    | reckless   | 35% | 185  | 58%  | 6.6    |
    | credit     | 90% | 103  | 33%  | 39.2   |
    | everything | 90% | 94   | 52%  | 34.5   |
    +------------+-----+------+------+--------+
    hard, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 12%  | 1.2    |
    | tidy       | 0%  | -    | 17%  | 3.6    |
    | steady     | 57% | 183  | 22%  | 11.4   |
    | full       | 57% | 188  | 17%  | 10.9   |
    | reckless   | 13% | 195  | 68%  | 1.9    |
    | credit     | 68% | 161  | 43%  | 19     |
    | everything | 65% | 155  | 45%  | 29.1   |
    +------------+-----+------+------+--------+
    normal, mess
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 10%  | 1.8    |
    | tidy       | 15% | 174  | 0%   | 7.5    |
    | steady     | 97% | 91   | 7%   | 41.5   |
    | full       | 95% | 120  | 5%   | 26.3   |
    | reckless   | 70% | 102  | 65%  | 11.9   |
    | credit     | 95% | 75   | 37%  | 46.1   |
    | everything | 97% | 69   | 52%  | 51     |
    +------------+-----+------+------+--------+
    normal, snow
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 93%  | -0.2   |
    | tidy       | 0%  | -    | 7%   | 1.7    |
    | steady     | 78% | 175  | 3%   | 16.1   |
    | full       | 72% | 182  | 5%   | 12.9   |
    | reckless   | 13% | 194  | 70%  | 2      |
    | credit     | 82% | 104  | 35%  | 32.1   |
    | everything | 90% | 99   | 58%  | 37.6   |
    +------------+-----+------+------+--------+
