# HANDOVER: MrBeast's Contestants Spent 23 Years in His Rooms. Would You Stay? (MB)
Stormi Explain Everything, 2D, en-GB, Pushpam voice clone (louder). Thread started 16 Dec 2026 17:30 UTC from youtu.be/L4GTse33jyQ (research only).

## Booked (Zernio, YouTube stormiexplaineverything 6add4e45e997d795ad6dfc72)
- Long: 6b2311494a9c1872fd48cf92, Sun 20 Dec 2026 16:00 UTC. File production/full/mrbeast-files_full_v6.mp4 (4:43, -14.2 LUFS), thumb launch/MB_Thumbnail_v2.jpg (in-house), title/desc/tags launch/MB_Title_Description_v2.txt.
- Shorts (own long linked by name; 2-hourly link job adds URL): 1 6b231196e2419b17ee81f0a1 20 Dec 20:00; 2 6b2311991ca9dbd25c14177a 21 Dec 19:00; 3 6b23119be01483969d0332f9 22 Dec 19:00 UTC. Files reels/out/MB_Short_N_v2.mp4 + cover_v2; copy reels/MB_Shorts_copy_v1.md.
- Sister: BE "$270M raw burgers" 6b230c5c59d1d8b48648b9ea (18 Dec); cross-linked both ways.
- Queue shift: 05 Production/reschedule-done-v1.md. Next free long slot 8 Feb 16:00 UTC.

## Quality
- Gate v9 raw 7.91, DRAFT only on listen (6.5, clone voice cap) + G03 length <6 min; Pushpam approved (22:04 UTC).
- Pushpam review: "the glass room is gitching" -> random hash flicker in mb_kit glassRoom/lightPanels; smoothed sine flicker, v6. Lesson L133.
- Shorts qa_lean PASS (Short 2 "dark scene" warns = navy dashboard design, checked).

## Method notes for next thread
- Build: production/build_mb.sh N, full_mix_mb.py XF=4.5 MDB=-27 SDB=-13 VOG=1.35. Never use per-frame random hash for light flicker.
- Booking without API key: media_get_media_presigned_url + curl -T, then Zernio call_tool posts_create_post with media_items[].thumbnail + platformSpecificData.title + tags.
- Repo branch claude/project-thread-i4wak1 (no PR: no common history with default branch).
