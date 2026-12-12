# Plan + timeline v1 (12 Dec 2026)
- Slot: Mon 21 Dec 23:00 UTC is FREE on the anime Zernio calendar (checked 12 Dec; nearest anime longs 17 Dec Sarada, Shorts to 19 Dec). Spoiler videos (OP 1202 / Boruto 40) take earliest slots first if they land.
- 20 Dec 07:45-08:35 UTC: stage. ~09:30 UTC: collect official posts (X @Eiichiro_Staff/@OPcom_info, ONE PIECE YouTube, toei-anim.co.jp, one-piece.com), fill FACTS, grab official trailer stills/key visual (news use, credited).
- 20 Dec: script v1 -> script gate (>=85, viral >=7) -> Chatterbox VO (one process) -> frames (manga pages + fresh Animagine art + fresh GIFs) -> build (GV pipeline copied as *_jf_v1) -> mix (VO normalised to -16 LUFS first, fixed music gain, gap >=18 dB) -> qa_lean with --script + listen -> repeat_check -> video gate.
- Thumbnail: ElevenLabs cheapest image model, one generation, after the reveal.
- 21 Dec: final QA on the exact upload file, book 23:00 UTC via Zernio (anime key), gate json with title/youtube_id/zernio_post_id, HANDOVER.md here, Drive + repo.
- 22-23 Dec 20:10 UTC: Shorts S1/S2 (each >8/10), then Related Video set to the long in YT Studio via Pushpam's Chrome.
- Pipeline source: Videos/15 One Piece God Valley/04 Build Files (script -> vo_chatterbox_gv_v6 -> vo_tighten_v2 -> build_gv_v3 -> dedupe -> framefix -> fixshots -> Tools/mangacut/mangacut_v6b -> mix_gv_v5 -> master_gv_v1 -> qa_lean).
