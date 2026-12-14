# Stormi Explain Everything: viral + engagement gate v4 (14 Dec 2026)

**Rule (Pushpam 8 Dec 2026 17:59 UTC):** before any Stormi video goes live it runs a small viral + engagement simulation.
**It is booked or posted only if it scores MORE THAN 8.0 / 10.** 8.0 or less, or any hard fail = **DRAFT**: not booked
(or set back to draft in Zernio) until fixed and re-scored. Applies to new videos from 8 Dec 2026; videos already booked are not redone.
The method keeps evolving from three sources: Pushpam's feedback, our own QA findings and how each live video performs.

Folder: `/mnt/project-files/system/stormi-gate/` (repo `system/stormi-gate/`, Drive `AI/Stormi Explain Everything/00 Channel/Quality Gate/`).

## When it runs
1. **Script gate** (after script, before storyboard): `brief` with title, thumbnail idea and script; personas judge the title, thumb concept and the first 30 s. Must also be > 8 to go to production (saves render time on weak ideas). Hard checks that need a render are skipped here (set them true and note "script stage").
2. **Final gate** (after the full video passes qa_lean + listening, BEFORE sharing it with Pushpam for OK and before booking): the full run below. The score goes on the launch kit page.
3. **Re-score** after any change (new title, thumb, cut, VO). Every run is a new version; nothing is overwritten.

## How to run it
```bash
G=/mnt/project-files/system/stormi-gate
python3 $G/stormi_gate.py brief --id GZ --title "..." --thumb ".../07 Launch/GZ_Thumbnail_v2.jpg" --script ".../01 Script/...md" --duration 583
# -> gates/GZ/SIM-BRIEF_GZ_vN.md + sim_GZ_vN.json
```
Then start a FRESH agent (Opus 5.5, low effort) with only the brief, thumbnail, script and the qa_lean shot sheets, never the
production chat, so it judges like an outsider. It fills `feed_test`, `personas`, `structure`, `topic`, `lessons`, `fixes_needed`.
The video thread fills `hard_checks` from qa_lean.md / qa_listen / voice_qa / loudness, then:
```bash
python3 $G/stormi_gate.py score --evidence $G/gates/GZ/sim_GZ_vN.json   # exit 0 = PASS; writes GATE_GZ_vN.json + GATE-LOG.md
```
Copy `GATE_<ID>_vN.json` into the video's `05 Production/` (repo + Drive). Under the mark: apply `fixes_needed` to the weakest
area, re-render what changed, re-run QA, brief + score again (v N+1).

## The simulation (small, cheap, harsh)
- **Feed test:** 3 real competitor videos on the same topic (YouTube UK search), our title + thumb ranked 1-4 for click appeal.
  Since v4 (G13): note how many big-channel videos already cover the topic; a saturated famous topic (Tesla vs Edison) needs a fact
  or event most viewers have not seen, said in the title, or topic demand is capped at 5.
- **Persona panel (6):** UK casual 18-34, UK history/explainer fan, US teen from Shorts, UK skeptic commenter, business/tech follower,
  returning Stormi subscriber. Each gives probabilities: click, still watching at 0:30, reaches 50%, finishes, like, comment, share,
  plus where they quit and why. Values are capped at realistic ceilings (click 25%, hold30 90%, ...) so optimism can't buy a pass.
