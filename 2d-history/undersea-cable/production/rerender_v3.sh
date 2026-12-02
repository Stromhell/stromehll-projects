#!/bin/bash
cd /home/user/repo/2d-history
bash shared/render_act.sh undersea-cable 2 3 > undersea-cable/production/acts/act2/render_v3.log 2>&1 && cd undersea-cable/production && python3 remix.py 2 && cd ../.. && bash shared/combine_full.sh undersea-cable && cd undersea-cable/production/full && cp undersea-cable_full.mp4 UC_full_v2.mp4 && python3 /mnt/project-files/system/qa/qa_auto.py UC_full_v2.mp4 --kind full > /tmp/claude-0/ucqa/full_v2_auto.txt 2>&1; echo V3_DONE
