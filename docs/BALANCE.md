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
    | idle       | 0%  | -    | 0%   | 1.9    |
    | tidy       | 10% | 193  | 0%   | 5.4    |
    | steady     | 95% | 158  | 5%   | 28.6   |
    | full       | 93% | 168  | 3%   | 16.3   |
    | reckless   | 55% | 174  | 68%  | 8.5    |
    | credit     | 95% | 89   | 32%  | 42.2   |
    | everything | 95% | 76   | 55%  | 45.3   |
    +------------+-----+------+------+--------+
    normal, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 3%   | 1.5    |
    | tidy       | 0%  | -    | 2%   | 4.1    |
    | steady     | 90% | 169  | 12%  | 19.7   |
    | full       | 88% | 176  | 8%   | 14.6   |
    | reckless   | 28% | 172  | 73%  | 4      |
    | credit     | 93% | 116  | 30%  | 39.9   |
    | everything | 95% | 95   | 48%  | 41     |
    +------------+-----+------+------+--------+
    hard, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 18%  | 1.2    |
    | tidy       | 0%  | -    | 17%  | 3.4    |
    | steady     | 72% | 183  | 8%   | 12.8   |
    | full       | 68% | 193  | 15%  | 11.1   |
    | reckless   | 17% | 185  | 57%  | 4.2    |
    | credit     | 73% | 161  | 38%  | 18.6   |
    | everything | 75% | 155  | 47%  | 31.6   |
    +------------+-----+------+------+--------+
    normal, mess
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 20%  | 2      |
    | tidy       | 17% | 186  | 0%   | 7.9    |
    | steady     | 97% | 103  | 5%   | 35.5   |
    | full       | 95% | 136  | 7%   | 28.4   |
    | reckless   | 72% | 96   | 70%  | 7.2    |
    | credit     | 92% | 78   | 33%  | 45.6   |
    | everything | 92% | 72   | 50%  | 49.2   |
    +------------+-----+------+------+--------+
    normal, snow
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 92%  | -0.2   |
    | tidy       | 2%  | 178  | 7%   | 1.5    |
    | steady     | 87% | 173  | 2%   | 14.1   |
    | full       | 68% | 181  | 3%   | 13.2   |
    | reckless   | 13% | 189  | 72%  | 1.6    |
    | credit     | 92% | 105  | 32%  | 36.5   |
    | everything | 88% | 96   | 60%  | 38.5   |
    +------------+-----+------+------+--------+
