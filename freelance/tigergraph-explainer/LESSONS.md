# TigerGraph explainer videos: lessons for every script

Written 30 Nov 2026 from the 16 review rounds on Script 5 (v1 to v16, final approved as "100% good job").
Read this before animating any TigerGraph script. Sources: script5/production/NOTE_v2..v15.md, script5/feedback/*.docx,
and Pushpam's notes in the Script 5 thread.

## 1. Picture

1. **Clean first frame.** Frame 1 of the file must show only the opening state. Nothing from a later moment may ghost in
   (the renderer paints ahead and back before capture; check frame 1 of the final mp4 by eye).
2. **Network / graph background from scene 1.** A faint neural-network or graph pattern sits behind the content in every
   scene, including the first. It draws on, then only breathes. Keep the middle of the frame clear.
3. **Background lines always BEHIND cards.** No graph line, connector or background link may cross over a card, label or
   tile. Put line layers first in the DOM (below cards) and make cards opaque enough that lines do not read through them.
4. **Dark, readable cards.** On dark scenes cards are dark navy with light text from their first frame. A card must never
   flash white and then turn dark. Carried/cloned cards need the dark style set on the clone itself.
5. **Lines are centred and touch what they join.** A link between two cards sits on the cards' centre line and reaches both
   edges. Measure, do not eyeball.
6. **Nothing frozen.** Every element that is on screen keeps a little motion: a magnifier keeps scanning in a loop, pulses
   keep travelling along edges, the camera breathes. An object must not fly in and then park dead still. Entries join their
   idle loop without a stop.
7. **One continuous film, not scene by scene.** Build the whole video as one page and one timeline. Scenes are stations in
   one space; the camera travels between them. No hard cuts, no whole-frame cross-dissolves, no jump cuts.
8. **No sideways slides, no fly-through that fills the frame with one colour** (it reads as a cut). Preferred hand-offs:
   iris opening from a point, pull back, crane up/down, or staying on the same object while it changes.
9. **Less zoom.** Camera moves are small. Only a gentle breath inside a scene.
10. **No needless morphs.** Do not morph one infographic into another just for the sake of it. Each set of cards arrives
    once, as itself. A carried object must leave from a fixed pose and travel straight (no crossing, no jumping).
11. **Brightness must not jump** between scenes of the same theme (one persistent ground per theme, never swapped).
12. **Text**: highlighted names use the same orange as the evidence they refer to; labels on light ground are navy
    (#0a2647) and large enough; steps already shown stay at full opacity; numbers sit on a solid disc so they never merge
    with the ground.
13. **Pauses are short.** Rests between voice-over lines of about 0.4 to 1.3 s. The client found long pauses in the first
    30 s boring. Graphics arrive on the spoken word, not later ("make it come when the card is there and connected").
14. **No orange containers.** Glowing containers are white or blue; orange is an accent only (alerts, highlights).
15. **Clean end.** End card holds clean; nothing moves in the last seconds except a soft glow.

## 2. Sound

1. **Every sound effect is checked against the picture.** Each cue is placed from the animation's own timeline (scene time
   = film time; there is NO offset to add). Verify two or three cues against frames after every mix.
2. **No stray whoosh at the very end.** The last scene has no exit sound.
3. **Each effect must fit what it is on.** Tech / interface palette: data blips, UI ticks, scanner sweeps, soft confirm
   tones, low thumps. No game-like FM zaps, chimes or beeps.
4. **A sound lands when things connect**: when a line reaches a tile, when a card lights up, when a pill arrives.
5. **Alert sounds are low.** When the voice says an alert word, a quiet alert pip plays; never loud.
6. **Music**: the clean tech bed (script5/production/audio/music_v2.py) was approved ("music is good"). Reuse it.
7. Mix target about -14 LUFS, true peak under -2 dBTP, voice clearly on top (music ducks under the voice).

## 3. Voice

- Kokoro `af_heart` (sample C, approved 26 Nov), speed about 0.85. No ElevenLabs.
- Check every clip with Whisper for wrong words; fix names and numbers with phonetic spellings.

## 4. Build and delivery

1. Build scenes in layers (ground, network, each station, carry layer, text) so an After Effects hand-off stays possible.
2. Render in resumable 12 s chunks with 4x sub-frame motion blur (the container can restart mid-render).
3. Never overwrite: every change is a new version (v2, v3 ...), old ones stay on Drive and in the repo.
4. Save to Drive `AI/Freelance/TigerGraph Explainer/Script N/Production` and to the repo as you go.
5. QA before hand-over: decode check, hard-cut scan, frame 1, every hand-off strip read by eye, loudness.
6. Reply "vN ready" with the Drive link for each version. State plainly that audio was measured, not listened to.
7. Brand: TigerGraph brand guide only (navy #0a2647, TG Blue #43a4dc, orange #ec6408, Urbane font). No channel rules.

## 5. Technical traps met on Script 5

- CSS `filter: blur` on a very large scaled element can drop a whole frame to black.
- The first screenshot after a big seek can miss tiles: paint warm-up frames first.
- `display:block` set on a flex chip un-centres its text.
- GSAP cannot tween border-radius from px to %.
- A plate with z-index can cover the stage unless `#BG` has `isolation:isolate`.
- Full-frame ProRes 4444 of thin network lines is huge: ship it as a luma matte.

## 6. Added from Script 3 (30 Nov 2026)

- **GSAP negative position trap.** A tween added to a scene timeline at a negative position (the old camera drift at -1 in
  lib.js `world()`) makes GSAP shift every child of that scene 1 s later when the timeline is first measured. Picture then
  runs 1 s behind the voice. Start such tweens at 0. This was the real cause of Script 5's "+1 s" confusion.
- **Word-time lookups match by prefix.** `at('your')` also matches "you're". Pick a word that is unique in the line, and
  probe the result against the picture.
- **Dim the content, not the card.** A dimmed card stays opaque and only its text and icon fade, so no line shows through.
- **A tilted 3D panel cuts through flat cards near it.** Put the tilt on an inner layer with `transform-style: flat`.
- **Iris hand-off:** fade the old station's foreground during the iris, or it shows through the new station.
- **Ground change inside a station** (light to dark and back) uses `groundTo()`; set `SC.cover = true` when the station
  ends on the changed ground, or the old ground flashes during the hand-off.
- **Still previews need the same warm-up seeks as the full render**, or frame 0 shows later content.
- Several voice-over beats can share one station (Script 3: 19 beats, 13 stations). Fewer hand-offs, calmer film.

## 7. Added from the Script 3 v1 review (Pushpam, 30 Nov 2026)

- **The camera works all the time.** He does not want a wide, still frame while cards appear. Push in on each new card as it arrives,
  follow the connecting line to the next card, then pull back slowly to the whole layout (reference: his Pinterest clips, saved in
  script3/feedback). Very slow and smooth. Use `camPath` in script3 anim_v2/lib3.js.
- **Impact gets a camera shake** (a card dropping in, an action hitting the guardrail).
- **Slow voice.** Kokoro af_heart at about 0.84. Slow props too (the magnifier at half the v1 speed).
- **A lone card sits in the middle of the frame** and only moves over when a second element needs the room. Paired elements share one
  centre line.
- **Labels are big and bold** (the thin mono "VECTOR SEARCH" label was too weak).
- **Comparison pairs enter from their own side** (left item from the left, right item from the right).
- **Sound effects: nothing pitched or musical.** Two-note chirps, rising three-note confirms and sparkly grains read as a game. Use dry
  clicks, relay ticks, air sweeps, sub thumps, one flat beep (audio/sfx_v7.py).
- A fast pan shows the 4 sub-frame motion blur as ghost copies: keep pans under about 800 px per second on screen.
- Scenes are inlined into pages/film.html: run gen_film.py after every scene edit. Never put a `//` comment in the middle of a scene line.

## 8. Script 3 v2 review (Pushpam, 30 Nov 2026) -> v3

1. **The camera never parks.** After every arrival it keeps a slow drift or slight push until the next move; a hold of even 1-2 s read as "camera suddenly stops". `camPath` (anim_v3/lib3.js) now adds a slow breathing zoom under everything, and holds are written as two slightly different keys.
2. **Easy-ease on every camera move.** `camPath` is now ONE smooth monotone curve through all keys: it eases in and out of each stop and glides through the keys in between. Do not go back to one tween per pair of keys (stop-start at every key = jitter).
3. **No detours.** Camera went to the 01:44 tag and then pulled back = "jittery". Go straight to the pull back and let the element sell itself (drop + bounce + shake).
4. **Slow first move of a step.** 2.5-3 s to push in on the first card, lower zoom (about 1.5) while following branches so pans are short.
5. **New step: show the title first.** Open each step on the full slate so the step title reads, then push in slowly.
6. **Pace cards to the camera.** A card that pops in .5 s while the camera needs 1.2 s to reach it is done before it is in frame. Card duration about equals the camera travel (1.2-1.3 s, power2.out), and bring the camera early enough that a side entry happens in frame.
7. **No hard cuts, ever.** The 0:36 jump was a STALE CHUNK: a scene's camera keys changed and only the later 12 s chunk was re-rendered. After any scene edit re-render EVERY chunk that station touches (or all of them). Check each 12 s boundary frame by frame before delivery.
8. **Cursor on the button.** Check a still at the click frame; the camera zoom moves things, so do not trust the numbers.
9. **3D tilt on close shots** (Pushpam, refs): pushed-in camera also rotates in Y/X about its focus point (about 12 deg Y, 7 deg X at full zoom), level on the full slate. Built into `camPath`; keep it subtle so text stays readable, and not on every scene (wide and end-slate shots stay flat).

10. Captions go in the empty part of the frame (v3 review, 1 Dec 2026). "The path is the explanation" was centred under the graph; Pushpam wanted it bottom left, left aligned, where the space was. Do not centre a caption by default when the layout leaves a clear empty side.

11. Client content review of Script 3 v4 (10 Dec 2026): (a) when a later scene recalls an earlier diagram, show it with the same labels and key facts, not an abstract dot version; (b) a result ("Rollback approved") appears only after the action that causes it; (c) check every edge label for domain meaning with the script, and keep labels identical in every diagram of the same graph; (d) anything a card cites (a policy id) must be visible in the diagram and highlighted when cited.

12. Labels never sit on a line (Pushpam, v5 review 12 Dec 2026): "12 premium accounts" overlapped the orange edge running into its dot. Put a node label on the side no edge comes from (below or beside the dot), and check every label against every edge on the stills.

13. Kokoro says "A M" as "uh em" (phoneme ɐ ˈɛm) (Pushpam, 15 Dec 2026). Check every abbreviation in the phonemes before voicing (`k.tokenizer.phonemize(text, "en-us")`). For AM/PM write "A.M." or feed phonemes with ˈeɪ ˈɛm. To fix one word without moving the picture, re-voice the line and nudge Kokoro speed so the clip keeps its old length.
