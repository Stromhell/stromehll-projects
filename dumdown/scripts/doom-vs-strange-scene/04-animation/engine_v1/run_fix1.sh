cd /tmp/eng; export NODE_PATH=$(npm root -g) SCR=/tmp/dvs
for n in 00 02 03 05; do SCR=/tmp/dvs bash render_acts_dvs.sh $n; done
OUT=/tmp/dvs/full/DumDown_DoomVsStrange_FULL_v2.mp4 SCR=/tmp/dvs /tmp/vt/cb/bin/python assemble_full_dvs.py
echo FIXDONE
