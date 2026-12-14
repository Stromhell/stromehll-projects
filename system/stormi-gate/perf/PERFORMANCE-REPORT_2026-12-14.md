# Stormi long-video performance report 2026-12-14 09:24 UTC

Judged: 24 long videos live >= 72 h. Median views 17; median views/day 1.1.
Winner = views/day >= 1.5x median; loser = <= 0.5x median. Retention from YouTube Studio where entered.

| tier | views | v/day | likes | comments | age d | dur | AVP% | title |
|---|---|---|---|---|---|---|---|---|
| WIN | 1353 | 59.5 | 5 | 7 | 23 | 446s | - | Logan Paul Lost $100M by Refusing to Sell |
| WIN | 375 | 10.0 | 3 | 1 | 38 | 480s | - | He Owned the World's Silver Mountain. He Went Bankrupt 4 Times |
| WIN | 366 | 8.8 | 2 | 1 | 42 | 664s | - | The flydubai FZ1073 hijacking explained: how a co-pilot turned on his  |
| WIN | 243 | 7.2 | 3 | 1 | 34 | 755s | - | The Secret Chinese Operation to Target Jensen Huang |
| WIN | 329 | 6.8 | 7 | 2 | 48 | 1015s | - | How did World War 1 start? The assassination in Sarajevo, the July Cri |
| WIN | 82 | 6.0 | 1 | 1 | 14 | 427s | - | 15M Subscribers, 125K Views: Jack Doherty's Collapse |
| WIN | 191 | 5.5 | 2 | 1 | 35 | 714s | - | He Traveled 5,000 km Across 3 Empires to Find One Man |
| WIN | 100 | 2.5 | 1 | 1 | 40 | 584s | - | The Fall of Muslim Spain: How Muslims Lost Al-Andalus After 781 Years |
| WIN | 21 | 2.2 | 1 | 1 | 10 | 443s | - | KSI's Two Stories Behind the Sidemen Breakup |
| WIN | 40 | 1.9 | 5 | 5 | 21 | 1059s | - | How Everyone Betrayed Jason and Lucia in GTA 6 |
| WIN | 33 | 1.7 | 4 | 4 | 20 | 406s | - | How a Twilight Punchline Became James Bond |
| mid | 5 | 1.3 | 2 | 1 | 4 | 584s | - | Gaza's New Map: Less Than Half Left |
| mid | 13 | 0.8 | 0 | 0 | 16 | 502s | - | Inside Whatnot: The $20B App Lawyers Call a Casino |
| mid | 4 | 0.7 | 1 | 1 | 6 | 407s | - | The Hidden Cost of Standing Next to Logan Paul |
| mid | 13 | 0.7 | 1 | 1 | 19 | 554s | - | The Six Kings Who Refused to Fall |
| mid | 8 | 0.7 | 1 | 1 | 12 | 359s | - | 28M Subscribers, Half the Views: Linus Tech Tips' Collapse |
| mid | 28 | 0.7 | 2 | 1 | 43 | 826s | - | Adolf Hitler's early life explained, from his birth in 1889 to 1919: c |
| LOSE | 8 | 0.3 | 2 | 0 | 28 | 576s | - | The High-Stakes Gamble Behind Nvidia’s Rise |
| LOSE | 6 | 0.2 | 0 | 0 | 25 | 729s | - | Osho on the Ego Explained: The Tiger Inside You |
| LOSE | 6 | 0.2 | 1 | 1 | 29 | 974s | - | Why America's Biggest Systems Collapsed in 2 Days |
| LOSE | 3 | 0.2 | 1 | 1 | 18 | 528s | - | Why Tesla Screens Are Crashing Cars |
| LOSE | 1 | 0.1 | 0 | 0 | 8 | 586s | - | Cut This Cable and 99% of the Internet Reroutes |
| LOSE | 2 | 0.1 | 0 | 0 | 17 | 920s | - | Why Thomas Edison Tried to Destroy Nikola Tesla |
| LOSE | 5 | 0.1 | 0 | 0 | 49 | 709s | - | The entire history of Rome explained, from the founding in 753 BC to t |

## Gate calibration (predicted vs real)
- no gated videos live yet (gate started 8 Dec 2026)

## Next step
For each WIN and LOSE above, and each calibration miss, add one general lesson:
`python3 gate_learn.py add --source performance --area <area> --rule "..." --evidence "<title>, <views> at <age>"`
Then if 3+ new lessons since the gate's last version: `python3 evolve.py` (new gate version, never overwrite).
