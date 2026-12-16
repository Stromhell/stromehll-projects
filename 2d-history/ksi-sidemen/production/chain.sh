#!/bin/bash
# KS chain: finish autoq 4,5 -> autoq 2,1 -> wait for voice -> retakes -> autoq 3,6,0
cd "$(dirname "$0")/../.."
while pgrep -f "autoq.sh 2,3,4,5" >/dev/null; do sleep 20; done
bash ksi-sidemen/production/autoq.sh 2,1
until grep -q VOICE_DONE /tmp/ks_voice.log; do sleep 20; done
(cd ksi-sidemen/production/voice && python3 retake/retake.py retake/jobs1.json) && echo RETAKE_DONE
bash ksi-sidemen/production/autoq.sh 3,6,0
echo CHAIN_DONE
