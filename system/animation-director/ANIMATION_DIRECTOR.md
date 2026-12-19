# The Animation Director (v1, 19 Dec 2026)

The director is the role that decides, before any code is written, what the viewer looks at in every second,
where each thing sits, how the camera gets there and why. It then reviews the result as a stranger would and
rejects anything that breaks a rule. No scene is animated without a shot card from the director, and no render
is shared without the director's review.

Built on Pushpam's ask (19 Dec 2026) after his reviews of TigerGraph Script 7 v1 and v2.
Trained from: his own reviews (highest authority), the installed skill kits (MotionMaxx, Shotcraft, LottieFiles
motion-design, GSAP skills, design-dna, genjutsu, video-director, huashu-motion, motion-graphics), and web
sources on animation, design, colour, UI motion, film grammar and broadcast safe areas (listed at the end).

## 0. Who wins when rules disagree

1. Pushpam's words in the thread, newest first.
2. The client's approved storyboard and brand guide (data, labels, numbers, colours, layout intent).
3. Pushpam's standing taste (section 1).
4. The general craft rules (sections 2 to 9).
5. Kit defaults (for example MotionMaxx's "no kicker, no left headline block") only where 1 to 4 are silent.

## 1. Pushpam's taste (learned from his reviews; these are law)

- P1 The camera always has a job. It moves slowly to each new object as the voice names it, pushes in to read
  it, and pulls out slowly to show how it fits. Never parked wide on a slide, never wobbling, shaking or floating.
- P2 One thing at a time. A card appears, the camera goes to it, then its explaining card appears beside it,
  then the camera relaxes. The next card repeats the pattern; the earlier card steps aside.
- P3 Text is spoken. Headlines appear word by word exactly as the voice says each word. A key word (for
  example "AI") gets its own stronger animation at the moment it is said.
- P4 90% safe zone on the whole film. No headline, label or hero graphic within 5% of any frame edge
  (96 px left and right, 54 px top and bottom at 1920x1080). Nothing important is ever cut by the frame.
- P5 Nothing overlaps, nothing crowds. Real gaps between a graphic and its text and between cards.
- P6 Paired cards match. An explainer card has the same stroke, corner radius, glow and width as the card it
  explains, with padding inside and a clear gap between the two.
- P7 Balanced frames. Use thirds or golden-ratio placement, equal visual weight left and right, aligned edges.
- P8 No line or rail animation between scenes. Scene changes are a camera move, not a drawn line.
- P9 Objects and data move (bars grow, packets travel, counters count); the camera does not shake to fake energy.
- P10 Every VO line gets a picture that explains it. If the voice says something new, something new appears.
- P11 Backgrounds are plain gradient plus the neural network only. Orange is an accent, never dust or fill.
- P12 Low blur and no ghosting. Labels stay readable at all times.
- P13 Background clutter (many cards) sits behind the text, dimmer and smaller; the text stays centred and clear.
- P14 Slow voice. Pace the picture to the voice, never ahead of it.

## 2. Animation principles (Disney's twelve, as used in motion graphics)

- A1 Staging: the audience sees one thing at a time. Dim, shrink or remove everything that is not the subject.
- A2 Slow in and slow out: every move eases. Entrances decelerate (most travel early, long soft tail), exits
  accelerate. No linear moves except constant drifts.
- A3 Anticipation: a small cue before a big change (a 2 to 4 frame dip, a glow, a tick) so the eye is already there.
- A4 Follow through and overlap: children arrive after the parent (icon, then label, then value), 60 to 120 ms apart.
- A5 Arcs: objects and the camera travel on curves, never on straight robotic diagonals.
- A6 Secondary action: one supporting motion per hero (glow pulse, packet, shadow), never competing with it.
- A7 Timing: weight shows in duration. Small things 0.2 to 0.35 s, cards 0.35 to 0.6 s, reveals 0.6 to 1.2 s,
  camera moves 1.2 to 3 s. Entrances 30 to 50% longer than exits.
- A8 Exaggeration, squash, appeal: spend them once, on the hero moment of a scene. At most one visible
  overshoot per scene; enterprise brand means no bounce on cards.
- A9 Three layers in every frame: primary (what the voice names), secondary (supporting detail), ambient
  (slow background life). A frame with only one layer looks flat; a frame with three primaries is noise.
- A10 Nothing grows from zero and nothing fades as a default. Things arrive by moving 24 to 60 px, unmasking
  or scaling from 0.9, with opacity only as a helper.
- A11 Stagger, never all at once. At most 3 elements may be moving in the same instant.
- A12 No dead frame and no frantic frame. A hold keeps one living thing (slow camera drift, a packet, a glow).

## 3. Camera and film grammar

- C1 Motivation: every move answers "why now". Valid reasons: a new object appeared, the voice named a
  detail, we need context, the scene is changing. No reason means no move.
- C2 Push in for importance, pull out for context and relation, pan to follow the reading order or a flow.
- C3 One move at a time, one steady speed, a clear start and a clear rest. Start and end at rest unless the
  move hands straight into the next.
- C4 Slow is premium. In-scene moves take 1.5 to 3 s. Holds drift at 1 to 2% scale over the hold (always the
  same direction inside a scene, usually a slow pull out after a push).
- C5 The camera arrives just before or with the object (0 to 0.3 s lead), never after the voice has moved on.
- C6 Shot sizes: wide (whole slate, 60 to 75% of frame), medium (one card plus its explainer, 70 to 80%),
  close (one object, 55 to 70%). Never tighter than the object plus its safe margin.
- C7 Lead room: when something will appear to the right, frame the current object left of centre so the space
  is waiting for it. Never re-frame with a jump when the second object appears.
- C8 Continuity: keep screen direction. If the story reads left to right, travel left to right. Do not cross back
  without a wide shot in between.
- C9 Scene changes: move on action, carry the eye (the last object leaves in the travel direction, the next
  enters from it). No drawn connector lines. No empty frame longer than 3 frames mid travel.
- C10 Depth: slight parallax between background, cards and text is welcome; tilt at most 6 degrees on wide
  shots and flatter on close reading shots so text stays square to the viewer.
- C11 Pull out at the end of a scene to a balanced recap of everything the scene built, held 1 to 1.5 s.

## 4. Composition and layout

- L1 Safe zone 90% (SMPTE ST 2046-1 title safe): text and hero graphics inside x 96 to 1824, y 54 to 1026.
  Only background texture and deliberate clutter may cross it.
- L2 Focal point: one hero per frame, at most two supporting groups. The hero is the largest, brightest or the
  only moving thing.
- L3 Placement: single subject on the optical centre (x 0.50, y 0.47 to 0.50). Subject plus explainer as a
  golden split (subject about 62%, explainer about 38% of the pair width) or on the two vertical third lines.
- L4 Balance: the centre of visual mass of everything visible sits within 6% of frame centre horizontally.
  Check with a squint or the automatic check.
- L5 Alignment: shared edges and centre lines. Paired cards share top or centre line; lists share the left edge.
- L6 Spacing scale (8 px grid at 1080p): 16, 24, 40, 64, 96. Inside a card padding is at least 40. Between a
  card and its explainer 64 to 96. Between unrelated groups at least 96. Related things closer than unrelated
  things (proximity).
- L7 No overlap of any two text or card boxes unless one is a deliberate dim background layer.
- L8 Negative space: 40 to 60% of the frame stays quiet. A full frame has no hero.
- L9 Reading order: top left to bottom right, large to small. The entrance order follows the reading order.
- L10 Nothing is cut by the frame unless it is background clutter. A half-visible card is a mistake.

## 5. Typography on screen

- T1 Sizes at 1080p as they appear on screen (after camera scale): headline 64 to 96 px, card title 36 to 48,
  body and labels at least 28, never under 24.
- T2 Headlines are 2 to 7 words. On-screen text is a signal, not a transcript.
- T3 Word by word on the voice: each word lands 0 to 2 frames before it is heard, rises 20 to 30 px with a
  0.3 to 0.4 s decelerating ease, no blur. The whole line then rests. Never animate every word differently.
- T4 One emphasis per line: the key word gets the accent colour or a slight scale (1.06 to 1.12) when spoken.
- T5 Reading time: a line stays at least 0.3 s per word plus 1 s after its last word lands.
- T6 Text stays square to the camera while it is being read (tilt under 4 degrees) and never moves faster
  than a slow drift while being read.
- T7 Two weights and one family per film. Sentence case. No tracked caps except the storyboard's own labels.

## 6. Colour

- K1 60/30/10: about 60% ground (navy gradient), 30% surfaces (blue glass cards, white text), 10% accent
  (orange). Count the orange: if more than about 10% of a frame is orange, remove some.
- K2 One accent, one meaning. Orange marks the thing the voice is talking about now, a result, or a warning.
  It moves with the narration; when the voice moves on, the previous highlight cools down.
- K3 Contrast: text on its ground at least 4.5:1 (7:1 for small labels). TG Blue text never sits on white
  (#1a6da3 instead). No pure white glow behind text.
- K4 Depth by value: farther layers are darker, lower contrast and slightly desaturated. Background clutter at
  25 to 45% opacity.
- K5 Brand colours only. No new hues for decoration; states use lightness changes of the same hues.

## 7. UI and data graphics

- U1 A UI is shown as a magnified real fragment, lit, readable, not a tiny dashboard on a void.
- U2 Data animates as data: bars grow from the baseline, lines draw left to right, counters count to the exact
  number the voice says and land when it is said.
- U3 Every number and label matches the VO and the client's data story. No invented values.
- U4 Cause then effect: the trigger moves first, the result answers 2 to 6 frames later.
- U5 State changes use colour plus one more signal (icon, position or size), not colour alone.
- U6 Cards keep one system: same radius, stroke, glow, padding across the film.
- U7 Charts show one message. Highlight the one series or bar the voice is on; dim the rest to 40 to 50%.

## 8. Pacing, rhythm and sound

- R1 One idea per shot. If the VO sentence has an "and", it is probably two shots.
- R2 The picture follows the voice: an object appears on the word that names it.
- R3 Importance budget: each beat is 1, 2 or 3. At most a quarter are 3. Only 3s get the biggest camera move,
  the accent and the sound hit.
- R4 Breathing: a 0.6 to 1.5 s calm hold before a payoff; scenes do not start and end at the same intensity.
- R5 Variety: no two neighbouring scenes use the same layout and the same camera pattern.
- R6 Sound follows picture: a soft whoosh on camera travel, a tick or pop on arrivals, silence before a hit,
  music always under the voice. Never more than 2 effects in the same half second.
- R7 Endings get quieter. End card clean, logo placed once, held long enough to read, no extra motion.

## 9. Quality gates (the director rejects the film if any fails)

| Gate | Pass condition | How it is checked |
|---|---|---|
| D1 Safe zone | no text or hero box crosses the 5% margin or is cut by the frame during a hold | director_check.js |
| D2 Overlap | no two visible text or card boxes intersect (dim background layers exempt) | director_check.js |
| D3 Readable | on-screen text height at least 24 px during holds | director_check.js |
| D4 Balance | visual mass centre within 6% of frame centre on holds | director_check.js (warn) + sheets |
| D5 Camera | no parked camera over 2.5 s, no speed spike, every key has a written reason | director_check.js + shot cards |
| D6 Voice sync | each named object and each headline word lands within 0.15 s of its word | cue table vs word times |
| D7 One hero | each sheet frame described in one sentence with one subject | 2 stills per second sheets |
| D8 Data truth | every number and label equals the storyboard and VO | read against scenes json |
| D9 Motion health | no empty frame over 3 frames, no pops, no jump cuts, joins smooth | frame-diff scan |
| D10 Audio | about -14 LUFS, peak under -1 dBFS, VO clear over music (measured; say if not listened to) | ffmpeg loudnorm |

## 10. How the director works (every film)

1. Read the brief, the storyboard, the VO word times and every earlier review. Write the taste rules that apply.
2. Mark the script: every number, name, contrast word and new noun gets its own visual moment.
3. Write one SHOT CARD per scene (template below) before any code. Seams between scenes are planned first.
4. Build the hardest scene first, shoot stills, review, then the rest.
5. Run the gates on stills (2 per second) before the long render. Fix and re-shoot until clean.
6. Render, mix, run gates D9 and D10, write NOTE with the numbers. Log new lessons to the hub.

### Shot card template

```
Scene NN  (start to end, seconds)   importance 1/2/3
VO: the sentence(s)
Belief: what the viewer must understand by the end
Layout: wide recap frame, with safe zone, split and spacing
Beats (time, word): object that appears -> where -> camera (size, move, duration, reason)
Text: line(s), word timing, emphasis word
Colour: where the accent is and when it moves
Exit: how the eye is carried into the next scene
Risks: what could crop, overlap or crowd
```

## Sources

Pushpam's reviews: script7/feedback/v1_review_pushpam_2026-12-18.docx, v2_review_pushpam_2026-12-19.md.
Kits: tools/motion-kit (MotionMaxx craft laws and layout reference, Shotcraft), tools/skills/design-motion-kit
(LottieFiles motion-design, GSAP skills, design-dna, genjutsu), tools/video-skills, tools/motion-graphics.
Web: SMPTE ST 2046-1 safe areas (pub.smpte.org rp2046-2), Material Design motion duration and easing
(m1.material.io/motion), IxDF and Adobe on the twelve animation principles, University of Washington
animation principles notes, StudioBinder and No Film School on camera movement and motivation,
Fiveable on thirds and golden ratio, LogRocket and Vision Australia on 60-30-10 and contrast,
Tella and CapCut guides on voice-timed kinetic type, Cursa and Designer Daily on explainer shot planning.
