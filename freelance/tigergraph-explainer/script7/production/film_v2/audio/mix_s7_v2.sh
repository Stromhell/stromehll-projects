#!/bin/bash
# Script 7 v2 mix (slow VO .76) (same chain as Script 3 v6 / Script 5 v16). usage: mix_s7_v2.sh WORKDIR OUT.mp4
# WORKDIR holds video.mp4 (one continuous film) and sc01.cues.json (sound cues from the animation, film time, no offset).
set -e
R=$1; OUT=$2; P=$(cd "$(dirname "$0")/.." && pwd); VO=${VO:-$P/vo/vo_track_v2.wav}; PLAN=$P/plan.json
TOTAL=$(python3 -c "import json;p=json.load(open('$PLAN'));print(round(p[-1]['start']+p[-1]['dur'],2))")
[ -f $R/music.wav ] || python3 $P/audio/music_v2.py $R/music.wav $TOTAL
python3 $P/audio/sfx_s7_v1.py $R/sc01.cues.json $TOTAL $R/sfx.wav
ffmpeg -y -loglevel error -i $R/video.mp4 -i $VO -i $R/music.wav -i $R/sfx.wav -filter_complex \
"[1:a]aresample=48000,pan=stereo|c0=c0|c1=c0,highpass=f=70,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,volume=1.3,asplit=2[vo][sc];\
[2:a]aresample=48000,volume=0.6[mu];[mu][sc]sidechaincompress=threshold=0.02:ratio=8:attack=20:release=450[mud];\
[3:a]aresample=48000,volume=0.55[fx];[vo][mud][fx]amix=inputs=3:normalize=0:duration=longest,lowpass=f=16000:poles=2,loudnorm=I=-14:TP=-2:LRA=11,aresample=192000,alimiter=limit=0.6:level=false:attack=0.5:release=40,aresample=48000[a]" \
-map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -ar 48000 -movflags +faststart -shortest $OUT
echo mixed $OUT
