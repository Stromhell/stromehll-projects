# What If You Carried a Calf Every Day? (1-minute style test)

Made 8 Dec 2026 for Pushpam as a style test of the "Miko" what-if anime look (reference analysis in `02 Reference Analysis/`). Original story, script and characters (Stormi mascot as the hero).

## How it was made (hybrid)
- 2 key frames: Creative Claw, Nano Banana 2 (24 credits, the whole balance). `03 Frames/`
- 30 s AI animation: Creative Claw MAGI-2, 1080p, the account's one free first video (0 credits). `Renders/ai_clip_magi2_30s_v1.mp4`
- In-house (code, free): flashback silhouette scene, bone x-ray scene, end card, wooden counter boards and chalk overlays. `04 Build Files/overlay.html` rendered with Playwright, cut with ffmpeg (`build.sh`).
- Voice: Pushpam's Chatterbox clone (voice/pushpam.wav), energy 0.5, pace 0.42; lines 3, 6 and 8 re-taken for clarity. Mixed loud (-14 LUFS overall).
- Music: "Heroic Age" by Kevin MacLeod (incompetech.com), CC BY 4.0. MUST be credited in the description if this is uploaded.
- SFX: synthesised in `sfx.py` (bass impacts, whooshes, chalk, ticks, riser), crowd laugh from bigsoundbank.com, plus the AI clip's own ambience.

## Rebuild
`node render_ov.js && bash build.sh && bash mix.sh` in `04 Build Files/` (needs ai clip at ../ai.mp4, music at ../aud/music.mp3; paths are from the scratch build, adjust before reuse).

## Known limits
- In the sunrise and snow shots the AI drew the animal with an udder (a cow, not a bull). Hidden in the opening by a crop; fixing the others needs a new AI render (about 16 credits per second).
- Facts used: newborn beef calf about 80 lb; growth about 2 lb a day; mature bull about 2,000 lb; bone adapts to load (Wolff's law). The story itself is the Milo of Croton legend, not something a person could really do.
- To make a full minute in pure AI animation: roughly 400-500 Creative Claw credits.
