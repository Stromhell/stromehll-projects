#!/bin/bash
# CFR re-encode scratch short -> Renders, copy cover, run qa_auto. usage: finalize.sh ID...
R="/mnt/project-files/manga-comics-channel/Videos/11 Shorts Growth Dec/Renders"; mkdir -p "$R"
for i in "$@"; do
  ffmpeg -y -v error -i /tmp/ska/out/SKA_${i}_v2.mp4 -vf fps=30 -c:v libx264 -preset fast -crf 21 -maxrate 7M -bufsize 14M -pix_fmt yuv420p -c:a aac -b:a 192k -ar 48000 -movflags +faststart "$R/SKA_${i}_v2.mp4"
  cp -n /tmp/ska/out/SKA_${i}_cover_v2.jpg "$R/"
  python3 /mnt/project-files/system/qa/qa_auto.py "$R/SKA_${i}_v2.mp4" --kind reel > /tmp/ska/qa_$i.md 2>&1
  echo "$i $(grep -m1 '^Result' /tmp/ska/qa_$i.md) $(grep -E '^\| FAIL' /tmp/ska/qa_$i.md | cut -c1-120 | tr '\n' ' ')"
done
