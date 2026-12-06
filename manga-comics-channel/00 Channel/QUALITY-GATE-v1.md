# Stormi Knows Anime QUALITY GATE v1 (Pushpam 6 Dec 2026 21:12 UTC)
Every script and every video (long + Short) is scored HARSHLY out of 100 before it is posted.
**85 or more = post. Under 85 = DRAFT (unscheduled / not booked) until fixed and re-scored.**
Score file: `<video>/06 Launch/GATE_<ID>_vN.json` (+ one line in 00 Channel/GATE-LOG.md). Never edit an old score: re-score as vN+1.

## Hard fails (score = 0, draft, no matter the rest)
- Any factual error about the chapter/series (names, who did what, chapter numbers) checked against the real pages.
- qa_auto FAIL that is not a known style-inherent flag (page cut leak on paper bg), decode errors, VFR, peaks > -1 dBTP.
- Missing logo / end card (Shorts), title > 100 chars, wrong language.

## Points
| # | Area | Max | Full marks only if |
|---|---|---|---|
| 1 | Fact check | 15 | every claim matches pages/official source; theories clearly labelled as theory |
| 2 | Trend & timing | 15 | topic in top demand now (competitor views, VIZ/WEBTOON/AnimeTrending charts) AND we post within 24 h of release (chapter) or while trend is rising |
| 3 | Hook (first 3 s / 15 s) | 15 | shock line in 1st second, subject face/key image in 3 s, open loop by 15 s; Shorts: understandable with zero context |
| 4 | Retention structure | 15 | 2-4 s visual changes, open loops every ~60 s, no dead/explaining stretch > 20 s, payoff at end, length fits format (chapter 10-20 min, Short 20-45 s) |
| 5 | Packaging | 15 | title "SERIE NNNN | HOOK" <= 100 chars, thumb 1-2 big faces + 1 short line readable at 160 px, desc + chapters + tags |
| 6 | Technical QA | 15 | qa_auto pass, 1 fps sheet read, loudness -14 LUFS +-1, logo, end screen |
| 7 | Value vs competitors | 10 | something the top Spanish channels (RayXaX, DonTmaui, Tigre de Bengala) don't give: theory, detail, humour, speed |

Harsh scoring guide: start each area at 60% and earn the rest with evidence; synthetic narrator costs -2 in Retention; late to trend (> 48 h after competitors' main videos) caps Trend at 11.
Tools: qa_auto.py / qa_lean.py, yt-retention (Studio CSV when available), yt-package, competitor search (YouTube results MX), trend sources (VIZ, WEBTOON, Manga Million, AnimeTrending).
