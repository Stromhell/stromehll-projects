#!/bin/bash
# HB per-act build after VO: copy line clips -> voice/actN, wt.py timing (+ timing.js), vo_clean (light RNNoise, G04), render, cues_v3.
# Never overwrites: old timing/vo/renders kept as _vN. Usage: bash hb_build.sh 0,1,2
cd /home/user/stromehll-projects/2d-history; V=habsburg-gibraltar; P=$V/production; PY=/root/.cache/pushpam-voice/venv/bin/python
TITLES=("Cold open" "The gallery" "The jackpot" "Keep it in the family" "The bill" "The bewitched king" "Britain's rock")
for n in ${1//,/ }; do a=$P/acts/act$n; d=$P/voice/act$n; mkdir -p $d
  if ls $d/vo-*.wav >/dev/null 2>&1; then k=1; while [ -e $P/voice/old_act${n}_v$k ]; do k=$((k+1)); done; mkdir -p $P/voice/old_act${n}_v$k; mv $d/vo-*.wav $P/voice/old_act${n}_v$k/; fi
  j=1; for L in $($PY -c "import json;print(' '.join(map(str,json.load(open('$P/voice/act_lines.json'))['$n'])))"); do cp $P/voice/lines/vo-$(printf %02d $L).wav $d/vo-$(printf %02d $j).wav; j=$((j+1)); done
  for f in timing.json vo.wav vo_clean.wav cues_v3.json; do [ -f $a/$f ] || continue; k=1; while [ -e $a/${f%.*}_v$k.${f##*.} ]; do k=$((k+1)); done; cp $a/$f $a/${f%.*}_v$k.${f##*.}; done
  $PY shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; tail -3 $a/wt.log; continue; }
  grep -i "high\|wer" $a/wt.log | head -5
  k=1; while [ -e $a/timing_js_v$k.js ]; do k=$((k+1)); done; cp $a/timing.js $a/timing_js_v$k.js; (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  ( cd $P && ffmpeg -y -v error -i acts/act$n/vo.wav -af "highpass=f=80,arnndn=m=models/sh.rnnn:mix=0.5,volume=2dB,aresample=48000" -ac 1 acts/act$n/vo_clean.wav )
  for f in act$n.mp4 act${n}_dry.mp4; do [ -f $a/$f ] || continue; k=1; while [ -e $a/${f%.mp4}_v$k.mp4 ]; do k=$((k+1)); done; mv $a/$f $a/${f%.mp4}_v$k.mp4; done
  bash $P/acts/mk.sh $n "${TITLES[$n]}"
  nice -n 10 bash shared/render_act.sh $V $n 4 > $a/render.log 2>&1 && echo "act$n rendered" || { echo "render fail $n"; tail -3 $a/render.log; }
  cp $a/act$n.mp4 $a/act${n}_dry.mp4; python3 $P/mk_cues_v4.py $n
done; echo BUILD_DONE
