# GZ voice: one speak.py call per paragraph (OMP 2 threads), Pushpam clone. Usage: voice_gz.py WORKER NWORKERS
import sys, os, re, glob, subprocess, time
sys.argv_save = sys.argv[:]; sys.argv = ['x']
SH = '/root/repo/2d-history/shared'
src = open(f'{SH}/voice_batch.py').read().split("os.chdir(")[0]
g = {}; exec(src, g)
EXTRA = [(r"\bUNRWA\b", 'Un-rah'), (r"\bNetzarim\b", 'Net-sah-reem'), (r"\bPhiladelphi\b", 'Fila-del-fee'), (r"\bMorag\b", 'Mo-rahg'),
 (r"\bal-Mawasi\b", 'al-Mah-wah-see'), (r"\bSalah al-Din\b", 'Sah-lah al-Deen'), (r"\bel-Sisi\b", 'el-See-see'), (r"\bal-Ahli\b", 'al-Ah-lee'),
 (r"\bal-Shifa\b", 'al-Shee-fah'), (r"\bSde Teiman\b", 'Sdeh Tay-mahn'), (r"\bKhan Younis\b", 'Kahn Yoo-nis'), (r"\bSinai\b", 'Sigh nigh'),
 (r"\bHamas's\b", 'Ha-mahss\'s'), (r"\bHamas\b", 'Ha-mahss'), (r"\bGaza's\b", 'Gah-zuh\'s'), (r"\bGaza\b", 'Gah-zuh'), (r"\bAriel Sharon\b", 'Ah-ree-el Sha-rone'),
 (r"\bNetanyahu\b", 'Net-an-yah-hoo'), (r"\bKarim Khan\b", 'Kah-reem Kahn'), (r"\bRafah\b", 'Rah-fah'), (r"\bAmnesty\b", 'Am-nes-tee'),
 (r"\bplus nine seven two\b", 'plus nine-seven-two'), (r"\bUN\b", 'U N'), (r"\bUK\b", 'U K'), (r"\bIsle of Wight\b", 'Isle of White')]
def respell(t):
    for a, b in EXTRA: t = re.sub(a, b, t)
    return g['respell'](t)
w, nw = int(sys.argv_save[1]), int(sys.argv_save[2])
V = '/root/repo/2d-history/gaza-changed/production/voice'
jobs = []
for a in range(7):
    paras = [p.strip() for p in open(f'{V}/act{a}.txt').read().split('\n\n') if p.strip()]
    os.makedirs(f'{V}/act{a}', exist_ok=True)
    open(f'{V}/act{a}.say.txt', 'w').write('\n\n'.join(respell(p) for p in paras) + '\n')
    for i, p in enumerate(paras, 1): jobs.append((a, i, respell(p)))
env = dict(os.environ, OMP_NUM_THREADS='2', MKL_NUM_THREADS='2')
for k, (a, i, txt) in enumerate(jobs):
    if k % nw != w: continue
    out = f'{V}/act{a}/vo-{i:02d}.wav'
    if os.path.exists(out): continue
    t0 = time.time()
    r = subprocess.run([g['PY'], g['SPEAK'], '--text', txt, '--energy', '0.45', '--pace', '0.42', '--pause', '0.4', '--out', out], capture_output=True, text=True, cwd='/tmp', env=env)
    print(a, i, 'rc', r.returncode, f'{time.time()-t0:.0f}s', (r.stdout + r.stderr)[-160:].replace('\n', ' | '), flush=True)
