#!/bin/bash
# re-render after timing.json exists (no new wt): refresh timing.js -> render -> dry copy -> cues_v3. Usage: bash rerender_v4.sh 0,1
cd /home/user/stromehll-projects/2d-history; P=ethan-klein/production
for n in ${1//,/ }; do a=$P/acts/act$n
  k=1; while [ -e $a/timing_js_v$k.js ]; do k=$((k+1)); done; cp $a/timing.js $a/timing_js_v$k.js; (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $P/rerender.sh $n | grep -v RERENDER; cp $a/act$n.mp4 $a/act${n}_dry.mp4; python3 $P/mk_cues_v4.py $n
done; echo BUILD_DONE
