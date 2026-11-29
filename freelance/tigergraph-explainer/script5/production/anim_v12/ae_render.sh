#!/bin/bash
# v9 After Effects layer passes (resumable). usage: bash ae_render.sh OUTDIR
H=$(cd "$(dirname "$0")" && pwd); O=$1; F=$O/footage; mkdir -p $F; T=/tmp/v9ae
node $H/render_film.js /tmp/v9ae_d --dump $O/ae.json || exit 1
run() { # name hash from to sub alpha
  local out=$F/$1; [ -s $out ] && return 0; rm -rf $T
  if [ "$6" = 1 ]; then node $H/render_film.js $T --hash "$2" --from $3 --to $4 --sub $5 --alpha > $O/pass.log 2>&1 && cp $T/video.mov $out.tmp && mv $out.tmp $out
  else node $H/render_film.js $T --hash "$2" --from $3 --to $4 --sub $5 > $O/pass.log 2>&1 && cp $T/video.mp4 $out.tmp && mv $out.tmp $out; fi
  [ -s $out ] && echo "$1 done $(date +%H:%M:%S)" || { echo "$1 FAILED"; tail -4 $O/pass.log; }
}
python3 - "$O/ae.json" > $O/jobs.txt <<'PY'
import json,sys,math
a=json.load(open(sys.argv[1])); fl=lambda t: math.floor(t*30)/30; ce=lambda t: min(a['total'], math.ceil(t*30)/30)
for s in a['stations']: print(f"st{s['n']:02d}.mov mode=st&k={s['n']} {fl(s['on']):.4f} {ce(s['off']):.4f} 2 1")
w=sorted(a['chipWin']); m=[]
for x,y in w:
    if m and x<=m[-1][1]+.5: m[-1][1]=max(m[-1][1],y)
    else: m.append([x,y])
for i,(x,y) in enumerate(m): print(f"carry{i+1:02d}_{fl(x):.3f}.mov mode=carry {fl(x):.4f} {ce(y+.1):.4f} 2 1")
for i in range(4):
    x=i*41; y=min(a['total'],(i+1)*41)
    if x<a['total']: print(f"bg{i+1}.mp4 mode=bg {x} {y:.4f} 2 0"); print(f"net{i+1}.mov mode=net {x} {y:.4f} 1 1")
PY
while read n h a b s al; do run $n "$h" $a $b $s $al; done < $O/jobs.txt
echo "PASSES DONE: $(ls $F | wc -l) of $(wc -l < $O/jobs.txt)"
