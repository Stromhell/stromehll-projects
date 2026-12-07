#!/bin/bash
# Re-render act0 after van-scale fix, once final2.sh is done.
cd "$(dirname "$0")/../.."; V=gaza-changed; P=$PWD/$V/production
while pgrep -f "final2.sh" >/dev/null; do sleep 30; done
n=0; a=$V/production/acts/act$n
python3 shared/wt.py $V $n --check > $a/wt.log 2>&1; (printf 'window.TIMING='; cat $a/timing.json) > $a/timing.js
bash $V/production/acts/mk.sh $n "Cold open"
mv $a/act$n.mp4 $a/act${n}_prev_$(date +%s).mp4; mv $a/act${n}_dry.mp4 $a/act${n}_dry_prev_$(date +%s).mp4
bash shared/render_act.sh $V $n 3 > $a/render.log 2>&1 && (cd $P && python3 remix.py $n > /tmp/remix$n.log 2>&1) && echo "act0 re-rendered" || echo "act0 refail"
