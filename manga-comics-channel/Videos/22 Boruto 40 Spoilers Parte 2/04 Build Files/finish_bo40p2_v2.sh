#!/bin/bash
# BO40P2 finish v2 (18 Dec 2026): v1 music sat 35 dB under the VO (inaudible) -> --music-vol 0.16 (~22 dB gap); true peak -0.9 -> alimiter 0.79 after loudnorm. v1: mix (mix_v8: VO -16 LUFS normalised first, music 0.04 + ducking, SFX) -> 7 official clip inserts
# (anime_clips_v2, 0.4 s crossfades) -> prepend 7 s hook burst -> final loudness pass (-14 LUFS, -1.5 dBTP) CFR 30.
# Usage: finish_bo40p2_v1.sh BODY.mp4 OUT.mp4   (BODY.timeline.json next to BODY, from mangacut)
set -e
B="$1"; OUT="$2"; T=/tmp/claude-0/fin; mkdir -p $T
MC=/mnt/project-files/manga-comics-channel
PV=/tmp/claude-0/clips/pv_kawaki.mp4; ST=/tmp/claude-0/clips/storm.mp4
python3 $MC/Tools/mangacut/mix_v8.py "$B" $T/mix.mp4 --vo /tmp/claude-0/vo_norm.wav --music /tmp/claude-0/bed.wav --bed-out $T/bed_stem.wav --music-vol 0.16
python3 "$MC/00 Channel/Tools/anime_clips_v2.py" insert $T/mix.mp4 $T/clips.mp4 \
  $PV:50.0:51.6@25.8 $ST:26.9:28.6@58.5 $PV:19.0:21.4@68.0 $PV:12.8:14.6@134.0 $PV:61.0:64.4@261.6 $PV:44.2:48.0@280.6 $PV:55.2:57.4@339.0
ffmpeg -v error -y -i /tmp/claude-0/hb/burst_v1.mp4 -i $T/clips.mp4 -filter_complex \
 "[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[0:a]aresample=48000,volume=0.8[a0];[1:a]aresample=48000[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a];[a]loudnorm=I=-14:TP=-2:LRA=11,alimiter=limit=0.79:level=false,aresample=48000[ao]" \
 -map "[v]" -map "[ao]" -c:v libx264 -crf 19 -preset medium -r 30 -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$OUT"
echo done "$OUT"
