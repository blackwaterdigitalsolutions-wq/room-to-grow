# Balance

Goal: slow and safe should usually work, heavy debt should be faster and often fatal, and doing nothing should never win.

| Strategy on Standard | Win target | Bust target |
|---|---|---|
| steady (moderate debt, brand, contracts) | 60 to 90% | under 15% |
| everything (maximum debt, every system) | 65 to 85% | 40 to 65% |
| reckless (maximum debt, little else) | 40 to 70% | over 60% |
| idle | 0% | any |

Win means $10M by the end of year 4. Bust is counted over five years. The simulated players know every seller's lowest price, so real players do worse.

Last run, 60 games each:

    easy
    +------------+-------+------+-------+--------+
    | (index)    | win   | week | bust  | worthM |
    +------------+-------+------+-------+--------+
    | idle       | '0%'  | '-'  | '2%'  | 2      |
    | tidy       | '2%'  | 207  | '0%'  | 4.8    |
    | steady     | '97%' | 152  | '7%'  | 29.1   |
    | reckless   | '75%' | 77   | '90%' | 7.1    |
    | everything | '83%' | 61   | '52%' | 68.7   |
    +------------+-------+------+-------+--------+
    normal
    +------------+-------+------+--------+--------+
    | (index)    | win   | week | bust   | worthM |
    +------------+-------+------+--------+--------+
    | idle       | '0%'  | '-'  | '5%'   | 1.4    |
    | tidy       | '2%'  | 185  | '2%'   | 4.5    |
    | steady     | '92%' | 170  | '12%'  | 16.3   |
    | reckless   | '45%' | 68   | '100%' | 4.8    |
    | everything | '78%' | 64   | '67%'  | 30.3   |
    +------------+-------+------+--------+--------+
    hard
    +------------+-------+------+-------+--------+
    | (index)    | win   | week | bust  | worthM |
    +------------+-------+------+-------+--------+
    | idle       | '0%'  | '-'  | '8%'  | 1.2    |
    | tidy       | '0%'  | '-'  | '3%'  | 3.7    |
    | steady     | '67%' | 173  | '12%' | 13.7   |
    | reckless   | '27%' | 158  | '95%' | 2.9    |
    | everything | '58%' | 94   | '62%' | 15.5   |
    +------------+-------+------+-------+--------+
