#!/bin/bash
# Re-render given acts (after fixes). Usage: rerender.sh WAITFOR n [n...]  (waits while a process matching WAITFOR runs)
cd "$(dirname "$0")/../.."; V=gaza-changed; P=$PWD/$V/production; W=$1; shift
TITLES=("Cold open" "The Seal" "Go South" "The Hospital and the Trucks" "Five Fingers" "The Grid" "The Other Front")
[ "$W" != none ] && while pgrep -fx "$W" >/dev/null; do sleep 20; done
for n in "$@"; do a=$V/production/acts/act$n
  python3 shared/wt.py $V $n --check > $a/wt.log 2>&1; (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"; ts=$(date +%s)
  mv $a/act$n.mp4 $a/act${n}_prev_$ts.mp4; mv $a/act${n}_dry.mp4 $a/act${n}_dry_prev_$ts.mp4
  bash shared/render_act.sh $V $n 3 > $a/render.log 2>&1 && (cd $P && python3 remix.py $n > /tmp/remix$n.log 2>&1) && echo "act$n re-rendered" || echo "act$n refail"
done; echo RR_DONE
