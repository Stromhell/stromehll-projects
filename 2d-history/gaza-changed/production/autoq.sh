#!/bin/bash
# Wait for each act's voice clips, then time + build + render it. Usage: bash autoq.sh 0,1,2,...
cd "$(dirname "$0")/../.."; V=gaza-changed
TITLES=("Cold open" "The Seal" "Go South" "The Hospital and the Trucks" "Five Fingers" "The Grid" "The Other Front")
for n in ${1//,/ }; do
  need=$(python3 -c "print(len([p for p in open('$V/production/voice/act$n.txt').read().split('\n\n') if p.strip()]))")
  until [ "$(ls $V/production/voice/act$n/vo-*.wav 2>/dev/null | wc -l)" -ge "$need" ]; do sleep 30; done
  sleep 10; a=$V/production/acts/act$n
  nice -n 5 python3 shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; tail -3 $a/wt.log; continue; }
  (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"
  echo "act$n timed $(tail -1 $a/wt.log)"
  nice -n 10 bash shared/render_act.sh $V $n 2 > $a/render.log 2>&1 && echo "act$n rendered" || { echo "render fail $n"; tail -3 $a/render.log; }
done; echo AUTOQ_DONE
