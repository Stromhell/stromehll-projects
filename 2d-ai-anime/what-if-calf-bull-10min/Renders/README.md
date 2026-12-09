# What If You Carried a Calf Every Day Until It Became a Bull? (10 min)

Final renders (too large for GitHub, full files are on Drive):
Drive: AI/Stormi Explain Everything/What If Calf Bull 10 min (AI anime)/Renders
- what-if-calf-bull-10min_16x9_v5.mp4 (1920x1080, 9:57, 352 MB) (v3, v4 kept beside it)
- what-if-calf-bull-10min_9x16_v5.mp4 (1080x1920, 9:57, 231 MB)

## How it was made
- Script v2 (01 Script). Voice: Pushpam's Chatterbox clone, per sentence, mixed loud (-14 LUFS).
- Picture: 93 anime key-art paintings made free in the Gemini web app (03 Frames/gemini key art), animated in-house
  (04 Build Files/engine/art.js: camera moves, rain, snow, dust, shake, flashes), plus in-house x-ray and chalk inserts.
- v3 fix: 10 voice clips had a doubled phrase or stray sound (found by the listening QA, confirmed by transcript); trimmed, re-mixed.

## Credits
- Music: Kevin MacLeod (incompetech.com), licensed under Creative Commons Attribution 4.0
  (Prelude and Action, Master of the Feast, Anguish, At Rest, Thatched Villagers, Long Road Ahead, Sad Trio, Folk Round and others listed in audbuild.py).
- Ambience: bigsoundbank.com. Sound effects: synthesised in-house (sfxlib.py).
- v4: softer grid on the x-ray inserts. v5: wind bed lifted under the "Silence" beat (mix_v4.wav).
- QA v5: 16:9 machine checks pass; 9:16 flags only the moving scanner line on three x-ray inserts (by design). Listening: no high-severity notes.
