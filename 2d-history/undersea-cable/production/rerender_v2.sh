#!/bin/bash
cd /home/user/repo/2d-history
for a in 2 3 5; do bash shared/render_act.sh undersea-cable $a 3 > undersea-cable/production/acts/act$a/render_v2.log 2>&1; echo "act$a rendered rc $?"; done
cd undersea-cable/production && python3 remix.py 2,3,5 && echo RERENDER_DONE
