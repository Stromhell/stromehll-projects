# Finance 19 — You Build Generational Wealth From Nothing (handover)

- BOOKED: Finance Zernio, YouTube, Sat 19 Dec 2026 16:00 UTC (9:30 PM IST). Post 6b14e1f4a955c0da195cf39a (zernio_booked.json here). Pushpam OK'd the batch (Finance 17, 18, 19, 22, 23, 24) on 6 Dec 04:13 UTC ("Yes").
- Upload file: 03 Renders/19-Generational-Wealth-full_v3.mp4 (15:07, 1080p24 CFR, -14 LUFS, TP -1.6 dBTP). Drive: https://drive.google.com/file/d/1NYKNBAFd22lNZw4olTvzFOAe8t5SM17K/view
- Launch kit: https://claude.ai/artifact/WiwJ8EgBYfQbhQ9UJaTF8E (title exact, thumb_v1, description_v1 with chapters, tags_v1, pinned comment).
- Story "The Shoebox": Mabel Greene, $212 in 1985 -> floor jar, debt payoff, 401(k) match, index fund, laundromat, beneficiary forms, granddaughter Dot. 50 shots, 10 acts, 15 Kokoro voices.
- Build: three.js rubber-hose (build19 tgz + acts19_body_v3.js + sets19_v2.js in 04 Build Files). Mix scripts in 03 Audio (mix19_head/foley/tail; mix19_v2.wav = dead-air fill + limiter).

## Lessons for the next Finance video
- Kokoro clips sentence ends inside long chunks: synthesise sentence by sentence (tts19_v3.py) and re-run voice_qa.
- Look at an 8 s contact sheet of the full video yourself: it caught black car glass (metal 0x1a2430 glass in garage3 reads as a black slab) and edge-cut wallet cards that qa_auto missed.
- qa_auto "z-fighting" in laundry sets = spinning washer drums; "black" = cards. Not real faults.
- Full-video Qwen pass takes ~3.5 h on CPU and hits the background limit: run qa_lean --no-qwen on the full and Qwen on changed acts only.
- ElevenLabs credits ran out 2 Dec (40 left): thumbnail made in-house from a clean 3D still + code text.
