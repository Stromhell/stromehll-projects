# HANDOVER v2 - Ethan Klein (EK), Stormi Explain Everything
9 Dec 2026 04:51 UTC. Pushpam OK'd v19 ("It's good to go", 9 Dec 04:49 UTC).

- BOOKED: Zernio post 6b17efdc52f84bac3696a6c7, YouTube, Sat 12 Dec 2026 16:00 UTC (unchanged slot).
- Title: "Ethan Klein Broke 5 of His Own 6 Cheating Rules". Description + tags: launch/EK_Title_Description_v5.txt (chapters from v19).
- Video: production/full/ethan-klein_full_v19.mp4 (4:47, -14.3 LUFS). Thumbnail: launch/EK_Thumbnail_v5.jpg (mk_thumb_v5.js).
- Script v6: 01 Script/EK_script_v6.md (production/v2/script_v6.json). Rules first, fair-use short, "5 broken, 1 half kept".
- Pipeline: gen_v2.py (TTS with denoised ref, cache voice/gen_cache.json) -> build_v4.sh N (wt.py + timing.js + vo_clean + render + cues) -> full_mix_v4.py (cuts shots into script order, continuous music, 5 s end screen).
- Gate: gates/EK sim_EK_v4.json; panel raw 6.26; Pushpam EK-only rule: ignore topic freshness. Flash listen check 9 Dec 08:10 UTC (polish; re-swap only if a rebuild is made).
- Old versions kept: full v11-v18, scripts v2-v5, thumbs v1-v4, HANDOVER v1.
