# Finance 19 VO: free local Kokoro-82M voices, one per character, no pitch shift (Pushpam: natural voices).
# v3 (2 Dec): synthesise sentence by sentence (Kokoro cut sentence ends mid-chunk).
# v2 (2 Dec): 12 ms fades + 90 ms gap at Kokoro chunk joins (voice_qa clipped-word fix).
# Usage: kv/bin/python tts19.py <out_dir> [shot ...]  -> <SHOT>.wav (24 kHz) + timing.json
import sys, json, os, numpy as np, soundfile as sf
sys.path.insert(0, '/mnt/project-files/finance-with-stromi/Videos/19 Generational Wealth From Nothing/01 Script')
from shots19 import SHOTS
from kokoro import KPipeline
VOICES = {"N": ("am_michael", 0.98), "MABEL": ("af_bella", 1.0), "DOT": ("af_nicole", 1.02), "WENDELL": ("am_puck", 1.05),
  "PIP": ("am_echo", 1.05), "GUS": ("am_onyx", 1.0), "RAY": ("am_eric", 1.02), "HANK": ("bm_george", 1.0), "OKAFOR": ("af_sarah", 0.98),
  "BANKER": ("am_adam", 1.0), "PLANNER": ("bf_emma", 0.98), "MECHANIC": ("am_santa", 1.0), "OWNER": ("bm_lewis", 0.96),
  "SON": ("am_liam", 1.08), "STROMI": ("am_liam", 0.98)}
SR = 24000; GAP_N, GAP_SKIT, PAD0, PAD1 = 0.28, 0.22, 0.45, 0.55
out = sys.argv[1]; only = set(sys.argv[2:]); os.makedirs(out, exist_ok=True)
tf = os.path.join(out, "timing.json"); timing = json.load(open(tf)) if os.path.exists(tf) else {}
P = {'a': KPipeline(lang_code='a', repo_id='hexgrad/Kokoro-82M'), 'b': None}
for s in SHOTS:
    if only and s['id'] not in only: continue
    if s.get('card') is not None:
        timing[s['id']] = {"dur": s.get('dur', 3.2), "lines": [], "card": s['card'], "sub": s.get('sub', '')}; continue
    buf = [np.zeros(int(SR * PAD0), np.float32)]; t = PAD0; lines = []
    for i, (who, text) in enumerate(s['lines']):
        v, sp = VOICES[who]; lc = v[0]
        if P[lc] is None: P[lc] = KPipeline(lang_code=lc, repo_id='hexgrad/Kokoro-82M')
        ch = []
        import re
        for sent in [z for z in re.split(r'(?<=[.!?])\s+', text) if z]:
          for x in P[lc](sent, voice=v, speed=sp):
              c = np.asarray(x[2]).astype(np.float32); f = int(SR * 0.012); c[-f:] *= np.linspace(1, 0, f); c[:f] *= np.linspace(0, 1, f); ch += [c, np.zeros(int(SR * 0.16), np.float32)]
        a = np.concatenate(ch[:-1])
        a = a / (np.abs(a).max() + 1e-6) * (0.85 if who == 'N' else 0.8)
        nz = np.where(np.abs(a) > 0.01)[0]
        if len(nz): a = a[max(0, nz[0] - 240): nz[-1] + 480]
        d = len(a) / SR; lines.append({"who": who, "t0": round(t, 3), "t1": round(t + d, 3), "text": text}); buf.append(a); t += d
        if i < len(s['lines']) - 1:
            g = GAP_N if (who == 'N' or s['lines'][i + 1][0] == 'N') else GAP_SKIT; buf.append(np.zeros(int(SR * g), np.float32)); t += g
    buf.append(np.zeros(int(SR * PAD1), np.float32)); t += PAD1
    sf.write(os.path.join(out, s['id'] + '.wav'), np.concatenate(buf), SR); timing[s['id']] = {"dur": round(t, 3), "lines": lines}
    print(s['id'], round(t, 1), flush=True)
json.dump(timing, open(tf, 'w'), indent=1)
