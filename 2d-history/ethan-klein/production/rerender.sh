#!/bin/bash
# Rebuild + re-render acts (after a template/body fix). Keeps old renders as *_v1. Usage: bash rerender.sh 0,1,2
cd "$(dirname "$0")/../.."; V=ethan-klein
TITLES=("Cold open" "The Brand" "Mr Fair Use" "The Rulebook" "Suing the Reactors" "How It Came Apart" "Seven Stories")
for n in ${1//,/ }; do a=$V/production/acts/act$n
  for f in act$n.mp4 act${n}_dry.mp4; do [ -f $a/$f ] || continue; k=1; while [ -e $a/${f%.mp4}_v$k.mp4 ]; do k=$((k+1)); done; mv $a/$f $a/${f%.mp4}_v$k.mp4; done
  bash $V/production/acts/mk.sh $n "${TITLES[$n]}"
  nice -n 10 bash shared/render_act.sh $V $n 4 > $a/render.log 2>&1 && echo "act$n rendered" || echo "render fail $n"
done; echo RERENDER_DONE
