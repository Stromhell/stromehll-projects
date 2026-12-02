# Lean QA: 22-Order-full_v1.mp4 (full, 725s)

qa_auto Result: **FAIL** - 14 fail, 11 warn, 19 to eyeball
VO vs script: NOT RUN (pass --script)
Qwen: 0 flagged (NOT RUN: bash /mnt/project-files/tools/transformers/setup.sh --qwen)
Review pack: 10 images, ~15752 Claude tokens to read.

## Read these images (and nothing else unless something looks wrong)
- /home/user/w22/render/22-Order-full_v1_qa/lean/flagged_01.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/flagged_02.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/flagged_03.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/motion.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/cuts.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/shots_01.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/shots_02.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/shots_03.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/shots_04.jpg
- /home/user/w22/render/22-Order-full_v1_qa/lean/shots_05.jpg

## Flagged timestamps (55)
- 0:00.2 [auto] WARN: cine: cut rhythm
- 0:06.0 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:07.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:08.4 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:20.0 [voice] L32: pitch glitches (listen)
- 0:23.1 [cut] L34: audio jumps +21 dB across the cut
- 0:30.1 [voice] L32: pitch glitches (listen)
- 0:32.9 [voice] L32: pitch glitches (listen)
- 0:39.0 [voice] L32: pitch glitches (listen)
- 0:39.1 [voice] L32: pitch glitches (listen)
- 0:47.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:48.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:49.9 [auto] FAIL: cine: edge exposed (camera past the background)
- 0:55.5 [auto] WARN: dark scene
- 0:56.5 [voice] L32: pace jump (listen)
- 0:57.4 [auto] FAIL: black / near-black
- 0:59.7 [auto+auto] WARN: dark scene / black / near-black
- 1:00.4 [voice] L32: pace jump (listen)
- 1:06.0 [auto] CHECK: possible pop-in
- 1:28.2 [auto] CHECK: local glitch/flicker
- 1:29.2 [auto] CHECK: possible pop-in
- 1:50.0 [auto+auto] WARN: dark scene / black / near-black
- 1:51.5 [auto+auto] WARN: dark scene / black / near-black
- 3:01.5 [cut] L34: audio jumps +17 dB across the cut
- 3:17.2 [auto+auto] CHECK: black / near-black / dark scene
- 3:18.7 [auto+auto] CHECK: black / near-black / dark scene
- 3:32.9 [cut] L34: audio jumps +19 dB across the cut
- 3:52.1 [cut] L34: audio jumps +17 dB across the cut
- 3:58.0 [cut] L34: audio jumps +28 dB across the cut
- 4:28.7 [auto+auto+auto] CHECK: possible pop-in / black / near-black / dark scene
- 4:30.7 [auto+auto] CHECK: black / near-black / dark scene
- 4:32.2 [auto] CHECK: flash/flicker spike
- 4:45.7 [voice] L32: pace jump (listen)
- 4:59.2 [auto] CHECK: z-fighting / shimmer
- 5:01.7 [auto] CHECK: z-fighting / shimmer
- 5:17.2 [auto] FAIL: cine: edge exposed (camera past the background)
- 5:26.1 [voice] L32: pace jump (listen)
- 5:26.7 [auto+auto] CHECK: black / near-black / dark scene
- 5:28.2 [auto+auto] CHECK: black / near-black / dark scene
- 6:31.1 [auto+auto] CHECK: black / near-black / dark scene
- 6:32.6 [auto+auto] CHECK: black / near-black / dark scene
- 7:10.0 [cut] L34: audio jumps +21 dB across the cut
- 7:13.7 [cut] L34: audio jumps +12 dB across the cut
- 7:21.5 [auto] FAIL: cine: edge exposed (camera past the background)
- 7:51.4 [auto+auto] WARN: dark scene / black / near-black
- 7:52.9 [auto+auto] WARN: dark scene / black / near-black
- 8:01.8 [cut] L34: audio jumps +15 dB across the cut
- 8:07.6 [cut] L34: audio jumps +25 dB across the cut
- 8:48.7 [auto] CHECK: possible pop-in
- 9:17.7 [auto+auto] WARN: dark scene / black / near-black
- 9:19.2 [auto+auto] WARN: dark scene / black / near-black
- 10:14.0 [auto] CHECK: possible pop-in
- 10:38.2 [auto+auto+auto] CHECK: black / near-black / cine: cut leak (old scene still on screen) / dark scene
- 10:39.7 [auto+auto] CHECK: black / near-black / dark scene
- 11:30.0 [cut] L34: audio jumps +21 dB across the cut

## Cuts: 51 found, 11 with an audio jump (L34). cuts.jpg = 6 sample cuts at 8 fps: is each one smooth?
motion.jpg = 8 fps strips at the first motion flags (L33): does anything flicker, pop or jump?

## Voice (L32) - listen at these times
- WARN pace jump: 0:56.54 1.4/s vs clip median 3.5/s
- WARN pace jump: 1:00.40 1.1/s vs clip median 3.5/s
- WARN pace jump: 4:45.68 5.4/s vs clip median 3.5/s
- WARN pace jump: 5:26.11 1.1/s vs clip median 3.5/s
- WARN pitch glitches: 57 warble/crack spots, e.g. 0:19.97, 0:30.11, 0:32.86, 0:39.02, 0:39.07

## Whole-file items
- CHECK end screen: /home/user/w22/render/22-Order-full_v1_qa/zoom/last5s.jpg: last 5 s clean (no text/subtitles/characters in the YouTube end-screen element zones)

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

## How to judge
On each flagged frame: real error -> fix + note; false alarm -> write 'ok' in the round note.
On the shots_NN sheets (one frame per shot): check EVERY thumbnail against the lessons list above - feet on the floor not walls/objects, props resting or held, car/people scale, road direction, images masked inside screens, framing vs bars, scene matches the VO.
If anything is unclear, pull just that moment: ffmpeg -ss T -t 4 -i FILE -vf fps=8,scale=480:-2,tile=8x4 out.jpg
