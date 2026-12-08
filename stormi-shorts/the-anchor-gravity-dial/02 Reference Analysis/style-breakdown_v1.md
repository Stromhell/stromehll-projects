# Reference style breakdown (videoplayback.mp4, uploaded 8 Dec 2026)

- File: 720x1280, 60 fps, 2:50, **no audio track** (video-only download). Narration was recovered from the burned-in one-word captions with OCR; pacing ~2.7 words/s.
- Look: Roblox-style blocky 3D characters (box limbs, cylinder-ish heads, painted 2D faces) in a sunny, saturated suburban town (shops with signs, lawns, trees, lamp posts, clear blue sky), soft real-time shadows.
- Story formula: first-person kid narrator; "In this town everybody is born with a <gadget> on their <body part>" world rule -> quick examples of how townsfolk use it -> narrator is the exception -> sibling bond -> threat -> sacrifice/twist -> warm callback line at the end.
- Gimmick on screen: a glowing numbered dial on every character's belt; close-ups of the dial whenever the number changes.
- Editing: a cut every 1-2.5 s, many push-ins and low hero angles, extreme close-ups of dials/faces, impact rings, speed lines, frost/sparkle VFX, white flash on hits.
- Captions: ONE word at a time, white bold sans with dark outline, centred at ~2/3 height, small pop on each word.
- Qwen3-VL partial watch (first 15 s) agreed: "Roblox-style" characters, counters on chests, single-word captions. Qwen run stopped early to free CPU for the voice model.

# Our in-house version (v1)
- Original story "The Anchor": everyone is born with a GRAVITY dial on their chest; narrator Theo is stuck on 10 (too heavy to jump), little brother Kit lives on 2; a storm blows Kit's dial to 0 and he floats away; Theo turns past 10 to 12 and anchors him. Original characters, original premise; only the style is copied.
- Tools (all free / in-house): three.js scene rendered frame by frame in headless Chromium (Playwright), Pushpam's Chatterbox voice clone (Stormi default, louder in mix), faster-whisper word timing, channel SFX library + synthesised wind/rain/thunder/boing, Kevin MacLeod music (CC BY 4.0, credit in description: "Folk Round", "Prelude and Action", "At Rest" by Kevin MacLeod, incompetech.com, licensed under CC BY 4.0).
- Channel: Stormi Explain Everything (YouTube Short, 1080x1920, ~86 s). Stormi logo top-right, end card to the YouTube channel.
