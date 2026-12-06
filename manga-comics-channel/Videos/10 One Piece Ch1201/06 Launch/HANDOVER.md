# One Piece 1201 "Shuri" handover (6 Dec 2026)

- BOOKED Wed 9 Dec 2026 23:00 UTC on YouTube @StormiKnowsAnime, Zernio post 6b15c22bcb45d7337295c167 (Pushpam OK 6 Dec 20:13 UTC). zernio_booked.json.
- Video: Renders/OP1201_ES_v2.mp4 (8:28). v1 had edge strips at 5:52 + 7:35 and true peak -0.6 dBTP; v2 = script v2 (aura bg on full-width Imu panel) + alimiter, peak -1.5 dBTP. Remaining qa_auto flags are cut leaks from the manga-page style (ignored).
- Kit https://claude.ai/artifact/FErEX7CagUojqu5XAw6AwN. Thumb thumb/OP1201_thumb_ES_v4_adobe.jpg (thumb_v1.py env + Adobe Photoshop auto tone).
- Pipeline: 04 Build Files/build_op1201.py (script_op1201_es_v2.txt), mangacut_v5, mix.py + alimiter. Music 05 Production/OP1201_music_v1.wav: Darkest Child, Five Armies, Unholy Knight (Kevin MacLeod CC BY). GIFs used: crowd-yelling, punch-himself, monkey, heartbreak, what-the, princess-crying, army-charge (use different ones for 1202). Art: masked_princess, shadow_ship, giant_king.
- Anime shift: GED Ep1-7 moved +48 h to 11, 13, 15, 17, 19, 21, 23 Dec 23:00 UTC (zernio_ged_shift_plus48h.json). Next free anime slot 25 Dec.
- Drive: refresh token expired 6 Dec; NOT uploaded yet. Empty Drive folder "Stormi Knows Anime/10 One Piece Ch1201" (id 1dn0HzhM2wjqUFr3M_ToFfnMtU4Te-Vap). Upload once token renewed.
- state.json one-piece last_done=1201. Next: 1202 via daily VIZ check (trig_01Xpt8EVzJETodSAyT6gZGtA).

## Update 6 Dec 20:20 UTC (Pushpam: "make sure recent chapter video go first")
- 1201 moved to Mon 7 Dec 23:00 UTC (earliest anime slot, 48 h after BC P2 live 5 Dec); Black Clover P3 (6b01cc86808cd1b68adf1573) moved to 9 Dec 23:00 UTC. GED Ep1-7 stay 11-23 Dec.
- STANDING RULE: each new One Piece chapter video books at the EARLIEST anime 23:00 UTC slot (48 h after the last live anime video), ahead of every queued not-yet-live anime video; those move back.

## Update 6 Dec 21:10 UTC (anime growth thread)
- Growth thread moved 1201 to Sun 6 Dec 23:30 UTC (post 6b15c22bcb45d7337295c167, verified on Zernio) and retitled it "ONE PIECE 1201 | ¡GUNKO es la PRINCESA SHURI! Imu la descubre y Harald fue ESCLAVO". Live 1199/1200 retitled the same way.
- For 1202 on: title starts "ONE PIECE NNNN |"; book as soon as QA passes (same day if possible), no 48 h gap for chapter videos, other anime move back; avoid the Shorts minutes 15:00, 20:00, 01:00 UTC (29 Shorts 7-16 Dec).

## Update 6 Dec 21:55 UTC (quality gate v3)
- Gate v2 = 83 (draft). v3 = script_op1201_es_v3.txt (Shuri face 0:00, open loop to Predicciones 1202 at 0:13, 13 s recap, 2:23 analysis block, Predicciones 1202 replaces Lo que viene), music OP1201_music_v2.wav (+ Impact Prelude), loudnorm -14 -> Renders/OP1201_ES_v3.mp4 10:41, I=-14.8, TP -1.2.
- GATE_OP1201_v3.json = 89/100 POST. Same Zernio post 6b15c22bcb45d7337295c167 back to scheduled Sun 6 Dec 23:30 UTC with v3 video, thumb v4_adobe, launch v2 text (zernio_booked_v3.json).
