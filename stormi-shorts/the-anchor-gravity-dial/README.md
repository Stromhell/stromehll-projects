# The Anchor (gravity dial) - Stormi Short in the blocky-3D town style

Made 8 Dec 2026 from Pushpam's reference upload (videoplayback.mp4). Copy of the STYLE only: original story and characters.

- FINAL: Renders/the-anchor_short_v9.mp4 (v8 fixed music missing in first half; v9 rebalanced music/wind + VO room tail). Earlier note: Renders/the-anchor_short_v7.mp4 (1080x1920, 30 fps, 79.7 s). v1-v6 kept. NOTE: v2-v6 audio used the first VO by mistake (debreath.py reads vo.orig.wav if it exists); v7 is the first with the final VO and matching captions. Lesson: move vo.orig.wav aside after every new wt.py run.
- Thumbnail: Thumbnails/the-anchor_short_thumb_v1.jpg. Titles, description, music credits: 05 Production/launch-kit_v1.md.
- Style notes: 02 Reference Analysis/style-breakdown_v1.md.
- Rebuild: copy 04 Build Files to a folder, `npm install three` (and Playwright), put VO timing at production/acts/act1/timing.json (05 Production/audio/timing_v3.json), then `node render.mjs --video --out=out/picture.mp4`; audio via sound/mix_v3.py. film_v5.js = final scene code.
- Versions: v1 first cut; v2 QA fixes (sign shimmer, brighter storm, closer hook, urgent storm VO, Kit kid-voice line, quieter laugh/thunder); v3 storm VO re-voice + SFX ducking; v4 fly-away shot camera no longer behind an awning; v5 ANCHOR label moved off Theo's face, kids framed wider.
