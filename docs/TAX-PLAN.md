# Company income tax: plan and measurements

For #218 and pull request #357. Nothing here is built on this branch. Numbers are from simulated players (test/tools/bots.mjs) in private copies of the game: 100 games each on Standard, The Starlite. Expect about 5 points of noise.

## Recommendation
- Rate: 20 or 21% of yearly profit. Losses carry forward.
- Deduct loan interest of every kind (bank, seller loans, credit line, bonds) and building work. Do not deduct loan principal or hotel purchases.
- Tax-free first year, or a $250k yearly allowance. Without one of these the average player pays most of the price.
- Set the money aside every week, and give it back when profit falls. Show it as "Company tax" on Money and in the books.
- Offer one choice: pay as you go (the default) or one bill at the end of the year. The yearly bill makes heavy debt as risky as docs/BALANCE.md asks for, and nobody meets it by accident.
- No tax on selling a hotel, at first. Rivals pay nothing: taxing them made no difference we could measure.

## What was measured (win %, bust %)
| Version | Steady | Person | Reader | Builder | Credit | Everything |
|---|---|---|---|---|---|---|
| Today | 93, 1 | 46, 4 | 51, 0 | 86, 1 | 99, 15 | 98, 16 |
| 10% weekly | 93, 0 | 33, 3 | 44, 0 | 82, 0 | 93, 15 | 93, 15 |
| 20% weekly | 84, 0 | 29, 3 | 32, 0 | 70, 0 | 89, 15 | 93, 11 |
| 20% weekly, $250k free | 86, 0 | 47, 7 | 45, 1 | 76, 1 | 94, 15 | 95, 15 |
| 20% weekly, $250k free, work deducted | 96, 0 | 49, 5 | 43, 0 | 85, 0 | 96, 15 | 95, 23 |
| 21% weekly, work deducted, free first year (#316) | 90, 2 | 47, 1 | 41, 3 | 88, 0 | 96, 13 | 97, 17 |
| 20% once a year, $250k free | 92, 0 | 39, 9 | 49, 4 | 84, 5 | 93, 34 | 92, 29 |

On Tough (60 games) the same designs leave person at 5 to 8% wins and reader at 0 to 7%, about where they are today. Tax is not what makes Tough hard.

Salary already counts as a company cost. With a 20% tax, a dollar of profit reaches the owner as 70 cents through salary or 68 cents through a payout. Today it is 70 against 85, so the tax also evens out that choice.

## Found in #357 (at 1a2c9a8)
Run and seen:
1. The tax is taken after "Why net worth moved" is worked out, so that list is wrong in a tax week.
2. An old save loaded in week 60 got its first bill in week 66. The aim was a full profitable year first.
3. The last week of the 52-week weekly challenge brings a tax bill, which changes scores.

Read in the code, not run:
4. Rent, dividends, owned companies, landmarks and far places are not taxed, so profit can hide there.
5. Interest on seller loans, the credit line and bonds is not deducted.
6. Investors judge profit before tax, and the bill lands after the overdraft check for that week.

## Order in the week
Take the tax after fundPay, bondPay, firmsPay, raidPay, marksWeek and destsWeek, and before rivals(s). Then the investors, the overdraft count, the net worth list and the books all see it.

## Tests to have
- Books agree to the dollar in a tax week, a refund week and a loss year.
- An old save owes nothing until a full year after it is loaded. Saving and loading changes nothing.
- A weekly challenge never pays tax.
- Losses reduce the next bill. Moving money in circles never lowers tax for free.

## The rest of the balance pass
- Grand hotels: the best room mix adds 13 to 17% (aim 5 to 12%). Hotels add 8 to 10%, motels 0 to 5%.
- Marketing: a good pair of campaigns returns about $1.00 to $1.10 per dollar (aim 1.20). Make campaigns 12 to 15% cheaper.
- Heavy debt on Standard goes bust 15% of the time (aim 25 to 50%). The yearly bill is the simplest way to reach it.

## For the owner to decide
1. 20 or 21%?
2. Free first year, or a $250k allowance each year?
3. Is the yearly bill offered as a choice?
