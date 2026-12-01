#!/bin/bash
# Re-render queue: waits for chain, then renders each act number appended to /tmp/ks_rq.txt (one per line), keeping old mp4 as actN_vK.mp4.
cd "$(dirname "$0")/../.."
until grep -q CHAIN_DONE /tmp/ks_autoq2.log; do sleep 20; done
i=0
while true; do
  n=$(sed -n "$((i+1))p" /tmp/ks_rq.txt 2>/dev/null)
  if [ -z "$n" ]; then sleep 20; [ -f /tmp/ks_rq.stop ] && break; continue; fi
  i=$((i+1)); d=ksi-sidemen/production/acts/act$n; k=1; while [ -e $d/act${n}_v$k.mp4 ]; do k=$((k+1)); done
  [ -e $d/act$n.mp4 ] && mv $d/act$n.mp4 $d/act${n}_v$k.mp4
  (cd ksi-sidemen/production/acts && TT=$(sed -n 's/^<title>\(.*\)<\/title>.*/\1/p' act$n/act.html); true)
  bash shared/render_act.sh ksi-sidemen $n 3 > $d/render.log 2>&1 && echo "act$n rerendered" >> /tmp/ks_autoq2.log || echo "rerender fail $n" >> /tmp/ks_autoq2.log
done
