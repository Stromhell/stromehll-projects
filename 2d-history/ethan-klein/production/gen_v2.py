# Script v2 VO: write new act texts from v2/script_v2.json and voice the kept lines from the DENOISED reference (G04),
# whisper-gated per sentence. Usage: gen_v2.py --texts   (write act texts)   |   gen_v2.py ACT[,ACT] [--takes 4]
import os, re, sys, json, glob, shutil
P = os.path.dirname(os.path.abspath(__file__)); V = P + '/voice'
S = json.load(open(P + '/v2/' + os.environ.get('SCRIPT', 'script_v4.json')))
def line_of(shot):
    a, k = shot.split('.'); a = int(a); k = int(k)
    return a, (k + 1 if a in (2, 3, 4, 5) else k)   # acts 2-5 number shots from 00
NEW = {line_of(s): t for s, t in S['order']}
SAY = [(r'\bKlein\b', 'Kline'), (r"\bHila's\b", "Heela's"), (r'\bHila\b', 'Heela'), (r'\bMr\b', 'Mister'), (r'\bHR\b', 'H R'), (r'\bTMZ\b', 'T M Z'),
       (r'Selfish\. Dishonest\. Hypocritical\. Pathetic\.', 'selfish, dishonest, hypocritical, and pathetic.'), (r'deserved no blame', 'deserved... no blame')]
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
if sys.argv[1] == '--texts':
    for a in range(7):
        for suf in ('.txt', '.say.txt'):
            f = f'{V}/act{a}{suf}'; k = 1
            while os.path.exists(f'{V}/act{a}{suf[:-4]}_v{k}.txt'): k += 1
            shutil.copy(f, f'{V}/act{a}{suf[:-4]}_v{k}.txt')
            paras = [p.strip() for p in open(f).read().split('\n\n') if p.strip()]
            for (aa, l), t in NEW.items():
                if aa == a: paras[l - 1] = say(t) if suf == '.say.txt' else t
            open(f, 'w').write('\n\n'.join(paras) + '\n')
    print('texts written'); sys.exit()
import torch, torchaudio as ta, numpy as np, scipy.signal as ss, difflib
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
REF = P + '/voice_vc/pushpam_ref_denoised.wav'
TAKES = int(sys.argv[sys.argv.index('--takes') + 1]) if '--takes' in sys.argv else 4
EN, PACE, GAP = float(os.environ.get('EN', .45)), float(os.environ.get('PACE', .42)), .4
model = ChatterboxTTS.from_pretrained(device='cpu'); wm = WhisperModel('small', device='cpu', compute_type='int8')
NUM = set('one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million first second third seventh twentyfirst'.split())
AL = {'hila': 'heela', "hila's": "heela's", 'klein': 'kline', 'mr': 'mister', 'hr': 'h r', 'tmz': 't m z', 'stormy': 'stormi', 'criticize': 'criticise', 'one': 'won'}
def norm(t):
    t = re.sub(r"[^a-z0-9' ]", ' ', t.lower().replace('-', ' ').replace('’', "'")); out = []
    for w in t.split(): out += AL.get(w, w).split()
    return [w for w in out if not re.search(r'\d', w) and w not in NUM and w not in ('and', 'the', 'a')]
def score(wav, target):
    a = ss.resample_poly(wav.squeeze(0).numpy(), 16000, model.sr).astype(np.float32)
    heard = ' '.join(s.text for s in wm.transcribe(a, language='en')[0])
    r = difflib.SequenceMatcher(None, norm(target), norm(heard)).ratio(); wps = len(target.split()) / max(wav.shape[1] / model.sr, .1)
    if wps < 1.6 or wps > 4.2: r -= .3
    return r, heard.strip()
def sentences(block):
    out = []
    for s in re.split(r"(?<=[.!?…])\s+", ' '.join(block.split())):
        if len(s.split()) > 35: out += [c.strip() for c in re.split(r"(?<=[,;:])\s+", s) if c.strip()]
        elif s: out.append(s)
    return out
gap = torch.zeros(1, int(model.sr * GAP))
CF = V + '/gen_cache.json'; CACHE = json.load(open(CF)) if os.path.exists(CF) else {}
for a in [int(x) for x in sys.argv[1].split(',')]:
    for (aa, l), t in sorted(NEW.items()):
        if aa != a: continue
        if CACHE.get(f'{a}:{l}') == t: print(f'skip act{a} vo-{l:02d} (same text)'); continue
        audio = []
        for s in sentences(say(t)):
            best = None
            for k in range(TAKES):
                w = model.generate(s, audio_prompt_path=REF, exaggeration=EN, cfg_weight=PACE); r, h = score(w, s)
                print(f'act{a} vo-{l:02d} take{k} {r:.2f} | {h}', flush=True)
                if best is None or r > best[0]: best = (r, w)
                if r >= .999: break
            audio += [best[1], gap]
        out = f'{V}/act{a}/vo-{l:02d}.wav'; k = 1
        while os.path.exists(f'{V}/act{a}/old_vo-{l:02d}_v{k}.wav'): k += 1
        if os.path.exists(out): os.rename(out, f'{V}/act{a}/old_vo-{l:02d}_v{k}.wav')
        ta.save(out, torch.cat(audio[:-1], dim=1), model.sr); print(f'DONE act{a} vo-{l:02d}', flush=True); CACHE[f'{a}:{l}'] = t; json.dump(CACHE, open(CF, 'w'), indent=1)
print('ALL_DONE')
