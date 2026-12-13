# Anime clips in every video - v2 (13 Dec 2026)
Pushpam 13 Dec 22:02-22:07 UTC: mix real anime clips into every Stormi Knows Anime video so it is not all black-and-white static pages; ~5 s each, **never more than 10 s per clip**. Sample approved for review: Videos/17 Anime Clips Sample/Renders/OP_SAMPLE_CLIPS_v2.mp4 (4 clips, 1.3-3.9 s, Elbaph trailer).

## Rules
- Each clip 2-5 s (hard max 10 s), at least 3 s of manga between clips, about 1 clip every 15-25 s (10-20% of runtime).
- Clip must show what the VO names at that moment (character, place, attack). Our VO + music keep playing; clip audio muted.
- Official footage only: official trailers / PVs / OP-ED (Toei, Crunchyroll, Netflix, studio), never pirated episode rips.
- Crop burned subtitles/credit text off (tool crops the bottom 26%); our logo stays top-right.
- Manga pages stay the backbone (spoiler/chapter proof); clips are colour and motion.
- Gate: counts toward Retention/Technical; listen check unchanged; repeat_frames rule still applies (no clip reused within a video).

## Sources (cloud yt-dlp on YouTube is bot-blocked; YouTube proxies are blocked by auto mode)
1. archive.org official trailers/PVs: `python3 "00 Channel/Tools/anime_clips_v2.py" find "<series> trailer"` then `get <identifier> src.mp4`.
2. Colab notebook in Pushpam's Chrome -> Drive (tools/clips-youtube-colab-download) for official YouTube trailers, when his browser is connected.
3. Pushpam drops clips into Drive AI/Stormi Knows Anime/Clip Sources.

## Build
`python3 "00 Channel/Tools/anime_clips_v2.py" insert BASE.mp4 OUT.mp4 src.mp4:6.0:9.9@4.64 src.mp4:15.2:18.94@40.16` (times = source in:out @ output start; pick word gaps from whisper word timestamps). Check stills at each insert before sharing.

## v2 (Pushpam 13 Dec 22:19 UTC): smooth transitions, all upcoming videos
- No hard cuts between manga and anime: every clip dissolves in and out (0.4 s alpha crossfade, built into anime_clips_v2.py).
- Pick clip moments that move in the same direction as the manga pan/zoom around them; avoid jumping from a dark clip to a white page (put a darker page next to dark clips, or start the clip on a lighter frame).
- Check stills at each in/out point (mid-dissolve should show both images blended, no flash).
