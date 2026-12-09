# Handover: "How Gaza Was Changed Forever" (GZ, Stormi 2D)
BOOKED: YouTube Thu 10 Dec 2026 16:00 UTC (9:30 PM IST), Zernio post 6b17ef668a1bebf8d43fbd02 (stormiexplaineverything), thumbnail GZ_Thumbnail_v2 "GAZA, REDRAWN". Pushpam OK ("okay to all videos") 8 Dec 11:50 UTC. Later longs +48 h (reschedule-done-v1.md); Ethan Klein then takes Sat 12 Dec and shifts again.
Video gaza-changed_full_v3.mp4 (9:43, -14 LUFS) on Drive AI/Stormi Explain Everything/How Gaza Was Changed Forever (2D)/04 Renders (v1, v2 kept; 720p + share copies in project files 04 Renders). Text launch/GZ_Title_Description_v3.txt. Launch kit https://claude.ai/artifact/31vgaUCXnizV5PuvrdUtHz ; storyboard https://claude.ai/artifact/Wga3Rf89gfgEHNqsV6hUzf
Repo: 2d-history/gaza-changed on branch claude/project-thread-fdb1gl (engine from logan-janko). No reels made (15 ideas in build/data.py LAUNCH['reels']).
## Lessons for the next Stormi 2D video
- Run qa_listen (Gemini) on the full video BEFORE sharing: whisper can't hear accent. Respelling "Gah-zuh" made the clone say "Gazo" across 25 lines. Plain spellings (Gaza, Ariel Sharon, al-Ahli, Sde Teiman, Khan Younis, Sinai) read best; Salah al-Din -> "Sala-hud-deen". Test a new name with a short speak.py line + /tmp-style ask to Gemini before voicing.
- Gemini free tier = 20 flash requests/day shared by all threads; gemini-3.5-flash-lite still answers (less reliable, confirm its HIGH items with ebur128/voice_qa numbers).
- retake.py (production/): whisper must-words + voice_qa gate, keeps old takes in voice/old_takes. Override text loses later EXTRA respelling changes, so re-check overrides.
- Never run 3 speak.py (4.4 GB each) beside a render on the 15 GB box: OOM kills renders/takes. pgrep -f "x.sh" matches its own waiter (regex dot): use pgrep -fx.
- Project-files mount refuses ~600 MB files: keep the 1080p master on local disk + Drive, put share/720p copies in project files.

## v2 update (9 Dec 2026): audio rework + seats, FINAL = full v11
- Pushpam: VO noisy, score 9/10 on the audio check; later "still noise" + characters not sitting properly.
- Root cause of VO noise: the clone reference (pushpam-voice voice/pushpam.wav) is noisy (SQUIM PESQ 1.34), so every TTS line copies it. Fix: ChatterboxVC every finished line to a denoised copy (production/voice_vc/pushpam_ref_denoised.wav, vc_batch.py), rebuild vo with the original trim points (asm_vc.py, timing identical), then only highpass 80 + RNNoise mix .5. PESQ ~2.25 -> ~3.25 per act; whisper per line: no word changed. Heavy EQ/compression/room tone made it worse.
- Music: Kevin MacLeod tracks (incompetech, CC BY 4.0, credit in GZ_Title_Description_v4.txt). Mix: remix_v3_as_full_v11.py + combine_v3.sh.
- Seats: act2 grandma chair at knee height (figure y = floor), act6 dunes (quadratic peak was half height). Checklist v3.3 #98, qa_lean v5, lesson L114.
- Gemini 3.5-flash 3-chunk scores: v3 4.5 -> v11 8.8/7.0/8.5 (best). Runs swing ~1 pt; the remaining complaint is cloned-voice prosody. Pushpam chose "ship v11 as it is" (9 Dec 11:39 UTC).
- Booked post 6b17ef668a1bebf8d43fbd02 holds full v11 + description v4, Thu 10 Dec 16:00 UTC. Drive 04 Renders: full v9 (1AwxWtlj7V8HyJNwwRJSc0-I46zi3WZKz), v11 (1AF6MiEBQV2GnmtyArYhoFATi79GAKu0-).
- Next videos: run tools/audio-listen/squim_score.py on the VO and consider the denoised reference for the clone from the start.
