# Stormi long-video performance report 2026-12-10 09:23 UTC

Judged: 22 long videos live >= 72 h. Median views 23; median views/day 1.7.
Winner = views/day >= 1.5x median; loser = <= 0.5x median. Retention from YouTube Studio where entered.

| tier | views | v/day | likes | comments | age d | dur | AVP% | title |
|---|---|---|---|---|---|---|---|---|
| WIN | 1352 | 72.2 | 5 | 7 | 19 | 446s | - | Logan Paul Lost $100M by Refusing to Sell |
| WIN | 375 | 11.2 | 3 | 1 | 34 | 480s | - | He Owned the World's Silver Mountain. He Went Bankrupt 4 Times |
| WIN | 361 | 9.6 | 2 | 1 | 38 | 664s | - | The flydubai FZ1073 hijacking explained: how a co-pilot turned on his  |
| WIN | 82 | 8.4 | 1 | 1 | 10 | 427s | - | 15M Subscribers, 125K Views: Jack Doherty's Collapse |
| WIN | 243 | 8.2 | 3 | 1 | 30 | 755s | - | The Secret Chinese Operation to Target Jensen Huang |
| WIN | 329 | 7.4 | 7 | 2 | 44 | 1015s | - | How did World War 1 start? The assassination in Sarajevo, the July Cri |
| WIN | 191 | 6.2 | 2 | 1 | 31 | 714s | - | He Traveled 5,000 km Across 3 Empires to Find One Man |
| WIN | 18 | 3.1 | 1 | 1 | 6 | 443s | - | KSI's Two Stories Behind the Sidemen Breakup |
| WIN | 100 | 2.8 | 1 | 1 | 36 | 584s | - | The Fall of Muslim Spain: How Muslims Lost Al-Andalus After 781 Years |
| mid | 39 | 2.3 | 5 | 5 | 17 | 1059s | - | How Everyone Betrayed Jason and Lucia in GTA 6 |
| mid | 33 | 2.1 | 4 | 4 | 16 | 406s | - | How a Twilight Punchline Became James Bond |
| mid | 10 | 1.3 | 1 | 1 | 8 | 359s | - | 28M Subscribers, Half the Views: Linus Tech Tips' Collapse |
| mid | 11 | 0.9 | 0 | 0 | 12 | 502s | - | Inside Whatnot: The $20B App Lawyers Call a Casino |
| LOSE | 11 | 0.7 | 1 | 1 | 15 | 554s | - | The Six Kings Who Refused to Fall |
| LOSE | 28 | 0.7 | 2 | 1 | 39 | 826s | - | Adolf Hitler's early life explained, from his birth in 1889 to 1919: c |
| LOSE | 8 | 0.3 | 2 | 0 | 24 | 576s | - | The High-Stakes Gamble Behind Nvidia’s Rise |
| LOSE | 6 | 0.3 | 0 | 0 | 21 | 729s | - | Osho on the Ego Explained: The Tiger Inside You |
| LOSE | 1 | 0.3 | 0 | 0 | 4 | 586s | - | Cut This Cable and 99% of the Internet Reroutes |
| LOSE | 6 | 0.2 | 1 | 1 | 25 | 974s | - | Why America's Biggest Systems Collapsed in 2 Days |
| LOSE | 3 | 0.2 | 1 | 1 | 14 | 528s | - | Why Tesla Screens Are Crashing Cars |
| LOSE | 2 | 0.2 | 0 | 0 | 13 | 920s | - | Why Thomas Edison Tried to Destroy Nikola Tesla |
| LOSE | 5 | 0.1 | 0 | 0 | 45 | 709s | - | The entire history of Rome explained, from the founding in 753 BC to t |

## Gate calibration (predicted vs real)
- no gated videos live yet (gate started 8 Dec 2026)

## Next step
For each WIN and LOSE above, and each calibration miss, add one general lesson:
`python3 gate_learn.py add --source performance --area <area> --rule "..." --evidence "<title>, <views> at <age>"`
Then if 3+ new lessons since the gate's last version: `python3 evolve.py` (new gate version, never overwrite).
