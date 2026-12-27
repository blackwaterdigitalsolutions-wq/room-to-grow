# Company income tax: plan and measurements

For #218 and pull request #357. Nothing here is built on this branch; #357 builds it, held until Trevor lifts the final-pass gate. Numbers are from simulated players (test/tools/bots.mjs) in private copies of the game: 100 games each on Standard, The Starlite. Expect about 5 points of noise.

## Decided (Trevor, 2026-12-27)
- Rate: 21% of profit. Losses carry forward.
- A $250k allowance, cumulative, not a tax-free first year and not yearly-replenishing.
- Quarterly set-aside, pay as you go. No yearly-bill choice.
- Deduct loan interest of every kind (bank, seller loans, credit line, bonds) and building work. Do not deduct loan principal or hotel purchases.
- Side income is taxed: rent, dividends, owned companies, landmarks and far places.
- Show the weekly set-aside as "Company tax" on Money and in the books.
- No tax on selling a hotel, at first. Rivals pay nothing: taxing them made no difference we could measure.

## What was measured (win %, bust %)
Pre-decision designs, kept as history. The decided design (21%, $250k cumulative allowance, quarterly set-aside) is not one of these rows; #357 carries its own balance evidence.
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

## Found in #357 (at 1a2c9a8; since fixed in #357 at 1d68c84)
Ledger timing, weekly-challenge exemption, side income, non-bank interest, and investor/overdraft timing are all addressed in the revised #357. One open question for its review: an old save skips only the current partial quarter, so its first bill can come sooner than a full year after loading.

## Order in the week
Take the tax after fundPay, bondPay, firmsPay, raidPay, marksWeek and destsWeek, and before rivals(s). Then the investors, the overdraft count, the net worth list and the books all see it.

## Tests to have
- Books agree to the dollar in a tax week, a refund week and a loss year.
- An old save is not billed retroactively for profit before the tax existed. Saving and loading changes nothing.
- A weekly challenge never pays tax.
- Losses reduce the next bill. Moving money in circles never lowers tax for free.

## The rest of the balance pass
- Grand hotels: the best room mix adds 13 to 17% (aim 5 to 12%). Hotels add 8 to 10%, motels 0 to 5%.
- Marketing: a good pair of campaigns returns about $1.00 to $1.10 per dollar (aim 1.20). Make campaigns 12 to 15% cheaper.
- Heavy debt on Standard goes bust 15% of the time (aim 25 to 50%). The decided quarterly set-aside does not fix that; it stays with #348.
