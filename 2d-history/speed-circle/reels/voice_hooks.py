# SC (Kai Cenat) Shorts hook + CTA VO in Pushpam's clone (same Chatterbox setup as production/gen_sc.py: denoised ref, whisper-gated takes).
# Lines from voice/$LF (default hooks_v1.txt): lines 1..n-1 -> voice/hooks/vo-0N.wav, last line -> voice/cta.wav. Never overwrites (adds _vN).
import os, re, sys, difflib
B = os.path.dirname(os.path.abspath(__file__)); V = B + '/voice'
LINES = [l.strip() for l in open(V + '/' + os.environ.get('LF', 'hooks_v1.txt')) if l.strip()]
SAY = [(r'\bIShowSpeed\b', 'I Show Speed'), (r'\bStormi\b', 'Stormy')]
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
import torch, torchaudio as ta, numpy as np, scipy.signal as ss
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
torch.set_num_threads(int(os.environ.get('THR', 3)))
REF = '/home/user/stromehll-projects/2d-history/speed-circle/production/voice_vc/pushpam_ref_denoised.wav'
TAKES = int(os.environ.get('TAKES', 4))
model = ChatterboxTTS.from_pretrained(device='cpu'); wm = WhisperModel('small.en', device='cpu', compute_type='int8')
NUM = set('zero one two three four five six seven eight nine ten twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million'.split())
AL = {'stormy': 'stormi', 'kai': 'kai', 'cenat': 'cenat', 'kye': 'kai', 'ky': 'kai', 'senat': 'cenat', 'cenet': 'cenat', 'sennet': 'cenat', 'senate': 'cenat', 'ishowspeed': 'i show speed'}
def norm(t):
    t = t.lower().replace('-', ' ').replace('’', "'").replace('3.7', 'three point seven').replace('$', ''); t = re.sub(r"'(s|d|re|ll|ve|t)\b", '', t); t = re.sub(r"[^a-z ]", ' ', t)
    out = []
    for w in t.split():
        w = AL.get(w, w)
        for w in w.split():
            if w and w not in ('and', 'the', 'a', 'of', 'on', 'our'): out.append(w)
    return out
def score(wav, target):
    a = ss.resample_poly(wav.squeeze(0).numpy(), 16000, model.sr).astype(np.float32)
    heard = ' '.join(s.text for s in wm.transcribe(a, language='en')[0])
    T, H = norm(target), norm(heard); sm = difflib.SequenceMatcher(None, T, H)
    r = sum(b.size for b in sm.get_matching_blocks()) / max(len(T), 1) - .15 * max(0, len(H) - len(T))
    dur = wav.shape[1] / model.sr; wps = len(target.split()) / max(dur, .1)
    if wps < 2.0 or wps > 4.6: r -= .3
    return r, heard.strip(), dur
sel = [int(x) for x in sys.argv[1].split(',')] if len(sys.argv) > 1 else range(1, len(LINES) + 1)
for i in sel:
    t = LINES[i - 1]; best = None
    for k in range(TAKES):
        w = model.generate(say(t), audio_prompt_path=REF, exaggeration=.62, cfg_weight=.42); r, h, d = score(w, t)
        print(f'L{i} take{k} {r:.2f} {d:.2f}s | {h}', flush=True)
        if best is None or r > best[0]: best = (r, w, h)
        if r >= .99 and k >= 1: break
    if best[0] < .85: print(f'LOW L{i} {best[0]:.2f}', flush=True)
    base = f'{V}/cta' if i == len(LINES) else f'{V}/hooks/vo-{i:02d}'; out = base + '.wav'; n = 2
    while os.path.exists(out): out = f'{base}_v{n}.wav'; n += 1
    ta.save(out, best[1], model.sr); print(f'WROTE {out} score {best[0]:.2f} heard: {best[2]}', flush=True)
print('ALL_DONE')