- **Structure:** dead stretches over 20 s, open loops, longest gap without a visual change, payoff at the end.
- **Topic demand:** 0-10 with evidence; is this the 3rd same-angle video in a row after two under-median ones?
  Since v3 (10 Dec pull): tech / infrastructure / "system" topics with no named person driving them score at most 5 (G09);
  one protagonist on a physical, high-stakes journey or incident is a plus, ensemble or idea stories a minus (G10); creator-drama is a
  live angle, not a dead one (G11, only G02's 3-in-a-row cap applies); philosophy/self-help is a weak bet (1 sample). Story Shorts must
  explain a real thing with real numbers (G07).
  Since v4 (14 Dec pull): pick long topics from the Shorts' winning topic families, max 2 off-family longs in a row (G12); a
  famous rivalry or story big channels already covered scores at most 5 without a fresh fact (G13); a follow-up to a winner keeps
  the winner's named star as the subject, a side character's angle scores at most 5 (G15).
- **Automatic checks:** title (length <= 70, named subject or number, no "explained" SEO style; exception G08: an "explained"/search
  title is allowed only for ONE specific named, searched event such as a flight number or an assassination, never a whole era or life), thumbnail contrast at 160 px,
  first VO sentence <= 18 words, 135-185 wpm. Pop-culture topics: prefer a surprising-link title ('How X became Y') and end on a
  question viewers want to answer in the comments (G14, comment-rate plus).
- **Channel reality:** each brief prints our current median views and our top/bottom 5 titles from `PERFORMANCE.json`.

## Score (out of 10)
| Area | Pts | Full marks when |
|---|---|---|
| Packaging | 2.0 | panel click avg >= 8%, feed rank 1, title + thumb auto checks pass |
| Hook | 2.0 | hold at 0:30 >= 70%, first line short and concrete |
| Retention | 2.0 | reach-50% >= 40%, finish >= 25%, no dead stretch > 20 s, an open loop every ~90 s, visual change <= 5 s, payoff |
| Engagement | 1.0 | like >= 4%, comment >= 1%, share >= 0.6% |
| Topic | 1.5 | demand 10/10, not a tired angle, a named person drives it (G09/G10) |
| Craft | 1.5 | listen score 10/10 and qa_lean clean with every FEEDBACK lesson checked |
**Pass: total > 8.0.** Predicted tier: >= 9 WIN, > 8 mid, else LOSE (checked later against real views).

## Hard fails (score 0, DRAFT)
qa_lean not clean; listen score under 9 (Pushpam 8 Dec: audio must reach 9/10) or any HIGH listen item left; FEEDBACK-LESSONS not all
checked; editorial not OK (contested claims unlabelled, gore, real likeness); no clean last 5 s on a long video; loudness off
(-14 LUFS +-1, peaks <= -1 dBTP); any active gate lesson not met; fewer than 5 personas filled with a reason.

## How it evolves (the learning loop)
| Source | Where it goes | Tool |
|---|---|---|
| Pushpam's notes on frames/audio | FEEDBACK-LESSONS.json (checked by qa_lean on every render) | `system/qa/qa_learn.py add` (unchanged) |
| Pushpam's notes on story, title, pacing, packaging | GATE-LESSONS.json (checked by every simulation) | `gate_learn.py add --source pushpam` |
| Our QA findings that change how we MAKE videos | GATE-LESSONS.json | `gate_learn.py add --source qa` |
| How live videos perform | PERFORMANCE.json -> report -> GATE-LESSONS.json | `perf_learn.py ingest/report`, then `gate_learn.py add --source performance` |
| Gate said pass but the video flopped | calibration miss in the report -> lesson + tighten that area | report section "Gate calibration" |

**Performance step (twice a week, scheduled, Mon + Thu):** pull YouTube analytics for the Stormi account from Zernio (views, likes,
comments; Zernio has no YouTube retention), save the raw pages to `perf/pulls/`, `perf_learn.py ingest` + `report`. Retention and CTR
come from YouTube Studio through Pushpam's Chrome when available (`perf_learn.py retention <ytId> --avp --avd --ctr --hold30`).
Each WIN, LOSE and calibration miss becomes one general lesson.

**Versioning step:** rules, tools and skills change only through `evolve.py save` (new `-vN`/`_vN` file next to the old one, or for a
live file name: archive the old state first), logged in EVOLUTION-LOG.md. `evolve.py status` says when 3+ new lessons have built up:
then write the next gate version (`evolve.py save` with the CURRENT file name, it bumps to the next number) folding the lessons into the scoring, and the next rulebook version if a
stage changes. Copy every new version to the repo and Drive.

## Seed lessons (8 Dec 2026)
G01-G03 from the first performance pull (19 long videos since 1 Nov; median 28 views): famous subject + concrete stake wins
(Logan Paul $100M: 1,352 views; Silver Mountain: 375) and abstract/"explained" titles lose; don't run the same angle a 3rd time after
two flops (Jack Doherty 82, Linus 8, KSI 14); 6-10 min (GTA 6 at 17:39 got 38). G04-G06 from Gaza + Ethan Klein: denoised clone
reference voice, real seat poses, audio 9/10. Full list: GATE-LESSONS.md.

## What changed in v3 (10 Dec 2026; no v2 file exists, the number was skipped)
Second performance pull (22 long videos judged, median 23 views, 1.7 views/day). New lessons G07-G11 folded in above: G08 refines G01
(search-style titles win for one named event: flydubai 361, WW1 Sarajevo 329; lose for overviews: Rome 5, Hitler early life 28);
G09 tech/system topics without a person flop (Tesla screens 3, US systems 6, Nvidia gamble 8) vs Jensen Huang secret op 243;
G10 single protagonist on a journey/incident (5,000 km quest 191); G11 creator-drama still at/above median (Jack Doherty 8.4/day).
Views only, no retention data yet, so causes are read from titles, topics and lengths; small samples.

## What changed in v4 (14 Dec 2026)
Third performance pull (24 long videos judged, median 17 views, 1.1 views/day, down from 1.7). G12 (13 Dec low-views diagnosis:
off-family longs get almost no YouTube test impressions) plus G13-G15 from this pull folded into topic scoring, the feed test and the
title check: Tesla vs Edison 2 views/17 d despite named people and a fight (saturated topic); Twilight -> James Bond 1.7/day with
4 comments on 33 views (surprising link drives comments); Logan Paul follow-up about George Janko 0.7/day vs the original 59.5/day.
Still views only (no retention from Zernio) and n=1 per lesson; recheck at the next pulls.

## Dry run (8 Dec 2026)
Ethan Klein (already booked, not changed) as a test: raw 5.8/10, panel ranked it 4th of 4 in the feed (title has no concrete stake,
G01), DRAFT also because the final listen score was not in yet. Shows the gate is strict enough to stop a weak title.
