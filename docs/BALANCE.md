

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

## The board

Hold half the shares and nothing changes: you always win. Under half, three votes of five approve your raise, payouts, new shares and any purchase over 15% of company value (BASK, LEAN and BIG in board.js).

A buyer who owns 40% and keeps buying for about seven years, 20 games each: $208M and 29 hotels with the board, and the same without it. All 112 of their requests to buy passed. That buyer keeps debt under half. Past half, the vote needs trust.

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
    +------------+------+------+------+--------+
    |            | win  | week | bust | worthM |
    +------------+------+------+------+--------+
    | idle       | 0%   | -    | 7%   | 1.9    |
    | tidy       | 3%   | 196  | 0%   | 4.9    |
    | steady     | 97%  | 98   | 3%   | 45.4   |
    | full       | 100% | 137  | 5%   | 26     |
    | chief      | 97%  | 123  | 3%   | 26.6   |
    | reckless   | 53%  | 104  | 78%  | 4.1    |
    | credit     | 95%  | 73   | 45%  | 41.6   |
    | builder    | 93%  | 98   | 12%  | 26.9   |
    | everything | 98%  | 68   | 58%  | 48     |
    +------------+------+------+------+--------+
    normal, starlite
    +------------+------+------+------+--------+
    |            | win  | week | bust | worthM |
    +------------+------+------+------+--------+
    | idle       | 0%   | -    | 10%  | 1.3    |
    | tidy       | 3%   | 199  | 0%   | 5.6    |
    | steady     | 92%  | 153  | 10%  | 27.2   |
    | full       | 100% | 156  | 2%   | 24.3   |
    | chief      | 93%  | 156  | 7%   | 20.1   |
    | reckless   | 35%  | 178  | 70%  | 4.3    |
    | credit     | 80%  | 101  | 47%  | 30     |
    | builder    | 93%  | 159  | 12%  | 18.4   |
    | everything | 88%  | 88   | 55%  | 41.1   |
    +------------+------+------+------+--------+
    hard, starlite
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 17%  | 1.2    |
    | tidy       | 2%  | 200  | 17%  | 3.6    |
    | steady     | 78% | 175  | 17%  | 15.9   |
    | full       | 85% | 164  | 5%   | 18.9   |
    | chief      | 63% | 164  | 8%   | 13.6   |
    | reckless   | 20% | 196  | 72%  | 2.4    |
    | credit     | 78% | 153  | 37%  | 22.4   |
    | builder    | 62% | 179  | 23%  | 12.4   |
    | everything | 72% | 149  | 50%  | 29.5   |
    +------------+-----+------+------+--------+
    normal, mess
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 17%  | 1.5    |
    | tidy       | 22% | 190  | 0%   | 7.9    |
    | steady     | 98% | 101  | 0%   | 34.7   |
    | full       | 95% | 136  | 5%   | 23.6   |
    | chief      | 83% | 142  | 7%   | 24.6   |
    | reckless   | 73% | 86   | 65%  | 8.6    |
    | credit     | 97% | 84   | 37%  | 46.6   |
    | builder    | 95% | 152  | 10%  | 24     |
    | everything | 98% | 77   | 65%  | 42.8   |
    +------------+-----+------+------+--------+
    normal, snow
    +------------+-----+------+------+--------+
    |            | win | week | bust | worthM |
    +------------+-----+------+------+--------+
    | idle       | 0%  | -    | 85%  | -0.2   |
    | tidy       | 0%  | -    | 18%  | 1.7    |
    | steady     | 88% | 155  | 7%   | 27.1   |
    | full       | 87% | 149  | 7%   | 27.8   |
    | chief      | 90% | 149  | 8%   | 23.7   |
    | reckless   | 5%  | 169  | 88%  | 0.5    |
    | credit     | 73% | 95   | 52%  | 23.8   |
    | builder    | 87% | 162  | 10%  | 19.1   |
    | everything | 75% | 88   | 70%  | 24.6   |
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

## Homes, the ball club and gifts

All of this is bought with personal money (world.js). A player who never touches it gets the same game as before.

- Renovations put 85% of their cost into the home's value. Rent is 6% of the price a year, before upkeep, and moves with the economy. Renting halves the home's fame.
- Gifts are money gone. In return, fame never fades and hotels in that city drift up 1 to 5 points in reputation.
- The Gulls, four years, 80 runs for each row. Steady, Regulars and Fair is how the club always worked:

| Coach, players, tickets | Money a year | Titles in 4 years | Fans |
|---|---|---|---|
| Steady, Regulars, Fair | $941k | 0.35 | 50 |
| Steady, Rookies, Fair | $1.11M | 0.06 | 41 |
| Steady, Stars, Fair | $735k | 1.59 | 62 |
| Teacher, Regulars, Fair | $1.12M | 0.69 | 59 |
| Showman, Regulars, Fair | $1.02M | 0.25 | 61 |
| Steady, Regulars, Dear | $1.00M | 0.35 | 32 |
| Teacher, Stars, Cheap | $746k | 2.00 | 87 |

Money includes title prizes. Fans also bring guests to Port Avalon hotels: 4% more at 50, 5.5% more at 87.
