# Lean QA: GV_ES_v9c.mp4 (full, 473s)

qa_auto Result: **FAIL** - 63 fail, 1 warn, 12 to eyeball
VO vs script: 0 missing/cut lines
Qwen: 0 flagged (NOT RUN: bash /mnt/project-files/tools/transformers/setup.sh --qwen)
Review pack: 10 images, ~16101 Claude tokens to read.

## Read these images (and nothing else unless something looks wrong)
- /tmp/claude-0/gvr/qa_v9c/lean/flagged_01.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/flagged_02.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/flagged_03.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/motion.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/cuts.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/shots_01.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/shots_02.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/shots_03.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/shots_04.jpg
- /tmp/claude-0/gvr/qa_v9c/lean/shots_05.jpg

## Flagged timestamps (46)
- 0:04.0 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:18.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:23.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:44.2 [auto+auto] CHECK: local glitch/flicker / possible pop-in
- 0:53.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:58.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:08.9 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:24.4 [auto] CHECK: possible pop-in
- 1:26.4 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:31.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:39.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:43.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:55.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 1:56.4 [cut] L34: audio jumps +13 dB across the cut
- 1:57.4 [auto] CHECK: local glitch/flicker
- 2:04.0 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:06.2 [auto] CHECK: z-fighting / shimmer
- 2:08.7 [auto] CHECK: z-fighting / shimmer
- 2:09.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:13.7 [auto] CHECK: local glitch/flicker
- 2:16.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:19.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:26.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:31.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:44.0 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:44.7 [cut] L34: audio jumps +14 dB across the cut
- 2:45.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:51.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:52.1 [cut] L34: audio jumps +22 dB across the cut
- 2:54.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 2:56.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:00.3 [cut] L34: audio jumps +20 dB across the cut
- 3:20.6 [cut] L34: audio jumps +12 dB across the cut
- 3:23.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:35.9 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:42.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:50.9 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:53.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 3:55.4 [cut] L34: audio jumps +23 dB across the cut
- 3:58.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 4:06.7 [auto] FAIL: cine: edge exposed (camera past the background)
- 4:09.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 4:17.7 [cut] L34: audio jumps +17 dB across the cut
- 5:15.9 [cut] L34: audio jumps +101 dB across the cut
- 5:22.0 [cut] L34: audio jumps +21 dB across the cut
- 5:38.0 [cut] L34: audio jumps +25 dB across the cut

## Cuts: 139 found, 22 with an audio jump (L34). cuts.jpg = 6 sample cuts at 8 fps: is each one smooth?
motion.jpg = 8 fps strips at the first motion flags (L33): does anything flicker, pop or jump?

## Whole-file items
- CHECK end screen: /tmp/claude-0/gvr/qa_v9c/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones)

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

## How to judge
On each flagged frame: real error -> fix + note; false alarm -> write 'ok' in the round note.
On the shots_NN sheets (one frame per shot): check EVERY thumbnail against the lessons list above - feet on the floor not walls/objects, every SEATED character really sitting (hips on the seat, feet on the floor, chair not taller than knee height, mound peak under the hips; checklist #98, Pushpam 8 Dec), props resting or held, car/people scale, road direction, images masked inside screens, framing vs bars, scene matches the VO.
If anything is unclear, pull just that moment: ffmpeg -ss T -t 4 -i FILE -vf fps=8,scale=480:-2,tile=8x4 out.jpg

## Listening (Gemini heard the audio) - full report: /tmp/claude-0/gvr/qa_v9c/qa_listen.md
kind full | 7.9 min | model gemini-3.5-flash-lite | AUDIO TOKENS 11818: VERIFIED (model received the audio)
Fix every HIGH/MEDIUM item it hears (confirm against voice_qa/qa_auto first; it can be wrong). Key lines:
- | **Voice Naturalness** | 7/10 | AI-generated voice is mostly clear with good cadence, but exhibits occasional robotic inflections and mispronunciations of proper nouns/names (e.g., *Shanks*, *Imu*, *Kaido*, *Tch*). |
- | **Clarity** | 9/10 | Speech is crisp, well-articulated, and sits well above the background elements. |
- | **Mix Balance** | 8/10 | Background music and sound effects generally complement the voice-over well, though music tracks occasionally overpower specific emphasis points. |
- | **Sound Design** | 6/10 | Good use of sound effects (whooshes, impacts, sword clangs), but pacing relies heavily on loops with noticeable abrupt transitions between tracks. |
- | **Overall** | 7.5/10 | Engaging delivery with fitting audio cues, though technical flaws in mixing transitions and text-to-speech pronunciation drop the overall fidelity. |
- 1. **[01:03 - HIGH]** Fix text-to-speech pronunciation and audio artifacts on proper nouns throughout the track (*"Shanks"*, *"Imu"*, *"Teach"*).
- 2. **[00:00 to 07:49 - MEDIUM]** Balance background music tracks to prevent them from occasionally masking the voice-over narration peaks.
