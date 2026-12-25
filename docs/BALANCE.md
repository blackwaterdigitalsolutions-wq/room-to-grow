

## Head office

Chief is the full player who also grows a head office and hires executives. A head office should cost a hands-on player a little and save a busy one a lot. 60 games each:

| Story | Full: win, bust | Chief: win, bust |
|---|---|---|
| Relaxed, The Starlite | 93%, 3% | 90%, 5% |
| Standard, The Starlite | 88%, 8% | 82%, 5% |
| Tough, The Starlite | 68%, 15% | 58%, 17% |
| Standard, The mess | 95%, 7% | 90%, 3% |
| Standard, First snow | 68%, 3% | 65%, 3% |

None of the other strategies changed.

Stepping back: 26 companies were grown to week 230, then left alone for two years. The middle result:

| Who runs it | Net worth after two years | Hotel condition |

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

A city warns you when you own 40% of its rooms, and opens an inquiry past half. Trevor's rule: limits must not kill the late game. So the limit is a price, never a wall. One payment lifts it in that city for good, fines stay flat, and the city never takes a hotel.

- Most winners own 30% or less of any city at $10M, so a normal game never meets it.
- Ten years of a careful empire that keeps buying, given $30M in year 3, 48 games each:

| Answer to every inquiry | Median worth | Hotels |
|---|---|---|
| No limit at all | $338M | 30 |
| Build the park | $310M | 29 |
| Pay the fine | $299M | 29 |
| Fight in court | $293M | 29 |

The first version had growing fines and forced sales. There, over 24 games, the same empire ended at $208M to $247M with 12 to 19 hotels.

## Building a hotel up

The builder plays like steady, and also adds rooms and improves amenities that pay back within about three years.

- Extra rooms share the front desk and lobby (SHARED, DRAW and ADD in engine.js). Before that, a wing lost money at 9 hotels in 10. Now it returns over 10% a year at about half of them.
- The bank counts a new room at 40% of a full one. Without that, building 40 rooms and selling two months later made about $800k.
- Payback figures include the profit lost while the hotel is closed. A builder who ignored it won 28% of games.

## Debt

- Every hotel and every takeover takes at least 25% of the price in cash (DOWN). The first purchase takes 12% (FIRST_DOWN), once per game. A bank loan and seller credit share the rest.
- Money owed to sellers counts in loan to value, in coverage and in how much more the bank will lend.
- Loans cost more as loan to value passes 40%.
- The banker's extra point cannot come in the first 26 weeks (GRACE).

## The newer systems

| What | Target | Measured |
|---|---|---|
| Nobody | 1.6 times | 44 |
| Managers with a $1.5M budget | 1.8 times | 61 |
| Executives | 2.1 times | 73 |

Spare cash must never earn more than a loan costs. A test checks this.

Shares, median yearly return over five years: cash 3.5%, City Bonds 4.6%, Main Street Fund 6.1%, single companies 3 to 9%, Meridian 13%, Crownline -28%. The best trading rules we tried: following the economy 24%, buying dips 15%, chasing winners -7%. A steady hotel company grows its worth many times over in the same period, so no trading rule should beat it.

Moving money in circles (salary, payouts, putting money in, shares, homes, interiors) must never make a player richer. test/life.test.mjs checks this with random moves.

## Last run, 60 games each

    easy, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 3%   | 1.9    |
    | tidy       | 2%  | 199  | 0%   | 4.9    |
    | steady     | 95% | 130  | 3%   | 35.5   |
    | full       | 98% | 119  | 3%   | 30.7   |
    | chief      | 95% | 130  | 10%  | 25.2   |
    | reckless   | 52% | 165  | 70%  | 6.4    |
    | credit     | 97% | 81   | 40%  | 40.9   |
    | builder    | 93% | 157  | 15%  | 22.6   |
    | everything | 98% | 71   | 50%  | 49.6   |
    +------------+-----+------+------+--------+
    normal, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 3%   | 1.3    |
    | tidy       | 0%  | -    | 0%   | 4.7    |
    | steady     | 97% | 156  | 8%   | 25     |
    | full       | 93% | 159  | 7%   | 21.1   |
    | chief      | 88% | 152  | 3%   | 23.5   |
    | reckless   | 35% | 174  | 72%  | 3.8    |
    | credit     | 83% | 107  | 40%  | 34.2   |
    | builder    | 90% | 163  | 8%   | 21.3   |
    | everything | 82% | 96   | 60%  | 39.5   |
    +------------+-----+------+------+--------+
    hard, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 12%  | 1.2    |
    | tidy       | 0%  | -    | 17%  | 3.6    |
    | steady     | 72% | 174  | 20%  | 15.4   |
    | full       | 65% | 161  | 22%  | 14.5   |
    | chief      | 57% | 160  | 25%  | 12.6   |
    | reckless   | 18% | 173  | 72%  | 1.9    |
    | credit     | 62% | 156  | 43%  | 18.1   |
    | builder    | 60% | 170  | 22%  | 11     |
    | everything | 68% | 153  | 60%  | 20.5   |
    +------------+-----+------+------+--------+
    normal, mess
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 10%  | 1.8    |
    | tidy       | 15% | 174  | 0%   | 7.5    |
    | steady     | 98% | 90   | 5%   | 37.1   |
    | full       | 93% | 134  | 3%   | 24.7   |
    | chief      | 83% | 144  | 8%   | 22.5   |
    | reckless   | 70% | 102  | 65%  | 11.9   |
    | credit     | 95% | 75   | 37%  | 37.7   |
    | builder    | 95% | 97   | 7%   | 28.8   |
    | everything | 95% | 72   | 48%  | 44.8   |
    +------------+-----+------+------+--------+
    normal, snow
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 93%  | -0.2   |
    | tidy       | 0%  | -    | 5%   | 1.7    |
    | steady     | 80% | 160  | 13%  | 19.5   |
    | full       | 90% | 155  | 10%  | 17.9   |
    | chief      | 88% | 159  | 7%   | 22.2   |
    | reckless   | 7%  | 187  | 93%  | 0.6    |
    | credit     | 80% | 108  | 47%  | 29.6   |
    | builder    | 85% | 159  | 10%  | 17.5   |
    | everything | 83% | 101  | 55%  | 32.8   |
    +------------+-----+------+------+--------+

## The first deal

A careful player used to own one motel for almost two years. Two things caused that. The test player only borrowed half the price, and the cash needed was far more than a motel earns. The first purchase now takes 12% in cash, and the careful players use a full loan for it and pay 6% more than the seller would have taken.

| 60 games | Second hotel before | Now |
|---|---|---|
| Steady, Standard | week 96 | week 38 |
| Full, Standard | week 98 | week 42 |
| Steady, Tough | not measured | week 68 |

Off target: on Standard, steady wins 97% and full wins 93%, over the 90% goal. Extra interest on the first loan and higher head office costs were both tried, and neither changed that by more than chance.

## Renting or buying an office

| Rule | Value |
|---|---|
| Rent for a year | 10% of the price, up 4% a year |
| Deposit | 8 weeks of rent, returned when you leave |
| Loan on an office | up to 70%, inside the bank's normal limits |
| Selling | you get 95% of the price that week |
| Office prices | climb 3% a year and follow the economy |
| Spare floors, all rented at a fair rent | about 9% of the price a year downtown, 10% in the tower |

The chief player buys when there is plenty of cash and rents when there is not. It wins 88% on Standard, against 90% when it could only buy. Moving money in circles between buying, selling and leasing back always loses. A test checks this.
