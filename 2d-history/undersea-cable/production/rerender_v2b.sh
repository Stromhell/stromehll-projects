#!/bin/bash
cd /home/user/repo/2d-history/undersea-cable/production
until grep -q RERENDER_DONE rerender_v2.log; do sleep 15; done
cd /home/user/repo/2d-history
for a in 0 4; do mv undersea-cable/production/acts/act$a/act${a}_dry.mp4 undersea-cable/production/acts/act$a/act${a}_dry_v1.mp4; bash shared/render_act.sh undersea-cable $a 3 > undersea-cable/production/acts/act$a/render_v2.log 2>&1; echo "act$a rendered rc $?"; done
cd undersea-cable/production && python3 remix.py 0,4 && echo RERENDER_B_DONE
