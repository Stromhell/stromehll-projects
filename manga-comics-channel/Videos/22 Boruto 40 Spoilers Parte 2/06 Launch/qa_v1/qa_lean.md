# Lean QA: BO40P2_ES_v1.mp4 (full, 389s)

qa_auto Result: **FAIL** - 7 fail, 0 warn, 23 to eyeball
VO vs script: 0 missing/cut lines
Qwen: 0 flagged (NOT RUN: bash /mnt/project-files/tools/transformers/setup.sh --qwen)
Review pack: 9 images, ~14030 Claude tokens to read.

## Read these images (and nothing else unless something looks wrong)
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/flagged_01.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/flagged_02.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/flagged_03.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/motion.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/cuts.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/shots_01.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/shots_02.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/shots_03.jpg
- /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/lean/shots_04.jpg

## Flagged timestamps (50)
- 0:00.0 [voice] L32: clipped word (listen)
- 0:00.0 [voice] L32: pace jump (listen)
- 0:00.2 [auto] CHECK: z-fighting / shimmer
- 0:02.7 [auto] CHECK: z-fighting / shimmer
- 0:07.0 [cut] L34: audio jumps +19 dB across the cut
- 0:07.2 [auto] CHECK: flash/flicker spike
- 0:09.8 [voice] L32: pitch glitches (listen)
- 0:12.4 [voice] L32: pitch glitches (listen)
- 0:12.4 [voice] L32: pitch glitches (listen)
- 0:13.1 [cut] L34: audio jumps +46 dB across the cut
- 0:13.2 [auto] CHECK: flash/flicker spike
- 0:16.0 [cut] L34: audio jumps +13 dB across the cut
- 0:17.9 [voice] L32: clipped word (listen)
- 0:20.2 [voice] L32: clipped word (listen)
- 0:21.9 [cut] L34: audio jumps +38 dB across the cut
- 0:26.2 [voice] L32: pitch glitches (listen)
- 0:26.8 [cut] L34: audio jumps +28 dB across the cut
- 0:31.6 [voice] L32: pitch glitches (listen)
- 0:32.4 [cut] L34: audio jumps +31 dB across the cut
- 0:33.0 [auto] CHECK: flash/flicker spike
- 0:34.2 [auto] CHECK: possible pop-in
- 0:37.4 [cut] L34: audio jumps -28 dB across the cut
- 0:37.5 [auto] FAIL: cine: cut leak (old scene still on screen)
- 0:42.4 [cut] L34: audio jumps +23 dB across the cut
- 0:42.5 [auto] CHECK: flash/flicker spike
- 0:44.0 [cut] L34: audio jumps +21 dB across the cut
- 0:45.6 [cut] L34: audio jumps +16 dB across the cut
- 1:04.2 [auto] CHECK: z-fighting / shimmer
- 1:06.4 [auto+auto] FAIL: cine: edge exposed (camera past the background) / z-fighting / shimmer
- 1:15.2 [auto+auto] CHECK: flash/flicker spike / local glitch/flicker
- 1:17.5 [auto] CHECK: flash/flicker spike
- 1:22.2 [voice] L32: clipped word (listen)
- 1:34.7 [auto] CHECK: flash/flicker spike
- 1:52.0 [auto] CHECK: local glitch/flicker
- 2:20.9 [auto] CHECK: flash/flicker spike
- 2:43.6 [voice] L32: clipped word (listen)
- 2:54.0 [voice] L32: pace jump (listen)
- 3:00.4 [auto] CHECK: possible pop-in
- 3:33.0 [auto] FAIL: cine: cut leak (old scene still on screen)
- 3:38.7 [auto] CHECK: local glitch/flicker
- 4:28.4 [auto] CHECK: flash/flicker spike
- 4:47.4 [auto] CHECK: flash/flicker spike
- 5:01.0 [voice] L32: clipped word (listen)
- 5:41.7 [auto] FAIL: cine: cut leak (old scene still on screen)
- 5:54.7 [auto+auto] CHECK: possible pop-in / possible pop-in
- 6:01.4 [auto] CHECK: possible pop-in
- 6:04.2 [auto] FAIL: cine: cut leak (old scene still on screen)
- 6:19.4 [auto] FAIL: cine: cut leak (old scene still on screen)
- 6:20.7 [auto] CHECK: possible pop-in
- 6:23.7 [auto] CHECK: local glitch/flicker

