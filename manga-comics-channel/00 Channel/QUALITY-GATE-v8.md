# Stormi Knows Anime QUALITY GATE v8 (v7 11 Dec: background music not too loud + no repeated frames, Pushpam 11 Dec 15:21-15:22 UTC; v6 11 Dec: long-video viral bar lowered to >= 7/10, Pushpam's decision card 11 Dec 06:32 UTC; v5 10 Dec: Shorts must drive to the full video and score >8/10 too, Pushpam 10 Dec 18:44 UTC; v4 10 Dec: + VIRALITY & ENGAGEMENT >8/10 for script AND video, Pushpam 10 Dec 18:42 UTC; v3 8 Dec: AI-voice flag scored, not blocking; Pushpam 6 Dec 2026 21:12 UTC; v2 8 Dec 2026: + LISTEN check, Pushpam 7 Dec 21:22 UTC)
Every script and every video (long + Short) is scored HARSHLY out of 100 before it is posted.
**85 or more = post. Under 85 = DRAFT (unscheduled / not booked) until fixed and re-scored.**
Score file: `<video>/06 Launch/GATE_<ID>_vN.json` (+ one line in 00 Channel/GATE-LOG.md). Never edit an old score: re-score as vN+1.

## Hard fails (score = 0, draft, no matter the rest)
- Any factual error about the chapter/series (names, who did what, chapter numbers) checked against the real pages.
- qa_auto FAIL that is not a known style-inherent flag (page cut leak on paper bg), decode errors, VFR, peaks > -1 dBTP.
- Missing logo / end card (Shorts), title > 100 chars, wrong language.
- LISTEN check (qa_lean v4 step 4 / qa_listen.py) not run, AUDIO TOKENS = 0, or any HIGH listening item left unfixed (EXCEPT the channel-wide "synthetic/AI voice" flag on the Kokoro narrator: -2 in Retention, not a block; Pushpam 8 Dec 12:14 UTC).

## Points
| # | Area | Max | Full marks only if |
|---|---|---|---|
| 1 | Fact check | 15 | every claim matches pages/official source; theories clearly labelled as theory |
| 2 | Trend & timing | 15 | topic in top demand now (competitor views, VIZ/WEBTOON/AnimeTrending charts) AND we post within 24 h of release (chapter) or while trend is rising |
| 3 | Hook (first 3 s / 15 s) | 15 | shock line in 1st second, subject face/key image in 3 s, open loop by 15 s; Shorts: understandable with zero context |
| 4 | Retention structure | 15 | 2-4 s visual changes, open loops every ~60 s, no dead/explaining stretch > 20 s, payoff at end, length fits format (chapter 10-20 min, Short 20-45 s) |
| 5 | Packaging | 15 | title "SERIE NNNN | HOOK" <= 100 chars, thumb 1-2 big faces + 1 short line readable at 160 px, desc + chapters + tags |
| 6 | Technical QA | 15 | qa_auto pass, 1 fps sheet read, loudness -14 LUFS +-1, logo, end screen, LISTEN clean (no HIGH/MEDIUM left; listen score >= 8/10 for full marks, each MEDIUM left -2) |
| 7 | Value vs competitors | 10 | something the top Spanish channels (RayXaX, DonTmaui, Tigre de Bengala) don't give: theory, detail, humour, speed |

