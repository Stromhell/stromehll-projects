cd /tmp/eng; export NODE_PATH=$(npm root -g) SCR=/tmp/dvs
/tmp/vt/cb/bin/python mix_dvs.py 01 02 03 04 05 2>&1 | grep -v Warn
for n in 00 01 02 03 04 05; do SCR=/tmp/dvs bash render_acts_dvs.sh $n; done
/tmp/vt/cb/bin/python mk_endscreen_dvs.py
echo ALLDONE
