# Retake lines 3, 4, 5 (missing number / misheard words). 3 takes each, kept for manual pick.
import os, subprocess
PY = os.path.expanduser('~/.cache/pushpam-voice/venv/bin/python'); SPEAK = '/tmp/vk/pushpam-voice-kit/scripts/speak.py'
L = {13: "So she spun it down slowly, over two minutes. Any faster and we would black out. Would you stop at the speed of sound, or go for eleven thousand two hundred?"}
for i, txt in L.items():
    for k, (en, pa) in enumerate([('0.5', '0.42'), ('0.55', '0.42'), ('0.5', '0.4')], 1):
        out = f'/tmp/sd/production/voice/act1_raw/retake/vo-{i:02d}_v6_take{k}.wav'
        if os.path.exists(out): continue
        subprocess.run([PY, SPEAK, '--text', txt, '--energy', en, '--pace', pa, '--pause', '0.35', '--out', out], capture_output=True, cwd='/tmp', env=dict(os.environ, OMP_NUM_THREADS='4'))
        print(i, k, os.path.exists(out), flush=True)
print('DONE')
