# Naruto sellado TBV — handover v3 (13 Dec 2026)
Booked long (post 6b1c447928f12dc99a1584b7, Wed 16 Dec 23:00 UTC) now carries NST_ES_v10d.mp4 (swapped 13 Dec ~22:35 UTC, thumb v3b kept; 06 Launch/zernio_long_mediaswap_v2.json).
v10d = v9h + 4 official anime clips (Pushpam 13 Dec: real anime clips, ~5 s, max 10 s, smooth transitions), via anime_clips_v2.py (0.4 s crossfades):
- 0:40.6 Naruto+Hinata Kurama mode (Storm Connections trailer, archive.org youtube-8nleAz4z160, src 90.65-91.95) over "Naruto era el séptimo Jokague".
- 0:46.2 Kawaki face (Boruto official PV, archive.org nuevo-trailer-de-boruto-kawaki-vs-boruto-official-pv, 19.2-20.9) over "Kawaki entró a la casa de Naruto".
- 2:55.0 Kawaki eyes (PV 50.5-51.4) over "voy a matar a Boruto de verdad".
- 5:33.6 Kawaki Karma face (PV 66.2-69.8) over "Teoría uno: Kawaki cumple su plan".
Audio untouched (copied). Shorts unchanged (no insert inside their segments). qa_auto: decodes clean, 434.82 s, -14.7 LUFS / -1.5 dBTP; only old style flags. Stills incl. mid-dissolve: 05 Production/clips_stills_v10d.jpg.
Lesson: anime_clips_v2 pads source 0.2 s each side, so pick in/out 0.2 s inside the trailer's shot cuts (trailers cut every 1-2 s).
Tool: 04 Build Files/swap_long_media_v1.py POST VIDEO OUT.json (keeps thumbnail).
