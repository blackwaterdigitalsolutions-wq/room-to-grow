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
    | tidy       | 0%  | -    | 2%   | 5.5    |
    | steady     | 90% | 156  | 10%  | 26     |
    | full       | 90% | 167  | 2%   | 16.9   |
    | reckless   | 52% | 169  | 73%  | 6.1    |
    | credit     | 92% | 86   | 40%  | 40.8   |
    | everything | 97% | 81   | 40%  | 53.8   |
    +------------+-----+------+------+--------+
    normal, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 5%   | 1.4    |
    | tidy       | 0%  | -    | 0%   | 5      |
    | steady     | 95% | 168  | 3%   | 19.7   |
    | full       | 92% | 176  | 3%   | 15.5   |
    | reckless   | 32% | 190  | 62%  | 4.9    |
    | credit     | 92% | 113  | 38%  | 31.2   |
    | everything | 92% | 95   | 42%  | 42.8   |
    +------------+-----+------+------+--------+
    hard, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 15%  | 1.1    |
    | tidy       | 0%  | -    | 13%  | 3.5    |
    | steady     | 68% | 180  | 8%   | 13.6   |
    | full       | 57% | 181  | 13%  | 11.1   |
    | reckless   | 15% | 189  | 52%  | 2.9    |
    | credit     | 73% | 162  | 35%  | 19.4   |
    | everything | 72% | 159  | 42%  | 28.1   |
    +------------+-----+------+------+--------+
    normal, mess
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 8%   | 2      |
    | tidy       | 28% | 195  | 0%   | 7.9    |
    | steady     | 97% | 101  | 3%   | 38.3   |
    | full       | 97% | 143  | 3%   | 26.1   |
    | reckless   | 77% | 97   | 58%  | 10.9   |
    | credit     | 95% | 76   | 43%  | 36.8   |
    | everything | 97% | 71   | 47%  | 51.8   |
    +------------+-----+------+------+--------+
    normal, snow
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 95%  | -0.2   |
    | tidy       | 0%  | -    | 5%   | 1.7    |
    | steady     | 87% | 175  | 7%   | 17.1   |
    | full       | 75% | 180  | 3%   | 12.7   |
    | reckless   | 13% | 176  | 75%  | 1.4    |
    | credit     | 88% | 107  | 43%  | 27.8   |
    | everything | 90% | 101  | 50%  | 33.6   |
    +------------+-----+------+------+--------+
