# Lean QA: the-anchor_short_v7.mp4 (reel, 80s)

qa_auto Result: **PASS (machine checks)** - 0 fail, 0 warn, 7 to eyeball
VO vs script: 0 missing/cut lines
Qwen: 51 flagged
Review pack: 7 images, ~11290 Claude tokens to read.

## Read these images (and nothing else unless something looks wrong)
- /tmp/bt/qa_v7/lean/flagged_01.jpg
- /tmp/bt/qa_v7/lean/flagged_02.jpg
- /tmp/bt/qa_v7/lean/flagged_03.jpg
- /tmp/bt/qa_v7/lean/motion.jpg
- /tmp/bt/qa_v7/lean/cuts.jpg
- /tmp/bt/qa_v7/lean/shots_01.jpg
- /tmp/bt/qa_v7/lean/crops.jpg

## Flagged timestamps (37)
- 0:02.2 [auto] CHECK: z-fighting / shimmer
- 0:04.0 [qwen+auto] QWEN: The scene does not show the action described in the narration (floating due to gravity dial), as the character is standing firmly on the ground. / z-fighting / shimmer
- 0:06.0 [qwen+qwen+qwen] QWEN: "Turn / character standing on a platform (counter/stage) instead of floor/road / narration mentions "float" and "heavy" related to gravity dial, but frame shows character firmly on ground with no floating or weight-related visual cues
- 0:08.0 [qwen+qwen] QWEN: The narration mentions "the mailman flies his whole route on a one," but the scene shows no mailman or delivery context, only / The scene lacks a road or street, and the character is floating above a wall-like block instead of standing on a road.
- 0:10.0 [qwen+qwen] QWEN: Character floats in air with feet not touching ground — violates L64 (floating characters not on floor/ground in wide/street shots) / Scene does not show the action the narration describes (mailman flying, Mrs. Patel keeping mail) — narration implies
- 0:12.0 [qwen] QWEN: The scene does not show the action the narration describes (mailman flying, Mrs. Patel keeping hers on five, wind stealing hat).
- 0:14.0 [qwen+qwen] QWEN: The narration mentions “Mrs. Patel keeps hers on five so the wind can’t steal her hat,” implying a specific / The road is not shown running sideways across the frame — it’s not described at all, so it’s implied to be missing or wrong.
- 0:16.0 [qwen] QWEN: The frame does not show a hospital scene with a patient on a bed or an injection, nor does it depict any action related to "zero" as mentioned in the narration — it only shows a glowing "0" on a display with a laughing emoji, which is not contextually
- 0:17.1 [cut] L34: audio jumps -12 dB across the cut
- 0:18.0 [qwen] QWEN: The scene does not show the action the narration implies (e.g., no hat, no zero-level context, no dial or descent imagery).
- 0:22.0 [qwen] QWEN: The scene does not show the action the narration describes (dial stuck on ten, inability to jump), as the frame shows only a character with a glowing “10 was” display but no context of jumping, a dial, or related action.
- 0:24.0 [qwen] QWEN: The scene does not show the action the narration implies (e.g., dial stuck, inability to jump/swim), as it depicts a static pizza scene with no relevant action or context.
- 0:26.0 [qwen] QWEN: The scene does not show the action the narration implies (a person unable to jump or swim, suggesting a static or grounded character in a non-pizza-related context).
- 0:27.2 [auto+auto+qwen+qwen] CHECK: z-fighting / shimmer / possible pop-in / Character floating in air with feet not on floor (not explicitly listed but implied by "floating mid-air" and "feet not touching any surface") — though L44 not in list, L64 / Character's head/body cut off by frame edge
- 0:28.8 [cut] L34: audio jumps +35 dB across the cut
- 0:30.2 [auto] CHECK: z-fighting / shimmer
- 0:31.3 [cut] L34: audio jumps +18 dB across the cut
- 0:40.0 [qwen] QWEN: The frame does not show the action described in the narration (wind tearing down main street, dial spinning down to 2 then 1 then 0), as it only shows a static glowing green clock with “1” and “Then” against a rainy yellow background.
- 0:43.2 [auto+qwen+qwen] CHECK: z-fighting / shimmer / A card or element is cut off by the frame edge (text “the” and laughing emoji may be partially cut off or not fully framed) / Characters float in the air: feet are not on the painted ground or floor line in wide and street shots
- 0:45.2 [auto+qwen+qwen] CHECK: z-fighting / shimmer / Character floating in air without ground or surface contact, violating standard scene grounding rules. / Scene does not show the action described in narration (e.g., bakery, clock tower, dials turning) — only a generic floating character in dark sky.
- 0:48.0 [qwen+qwen+qwen] QWEN: Characters float in the air: feet are not on the painted ground or floor line in wide and street shots / Hero panel sits off / camera/framing inside a vehicle or scene makes characters tiny or randomly placed; car seen from an impossible angle
- 0:50.0 [qwen+qwen] QWEN: The frame does not show a road or street running sideways across the frame as expected for a street scene. / The frame does not show the action described in the narration (clock tower, dials, wind, etc.) — it shows a LEGO character with a
- 0:52.0 [qwen+qwen] QWEN: A card or element is cut off by the frame edge (the word “So” appears below the character, suggesting dialogue or narration — possibly cut off or not fully framed) / Characters float in the air: feet are not on the painted ground or floor line
- 0:54.0 [qwen] QWEN: The frame does not show the action described in the narration (hooking arm around flagpole, turning dial, etc.) — only a timer and emoji.
- 0:56.0 [qwen] QWEN: The scene does not show the action described in the narration (hooking arm around flagpole, turning dial, counting up to 11) — only a glowing clock and abstract background.
- 0:58.0 [qwen+auto] QWEN: The narration describes a physical action involving a flagpole, dial, skidding, and grabbing an ankle, but the frame shows only a glowing clock, rain, and a floating emoji — no action or environment matching the narration. / z-fighting / shimmer
- 1:00.0 [qwen] QWEN: The scene does not show the action described in the narration (skidding, grabbing ankle, wind pulling), as the description only mentions a character extending an object toward a wall with an emoji.
- 1:01.7 [auto+qwen] CHECK: z-fighting / shimmer / Character floating in air with feet not touching ground — violates L44 (not listed, but implied by L64 and L44-like rule) — but since L44 isn't in the list, we check L64: “Characters float in the air:
- 1:04.0 [qwen] QWEN: Characters standing on a platform instead of a road or floor (not explicitly listed, but implied by “not on a road or floor” — though L44 isn’t in the list, the closest match is L64, which is about feet not on ground/floor in
- 1:06.0 [qwen+qwen] QWEN: characters seated without a chair/bed under them / narration about being heavy and not moving, but scene shows no context of weight, rest, or physical state
- 1:08.0 [qwen] QWEN: The scene does not show the action the narration describes (kids turning dials up to 10 to walk next), as the description only mentions characters counting “2” and “10” without showing any dial, kid, or walking action.
- 1:10.0 [qwen+qwen] QWEN: The narration mentions “walk next to me” and “anchor he,” implying a specific scene (e.g., a person walking beside someone, / The road/street is not described as running sideways across the frame — it’s implied to be absent or generic.
- 1:12.0 [qwen+qwen+qwen] QWEN: character sitting without a chair/bed under them (lower body cut off, no feet visible) / very dark frame where the subject is hard to see — not applicable (bright colors described) / wrong map/India — not applicable (no
- 1:14.0 [qwen+qwen+qwen] QWEN: camera/framing inside a vehicle or scene makes characters tiny or randomly placed; car seen from an impossible angle / character sitting on air, no chair/bed under them / hero panel sits off to one side with empty space when nothing else shares
- 1:14.7 [cut] L34: audio jumps +20 dB across the cut
- 1:16.0 [qwen] QWEN: The narration mentions "on anchor he says i don't mind," but the frame shows no anchor, no person speaking, and no context suggesting the action being described.
- 1:18.0 [qwen+qwen+qwen] QWEN: Character's head partially obscured by floating emoji, cut off by frame edge / Floating emoji (a prop) obscures character’s head — not a card or graph line / Floating emoji appears as a later element (not a ghost) — but

## Cuts: 34 found, 4 with an audio jump (L34). cuts.jpg = 6 sample cuts at 8 fps: is each one smooth?
motion.jpg = 8 fps strips at the first motion flags (L33): does anything flicker, pop or jump?

## Whole-file items
- CHECK logo + end card: look at /tmp/bt/qa_v7/zoom/logo_*.jpg (logo top-right inside safe zone, not over a face) and endcard.jpg (centred 'watch the full video' card)
- CHECK hook: /tmp/bt/qa_v7/zoom/first3s.jpg: shock line + subject face inside the first 1-3 s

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

## How to judge
On each flagged frame: real error -> fix + note; false alarm -> write 'ok' in the round note.
On the shots_NN sheets (one frame per shot): check EVERY thumbnail against the lessons list above - feet on the floor not walls/objects, every SEATED character really sitting (hips on the seat, feet on the floor, chair not taller than knee height, mound peak under the hips; checklist #98, Pushpam 8 Dec), props resting or held, car/people scale, road direction, images masked inside screens, framing vs bars, scene matches the VO.
If anything is unclear, pull just that moment: ffmpeg -ss T -t 4 -i FILE -vf fps=8,scale=480:-2,tile=8x4 out.jpg

## Listening (Gemini heard the audio) - full report: /tmp/bt/qa_v7/qa_listen.md
kind reel | 1.3 min | model gemini-3.5-flash-lite | AUDIO TOKENS 1993: VERIFIED (model received the audio)
Fix every HIGH/MEDIUM item it hears (confirm against voice_qa/qa_auto first; it can be wrong). Key lines:
