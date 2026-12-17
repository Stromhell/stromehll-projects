# Sentence-level VO retakes with a whisper gate. Loads Chatterbox + whisper once.
# Usage: python retake_sent.py ACT:LINE[,ACT:LINE...] [--takes 4]
# For each line: split into sentences like speak.py, generate up to N takes per sentence,
# keep the first take that transcribes cleanly (else the best), join with 0.4 s gaps.
# Old file kept as old_vo-XX_vK.wav (never overwritten).
import os, re, sys, glob, difflib, torch, torchaudio as ta, numpy as np, scipy.signal as ss
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
D = os.path.dirname(os.path.abspath(__file__)) + '/voice'
VOICE = glob.glob('/root/.claude/skills/synced/*/pushpam-voice/voice/pushpam.wav')[0]
TAKES = int(sys.argv[sys.argv.index('--takes') + 1]) if '--takes' in sys.argv else 4
EN, PACE, GAP = float(os.environ.get('EN', .45)), float(os.environ.get('PACE', .42)), .4
jobs = [tuple(map(int, j.split(':'))) for j in sys.argv[1].split(',')]
model = ChatterboxTTS.from_pretrained(device='cpu'); wm = WhisperModel('small', device='cpu', compute_type='int8')
NUM = set('one two three four five six seven eight nine ten eleven twelve twenty thirty forty fifty hundred thousand million first second third seventh twentyfirst'.split())
AL = {'hila': 'heela', "hila's": "heela's", 'klein': 'kline', 'mr': 'mister', 'hr': 'h r', 'tmz': 't m z', 'stormy': 'stormi', 'criticize': 'criticise', 'stake': 'steak', 'pylon': 'pile on', 'one': 'won'}
def norm(t):
    t = re.sub(r"[^a-z0-9' ]", ' ', t.lower().replace('-', ' ').replace('’', "'"))
    out = []
    for w in t.split():
        w = AL.get(w, w)
        out += w.split()
    return [w for w in out if not re.search(r'\d', w) and w not in NUM and w not in ('and', 'the', 'a')]
def score(wav, target):
    a = ss.resample_poly(wav.squeeze(0).numpy(), 16000, model.sr).astype(np.float32)
    segs, _ = wm.transcribe(a, language='en')
    heard = ' '.join(s.text for s in segs)
    r = difflib.SequenceMatcher(None, norm(target), norm(heard)).ratio()
    dur = wav.shape[1] / model.sr; wps = len(target.split()) / max(dur, .1)
    if wps < 1.6 or wps > 4.2: r -= .3   # crawl or rush = likely garble
    return r, heard.strip()
def sentences(block):
    pieces = []
    for s in re.split(r"(?<=[.!?…])\s+", ' '.join(block.split())):
        if len(s.split()) > 35: pieces += [c.strip() for c in re.split(r"(?<=[,;:])\s+", s) if c.strip()]
        elif s: pieces.append(s)
    return pieces
gap = torch.zeros(1, int(model.sr * GAP))
for n, l in jobs:
    para = [p.strip() for p in open(f'{D}/act{n}.say.txt').read().split('\n\n') if p.strip()][l - 1]
    audio = []
    for s in sentences(para):
        best = None
        for t in range(TAKES):
            w = model.generate(s, audio_prompt_path=VOICE, exaggeration=EN, cfg_weight=PACE)
            r, h = score(w, s)
            print(f'act{n} vo-{l:02d} take{t} {r:.2f} | {h}', flush=True)
            if best is None or r > best[0]: best = (r, w)
            if r >= .999: break
        audio += [best[1], gap]
    out = f'{D}/act{n}/vo-{l:02d}.wav'
    k = 1
    while os.path.exists(f'{D}/act{n}/old_vo-{l:02d}_v{k}.wav'): k += 1
    os.rename(out, f'{D}/act{n}/old_vo-{l:02d}_v{k}.wav')
    ta.save(out, torch.cat(audio[:-1], dim=1), model.sr)
    print(f'DONE act{n} vo-{l:02d}', flush=True)
print('ALL_DONE')
