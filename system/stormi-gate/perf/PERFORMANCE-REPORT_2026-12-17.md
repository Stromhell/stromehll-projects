# Stormi long-video performance report 2026-12-17 09:24 UTC

Judged: 25 long videos live >= 72 h. Median views 17; median views/day 0.7.
Winner = views/day >= 1.5x median; loser = <= 0.5x median. Retention from YouTube Studio where entered.

| tier | views | v/day | likes | comments | age d | dur | AVP% | title |
|---|---|---|---|---|---|---|---|---|
| WIN | 1353 | 52.6 | 5 | 7 | 26 | 446s | - | Logan Paul Lost $100M by Refusing to Sell |
| WIN | 376 | 9.3 | 3 | 1 | 41 | 480s | - | He Owned the World's Silver Mountain. He Went Bankrupt 4 Times |
| WIN | 366 | 8.2 | 2 | 1 | 45 | 664s | - | The flydubai FZ1073 hijacking explained: how a co-pilot turned on his  |
| WIN | 243 | 6.7 | 3 | 1 | 37 | 755s | - | The Secret Chinese Operation to Target Jensen Huang |
| WIN | 329 | 6.4 | 7 | 2 | 51 | 1015s | - | How did World War 1 start? The assassination in Sarajevo, the July Cri |
| WIN | 191 | 5.1 | 2 | 1 | 38 | 714s | - | He Traveled 5,000 km Across 3 Empires to Find One Man |
| WIN | 83 | 5.0 | 1 | 1 | 17 | 427s | - | 15M Subscribers, 125K Views: Jack Doherty's Collapse |
| WIN | 100 | 2.3 | 1 | 1 | 43 | 584s | - | The Fall of Muslim Spain: How Muslims Lost Al-Andalus After 781 Years |
| WIN | 41 | 1.7 | 5 | 5 | 24 | 1059s | - | How Everyone Betrayed Jason and Lucia in GTA 6 |
| WIN | 21 | 1.7 | 1 | 1 | 13 | 443s | - | KSI's Two Stories Behind the Sidemen Breakup |
| WIN | 33 | 1.5 | 4 | 4 | 23 | 406s | - | How a Twilight Punchline Became James Bond |
| mid | 17 | 0.9 | 0 | 0 | 19 | 502s | - | Inside Whatnot: The $20B App Lawyers Call a Casino |
| mid | 5 | 0.7 | 2 | 1 | 7 | 584s | - | Gaza's New Map: Less Than Half Left |
| mid | 29 | 0.6 | 2 | 1 | 46 | 826s | - | Adolf Hitler's early life explained, from his birth in 1889 to 1919: c |
| mid | 9 | 0.6 | 1 | 1 | 15 | 359s | - | 28M Subscribers, Half the Views: Linus Tech Tips' Collapse |
| mid | 13 | 0.6 | 1 | 1 | 22 | 554s | - | The Six Kings Who Refused to Fall |
| mid | 4 | 0.5 | 1 | 1 | 9 | 407s | - | The Hidden Cost of Standing Next to Logan Paul |
| mid | 2 | 0.4 | 0 | 5 | 5 | 364s | - | 200 Years of Cousin Marriage Gave Britain Gibraltar |
| LOSE | 8 | 0.3 | 2 | 0 | 31 | 576s | - | The High-Stakes Gamble Behind Nvidia’s Rise |
| LOSE | 6 | 0.2 | 0 | 0 | 28 | 729s | - | Osho on the Ego Explained: The Tiger Inside You |
| LOSE | 6 | 0.2 | 1 | 1 | 32 | 974s | - | Why America's Biggest Systems Collapsed in 2 Days |
| LOSE | 3 | 0.1 | 1 | 1 | 21 | 528s | - | Why Tesla Screens Are Crashing Cars |
| LOSE | 2 | 0.1 | 0 | 0 | 20 | 920s | - | Why Thomas Edison Tried to Destroy Nikola Tesla |
| LOSE | 5 | 0.1 | 0 | 0 | 52 | 709s | - | The entire history of Rome explained, from the founding in 753 BC to t |
| LOSE | 1 | 0.1 | 0 | 0 | 11 | 586s | - | Cut This Cable and 99% of the Internet Reroutes |

## Gate calibration (predicted vs real)
- no gated videos live yet (gate started 8 Dec 2026)

## Next step
For each WIN and LOSE above, and each calibration miss, add one general lesson:
`python3 gate_learn.py add --source performance --area <area> --rule "..." --evidence "<title>, <views> at <age>"`
Then if 3+ new lessons since the gate's last version: `python3 evolve.py` (new gate version, never overwrite).
