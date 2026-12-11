# Retake lines 3, 4, 5 (missing number / misheard words). 3 takes each, kept for manual pick.
import os, subprocess
PY = os.path.expanduser('~/.cache/pushpam-voice/venv/bin/python'); SPEAK = '/tmp/vk/pushpam-voice-kit/scripts/speak.py'
L = {2: "My speed belt sets how fast I go, in metres a second. Today it is stuck, and it will not stop climbing.", 10: "Eleven thousand two hundred! Hit that, and we leave Earth forever!"}
for i, txt in L.items():
    for k, (en, pa) in enumerate(([('0.5', '0.42'), ('0.55', '0.4'), ('0.5', '0.42')] if i == 2 else [('0.7', '0.38'), ('0.72', '0.36'), ('0.68', '0.38')]), 1):
        out = f'/tmp/sd/production/voice/act1_raw/retake/vo-{i:02d}_v7_take{k}.wav'
        if os.path.exists(out): continue
        subprocess.run([PY, SPEAK, '--text', txt, '--energy', en, '--pace', pa, '--pause', '0.35', '--out', out], capture_output=True, cwd='/tmp', env=dict(os.environ, OMP_NUM_THREADS='4'))
        print(i, k, os.path.exists(out), flush=True)
print('DONE')
