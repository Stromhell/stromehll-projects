# MB VO: Chatterbox TTS prompted with the DENOISED Pushpam reference (G04), sentence takes whisper-gated (best of N).
# Usage: gen_mb.py ACT[,ACT] [--takes 3] [--only 3,5]   -> voice/actN/vo-NN.wav (old takes kept as old_vo-NN_vK.wav)
import os, re, sys, json
P = os.path.dirname(os.path.abspath(__file__)); V = P + '/voice'
SAY = [(r'\bIShowSpeed\b', 'I Show Speed'), (r'\bA M P\b', 'A M P'), (r'\bFaZe\b', 'Faze'), (r'\bAdin\b', 'Aiden'), (r'\bD.Amelio\b', 'Dee Amelio'),
       (r'time-lapse', 'time lapse'), (r'main-channel', 'main channel')]
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
import torch, torchaudio as ta, numpy as np, scipy.signal as ss, difflib
torch.set_num_threads(int(os.environ.get('THREADS', 4)))
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
REF = P + '/voice_vc/pushpam_ref_denoised.wav'
TAKES = int(sys.argv[sys.argv.index('--takes') + 1]) if '--takes' in sys.argv else 3
ONLY = [int(x) for x in sys.argv[sys.argv.index('--only') + 1].split(',')] if '--only' in sys.argv else None
EN, PACE, GAP = float(os.environ.get('EN', .5)), float(os.environ.get('PACE', .42)), .35
model = ChatterboxTTS.from_pretrained(device='cpu'); wm = WhisperModel('small.en', device='cpu', compute_type='int8')
NUM = set('one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million point first second'.split())
AL = {'mister': 'mr', 'mrbeast': 'mr beast', 'beast': 'beast', 'stormy': 'stormi'}
def norm(t):
    t = re.sub(r"[^a-z0-9' ]", ' ', t.lower().replace('-', ' ').replace('’', "'")); out = []
    for w in t.split(): out += AL.get(w, w).split()
    return [w for w in out if not re.search(r'\d', w) and w not in NUM and w not in ('and', 'the', 'a', 'of')]
def score(wav, target):
    a = ss.resample_poly(wav.squeeze(0).numpy(), 16000, model.sr).astype(np.float32)
    heard = ' '.join(s.text for s in wm.transcribe(a, language='en')[0])
    tn, hn = norm(target), norm(heard)
    r = difflib.SequenceMatcher(None, tn, hn).ratio() - .1 * max(0, len(hn) - len(tn) - 1)
    wps = len(target.split()) / max(wav.shape[1] / model.sr, .1)
    if wps < 1.6 or wps > 4.2: r -= .3
    return r, heard.strip()
def sentences(block):
    out = []
    for s in re.split(r"(?<=[.!?])\s+", ' '.join(block.split())):
        if len(s.split()) > 30: out += [c.strip() for c in re.split(r"(?<=[,;:])\s+", s) if c.strip()]
        elif s: out.append(s)
    return out
gap = torch.zeros(1, int(model.sr * GAP)); LOG = open(V + '/gen.log', 'a')
for a in [int(x) for x in sys.argv[1].split(',')]:
    paras = [p.strip() for p in open(f'{V}/act{a}.txt').read().split('\n\n') if p.strip()]
    os.makedirs(f'{V}/act{a}', exist_ok=True)
    for l, t in enumerate(paras, 1):
        if ONLY and l not in ONLY: continue
        audio = []
        for s in sentences(say(t)):
            best = None
            for k in range(TAKES):
                en = EN + (.15 if a == 0 and l <= 2 else 0)
                w = model.generate(s, audio_prompt_path=REF, exaggeration=en, cfg_weight=PACE); r, h = score(w, s)
                print(f'act{a} vo-{l:02d} take{k} {r:.2f} | {s[:50]} | {h[:60]}', flush=True, file=LOG)
                if best is None or r > best[0]: best = (r, w)
                if r >= .95: break
            if best[0] < .85: print(f'LOW act{a} vo-{l:02d} {best[0]:.2f} {s}', flush=True, file=LOG)
            audio += [best[1], gap]
        out = f'{V}/act{a}/vo-{l:02d}.wav'; k = 1
        while os.path.exists(f'{V}/act{a}/old_vo-{l:02d}_v{k}.wav'): k += 1
        if os.path.exists(out): os.rename(out, f'{V}/act{a}/old_vo-{l:02d}_v{k}.wav')
        ta.save(out, torch.cat(audio[:-1], dim=1), model.sr); print(f'DONE act{a} vo-{l:02d}', flush=True, file=LOG)
print('ALL_DONE', file=LOG, flush=True)
