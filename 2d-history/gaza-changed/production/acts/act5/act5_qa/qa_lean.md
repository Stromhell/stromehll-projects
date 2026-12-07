# Lean QA: act5.mp4 (act, 130s)

qa_auto Result: **FAIL** - 3 fail, 3 warn, 18 to eyeball
VO vs script: 6 missing/cut lines
Qwen: 0 flagged (NOT RUN: bash /mnt/project-files/tools/transformers/setup.sh --qwen)
Review pack: 5 images, ~6691 Claude tokens to read.

## Read these images (and nothing else unless something looks wrong)
- /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/lean/flagged_01.jpg
- /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/lean/flagged_02.jpg
- /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/lean/motion.jpg
- /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/lean/shots_01.jpg
- /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/lean/shots_02.jpg

## Flagged timestamps (22)
- 0:00.0 [vo+auto+auto] L30: VO missing: in the autumn of twenty twenty three gaza's morgues ran out of space families bo / cine: cut rhythm / possible pop-in
- 0:24.2 [auto] CHECK: flash/flicker spike
- 0:26.0 [auto] CHECK: local glitch/flicker
- 0:33.2 [auto+auto] CHECK: possible pop-in / possible pop-in
- 0:37.2 [auto] CHECK: possible pop-in
- 0:39.2 [vo] L30: VO missing: two hundred and seventy five thousand
- 0:42.7 [vo] L30: VO missing: twenty twenty four
- 0:45.2 [auto+auto] CHECK: local glitch/flicker / flash/flicker spike
- 0:57.0 [vo] L30: VO missing: twenty twenty four
- 1:04.0 [auto+auto] FAIL: cine: cut leak (old scene still on screen) / cine: cut leak (old scene still on screen)
- 1:05.7 [auto+auto] WARN: cine: slideshow (camera frozen) / possible pop-in
- 1:10.0 [auto] CHECK: possible pop-in
- 1:12.7 [auto] CHECK: possible pop-in
- 1:14.4 [auto+auto] CHECK: possible pop-in / possible pop-in
- 1:16.7 [auto] CHECK: possible pop-in
- 1:21.7 [auto] CHECK: possible pop-in
- 1:24.4 [auto] CHECK: possible pop-in
- 1:25.7 [auto] CHECK: possible pop-in
- 1:40.4 [vo] L30: VO missing: twenty twenty five
- 1:53.0 [auto] CHECK: local glitch/flicker
- 1:57.0 [auto] FAIL: cine: cut leak (old scene still on screen)
- 2:07.7 [vo] L30: VO missing: there was another front in this war what the rest of the world got to see foreig

## Cuts: 0 found, 0 with an audio jump (L34). cuts.jpg = 6 sample cuts at 8 fps: is each one smooth?
motion.jpg = 8 fps strips at the first motion flags (L33): does anything flicker, pop or jump?

## Voice (L32) - listen at these times
- voice_qa could not run: need at least one array to concatenate

## Whole-file items
- WARN loudness: -16.4 LUFS (target -14)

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

## How to judge
On each flagged frame: real error -> fix + note; false alarm -> write 'ok' in the round note.
On the shots_NN sheets (one frame per shot): check EVERY thumbnail against the lessons list above - feet on the floor not walls/objects, props resting or held, car/people scale, road direction, images masked inside screens, framing vs bars, scene matches the VO.
If anything is unclear, pull just that moment: ffmpeg -ss T -t 4 -i FILE -vf fps=8,scale=480:-2,tile=8x4 out.jpg

## Listening (Gemini heard the audio) - full report: /home/user/repo/2d-history/gaza-changed/production/acts/act5/act5_qa/qa_listen.md
kind act | 2.2 min | model gemini-3.5-flash | AUDIO TOKENS 3238: VERIFIED (model received the audio)
Fix every HIGH/MEDIUM item it hears (confirm against voice_qa/qa_auto first; it can be wrong). Key lines:
- | **0:00–2:08** | **HIGH** | Voice-over | **AI/Synthetic Delivery:** The narration uses a computer-generated text-to-speech voice. Phrasing is overly flat, mechanical, and lacks natural human cadence and emotional weight required for sensitive journalistic content. |
- | **0:00–2:08** | **MEDIUM** | Sound Design | **Missing SFX / Bare Soundscape:** There are no sound effects or atmospheric audio (e.g., wind, sea/waves, parachutes, crowds, paper leaflets, warning shots). Only music and dry VO are present. |
- | **1:40** | **HIGH** | Voice-over | **Date Script Error:** The narrator says *"In May 2025"*, which breaks the chronological sequence (following early/spring 2024 events) and is an error. |
- | **2:07** | **MEDIUM** | Ending | **Abrupt Music Cut:** The background music cuts off abruptly at the end of the line without a fade-out or musical resolution. |
- * **Voice Naturalness:** `3/10` *(Clear AI/robotic artifacts and cadence)*
- * **Clarity:** `9/10` *(Speech is clear and audible)*
- * **Mix Balance:** `7/10` *(Voice-to-music level ratio is readable, though sound design is absent)*
- * **Sound Design:** `2/10` *(Only a background bed; no spot effects or ambiance)*
- * **Overall Audio Score:** `4.5/10`
