#!/bin/bash
# EK: wait for each act's voice clips, then whisper-check + time, denoise VO, build, render, remix louder. Usage: bash autoq.sh 0,1,2,...
cd "$(dirname "$0")/../.."; V=ethan-klein
TITLES=("Cold open" "The Brand" "Mr Fair Use" "The Rulebook" "Suing the Reactors" "How It Came Apart" "Seven Stories")
for n in ${1//,/ }; do
  need=$(python3 -c "print(len([p for p in open('$V/production/voice/act$n.txt').read().split('\n\n') if p.strip()]))")
  until [ "$(ls $V/production/voice/act$n/vo-*.wav 2>/dev/null | wc -l)" -ge "$need" ]; do sleep 30; done
  sleep 5; a=$V/production/acts/act$n
  nice -n 5 python3 shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; tail -3 $a/wt.log; continue; }
  ffmpeg -y -loglevel error -i $a/vo.wav -af "highpass=f=70,afftdn=nr=14:nf=-42:tn=1,lowpass=f=12000" -ar 48000 -ac 1 -c:a pcm_s16le $a/vo.clean.wav && cp $a/vo.wav $a/vo.raw.wav && mv $a/vo.clean.wav $a/vo.wav
  (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"
  echo "act$n timed $(tail -1 $a/wt.log)"
  nice -n 10 bash shared/render_act.sh $V $n 2 > $a/render.log 2>&1 && nice -n 5 python3 $V/production/remix.py $n > $a/remix.log 2>&1 && echo "act$n rendered+remixed" || { echo "render fail $n"; tail -3 $a/render.log $a/remix.log; }
done; echo AUTOQ_DONE
