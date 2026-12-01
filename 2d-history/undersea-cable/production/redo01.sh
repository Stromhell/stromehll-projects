#!/bin/bash
cd "$(dirname "$0")/../.."; V=undersea-cable
TITLES=("Cold open" "Finding One" "Inside the Hose" "Ones and Zeros" "You Cut It" "The Secret Fleet" "Running Out of Room")
for n in ${1//,/ }; do a=$V/production/acts/act$n
  python3 shared/wt.py $V $n --check > $a/wt.log 2>&1 || { echo "wt fail $n"; continue; }
  (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"; echo "act$n timed $(tail -1 $a/wt.log)"
  bash shared/render_act.sh $V $n 2 > $a/render.log 2>&1 && echo "act$n rendered" || { echo "render fail $n"; tail -3 $a/render.log; }
done; echo REDO_DONE
