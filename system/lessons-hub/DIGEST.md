# Lessons digest - read before you start (all channels, 2026-12-11 20:10 UTC)

Add a lesson when you finish or when feedback arrives: `python3 /mnt/project-files/system/lessons-hub/hub.py add --channel <ch> --area <area> --rule "..." --evidence "..." --source pushpam|qa|performance|thread`
Tool/engine should improve: `hub.py upgrade --target <path> --change "..." --why "..."`; if you touch that tool, do it (new version) and `hub.py upgrade-done Uxx --result "..."`.
Frame/audio render mistakes: 116 lessons in system/qa/FEEDBACK-LESSONS.md, checked automatically by qa_lean (add with qa_learn.py). Channel gates: Stormi stormi-gate (>8/10), anime QUALITY-GATE (>=85/100).

## Animation (2)
- [all] Seated characters really sit (hips on seat, feet on floor, chair not above knee height) for the whole shot; props are gripped, not glued on. (H17)
- [all] Characters must ACT the verb in the VO (a punch is a real animated punch); no slide-show stills; nothing over characters or shoved to frame edges. (H18)

## Story (6)
- [stormi] Do not run the same angle a 3rd time in a row: check the last 2 videos of the same format; if both are under the channel median, change the angle or the subject. (H02)
- [stormi] Long videos stay 6-10 min unless the story truly needs more; anything over 12 min must show why in the simulation (each part earns its minute). (H03)
- [stormi] Story Shorts on Stormi must explain a real thing with real numbers (money, science, history) inside the story; a pure kids' fable scores ~7 because the explainer/UK/business personas swipe. (H07)
- [stormi] Tech, infrastructure and 'system' explainers need a named person plus a secret, fight or money stake; a mechanism-only topic ('why X crashes', 'cut this cable', 'systems collapsed') flops. Score topic pull low unless a known person drives the story. (H09)
- [stormi] Stories with one protagonist in a physical, high-stakes journey or incident (hijack, 5,000 km quest) beat ensemble or idea stories; in the brief, name the one person the viewer follows from minute 1. (H10)
- [stormi] Creator-drama is not dead: the collapse series sits at or above median (Jack Doherty 8.4/day, KSI 3.1/day, Linus 1.3/day vs median 1.7). Keep G02's cap on 3 in a row, but do not mark the angle as a loser; philosophy/self-help (Osho) is the weaker bet (1 sample). (H11)

## Script (2)
- [finance/dumdown/stormi] Weave short character skits/jokes between narration beats; a pure narration explainer loses people. Check new scripts against the best past script before storyboard. (H19)
- [all] Shorts: first line must make sense with zero context (no 'And then', 'Meanwhile'), shock line in second 1, subject face in 3 s, 20-45 s, no long-video intro line as the ending. (H20)

## Packaging (5)
- [stormi] Title names a person or thing UK viewers already know AND a concrete stake (money, number, count). Abstract or 'explained' SEO titles flop. (H01)
- [stormi] Search-style 'explained' titles work only for ONE specific, named, searched event (a flight number, an assassination, a named fall); whole-era or whole-life overviews ('entire history of Rome', 'early life 1889-1919') flop. Refines G01. (H08)
- [all] A topic that wins as a Short wins as a long too, and vice versa: when a Short is in a channel's top 3, make or push the long on the same topic within days. (H12)
- [all] On a young channel, a fresh news event or upcoming release with a named company/person beats evergreen advice or old recaps. (H13)
- [all] 'Entire history of X explained' titles flop; a question people search about ONE famous event works ('How did World War 1 start?'). (H14)

## Audio (3)
- [stormi] Audio must score 9/10 or better on the listen check before sharing (VO + music). (H06)
- [all] Any cloned voice (Stormi narrator, DumDown Spider-Man voice, freelance) must be generated from a DENOISED reference and scored with squim_score.py (PESQ ~3); never fix hiss later with EQ/compression/room tone (it makes PESQ worse). (H15)
- [all] Chatterbox swallows words in comma lists and some words ('stake', respelled names): whisper-check every take against the script and reword instead of respelling. (H16)

## Process (1)
- [all] When two video threads book at the same time, one shifts the queue first and the other waits, then shifts again; never both edit the calendar at once. (H21)

## Open upgrades (4) - do it if you touch the target
- U01 system/qa/qa_lean.py: Run tools/audio-listen/squim_score.py on the dry VO stem automatically and flag HIGH if PESQ < 2.5 (why: H-lesson cloned voice noise; Gaza/EK)
- U02 system/stormi-gate/stormi_gate.py: Add --channel profiles (dumdown, finance) with their own personas and pass marks so every long-video channel runs the same viral simulation (why: Pushpam 11 Dec: learn across threads; DumDown/Finance have no gate)
- U03 manga-comics-channel/00 Channel/QUALITY-GATE (gate json writer): Store title and youtube_id in every GATE_<ID>_vN.json so hub.py perf can match gate score to real views (why: hub perf join found 0 anime matches 11 Dec)
- U04 system/qa/groundcheck_2d.cjs: Add a seat check for rig_v5 engines: seated figure hip y must equal chair seatY (y - 47.6*s) within 3 px (why: seat pose lesson, checklist #98)

## What gets views right now (latest pull)
- stormi longs (23 judged, median 1.3/day): top Logan Paul Lost $100M by Refusing to Sell | He Owned the World's Silver Mountain. He Went | The flydubai FZ1073 hijacking explained: how ; bottom Cut This Cable and 99% of the Internet Rerout | Why Thomas Edison Tried to Destroy Nikola Tes | The entire history of Rome explained, from th
- anime longs (9 judged, median 2.2/day): top ¡ASÍ TERMINA DEMON SLAYER! Tanjiro se CONVIER | El verdadero poder del Mangekyo de Sarada | El golpe de Imu que sentenció a Elbaph | One ; bottom ¡LUFFY MONO ATACA A DORRY Y BROGY! Y la CARTA | ¡JULIUS NUNCA EXISTIÓ! Toda la HISTORIA de Bl | ONE PIECE 1201 | ¡GUNKO NO ES DRAGÓN CELESTIA
- anime shorts (48 judged, median 6.35/day): top ¡TANJIRO se convierte en el REY DEMONIO! 😱 El | ¡SARADA despierta su MANGEKYO y es BRUTAL! 🔥  | "MASÁCRALO" 😨 La orden más OSCURA de Boruto T; bottom GTA 6 mein bhi MEHNGAI 😭 Fast travel $100 #sh | PUBG player GTA 6 mein bhi LOOT nahi chhodta  | What if you could see one minute ahead? #Shor
- finance longs (13 judged, median 0.1/day): top Why did Outlook, US flights and Workday payro | Why did Nvidia stock crash? Nvidia lost $400  | How much money will GTA 6 make, and what happ; bottom Most Terrifying Financial Shift in the World  | This Time the Stock Market Crash Hits Everyth | Escaping the Rat Race: What School Failed to 
- dumdown longs (12 judged, median 3.75/day): top Dumbing Down ENTIRE Doomsday Trailer (All Sec | Doctor Doom's Entire Life Explained (Funny Re | Dumbing Down ENTIRE Loki: Season 1 & 2 (Anima; bottom Dumbing Down Agatha All Along For You (Agatha | Secret Invasion But It Makes Sense Now (Funny | Dumbing Down ENTIRE Ironheart (Animated Break
- dumdown shorts (1 judged, median 0.1/day): top Deleted video; bottom Deleted video
