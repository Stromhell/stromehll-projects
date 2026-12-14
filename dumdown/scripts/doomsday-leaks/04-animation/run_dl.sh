cd /tmp/eng; export NODE_PATH=$(npm root -g) SCR=/tmp/dl TM=/tmp/dl/timing
/tmp/vt/cb/bin/python mix_dl.py 00 01 02 03 04 05 2>&1 | grep -v -i warn
for n in 00 01 02 03 04 05; do SCR=/tmp/dl bash render_acts_dl.sh $n; done
echo ALLDONE
