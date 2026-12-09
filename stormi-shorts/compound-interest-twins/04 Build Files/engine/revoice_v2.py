# Re-voice flat lines 1, 9, 13 (Pushpam 9 Dec 14:52 UTC). 3 takes each, keep all; pick later.
import os, subprocess, sys
PY = os.path.expanduser('~/.cache/pushpam-voice/venv/bin/python'); SPEAK = '/tmp/vk/pushpam-voice-kit/scripts/speak.py'
D = '/tmp/lt/production/voice/act1_raw_v2'
L = {1: ("My chest says I'll have zero at sixty-five. My twin brother's... says seven hundred thousand pounds.", [('0.62','0.40'),('0.7','0.38'),('0.55','0.42')]),
     9: ("My number climbed to three hundred and forty thousand. Not bad, right?!", [('0.6','0.40'),('0.68','0.38'),('0.55','0.42')]),
     13: ("So... what would your chest say?", [('0.6','0.40'),('0.7','0.38'),('0.65','0.36')])}
env = dict(os.environ, OMP_NUM_THREADS='4')
for i, (txt, sets) in L.items():
    for k, (en, pa) in enumerate(sets, 1):
        out = f'{D}/vo-{i:02d}_take{k}.wav'
        if os.path.exists(out): continue
        subprocess.run([PY, SPEAK, '--text', txt, '--energy', en, '--pace', pa, '--pause', '0.3', '--out', out], capture_output=True, cwd='/tmp', env=env)
        print(i, k, os.path.exists(out), flush=True)
print('DONE')
