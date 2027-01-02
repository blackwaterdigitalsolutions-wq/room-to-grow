# Numbers trust bundle - baseline

Draft evidence log; not a completion report.

Fresh Standard Starlite, week 1, seed 3: profitAt 689.7458, stored opening hotel profit 690, Run rounds to 700. Seed 31001: 658.3229 / 658 / 700. Seed 31316: 575.0321 / 575 / 600. These are planning estimates, not completed weeks. Net worth starts at 58,374 in all three.

The forecast display must use one precision and clearly distinguish forecasts from completed weeks and hotel operating profit from company cash flow.

## Follow-up experiments (not all retained)

Paired 52-week as-run comparisons at steady weeks 52/104/208, seeds
31301-31306; one work case per type per seed when eligible, up to
three streets per seed for acquisition/build. Whole-game replay,
no player changes, economy duration held, ample cash, same seed in
each pair. Run `node test/tools/numbers-audit.mjs 6` on both branches.
This is a small sample, not the full original issue sample.

| Case | Main wrong sign | Trial wrong sign | Main MAE/wk | Trial MAE/wk |
| --- | --- | --- | --- | --- |
| Wing 10 | 0/6 | 0/6 | 1511 | 2761 |
| Wing 20 | 1/6 | 0/6 | 1250 | 3145 |
| Wing 40 | 3/6 | 0/6 | 5359 | 3489 |
| Upgrade | 2/6 | 4/6 | 1890 | 2787 |
| Refresh | 1/6 | 1/6 | 1835 | 1890 |
| Better amenity | 4/6 | 3/6 | 854 | 840 |
| New build | 2/12 | 2/12 | 3465 | 3064 |
| Buyer | 0/10 | 0/10 | 3385 | 2634 |

Buyer median actual/positive quote: 0.73 -> 0.78. Buyer-only
projection retained provisionally; it runs the real street trading
and wear rules without random guest noise and without an assumed
manager, on copies. Targeted rules passed (32 including buyer and
lending). Not proof of the original 135-buy distribution.

All work/new-build trial changes withdrawn: upgrade signs worsened,
two existing wing tests failed, and `npm run balance -- 3 normal,starlite`
changed builder win 100% -> 67%, median win week 167 -> 184,
median worth $12.7M -> $13.2M. Chief median win week 179 -> 181.
All six named target strategies' win/bust results were unchanged in
this small trial. It is not a sufficient balance certification.
Keep #846 open. The final buyer-only balance rerun is separate.

## Early acquisition

A trial using post-acquisition interest for the first loan did not
change any of 12 person or steady dates (and was withdrawn).
`node test/tools/second-audit.mjs` reproduces the dates on the shipped
rules. This establishes the wall is still there, not a fix for it.

| Seed | Person before/after | Steady before/after |
| --- | --- | --- |
| 3 | 58/58 | 45/45 |
| 31001 | 55/55 | 39/39 |
| 31316 | 127/127 | 48/48 |
| 31301 | 37/37 | 32/32 |
| 31302 | 43/43 | 36/36 |
| 31303 | 73/73 | 36/36 |
| 31304 | 58/58 | 50/50 |
| 31305 | 79/79 | 67/67 |
| 31306 | 126/126 | 49/49 |
| 31307 | 76/76 | 77/77 |
| 31308 | 37/37 | 33/33 |
| 31309 | 40/40 | 38/38 |

At week 7 seed 3, the suggested purchase needs $1,269,808,
company cash $83,143, last weekly net $2,253. The real quote rather
than a nominal down payment is now used. No underwriting relaxation
was retained; Trevor needs to decide the acceptable earliest-purchase
risk and speed target.

Screenshots: test/ui/numbers-trust.mjs creates 24 images across
phone/iPad light/dark when TRUST_SHOT is set; CI uploads them if
execution succeeds. Local Chromium wrapper exists but binary missing;
until the artifact is generated, no screenshot evidence is claimed.

## Expanded buyer-only audit

Run `node test/tools/buyer-audit.mjs` on the same baseline and candidate.
Twelve steady seeds 31316-31327, each at weeks 52/104/208, first four
independent hotels in owned cities per snapshot (144 acquisitions).
All-cash lowest price plus 1 percentage point; no manager, no refresh,
no player actions, ample liquidity; economy and events continue
normally, pending choices dismissed. This is a new paired sample, not
the original 135 purchases or exact archived saves.

| Measure | Main | Candidate |
| --- | ---: | ---: |
| Purchases | 144 | 144 |
| Wrong profit sign | 10 | 11 |
| Median weekly quote | 7121 | 5326 |
| Median weekly actual | 4243 | 4243 |
| Median actual / positive quote | 70.5% | 78.8% |
| p10 ratio | 22.1% | 28.5% |
| p90 ratio | 106.4% | 132.2% |
| Weekly mean absolute error | 3452 | 2569 |