## Cuts: 112 found, 56 with an audio jump (L34). cuts.jpg = 6 sample cuts at 8 fps: is each one smooth?
motion.jpg = 8 fps strips at the first motion flags (L33): does anything flicker, pop or jump?

## Voice (L32) - listen at these times
- FAIL clipped word: 0:00.00 speech starts on the first frame (no lead-in, first sound likely cut)
- FAIL clipped word: ~0:17.95 word stops dead (51 dB drop in 10-20 ms at full level)
- FAIL clipped word: ~0:20.23 word stops dead (43 dB drop in 10-20 ms at full level)
- FAIL clipped word: ~1:22.24 word stops dead (52 dB drop in 10-20 ms at full level)
- FAIL clipped word: ~2:43.55 word stops dead (45 dB drop in 10-20 ms at full level)
- FAIL clipped word: ~5:01.03 word stops dead (38 dB drop in 10-20 ms at full level)
- WARN pace jump: 0:00.00 3.2/s vs clip median 5.4/s
- WARN pace jump: 2:53.96 2.9/s vs clip median 5.4/s
- WARN pitch glitches: 62 warble/crack spots, e.g. 0:09.75, 0:12.36, 0:12.45, 0:26.19, 0:31.62

## Whole-file items
- FAIL clipping: true peak -0.9 dBTP
- CHECK end screen: /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones)

