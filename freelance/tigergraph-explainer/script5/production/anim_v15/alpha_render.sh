#!/bin/bash
# v10 per-scene transparent clips (ProRes 4444, text included). usage: bash alpha_render.sh OUTDIR  (resumable)
H=$(cd "$(dirname "$0")" && pwd); O=$1; mkdir -p $O; T=/tmp/v10al_tmp
node $H/render_film.js /tmp/v10al_d --dump $O/ae.json || exit 1
python3 - "$O/ae.json" > $O/jobs.txt <<'PY'
import json,sys,math
a=json.load(open(sys.argv[1])); fl=lambda t: math.floor(t*30)/30; ce=lambda t: min(a['total'], math.ceil(t*30)/30)
for s in a['stations']: print(f"TG_S5_v10_scene{s['n']:02d}_alpha.mov {s['n']} {fl(s['on']):.4f} {ce(s['off']):.4f}")
PY
while read n k a b; do
  [ -s $O/$n ] && continue; rm -rf $T
  node $H/render_film.js $T --hash "mode=scene&k=$k" --from $a --to $b --sub 2 --alpha > $O/pass.log 2>&1 && mv $T/video.mov $O/$n
  [ -s $O/$n ] && echo "$n done $(date +%H:%M:%S)" || { echo "$n FAILED"; tail -4 $O/pass.log; }
done < $O/jobs.txt
echo "DONE $(ls $O/*.mov | wc -l)"