All 144 case IDs and actual profits match exactly. The error shrank
25.6%, but one additional sign error and remaining forecast bias mean
this is not a clean sign-accuracy pass. Do not close #847 on this evidence.

## Rebased on rtg-197 (fb99526)

Main's newer goal measures, navigation, reader layout, personal/company
money picker and exact editable input were preserved in the rebase.
Service worker is rtg-198, with the union of both file lists.

First-expansion lending experiment (withdrawn): for the first
independent purchase only, test positive company net, four weeks of
the starter's operating earnings and the target's cashAvg. Trial
limited total debt to 90% of combined appraisals (purchase at the
lower of price and appraisal), included the actual post-deal interest
and principal payment, allowed 1.1x coverage, excluded carried notes,
other debt and payment holds. Ordinary lending was unchanged.
These are guesses for Trevor, NOT approved thresholds. The trial used
seller historic earnings: acquiring an unmanaged property may earn
less. A higher coverage requirement or cash cushion would trade speed
for safety. A cash-positive week alone is not sufficient to fund the
purchase safely. Seed 3 week 9 quote under the first trial was $308,508
(vs over $1M previously); week 7 quote unchanged at $1,269,808 because
the trading record was still thin.

Paired 3-seed Standard Starlite balance smoke against rtg-197
(`npm run balance -- 3 normal,starlite`):

| Strategy | Main win/bust | Trial win/bust | Main/trial median worth |
| --- | --- | --- | --- |
| steady | 67%/0% | 67%/0% | 16.6M/16.6M |
| full | 100%/0% | 100%/0% | 11.2M/11.2M |
| credit | 33%/100% | 33%/100% | 3.7M/3.7M |
| everything | 33%/67% | 33%/67% | 3.7M/3.7M |
| reckless | 33%/67% | 33%/33% | 0.5M/5.4M |
| idle | 0%/33% | 0%/33% | 0.7M/0.7M |

Reckless busts crossed the >55% target. Stopped and withdrew the
financing experiment, not retuned around the band. N=3 is a smoke
alarm, not a balance certification; main itself misses several
targets at this sample size. Retained the cash gap, actual percent,
and explicit positive last-week company cash flow hint. Full N=60
runs on rtg-197 and final branch launched separately.

The first trial (before excluding alternate debt/carry) improved
steady's first acquisition at seeds 31303 (36->29), 31306 (49->42),
31307 (77->53), 31309 (38->30). Other eight steady dates and all
12 person dates were unchanged. These are exploratory results, not
the final candidate or a claim that the wall is fixed. The risk
tradeoff requires Trevor's decision before any further financing rule.

Fresh paired buyer results on rtg-197: both branches 144 matching
purchase IDs and realized profits.

| Metric | rtg-197 | Candidate |
| --- | ---: | ---: |
| Wrong profit sign | 8 | 10 |
| Median weekly forecast | 7189 | 5343 |
| Median weekly actual | 4355 | 4355 |
| Median actual / positive quote | 67.5% | 78.3% |
| p10 ratio | 20.6% | 29.1% |
| p90 ratio | 106.4% | 129.1% |
| Weekly mean absolute error | 3652 | 2791 |

23.6% lower MAE, but two extra wrong signs. Needs validated future
competitor and economic projections, or permission to present
uncertainty near zero instead of a hard directional prediction.

## Expanded work forecast reproduction on the rebased branch

`node test/tools/numbers-audit.mjs 15 all` uses every combination of
15 seeds 31301-31315 and weeks 52/104/208. One eligible own hotel per
job per state; first available type-1 lot per home street. Compare
cloned whole-game replays with and without the work, over 52 weeks
after finishing the job, with ample liquidity, no further player
actions, held economy duration and pending decisions dismissed.
This is a representative new sample, not the archived all-jobs audit.

| Type | Wrong sign | Mean absolute weekly error |
| --- | ---: | ---: |
| Wing 10 | 14/45 | 2242 |
| Wing 20 | 18/45 | 3495 |
| Wing 40 | 30/43 | 6493 |
| Upgrade | 24/45 | 2666 |
| Refresh | 4/45 | 1477 |
| Better amenity | 16/45 | 832 |
| New build | 24/89 | 4846 |

The current work rules are unchanged: non-wing work uses an optimized
rate at four season snapshots, not the actual manager/rate behavior;
new build uses a managed settled street. In the actual year, both
competitors and hotel condition/reputation evolve. The earlier
as-run replacement improved some wing signs but worsened upgrades
and shifted builder balance. This verifies #846 remains blocked,
not an acceptance pass. It needs a model for future competing supply
and pricing, and holdout checks separated from calibration; no more
balance tuning without Trevor approval.

