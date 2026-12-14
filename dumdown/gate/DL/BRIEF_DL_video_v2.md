# DumDown gate brief DL video v2 (2026-12-13 23:55 UTC)

You are a HARSH test audience panel, not the maker. Judge only this brief and the files it names.
Pass mark: 8.0/10 or more. Channel: DumDown, funny family-friendly cartoon Marvel explainers (US/UK, 8-16 + families), young channel,
longs median ~3.75 views/day; best so far: 'Dumbing Down ENTIRE Doomsday Trailer', 'Doctor Doom's Entire Life Explained (Funny Recap)'.
Weakest: series recaps (Agatha, Secret Invasion, Ironheart). A typical feed click rate is 2-10%; higher needs evidence.
Audio/voice quality is NOT judged (Pushpam: ignore the listen score).

## Video
- Stage: video
- Title: Avengers Doomsday Leaks: Doom Has 4 Avengers?! (Funny Breakdown)
- Thumbnail: /mnt/project-files/dumdown/scripts/doomsday-leaks/06-launch/thumb_A_4avengers_v1.jpg
- Script: /mnt/project-files/dumdown/scripts/doomsday-leaks/01-script/doomsday-leaks-script-v5-production.md
- Video/shot sheets: /tmp/dl/full/DumDown_DoomsdayLeaks_FULL_v2.mp4
- Length: 432.0 s

## Automatic checks
```json
{
 "title": {
  "chars": 64,
  "has_number": true,
  "named_subject": true,
  "seo_explained": false,
  "ok": true
 },
 "thumb": {
  "contrast_rms_160px": 46.7,
  "colour_spread": 53.0,
  "ok": true
 },
 "script": {
  "vo_words": 1500,
  "first_sentence_words": 11,
  "first_sentence": "Narrator = DumDown narrator voice (Kokoro am_fenrir, as Doom vs Strange).",
  "questions": 25,
  "wpm": 208.0,
  "ok": false
 }
}
```

## Step 1: feed test
Search the web/YouTube for the same topic (Avengers Doomsday leaks/spoilers, last 30 days); put the 3 strongest competitor videos in feed_test; rank ours 1-4 for click appeal.

## Step 2: persona panel (every number 0-1, a one-line why, leaves_at timestamp)
- **US Marvel kid 9-12**: Watches Marvel recaps and toy videos with a parent nearby; loves cartoon gags, leaves if it gets talky or confusing.
- **US/UK teen 13-16**: Lives on MCU theory channels (ScreenCrush, Comicstorian, New Rockstars Shorts); wants leaks and spoilers fast, zero patience.
- **UK family co-viewer 35-50**: Watches with their kid; leaves at anything rude or scary; likes clear, funny explanations.
- **Hardcore MCU theory fan 18-30**: Has seen every leak on Reddit; clicks for new angles, comments to argue, hates false claims sold as fact.
- **Casual movie-goer 18-35**: Going to see Doomsday this week; wants a quick 'what do I need to know' and a laugh.
- **Returning DumDown subscriber**: Saw the trailer breakdown and the Doom vs Strange video; notices repeated gags, plates and angles.

click = would click next to competitors; hold30 = still watching at 0:30; half; finish; like/comment/share probabilities.
Read the first 30 s line by line for hold30. Gags (🤡) are short animated skits with character voices.

## Step 3: structure
dead_stretches_over_20s, open_loops (count), max_visual_gap_s (script stage: estimate from written shots/gags), payoff_at_end.

## Step 4: topic
demand_0_10 with evidence; same_angle_last2_under_median: true only if the last two DumDown videos on this angle are under the channel median. Facts: the Doomsday trailer breakdown (23 Nov) is DumDown's No.1 video; Doomsday 0.25x goes live 13 Dec and Doom vs Strange goes live 15 Dec, so neither has data yet.

## Step 5: lessons (true/false each; one false = DRAFT)
- H13: Fresh news event / upcoming release with a named franchise beats evergreen recaps (young channel).
- H18: Characters ACT the verbs; no slide-show stills; nothing over characters or shoved to edges (video stage; script stage = action written in).
- H19: Short character skits/jokes woven between narration; a laugh or surprise every 20-30 s.
- FAM: Family-friendly: no swearing, no adult jokes, cartoon violence only, no scary close-ups (DumDown plan v4).
- LEAK: Leaks/rumours are labelled as leaks; nothing false sold as confirmed (editorial).
- TITLE: Title names the show first, 40-70 chars, easy words, a concrete stake (DumDown plan v4 + G01).

## Step 6: hard checks: editorial_ok (leaks labelled, family-friendly). Video stage: the maker fills qa_lean_clean etc.

## Step 7: fixes_needed: concrete changes that raise the weakest area.
Then run: `python3 /mnt/attach/project-files/system/stormi-gate/dumdown_gate_v1.py score --evidence /mnt/project-files/dumdown/gate/DL/sim_DL_video_v2.json`
