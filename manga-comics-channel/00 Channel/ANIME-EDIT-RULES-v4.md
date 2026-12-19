# Anime edit rules v3 (18 Dec 2026 21:40 UTC) = v2 + E9/E10 (Pushpam 18 Dec 21:35 UTC: "make sure sound effects are added and the graphic slates you are creating are animated")
Source: 11 Shorts Growth Dec/00 Plan/studio-research/niche-edit/NICHE-EDIT-STUDY-2026-12-18.md (DonTmaui, RayXaX, Tigre de Bengala vs our Boruto 40). Applies to all NEW anime longs and the Shorts cut from them. Booked videos are not reworked.

E1 (v1): no recap before the first payoff; first reveal by 0:20-0:25.
E1b (v1): first 30 s = visual change every <=3 s; the thumbnail promise is on screen within 5 s.
E2 HOOK BURST: 0-8 s = 8-12 fast shots (0.4-0.7 s each) of the most dramatic anime clips/colour art for the topic, with an SFX hit on each, then a big title card (chapter + promise, e.g. "BORUTO 40: ¿SARADA MUERE?") by 6-8 s.
E3 RE-HOOK at 0:30-0:40: a second short montage (4-6 quick shots) plus a spoken open loop ("y lo peor viene en el minuto 5..."). Repeat a mini re-hook at each section change.
E4 FULL FRAME, COLOUR FIRST: no B&W page floating on black. Manga panels are cropped and zoomed to fill 16:9 (blurred colour backdrop of the same panel if needed), alternating with colour anime clips/colour art. Target: at least 60% of the runtime in colour.
E5 MOTION IN THE BODY: after 1:00, cut every 5-8 s, but the image never stands still (slow push-in/pan 3-6% per shot, vertical scroll on tall panels). No static frames over 2 s.
E6 SECTION TITLE CARDS: every 1.5-2.5 min, a big burned-in Spanish question card (2-5 words, yellow/white bold) that is also a YouTube chapter title.
E7 LENGTH: spoiler/theory longs aim for 9-14 min (when the material really supports it, never padded), with chapters in the description; Shorts stay cut-downs.
E8 PERSONA: the mascot logo reacts on screen (reaction GIF/emote layer) at 3+ key beats, and a recurring sign-off line, so the channel has a face.
Check before booking (add to the QUALITY-GATE retention score): run Tools/research/niche_cut_scan (in Chrome) or count cuts from the EDL: hook burst present? re-hook at 30-40 s? colour share >=60%? no static >2 s? Section cards present?
Next review: re-run the scan on our next 2 longs and on 3 more rival videos (Gear Five, OP Dice, PokeDra) in the 48 h check; compare 24 h/72 h views and Studio retention to the v1 videos.

E9 SOUND EFFECTS EVERYWHERE (Pushpam 18 Dec 21:35 UTC): every cut in the hook burst gets an SFX hit, and every title or section card gets a whoosh in and an impact. Every reveal or spoiler line gets a stinger, every zoom or push-in a riser or whoosh, and reaction-GIF beats a comic SFX. Target at least 1 SFX per 5 s in the first minute and at least 1 per 10 s after that. SFX sit about -7 dB under the voice peaks (no clipping, H-lesson "explosion clipping"). The music bed stays >=18 dB under the voice. qa_listen must not flag "no SFX" or "flat".
E10 ANIMATED SLATES, NEVER STATIC (Pushpam 18 Dec 21:35 UTC): every graphic slate (title card, section question card, lower third, "SPOILER" badge, end card, number or list card) animates in and out. Use at least one of: scale punch (0.85->1.05->1.0 in ~8 frames), slide or whip in, per-word or per-letter pop, shake on impact, glow or flash pulse, and a slow drift while on screen. A slate never holds a frozen frame for more than 0.5 s. Exit with a whip, zoom-out or flash, not a hard cut to nothing. Build with the motion kit (GSAP / motion-graphics skill / ffmpeg zoompan+overlay expressions) and keep the card style (bold yellow/white Spanish text, top-right logo safe).
Check before booking: the frame-diff scan shows motion on every slate window, and the listen check confirms SFX density.

## v4 (19 Dec 2026, 48 h check): E11 SHORT HOOK, NO TALKING BEFORE THE CONTENT
Evidence: our best long, OP1202 SPOILERS (x_j35t4gKz0, 120 views), keeps 60% at 0:30 but drops from ~90% to ~52% between 0:10 and 0:25, exactly where the script piles on a second tease, a "te explico al final" promise, a spoken "son spoilers de texto" disclaimer, and a subscribe ask (hook ran 49 s before "Resumen rápido"). After 0:25 the curve is flat until 3:30. Rivals this week: RayXaX 1202 (93K/22 h) names the chapter on a title card by 0-6 s and is inside the chapter by ~8 s; DonTmaui 1202 (5.5K views/h) runs two cut bursts (7-17 s and 27-46 s, ~40 cuts) with no talking-head preamble; Tigre de Bengala Boruto 40 (2K/h) bursts 0-7.5 s then goes straight to pages.
Rule E11:
- The hook is ONE reveal + ONE open loop and ends by 0:20. The first content beat (chapter title card / first page) starts by 0:20.
- No spoken disclaimer. "SPOILERS DE TEXTO · aún no oficiales" is an on-screen tag (animated per E10) during the hook, never a VO line.
- No subscribe ask in the first 90 s. Put it after the first full payoff (around 1:30-2:30) and/or at the end card.
- The "te explico al final" promise is allowed only as part of the single open loop, not as an extra line.
- Check: in the script, count words before the first content beat: at most ~45 Spanish words (about 20 s of VO).
Second leak (watch next): OP1202 SPOILERS loses another ~20 points between 3:30 and 4:50 (the "pacto de las profundidades" lore block). If the next spoiler long shows the same, E12 = lore blocks over 45 s get a mid re-hook card.
