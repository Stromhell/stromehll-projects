# capt.py : word-timed captions per Short. Whisper word times on the act's vo_clean.wav for each segment, aligned to the script words
# (timing.json text) so spelling/numbers follow the script; unmatched script words are interpolated. Writes caps/caps_ID.json (times on the clip timeline).
import json, os, re, sys, difflib, subprocess
from faster_whisper import WhisperModel
B = os.path.dirname(os.path.abspath(__file__)); G = '/home/user/stromehll-projects/2d-history/mrbeast-files/production/acts'; os.makedirs(B + '/caps', exist_ok=True)
m = WhisperModel('small.en', device='cpu', compute_type='int8', cpu_threads=2)
N2W = {'270': 'two hundred and seventy', '2023': 'twenty twenty three', '2025': 'twenty twenty five', '2021': 'twenty twenty one', '100': 'one hundred', '10': 'ten'}
def nz(w): return re.sub(r'[^a-z0-9]', '', w.lower())
FIX = {1: [('The clothes hanger.', 'Yes, the hanger.')]}
for R in json.load(open(B + '/reels.json')):
    if len(sys.argv) > 1 and str(R['id']) not in sys.argv[1].split(','): continue
    out, off = [], 0.0
    for S in R['segs']:
        a, t0, t1 = S['act'], S['t0'], S['t1']; SW = json.load(open(f'{G}/act{a}/timing.json'))['words'][S['wi']:S['wj'] + 1]
        for old, new in FIX.get(R['id'], []):  # timing.json text that differs from what the VO actually says
            o = old.split(); ws = [w['w'] for w in SW]
            for q in range(len(ws) - len(o) + 1):
                if ws[q:q + len(o)] == o: SW = SW[:q] + [dict(w=x, s=0, e=0) for x in new.split()] + SW[q + len(o):]; break
        subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-ss', str(t0), '-t', str(t1 - t0), '-i', f'{G}/act{a}/vo_clean.wav', '-ar', '16000', '-ac', '1', '/tmp/be_capseg.wav'], check=True)
        HW = []
        for s in m.transcribe('/tmp/be_capseg.wav', word_timestamps=True, language='en')[0]:
            for w in s.words:
                parts = N2W.get(nz(w.word), nz(w.word)).replace('-', ' ').split(); d = (w.end - w.start) / max(1, len(parts))
                for k, p in enumerate(parts): HW.append((nz(p), w.start + k * d, w.start + (k + 1) * d))
        sn = [nz(w['w'].replace('-', ' ')) for w in SW]; sn2 = []
        idx = []  # script tokens (split hyphens)
        for k, w in enumerate(SW):
            for p in w['w'].replace('-', ' ').split(): idx.append(k); sn2.append(nz(p))
        sm = difflib.SequenceMatcher(None, sn2, [h[0] for h in HW], autojunk=False); tm = {}
        for bl in sm.get_matching_blocks():
            for q in range(bl.size): tm.setdefault(idx[bl.a + q], [HW[bl.b + q][1], HW[bl.b + q][2]]); tm[idx[bl.a + q]][1] = HW[bl.b + q][2]
        for op in sm.get_opcodes():
            if op[0] != 'equal': print('  DIFF', op[0], sn2[op[1]:op[2]], [h[0] for h in HW[op[3]:op[4]]])
        ks = sorted(tm); print(R['id'], a, f'matched {len(ks)}/{len(SW)}')
        for k in range(len(SW)):
            if k in tm: continue
            p = max([q for q in ks if q < k], default=None); n = min([q for q in ks if q > k], default=None)
            ps = tm[p][1] if p is not None else 0.0; ne = tm[n][0] if n is not None else min(t1 - t0, ps + .4)
            gp = [q for q in range(len(SW)) if (p is None or q > p) and (n is None or q < n)]; j = gp.index(k); d = (ne - ps) / len(gp)
            tm[k] = [ps + j * d, ps + (j + 1) * d]
        for k, w in enumerate(SW): out.append(dict(w=w['w'], s=round(off + tm[k][0], 3), e=round(off + tm[k][1], 3)))
        off += t1 - t0
    json.dump(out, open(f'{B}/caps/caps_{R["id"]}.json', 'w'), indent=0); print(' '.join(f"{w['w']}[{w['s']:.1f}]" for w in out))
