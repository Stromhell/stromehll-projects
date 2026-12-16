#!/bin/bash
# v4 per-act build after new VO: timing (wt.py) -> vo_clean (light denoise, Gaza G04) -> render -> cues_v3. Usage: bash build_v4.sh 0,1,2
cd /home/user/stromehll-projects/2d-history; V=ethan-klein; P=$V/production
for n in ${1//,/ }; do a=$P/acts/act$n
  for f in timing.json vo.wav vo_clean.wav cues_v3.json; do [ -f $a/$f ] || continue; k=1; while [ -e $a/${f%.*}_v$k.${f##*.} ]; do k=$((k+1)); done; cp $a/$f $a/${f%.*}_v$k.${f##*.}; done
  python3 shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; tail -3 $a/wt.log; continue; }
  grep -i "high\|wer" $a/wt.log | head -5
  k=1; while [ -e $a/timing_js_v$k.js ]; do k=$((k+1)); done; cp $a/timing.js $a/timing_js_v$k.js; (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  ( cd $P && ffmpeg -y -v error -i acts/act$n/vo.wav -af "highpass=f=80,arnndn=m=models/sh.rnnn:mix=0.5,volume=2dB,aresample=48000" -ac 1 acts/act$n/vo_clean.wav )
  bash $P/rerender.sh $n | grep -v RERENDER; cp $a/act$n.mp4 $a/act${n}_dry.mp4
  python3 $P/mk_cues_v4.py $n
done; echo BUILD_DONE
