#!/bin/bash
# After voice workers finish: fill gaps, retake Sinai lines, then time + build + render + remix every act.
cd "$(dirname "$0")"; P=$PWD
while pgrep -f "voice_gz.py" >/dev/null; do sleep 30; done
python3 voice_gz.py 0 1 > /tmp/vo_fill.log 2>&1; echo "fill done $(ls voice/act*/vo-*.wav | wc -l)"
python3 retake.py "2#4#Sinai#" "2#5#Sinai#" "6#7#Sinai#" 2>&1 | grep -E "take|SPEAK"
cd ../..; V=gaza-changed
TITLES=("Cold open" "The Seal" "Go South" "The Hospital and the Trucks" "Five Fingers" "The Grid" "The Other Front")
for n in 0 1 2 3 4 5 6; do
  a=$V/production/acts/act$n
  python3 shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; tail -3 $a/wt.log; continue; }
  (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"
  echo "act$n timed $(tail -1 $a/wt.log | cut -c1-200)"
  [ -f $a/act$n.mp4 ] && mv $a/act$n.mp4 $a/act${n}_prev_$(date +%s).mp4
  bash shared/render_act.sh $V $n 3 > $a/render.log 2>&1 || { echo "render fail $n"; tail -3 $a/render.log; continue; }
  [ -f $a/act${n}_dry.mp4 ] && mv $a/act${n}_dry.mp4 $a/act${n}_dry_prev_$(date +%s).mp4
  (cd $P && python3 remix.py $n > /tmp/remix$n.log 2>&1) && echo "act$n rendered+remixed" || echo "remix fail $n"
done; echo FINAL_DONE