Harsh scoring guide: start each area at 60% and earn the rest with evidence; synthetic narrator costs -2 in Retention; late to trend (> 48 h after competitors' main videos) caps Trend at 11.
Tools: qa_auto.py / qa_lean.py, yt-retention (Studio CSV when available), yt-package, competitor search (YouTube results MX), trend sources (VIZ, WEBTOON, Manga Million, AnimeTrending).

## LISTEN step (v2, checklist A0.2)
`python3 /mnt/project-files/system/qa/qa_lean.py FILE --kind full|reel --script SCRIPT --out QA_DIR`
Read "## Listening" in qa_lean.md: AUDIO TOKENS must be > 0. Confirm each HIGH/MEDIUM against voice_qa/qa_auto, fix, re-run until no HIGH remains. Record listen score + items in GATE_<ID>_vN.json ("listen": {...}). Spanish VO: also flag mispronounced names (Kokoro em_santa).

## VIRALITY & ENGAGEMENT check (v4, Pushpam 10 Dec 2026 18:42 UTC: "video and script should score more than 8 out of 10 in virality and engagement to get posted")
Applies to every anime LONG video, on top of the 85/100 gate. Run twice: on the SCRIPT before render, and on the finished VIDEO (watch at 1 fps + listen transcript). LONG videos: each must score AT LEAST 7.0/10 (Pushpam 11 Dec 06:32 UTC; was > 8.0) together with >= 85/100. Shorts keep > 8.0/10 (v5 section). Below that = rewrite / re-edit, or DRAFT.
Simulation: score as a panel of 5 viewers from the target audience (LatAm Spanish anime fans: 1 casual 16-yo who found it in Shorts, 1 hardcore manga reader, 1 theory lover, 1 viewer of RayXaX/DonTmaui, 1 lapsed anime fan). Each rates 0-10, harshly, with one line of reason:
| Factor | Weight | What earns it |
|---|---|---|
| Click (title + thumb) | 20% | would click over the competitor video on the same topic |
| Hook 0-30 s | 20% | stays past 30 s; shock/payoff promise in 1st 5 s |
| Retention | 20% | no dead stretch > 20 s; open loop every ~60 s; watches to the end |
| Engagement | 20% | wants to comment (direct question, debatable take, prediction), like, subscribe |
| Shareability | 20% | sends it to a friend / reposts a moment (meme line, reveal, strong theory) |
Score = average of the 5 viewers' weighted scores. Record in GATE_<ID>_vN.json under "viral": {"script": x, "video": y, "panel": [...], "fixes": [...]}. Tools: yt-viral, yt-package, yt-retention skills; competitor top videos on the same topic as the bar.

## SHORTS around each long video (v5, Pushpam 10 Dec 2026 18:44 UTC: "shorts surrounding them should also be like that, it take the audience to the main video to watch full, and they should also score 8 out of 10")
Every Short is cut from (or made for) a long video and exists to send viewers to that full video:
- Open loop: the Short stops at a question or half-revealed answer that the long video pays off (never the full payoff in the Short).
- Spoken CTA over the end card: "Mira el video completo en el canal" (not just "suscríbete"); end card "MIRA EL VIDEO COMPLETO".
- Related video (YouTube "related video" on the Short) = that long; description line 1 + pinned first comment = the long's link.
- Post the Shorts in the 1-3 days after the long goes live (not before it exists).
Virality & engagement simulation for every Short: same 5-viewer panel, factors Hook 0-1 s (25%), Retention to the end (25%), Click-through to the full video (25%), Engagement (comment/like/sub) (15%), Shareability (10%). Must score MORE THAN 8.0/10, else DRAFT. Record in GATE json "viral".

## MUSIC LEVEL (v7, Pushpam 11 Dec 2026 15:21 UTC: "check bg music is not too loud in all the anime videos")
Every anime long and Short: music bed sits at least 18 dB under the voice while speech plays (mix music at about -30 LUFS short-term vs voice around -14), ducks further under dialogue lines, and may only rise in gaps with no speech. Check: render a music-only stem and a voice-only stem and compare loudness (ffmpeg ebur128), AND the listen check must not flag "music too loud / competes with voice" (any such item = fix before posting; HIGH = hard fail). Record "music_gap_db" in GATE json.

## NO REPEATED FRAMES (v7, Pushpam 11 Dec 2026 15:22 UTC: "same frame is not getting repeated again and again, create new")
No image/panel/art shot may appear more than once in a long video (Shorts: once), except a deliberate callback of max 2 s. Each visual beat gets a new frame (new panel, new crop/angle, new own art). Check: perceptual-hash every shot (1 fps sheet) and list duplicates; any repeat beyond the allowed callback = fix before posting. Record "repeat_frames": 0 in GATE json.

## v8 (11 Dec 2026): gate files must be joinable to views (lessons-hub U03)
- Every new GATE_<ID>_vN.json (long or Short) must carry top-level keys: `id`, `title` (exact YouTube title), `youtube_id` (null until live), `zernio_post_id`, `total` (/100), `viral` (/10), `result` (POST / DRAFT / POSTED AS TEST).
- After booking and again after going live, run `python3 "manga-comics-channel/00 Channel/Tools/gate_link_v1.py"` (needs /tmp/ska/z.py Zernio helper). It writes GATE_<ID>_link_vN.json next to each gate with title + youtube_id; never overwrites. New videos: add a line to its LONGS table (new tool version if you change logic).
