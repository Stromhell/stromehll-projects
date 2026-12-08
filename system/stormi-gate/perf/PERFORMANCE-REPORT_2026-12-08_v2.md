# Stormi long-video performance report 2026-12-08 18:06 UTC

Judged: 19 long videos live >= 72 h. Median views 28; median views/day 2.3.
Winner = views/day >= 1.5x median; loser = <= 0.5x median. Retention from YouTube Studio where entered.

| tier | views | v/day | likes | comments | age d | dur | AVP% | title |
|---|---|---|---|---|---|---|---|---|
| WIN | 1352 | 79.1 | 5 | 7 | 17 | 446s | - | Logan Paul Lost $100M by Refusing to Sell |
| WIN | 375 | 11.7 | 3 | 1 | 32 | 480s | - | He Owned the World's Silver Mountain. He Went Bankrupt 4 Times |
| WIN | 82 | 10.1 | 1 | 1 | 8 | 427s | - | 15M Subscribers, 125K Views: Jack Doherty's Collapse |
| WIN | 360 | 10.0 | 2 | 1 | 36 | 664s | - | The flydubai FZ1073 hijacking explained: how a co-pilot turned on his  |
| WIN | 243 | 8.7 | 3 | 1 | 28 | 755s | - | The Secret Chinese Operation to Target Jensen Huang |
| WIN | 191 | 6.6 | 2 | 1 | 29 | 714s | - | He Traveled 5,000 km Across 3 Empires to Find One Man |
| mid | 14 | 3.4 | 1 | 1 | 4 | 443s | - | KSI's Two Stories Behind the Sidemen Breakup |
| mid | 100 | 2.9 | 1 | 1 | 34 | 584s | - | The Fall of Muslim Spain: How Muslims Lost Al-Andalus After 781 Years |
| mid | 38 | 2.5 | 5 | 5 | 15 | 1059s | - | How Everyone Betrayed Jason and Lucia in GTA 6 |
| mid | 33 | 2.3 | 4 | 4 | 14 | 406s | - | How a Twilight Punchline Became James Bond |
| mid | 8 | 1.3 | 1 | 1 | 6 | 359s | - | 28M Subscribers, Half the Views: Linus Tech Tips' Collapse |
| LOSE | 11 | 1.1 | 0 | 0 | 10 | 502s | - | Inside Whatnot: The $20B App Lawyers Call a Casino |
| LOSE | 11 | 0.8 | 1 | 1 | 13 | 554s | - | The Six Kings Who Refused to Fall |
| LOSE | 28 | 0.8 | 2 | 1 | 37 | 826s | - | Adolf Hitler's early life explained, from his birth in 1889 to 1919: c |
| LOSE | 8 | 0.4 | 2 | 0 | 22 | 576s | - | The High-Stakes Gamble Behind Nvidia’s Rise |
| LOSE | 6 | 0.3 | 0 | 0 | 19 | 729s | - | Osho on the Ego Explained: The Tiger Inside You |
| LOSE | 6 | 0.3 | 1 | 1 | 23 | 974s | - | Why America's Biggest Systems Collapsed in 2 Days |
| LOSE | 2 | 0.2 | 0 | 0 | 11 | 920s | - | Why Thomas Edison Tried to Destroy Nikola Tesla |
| LOSE | 2 | 0.2 | 1 | 1 | 12 | 528s | - | Why Tesla Screens Are Crashing Cars |

## Gate calibration (predicted vs real)
- no gated videos live yet (gate started 8 Dec 2026)

## Next step
For each WIN and LOSE above, and each calibration miss, add one general lesson:
`python3 gate_learn.py add --source performance --area <area> --rule "..." --evidence "<title>, <views> at <age>"`
Then if 3+ new lessons since the gate's last version: `python3 evolve.py` (new gate version, never overwrite).
