# Handover: Finance 24, "The Japanese Art of Getting Rich on an Ordinary Salary"

**Booked:** YouTube (Finance With Stromi), Tue 29 Dec 2026 16:00 UTC (9:30 PM IST). Zernio post 6b14e1a388826350331ac95a, response in zernio_booked.json. OK'd by Pushpam 6 Dec 04:13 UTC (yes to booking 17, 18, 19, 22, 23, 24).
**Next Finance slot:** 31 Dec 16:00 UTC or later (48 h rule; check check.py).

## Final files
- Full video: Drive AI/Finance with Stromi/24 Japanese Art of Getting Rich/Renders/24-Kakeibo-full_v4.mp4 (id 1QoxirOmhnlqiCTJg6yQxwU8x9HTHk_aT, 14:28, 1080p24 CFR, -14 LUFS, true peak -1.1 dBTP). v1-v3 kept on Drive (v1/v2 had panel-over-face, card-edge line and peak issues).
- Thumbnail: Thumbnails/thumb_v1.jpg (in-house from a K04 frame; ElevenLabs credits low).
- Launch kit: https://claude.ai/artifact/WWppvhqG2JaP4hoGfPCCG9 (05 Production/launch-kit_v1.html)
- Description, tags, pinned comment: 05 Production/description_v1.txt, youtube-tags_v1.json, pinned-comment_v1.txt.
- QA: 05 Production/qa_full_v4.md, qa_lean_v4.md.

## How it was made
- Script 01 Script/shots24.py (54 shots, 12 acts), sources in 24-Kakeibo-sources.md. Spine "The Plug": Pip's sink has no plug; landlady Mabel gives him a red KAKEIBO notebook ("It's not a budget, love. It's a plug."); ending: Pip hands broke Gus the notebook.
- Voice: Kokoro (tts24.py in 03 Audio), voice QA voice_qa_v1.txt. Mix: 03 Audio/mix24_v2.py (= mix24_head + video 21 foley lib + mix24_shots + mix24_tail_v2).
- Engine: video 21 build (build21_v1.tgz) + 04 Build Files/build24_v1.tgz (sets24/acts24/etc.) + build24_v2.tgz (final acts24_body, engine.js with card-edge fix, probe24.js raycast probe).
- SFX/music not in Drive: re-download bigsoundbank.com/UPLOAD/mp3/<id>.mp3 and incompetech.com/music/royalty-free/mp3-royaltyfree/<Track>.mp3 into /home/user/w21/audio/sfx|mus.

## Lessons for the next Finance video
- castCard textures showed a thin vertical line at the card edge (texture bleed); engine.js now clears a 4 px border each frame. Keep that fix.
- Full-screen note panels and phone overlays need a dim layer (dim(0.5-0.6)) and must not sit on faces; check every overlay against character positions.
- Qwen in qa_lean takes ~6 h on CPU for a 14-min video; run qa_lean --no-qwen and read the shot sheets yourself.
- Combine needs a true-peak limiter: loudnorm TP=-2.5 (linear) in the final mux.
- Booking: POST /media/presign {filename, contentType}, PUT the file, POST /posts with mediaItems thumbnail + platformSpecificData firstComment.
