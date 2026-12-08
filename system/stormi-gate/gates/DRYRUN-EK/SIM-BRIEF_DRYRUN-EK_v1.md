# Simulation brief DRYRUN-EK v1 (2026-12-08 18:07 UTC) - Stormi viral + engagement gate

You are a HARSH test audience panel, not the maker. Judge only what is in this brief, the thumbnail, the script and the shot sheets.
Pass mark: MORE than 8.0/10. Channel reality: our long videos get a median of 28 views (2.3/day); a typical YouTube feed click rate is 2-10%. Probabilities above that need evidence.

## Video
- Title: Hila Klein Was Right About Ethan Klein
- Thumbnail: /mnt/project-files/2d-history/ethan-klein/07 Launch/EK_Thumbnail_v2.jpg
- Script: /mnt/project-files/2d-history/ethan-klein/01 Script/ethan-klein-production-script_v1.md
- Length: 416.0 s, format long

## Automatic checks
```json
{
 "title": {
  "chars": 38,
  "has_number": false,
  "named_subject": true,
  "seo_explained": false,
  "ok": true
 },
 "thumb": {
  "contrast_rms_160px": 78.7,
  "colour_spread": 77.8,
  "ok": true
 },
 "script": {
  "vo_words": 634,
  "first_sentence_words": 26,
  "first_sentence": "Working title: **Ethan Klein Wrote the Rules That Ended Him** 7 parts (cold open + 6 acts), 36 shots, 1190 words, about 7:55 at 160 wpm.",
  "questions": 0,
  "wpm": 91.0,
  "ok": false
 }
}
```

## What works on OUR channel (perf_learn baseline)
- TOP: Logan Paul Lost $100M by Refusing to Sell (1352 views)
- TOP: He Owned the World's Silver Mountain. He Went Bankrupt 4 Times (375 views)
- TOP: 15M Subscribers, 125K Views: Jack Doherty's Collapse (82 views)
- TOP: The flydubai FZ1073 hijacking explained: how a co-pilot turned on his own flight at 34,000 feet. (360 views)
- TOP: The Secret Chinese Operation to Target Jensen Huang (243 views)
- BOTTOM: The High-Stakes Gamble Behind Nvidia’s Rise (8 views)
- BOTTOM: Osho on the Ego Explained: The Tiger Inside You (6 views)
- BOTTOM: Why America's Biggest Systems Collapsed in 2 Days (6 views)
- BOTTOM: Why Thomas Edison Tried to Destroy Nikola Tesla (2 views)
- BOTTOM: Why Tesla Screens Are Crashing Cars (2 views)

## Step 1: feed test
Search YouTube (UK) for the same topic; put the 3 strongest competitor videos (title, channel, views) in feed_test.
Rank our thumbnail+title among the 4 for click appeal (1 = best).

## Step 2: persona panel (fill every number 0-1 and a one-line why; leaves_at = timestamp they quit)
- **UK casual 18-34**: Scrolls YouTube home on the sofa after work; clicks big names, money and drama; leaves at the first slow bit.
- **UK history/explainer fan 25-45**: Watches Kings and Generals, Real Life Lore; wants a clear story and a fact they did not know.
- **US teen 14-19**: Came from Shorts; knows creators and games; zero patience, needs a laugh or a shock every 20 s.
- **UK skeptic commenter 30-55**: Checks sources, hates clickbait that does not pay off; comments when something is contested.
- **Business/tech follower 20-40**: Watches Coffeezilla, MagnatesMedia; wants numbers, the money trail and who won.
- **Returning Stormi subscriber**: Has seen our last 5 videos; notices repeats of the same angle or the same visuals.

click = would click in the feed next to the competitors; hold30 = still watching at 0:30; half = reaches 50%; finish = to the end;
like/comment/share = probability of doing it. Read the first 30 s of script line by line for hold30.

## Step 3: structure (from the script + qa_lean shot sheets)
dead_stretches_over_20s (explaining with nothing new on screen or no new question), open_loops (questions the viewer waits for), max_visual_gap_s, payoff_at_end (true/false).

## Step 4: topic demand
demand_0_10 with evidence (competitor views in the last 30 days, Google Trends UK, news). same_angle_last2_under_median from the TOP/BOTTOM list and the last videos.

## Step 5: lessons - mark each true (met) or false (not met); one false = DRAFT
- G01 [packaging, performance]: Title names a person or thing UK viewers already know AND a concrete stake (money, number, count). Abstract or 'explained' SEO titles flop.
- G02 [topic, performance]: Do not run the same angle a 3rd time in a row: check the last 2 videos of the same format; if both are under the channel median, change the angle or the subject.
- G03 [retention, performance]: Long videos stay 6-10 min unless the story truly needs more; anything over 12 min must show why in the simulation (each part earns its minute).
- G04 [craft, qa]: Clone narration must come from the DENOISED reference voice (ChatterboxVC to voice_vc/pushpam_ref_denoised.wav), PESQ about 3 or more, no hiss in pauses; never fix noise later with EQ/room tone.
- G05 [craft, qa]: Every seated character really sits: hips on the seat (rig_v5: seatY = y - 47.6*s), feet on the floor, pose 'sit' kept for the whole shot.
- G06 [craft, pushpam]: Audio must score 9/10 or better on the listen check before sharing (VO + music).

## Step 6: hard checks (copy from qa_lean.md / qa_listen / voice_qa)
qa_lean_clean, listen_score (0-10, must be 9+ per Pushpam 8 Dec), listen_no_high, feedback_lessons_checked (every FEEDBACK-LESSONS item looked at),
editorial_ok (contested claims labelled, no gore, real people as cartoons), end_screen_clean_5s, loudness_ok (-14 LUFS +-1, peaks <= -1 dBTP).

## Step 7: fixes_needed
List the concrete changes that would raise the weakest area. Then run:
`python3 /mnt/project-files/system/stormi-gate/stormi_gate.py score --evidence /mnt/attach/project-files/system/stormi-gate/gates/DRYRUN-EK/sim_DRYRUN-EK_v1.json`
