# HB VO: one wav per script line from voice/lines_v5.txt, Pushpam clone (Chatterbox TTS) with the DENOISED reference as prompt (G04),
# up to N takes per sentence, whisper-gated (+ extra-word penalty). Never overwrites: old takes -> voice/old/.
# Usage: hb_voice.py [LINE,LINE...|all] [--takes 3]
import os, re, sys, json, shutil
P = os.path.dirname(os.path.abspath(__file__)); V = P + '/voice'; os.makedirs(V + '/lines', exist_ok=True); os.makedirs(V + '/old', exist_ok=True)
LINES = [l.strip() for l in open(V + '/' + os.environ.get('LF', 'lines_v5.txt')) if l.strip()]
SAY = [(r'\bCastile\b', 'Cass-teel'), (r'\bUtrecht\b', 'You-trekt'), (r'\bBlenheim\b', 'Blen-um'), (r'\bMarlborough\b', 'Mawl-bruh'),
       (r'\bLouis\b', 'Loo-ee'), (r"Charles's", 'Charles-iz'), (r'\bHabsburgs\b', 'Habs-burgs'), (r'\bHabsburg\b', 'Habs-burg')]
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
import torch, torchaudio as ta, numpy as np, scipy.signal as ss, difflib
from chatterbox.tts import ChatterboxTTS
from faster_whisper import WhisperModel
torch.set_num_threads(int(os.environ.get('THR', 3)))
REF = '/mnt/project-files/tools/pushpam-voice-denoise/pushpam_ref_denoised.wav'
TAKES = int(sys.argv[sys.argv.index('--takes') + 1]) if '--takes' in sys.argv else 3
EN, PACE, GAP = float(os.environ.get('EN', .5)), float(os.environ.get('PACE', .42)), .35
model = ChatterboxTTS.from_pretrained(device='cpu'); wm = WhisperModel('small.en', device='cpu', compute_type='int8')
NUM = set('zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen sixteen seventeen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand first second third fourth fifth fourteenth oh point'.split())
AL = {'cass': 'castile', 'teel': '', 'mawl': 'marlborough', 'bruh': '', 'blen': 'blenheim', 'um': '', 'you': 'utrecht', 'trekt': '', 'loo': 'louis', 'ee': '', 'habs': 'habsburg', 'burg': '', 'burgs': '', 'iz': ''}
def norm(t):
    t = t.lower().replace('-', ' ').replace('’', "'"); t = re.sub(r"'(s|d|re|ll|ve|t)\b", '', t); t = re.sub(r"[^a-z ]", ' ', t)
    return [w for w in t.split() if w not in NUM and w not in ('and', 'the', 'a', 'of', 'is', 'had', 'would', 'are', 'will', 'have', 'not')]
def score(wav, target_plain):
    a = ss.resample_poly(wav.squeeze(0).numpy(), 16000, model.sr).astype(np.float32)
    heard = ' '.join(s.text for s in wm.transcribe(a, language='en')[0])
    T, H = norm(target_plain), norm(heard)
    sm = difflib.SequenceMatcher(None, T, H); hit = sum(b.size for b in sm.get_matching_blocks()) / max(len(T), 1)
    extra = max(0, len(H) - len(T)); r = hit - .15 * extra
    wps = len(target_plain.split()) / max(wav.shape[1] / model.sr, .1)
    if wps < 1.6 or wps > 4.2: r -= .3
    return r, heard.strip()
def sentences(block):
    return [s for s in re.split(r"(?<=[.!?:])\s+", ' '.join(block.split())) if s]
gap = torch.zeros(1, int(model.sr * GAP))
CF = V + '/cache.json'; CACHE = json.load(open(CF)) if os.path.exists(CF) else {}
sel = sys.argv[1] if len(sys.argv) > 1 and not sys.argv[1].startswith('--') else 'all'
idx = range(1, len(LINES) + 1) if sel == 'all' else [int(x) for x in sel.split(',')]
for i in idx:
    t = LINES[i - 1]
    if CACHE.get(str(i)) == t and sel == 'all': print(f'skip {i}'); continue
    audio = []
    for s in sentences(t):
        best = None
        en = .62 if i <= 5 else EN
        for k in range(TAKES):
            w = model.generate(say(s), audio_prompt_path=REF, exaggeration=en, cfg_weight=PACE); r, h = score(w, s)
            print(f'L{i:02d} take{k} {r:.2f} | {h}', flush=True)
            if best is None or r > best[0]: best = (r, w)
            if r >= .95: break
        if best[0] < .8: print(f'LOW L{i:02d} {best[0]:.2f} :: {s}', flush=True)
        audio += [best[1], gap]
    out = f'{V}/lines/vo-{i:02d}.wav'
    if os.path.exists(out):
        k = 1
        while os.path.exists(f'{V}/old/vo-{i:02d}_v{k}.wav'): k += 1
        shutil.move(out, f'{V}/old/vo-{i:02d}_v{k}.wav')
    ta.save(out, torch.cat(audio[:-1], dim=1), model.sr); CACHE[str(i)] = t; json.dump(CACHE, open(CF, 'w'), indent=1); print(f'DONE {i}', flush=True)
print('ALL_DONE')