Final 3-seed Standard Starlite smoke after withdrawing the financing
rule: all 15 rows (win, median win week, bust, median worth) identical
to rtg-197 main. Reckless returned to 67% bust. N=60 all strategies
on each head is still needed for certification.

## Follow-up after Trevor approved scenario forecasts and narrow expansion lending

The earlier, wider financing experiment above stays withdrawn. This is
a separate, narrower trial: the first independent acquisition only,
within year one and good/even economic times, no other credit, seller
note, penalty or payment hold, condition >=85, reputation >=65, one
amenity, four positive hotel weeks and positive usual company cash flow.
The cap is 80% combined appraised collateral, the existing minimum down
payment, and combined stressed loan coverage (post-deal rate + 2.6 points).
Earnings use the first hotel's recent four weeks plus 75% of positive
seller normalized earnings; negative seller earnings contribute zero,
not a negative amount. These are underwriting assumptions for Trevor's
review, not new balance targets. No guaranteed approval or guaranteed
purchase date. The actual quote, cash gap and coverage are displayed.

Paired fresh Story playthroughs, 2 rivals, 12 named seeds, no hidden
seller prices, $30k reserve, goal-following improvements, visible rate
optimization. Run `node test/tools/first-expansion.mjs` on each tree.
Week 7 opening quotes are unchanged (still not immediately affordable);
new terms become available at weeks 9-11. Purchases by seed:

| Seed | Main | Trial |
| --- | ---: | ---: |
| 3 | 33 | 27 |
| 31001 | 92 | 27 |
| 31316 | 31 | 24 |
| 31301 | 92 | 30 |
| 31302 | 91 | 26 |
| 31303 | 29 | 25 |
| 31304 | 89 | 30 |
| 31305 | 103 | 25 |
| 31306 | 26 | 25 |
| 31307 | 94 | 94 |
| 31308 | 95 | 32 |
| 31309 | 27 | 27 |

Median 90 -> 27 weeks; minimum 26 -> 24; by week 32, 4/12 -> 11/12.
All 12 trial purchases had positive first post-buy weekly company net
($3,485 to $18,729); this does not prove long-term safety. The slow seed
31307 remains a risk. Earliest speed, safety and thresholds are guesses.

60-seed paired Standard Starlite audit, same four-rival defaults as
`npm run balance -- 60 normal,starlite` (BALANCE.md says two rivals;
that pre-existing runner discrepancy is not silently changed):

| Strategy | Main win/bust | Trial win/bust | Main/trial median win week |
| --- | --- | --- | --- |
| steady | 82%/2% | 82%/2% | 164/163 |
| full | 87%/2% | 87%/2% | 164/164 |
| credit | 83%/45% | 83%/48% | 136/136 |
| everything | 83%/52% | 83%/52% | 136/136 |
| reckless | 45%/67% | 45%/67% | 188/188 |
| idle | 0%/8% | 0%/8% | -/- |

All six categorical win/bust targets remain in band in this sample.
Credit and everything already miss the week 90-120 speed target on main;
unchanged at 136. Full 15-strategy output and two-rival check pending.

Scenario holdout: `node test/tools/numbers-audit.mjs 6 all 31328`.
Ranges show current rates/manager arrangements and demand +/-10%, with
existing optimized-rate point as another scenario. Not statistical
confidence intervals, and not a new simulation decision rule.

| Type | Point wrong | Range crosses zero | Wrong among decisive ranges | Actual inside range |
| --- | ---: | ---: | ---: | ---: |
| Wing 10 | 5/18 | 3 | 2/15 | 9/18 |
| Wing 20 | 4/17 | 4 | 0/13 | 12/17 |
| Wing 40 | 8/15 | 8 | 0/7 | 14/15 |
| Upgrade | 9/18 | 7 | 3/11 | 8/18 |
| Refresh | 1/18 | 0 | 1/18 | 2/18 |
| Better amenity | 5/18 | 6 | 4/12 | 10/18 |
| New build | 8/36 | 16 | 3/20 | 24/36 |

Total 40/140 point signs wrong; 44 uncertain, 13/96 decisive wrong;
79/140 within range. #846 is partial, not an accuracy pass. Buyer
holdout `node test/tools/buyer-audit.mjs 6 31340`: 10/72 point signs
wrong, 23 uncertain, 2/49 decisive wrong, 46/72 within range; weekly
MAE $2738; median actual $3580 vs quote $4613. #847 remains partial.
Future changing competitors and macroeconomic demand are not modelled;
would need validated forward scenarios and separate holdouts, not hidden
manager assumptions or false precision. Work and purchase estimates are
labelled before debt; cash flows compacted consistently in the ledger.
