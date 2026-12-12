# Simulation brief MT6 v1 (2026-12-11 22:24 UTC) - Stormi viral + engagement gate

You are a HARSH test audience panel, not the maker. Judge only what is in this brief, the thumbnail, the script and the shot sheets.
Pass mark: MORE than 8.0/10. Channel reality: our long videos get a median of 18 views (1.2/day); a typical YouTube feed click rate is 2-10%. Probabilities above that need evidence.

## Video
- Title: My £1,200 Phone Sank 11 km. I Went After It 😳
- Thumbnail: PLANNED: tiny yellow sub in black trench, glowing phone on seabed, squashed foam cup, text 11 KM
- Script: /tmp/mt/script_v2.txt
- Length: 60.0 s, format short

## Automatic checks
```json
{
 "title": {
  "chars": 45,
  "has_number": true,
  "named_subject": true,
  "seo_explained": false,
  "ok": true
 },
 "thumb": {
  "error": "[Errno 2] No such file or directory: 'PLANNED: tiny yellow sub in black trench, glowing phone on seabed, squashed foam cup, text 11 KM'",
  "ok": false
 },
 "script": {
  "vo_words": 165,
  "first_sentence_words": 13,
  "first_sentence": "My twelve hundred pound phone just sank into the deepest hole on Earth.",
  "questions": 2,
  "wpm": 165.0,
  "ok": true
 }
}
```

## What works on OUR channel (perf_learn baseline)
- TOP: Logan Paul Lost $100M by Refusing to Sell (1352 views)
- TOP: He Owned the World's Silver Mountain. He Went Bankrupt 4 Times (375 views)
- TOP: The flydubai FZ1073 hijacking explained: how a co-pilot turned on his own flight at 34,000 feet. (361 views)
- TOP: The Secret Chinese Operation to Target Jensen Huang (243 views)
- TOP: 15M Subscribers, 125K Views: Jack Doherty's Collapse (82 views)
- BOTTOM: Why America's Biggest Systems Collapsed in 2 Days (6 views)
- BOTTOM: Why Tesla Screens Are Crashing Cars (3 views)
- BOTTOM: Cut This Cable and 99% of the Internet Reroutes (1 views)
- BOTTOM: Why Thomas Edison Tried to Destroy Nikola Tesla (2 views)
- BOTTOM: The entire history of Rome explained, from the founding in 753 BC to the fall of Constantinople in 1453. (5 views)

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
- G07 [topic, qa]: Story Shorts on Stormi must explain a real thing with real numbers (money, science, history) inside the story; a pure kids' fable scores ~7 because the explainer/UK/business personas swipe.
- G08 [packaging, performance]: Search-style 'explained' titles work only for ONE specific, named, searched event (a flight number, an assassination, a named fall); whole-era or whole-life overviews ('entire history of Rome', 'early life 1889-1919') flop. Refines G01.
- G09 [topic, performance]: Tech, infrastructure and 'system' explainers need a named person plus a secret, fight or money stake; a mechanism-only topic ('why X crashes', 'cut this cable', 'systems collapsed') flops. Score topic pull low unless a known person drives the story.
- G10 [retention, performance]: Stories with one protagonist in a physical, high-stakes journey or incident (hijack, 5,000 km quest) beat ensemble or idea stories; in the brief, name the one person the viewer follows from minute 1.
- G11 [topic, performance]: Creator-drama is not dead: the collapse series sits at or above median (Jack Doherty 8.4/day, KSI 3.1/day, Linus 1.3/day vs median 1.7). Keep G02's cap on 3 in a row, but do not mark the angle as a loser; philosophy/self-help (Osho) is the weaker bet (1 sample).

## Step 6: hard checks (copy from qa_lean.md / qa_listen / voice_qa)
qa_lean_clean, listen_score (0-10, must be 9+ per Pushpam 8 Dec), listen_no_high, feedback_lessons_checked (every FEEDBACK-LESSONS item looked at),
editorial_ok (contested claims labelled, no gore, real people as cartoons), end_screen_clean_5s, loudness_ok (-14 LUFS +-1, peaks <= -1 dBTP).

## Step 7: fixes_needed
List the concrete changes that would raise the weakest area. Then run:
`python3 /mnt/project-files/system/stormi-gate/stormi_gate.py score --evidence /mnt/project-files/system/stormi-gate/gates/MT6/sim_MT6_v1.json`
