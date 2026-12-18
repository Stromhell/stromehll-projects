# HANDOVER: How $3.7 Million Cost Kai Cenat His Friends (KC / speed-circle)
Stormi Explain Everything, 2D, en-GB, Pushpam voice clone (louder). Thread started 18 Dec 2026 15:17 UTC from youtu.be/-9CxVAZnVO0 (HJ Wizards, research only). Pushpam OK 18 Dec 21:31 UTC.

## Booked (Zernio, YouTube stormiexplaineverything 6add4e45e997d795ad6dfc72)
- Long: 6b25a6ae51caf5534fbe795e, Fri 25 Dec 2026 16:00 UTC. File production/full/speed-circle_full_v1.mp4 (5:46, -14.2 LUFS), thumb launch/KC_Thumbnail_v2.jpg (in-house), title/desc/tags launch/KC_Title_Description_v2.txt. A/B title: "Kai Cenat Spent $3.7 Million on His Friends. Was Speed Right?" (set in Studio if wanted).
- Shorts (own long named; 2-hourly link job adds URL): 1 6b25adb744ab0240b827607d 25 Dec 20:00; 2 6b25adb928f799fcb28c06fb 26 Dec 19:00; 3 6b25adba44ab0240b8276090 27 Dec 19:00 UTC. Files reels/out/SC_Short_1_v1, 2_v1, 3_v2 (+ covers); copy reels/SC_Shorts_copy_v1.md.
- Queue shift: 05 Production/reschedule-done-v1.md. Next free long slot 10 Feb 16:00 UTC.
- Launch kit: https://claude.ai/artifact/EUcxfFUPLqotzpwGdP8Z2P

## Quality
- Final gate KC v6 raw 6.8 DRAFT on listen 6.0 (clone-voice cap, HIGH = synthetic voice) + G06; Pushpam approved anyway (as MB/BE). Script gate stuck on G10 until Kai became sole lead.
- qa_auto FAIL 2:40-2:51 = rolling $ meter digits (false positive). Qwen 0:21 "children" = cartoon adults (Clover Boys), fine. Shorts qa_lean PASS.

## Method notes for next thread
- production/gen_sc.py (voice venv), build_sc.sh N, full_mix_sc.py XF=4.5 MDB=-27 SDB=-13 VOG=1.35, drive_up.py (no-overwrite Drive uploader).
- Chatterbox misfires on 1-2 word sentences: fold them into longer lines. Thumb page: assemble head.tmpl + body.js + foot.tmpl by hand (mk.sh is act-only).
- Shorts: act MP4s have burned subtitles, so reels re-render segments with subs off (/tmp/sc_reels/render_nosub.sh, gone after session; see reels/build_sc.py).
- Repo branch claude/project-thread-ukwqbo (no PR: no common history with default branch).
