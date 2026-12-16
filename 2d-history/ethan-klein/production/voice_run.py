# EK VO: one speak.py call per paragraph (LJ lesson), 2 workers x 2 threads. Usage: python3 voice_run.py [acts e.g. 0,1,2]
import os, sys, glob, subprocess, concurrent.futures as cf
PY = '/root/.cache/pushpam-voice/venv/bin/python'; SP = glob.glob('/root/.claude/skills/synced/*/pushpam-voice/scripts/speak.py')[0]
D = os.path.dirname(os.path.abspath(__file__)) + '/voice'
acts = [int(a) for a in (sys.argv[1] if len(sys.argv) > 1 else '0,1,2,3,4,5,6').split(',')]
jobs = []
for n in acts:
    paras = [p.strip() for p in open(f'{D}/act{n}.say.txt').read().split('\n\n') if p.strip()]
    os.makedirs(f'{D}/act{n}', exist_ok=True)
    for i, p in enumerate(paras, 1):
        if not os.path.exists(f'{D}/act{n}/vo-{i:02d}.wav'): jobs.append((n, i, p))
env = dict(os.environ, OMP_NUM_THREADS='2', MKL_NUM_THREADS='2')
def run(j):
    n, i, p = j; tmp = f'{D}/act{n}/take_{i:02d}.wav'
    r = subprocess.run([PY, SP, '--text', p, '--out', tmp, '--energy', '0.45', '--pace', '0.42', '--pause', '0.4'], capture_output=True, text=True, env=env, cwd='/tmp')
    if r.returncode == 0 and os.path.exists(tmp): os.rename(tmp, f'{D}/act{n}/vo-{i:02d}.wav'); return f'act{n} vo-{i:02d} ok'
    return f'act{n} vo-{i:02d} FAIL {r.stderr[-300:]}'
with cf.ThreadPoolExecutor(2) as ex:
    for m in ex.map(run, jobs): print(m, flush=True)
print('VOICE_DONE')