## Pushpam's past notes - check the overview for each (FEEDBACK-LESSONS.md)
- L01: a character standing or walking ON a wall, roof, table, car or other object instead of the floor/road
- L02: a character sitting on air, or seated without a chair/bed under them
- L03: props, objects, papers, glasses, signs floating in the air instead of resting on a table/surface or held in a hand
- L04: a road, street or vehicles drawn at the wrong angle for the camera (road should run sideways across the frame, or a car facing the wrong way)
- L05: wrong real-world size: a car smaller than a person, people bigger than houses, giant cups, tiny background people
- L06: characters overlapping each other or clipping through furniture, doors, desks, chairs or props
- L07: a map, image or graphic spilling outside its TV/screen/frame instead of being masked inside it
- L08: a scene that does not show the action the story needs (e.g. hospital scene without the patient sitting on a bed, no injection, generic background instead)
- L09: text, captions, titles or cards covering a character's face or body, cut off at the frame edge, or placed over other text
- L10: plain, empty, flat or low-detail background, blocky textures
- L11: very dark frame where the subject is hard to see, or a black/blank frame
- L12: broken bodies: missing or extra limbs, distorted faces, hair over the eyes, glasses or mustache in the wrong place
- L13: the previous scene still showing after a cut, or the camera past the edge of the background (black strip)
- L14: a wrong or unofficial map of India, or wrong spelling/dates/names on screen
- L15: a vehicle passing through a building, bridge or arch, or wheels not on the ground
- L20: the same background or scene reused in different parts of the video
- L30: voice-over cut off before the sentence ends (hard stop in speech)
- L31: a character's head, face or body cut off by the black bars / letterbox layout or the frame edge (bad framing)
- L32: voice glitching: crackle, warble, pitch jumps, robotic artefacts or clipped words in the voice
- L33: a graphic box, card or overlay glitching: flicker, jump, pop, wrong frame for a moment
- L34: rough, jarring cuts between gags and scenes (no transition, mid-motion jump, audio jump)
- L35: a gag cut away too early: the punchline or reaction has not landed (no beat/hold after the last line and the visual payoff) before the cut back
- L36: a gag that is not funny: no clear setup -> punchline, no visual payoff, joke only in the words or too obscure
- L37: wings on Namor/Talokan ankles drawn detached from the feet/legs (floating beside the ankle)
- L38: fish/animals swimming or moving backwards (tail-first) or facing against their motion
- L39: names mispronounced by VO or gag voices (Namor, Ramonda, Okoye, Shuri, Talokan, M'Baku, Riri, Nakia, Toussaint, Aneka, Attuma, Namora, Wakanda)
- L40: characters appear from nowhere (pop in) with no entrance, transition or introduction; new characters get no quick recap of who they are
- L41: set/background does not match the movie location (wrong look, random door/table placement, scene makes no sense)
- L42: a character standing beside/inside a held object wrong: coffin, chains, cups not gripped in the hands; character not interacting with the object
- L43: camera/framing inside a vehicle or scene makes characters tiny or randomly placed; car seen from an impossible angle
- L44: walk cycle too fast or glitchy (feet skating, jerky legs), e.g. 3:44 Doomsday trailer
- L45: animation freezing or pausing at the wrong moment / in an odd pose (arm mid-air, half-turn) while the VO continues, e.g. 6:45 and 9:55 Doomsday trailer
- L46: a shot that stays on screen longer than its line needs (dead hold after the VO point is made)
- L47: Repeated wobble/elastic/yoyo idle bounce on cards, buttons, nodes all over the video looks cheap and shaky
- L48: A card or element is cut off by the frame edge (Record B at 0:01)
- L49: Frames hold too long with nothing developing; finished animation waits for the VO; background static
- L50: Long gaps between VO sentences, animation waits on the narration
- L51: Light-to-dark scene change feels like a background swap (abrupt cut)
- L52: Floating labels overlap the headline text (graph-based vs Novakova label)
- L53: Characters rise from the bottom centre; entries feel basic
- L54: Items pop into existence (checklist ticks, pointers, KYC cards, connections)
- L55: Concepts said by VO but not shown (duplication, score evidence, why a match is rejected)
- L56: light stands/tripods not on the ground; characters walking over flower pots or props
- L57: walk cycle not working: character slides/moves without legs stepping
- L58: background object (gavel/hammer) not resting on the table
- L59: objects on a table floating above it; a character who should stand behind a table looks like flying in front of it
- L60: envelope/prop clipping through a character or object
- L61: scene does not show what the VO is about (cost) and many objects clip each other
- L62: bid chips/labels clipping into the table
- L63: character not actually sitting on the bed/chair; chairs facing the wrong way; sitting looks abrupt
- L64: Characters float in the air: feet are not on the painted ground or floor line in wide and street shots (DumDown Doomsday 0.25x v3)
- L65: Whole scenes sliding sideways again and again (slide-deck feel)
- L66: Scene change where old elements just leave and a new layout starts from zero
- L67: Background resets or shows a seam at scene boundaries
- L68: Round object with a square-shaped glow, or clipped cursor/magnifier at frame edge
- L69: Card not centred on its node/connector; prop (magnifier) coming from behind the card it inspects
- L70: Generic noisy network pattern in background
- L71: Small unwanted position jumps or jitter in settled panels and at the end frame
- L72: Client sends a reference clip for a scene and it is not matched exactly (layout, timing, shapes)
- L73: Lens or circle punch-in still shows the old scene or background graph around the circle
- L74: Visible blend or shot change at a scene handoff; new elements arrive on a fresh background instead of the existing graph
- L75: Prop (magnifier) exits the frame too fast or with jitter
- L76: Static camera between moves makes the film feel flat; end logo too plain
- L77: Long dead pauses between voice-over lines (picture holds with nothing new)
- L78: Accent-colour hero number or ring merges into a light background
- L79: Card or infographic text and shape change or double-expose for no reason during a handoff (two versions visible at once)
- L80: Hero panel sits off to one side with empty space when nothing else shares the frame
- L81: Search prop (magnifier) stops and sits still while the scene is about searching
- L82: Label or list item shown faded/low contrast on a mid-blue ground so it is unreadable
- L83: Music and SFX sound game-like (bright sine arpeggio, FM pops, coin chimes, beeping alarm) on a tech/B2B film
- L84: Carried objects (two circles) jump-cut position or size at a scene handoff
- L85: Highlighted difference on a card is clipped by the card edge, or highlight style differs from the film's orange cards
- L86: SFX not tech enough (music OK)
- L87: Scene hand-off where a UI element zooms through camera and floods the frame (hard-edged colour flood) reads as a jump cut
- L88: SFX land before or after the graphic they belong to
- L89: First frame of the file shows a grey ghost of a later element; carried cards change colour twice (white then dark) at a hand-off; connector line not centred / not touching the cards
- L90: Magnifier/cursor arrives and parks (stop-go) 
- L91: Decorative background graph lines drawn on top of a card
- L92: Whoosh sound on the very last second of the film (closeMove default) with nothing moving
- L93: Camera stays wide and static while new cards appear: no zoom in to the new card, no follow along the connecting line, no slow zoom out to reveal the whole layout (reference: pin clips with dolly zoom / pan / pull-out)
- L94: Card drops or hard arrivals land with no camera impact (no small camera shake on a drop)
- L95: Magnifier / search prop moves too fast; animation overall too quick for the voice
- L96: Voice-over pace too fast across the whole video
- L97: A lone card or panel sits off-centre (top-left) with empty space; checklist not vertically centred with the logo beside it; small thin mono labels (e.g. VECTOR SEARCH) too light to read
- L98: Sound effects still feel like a game, not tech (Script 3 v1)
- L99: Side-by-side comparison cards both appear in place; end slate static
- L100: Camera parks still after a move (even 1-2 s) so the shot goes static
- L101: Harsh jump or cut between scenes or inside a camera move
- L102: Camera move feels fast or jittery: detours to one element and then pulls back, or snaps to a card
- L103: Card pops in fast while the camera is still travelling slowly to it, so the card is done before it is fully in frame; step title out of frame when a new step starts
- L104: Cursor clicks next to the button, not on it
- L105: Zoomed-in camera always looks flat-on at the cards
- L106: Caption 'The path is the explanation' sat centred under the graph; he wants it on the left in the empty space, left aligned
- L107: Song vocal: pitch warble / mechanical pitch-snapping on sustained notes and runs
- L108: Song vocal: same intensity everywhere; verses must be softer and intimate, chorus fuller chest voice, bridge/final build
- L109: Song vocal: clipped phrase endings and harsh S/SH sibilance
- L110: Song vocal: needs subtle doubles/harmonies on hook and ad-libs in their own wider lane
- L111: Song vocal mix: remove rumble/mud, gentle comp, warm plate reverb, subtle stereo delay, light saturation; don't over-process
- L112: Voice-over has garbled words (slurred, swallowed or wrong syllables) in the voice clone; check every VO line word by word, not only the overall listen
- L113: Voice-over sounds noisy (hiss/room noise under and between words) across the whole video
- L114: Seated characters must really sit: hips on the seat (chair, bench, dune, mattress), thighs along the seat, knees bent, feet on the floor; no floating above the seat, no sinking into it, no chair drawn over the body
- L115: A pole (lamp post/tree trunk) passes through or overlaps a character body in the frame
- L116: A character's hand/arm clips into its own body (arm rotated into torso)
- L117: Two characters' hands/arms overlap or pass through each other
- L118: arms/hands look detached or floating; a gap between hand and arm or arm and shoulder
- L119: Shoulder joint balls visible on blocky characters; looks bad
- L120: Characters lack shading and cast shadows; look flat
- L121: Voice has echo/reverb on every line
- L122: Video is only static frames (stills with camera moves). AI-anime style videos must have real in-frame animation like the reference: depth/3D camera, character movement, 2D lighting effects
- L123: VO has a lot of noise (hiss from the clone reference plus added room tone, echo and compressor)
- L124: Approval and replay cards showed an unlabeled dot trail, not the labeled evidence trail the viewer just watched (policy check, open Refunds question missing)
- L125: Note said 'Rollback approved' before the cursor clicked Approve
- L126: Edge label DEPENDS_ON was on Alert to Payments API and RUNS_ON on Payments API to DB cluster; client wants DEPENDS_ON on API to DB
- L127: Reason card cited policy retention-007 but that policy was not in the policy graph on screen
- L128: A 'what a merge would hide' beat shown as a separate card while the originals just dim; evidence linked to a score instead of the records it supports; a stat card over a see-through dashboard that shows a second conflicting number
- L129: Background music too loud under the voice in anime long videos (Naruto live action v12, music 0.24 in the mixer)
- L130: 3D blocky shots: characters intersect opening/closing doors (door panel sweeps through a character standing in its swing arc) or intersect each other (hug, hand-over, two people standing too close)
- L131: At 1:54 the '12 premium accounts' label sat on top of the orange line in the replay card
- L132: Narrator said AM as 'uh em' (Kokoro read 'A M' as ɐ ˈɛm)
- L133: Lights or glass panels flickering/flashing frame to frame (random light dropouts, fast sine flicker) read as a glitch
- L134: Drawn furniture (tables, witness box, judge bench) placed over a plate that already has its own painted tables/benches, so the two overlap; scene feels empty of objects
- L135: Dark subtitle box/vignette at the bottom covers graphics, characters and props

## How to judge
On each flagged frame: real error -> fix + note; false alarm -> write 'ok' in the round note.
On the shots_NN sheets (one frame per shot): check EVERY thumbnail against the lessons list above - feet on the floor not walls/objects, every SEATED character really sitting (hips on the seat, feet on the floor, chair not taller than knee height, mound peak under the hips; checklist #98, Pushpam 8 Dec), props resting or held, car/people scale, road direction, images masked inside screens, framing vs bars, scene matches the VO.
If anything is unclear, pull just that moment: ffmpeg -ss T -t 4 -i FILE -vf fps=8,scale=480:-2,tile=8x4 out.jpg

## Listening (Gemini heard the audio) - full report: /mnt/project-files/manga-comics-channel/Videos/22 Boruto 40 Spoilers Parte 2/06 Launch/qa_v1/qa_listen.md
kind full | 6.5 min | model gemini-3.5-flash | AUDIO TOKENS 9730: VERIFIED (model received the audio)
Fix every HIGH/MEDIUM item it hears (confirm against voice_qa/qa_auto first; it can be wrong). Key lines:
- * **00:07 - 01:29 [HIGH] Truncated Video / Missing Content:** The provided video file is only 1 minute 29 seconds long, but the script contains 57 lines extending far beyond this point (lines 13–57 are completely missing from this render).
- * **00:07 - 01:29 [HIGH] Voice-over (AI/Synthetic Delivery):** The voice-over uses a synthetic AI text-to-speech engine with robotic cadence, flat emotional inflection, and unnatural pauses between phrases (e.g., at 00:20 *"Justo en la nuca..."* and 00:58 *"Proteger a la Hoja... o proteger a Boruto"*).
- * **00:16, 00:36, 00:57, 01:18 [MEDIUM] Levels (Loud SFX Impacts):** The transition/impact sound effects (sword slice, punch, heavy hits) are noticeably louder than the spoken dialogue level, creating jarring volume spikes.
- * **01:27 - 01:29 [HIGH] Ending / Abrupt Cut:** The video and audio clip cut off abruptly mid-narrative at 01:29 without a proper fade-out or conclusion.
- * **Voice Naturalness:** 4.0/10 *(Distinctly synthetic/robotic TTS delivery with mechanical pacing)*
- * **Clarity:** 8.5/10 *(Spoken Spanish words are clear and easy to understand)*
- * **Mix Balance:** 6.5/10 *(Voice sits fine over music, but transient sound effects are overly harsh/loud)*
- * **Sound Design:** 6.0/10 *(Impact SFX are well-timed to visuals, but overall sound design is cut short)*
- * **Overall Score:** 5.0/10 *(Deducted heavily for incomplete clip export and robotic voice delivery)*
