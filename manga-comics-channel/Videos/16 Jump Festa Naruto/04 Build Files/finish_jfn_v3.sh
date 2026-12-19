#!/bin/bash
# JFN finish v3 (19 Dec): VO v3 (line 9 reworded, 0.9 s shorter) -> clips after 60 s moved 0.9 s earlier.
# JFN finish v2 (19 Dec 2026): v1 clips storm 16-23 / 52-56 carried English trailer captions, 148-152 is past the trailer end (123.7 s), PV 4-10 nearly black -> swapped for clean moments (31-36, 67.5-71.5, 60.5-64, 108-114) + storm 40-43.5 added.
# JFN finish v1 (19 Dec 2026, from finish_bo40p2_v2.sh): mix_v8 (VO -16 LUFS, music 0.16 ~22 dB under, SFX) -> 18 official clips
# (anime_clips_v2, 0.4 s crossfades, placed over the lines whose art would repeat: gate v7 no-repeat + clips rule v3 20-30%)
# -> prepend 6 s hook burst -> loudnorm -14 LUFS + alimiter, CFR 30.  Usage: finish_jfn_v1.sh BODY.mp4 OUT.mp4
set -e
B="$1"; OUT="$2"; T=/tmp/claude-0/jfn/fin3; mkdir -p $T
MC=/mnt/project-files/manga-comics-channel
PV=/tmp/jf/clips/boruto_pv.mp4; ST=/tmp/jf/clips/storm_connections_trailer.mp4
python3 $MC/Tools/mangacut/mix_v8.py "$B" $T/mix.mp4 --vo /tmp/claude-0/jfn/vo_norm_v3.wav --music /tmp/claude-0/jfn/bed.wav --bed-out $T/bed_stem.wav --music-vol 0.16
python3 "$MC/00 Channel/Tools/anime_clips_v2.py" insert $T/mix.mp4 $T/clips.mp4 \
  $ST:31.0:36.0@50.5 $PV:64.0:67.5@107.5 $ST:80.0:88.0@122.1 $ST:88.0:92.5@165.7 $PV:12.0:15.5@179.1 $ST:93.2:95.5@185.7 $ST:40.0:43.5@198.7 \
  $ST:96.0:99.0@213.4 $ST:64.0:67.5@225.1 $PV:56.0:60.0@238.1 $ST:28.0:31.0@256.6 $ST:60.5:64.0@278.1 $ST:76.0:80.0@285.3 \
  $ST:108.0:114.0@292.4 $PV:28.0:32.0@301.5 $PV:16.0:24.0@328.7 $ST:73.2:76.0@345.1 $ST:67.5:71.5@359.4 $ST:25.2:27.5@369.1
ffmpeg -v error -y -i /tmp/claude-0/jfn/hook_v1.mp4 -i $T/clips.mp4 -filter_complex \
 "[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[0:a]aresample=48000,volume=0.8[a0];[1:a]aresample=48000[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a];[a]loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.79:level=false,aresample=48000[ao]" \
 -map "[v]" -map "[ao]" -c:v libx264 -crf 19 -preset medium -r 30 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo done "$OUT"
