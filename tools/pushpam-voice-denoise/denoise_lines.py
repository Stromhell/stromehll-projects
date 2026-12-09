# "Use my voice" clean-up step (learned on the Gaza video, 8 Dec 2026).
# The clone reference voice is noisy (PESQ ~1.3), so every Chatterbox line copies the hiss.
# Fix: voice-convert each finished line to a DENOISED copy of the reference (ChatterboxVC keeps the timing),
# pad/trim to the original length, then only `highpass=f=80,arnndn=mix=0.5`. PESQ ~2.2 -> ~3.2.
# Do NOT add heavy EQ / compression / room tone: it made PESQ worse.
# Usage (run with the voice-kit venv): ~/.cache/pushpam-voice/venv/bin/python denoise_lines.py IN_DIR OUT_DIR
# IN_DIR holds vo-*.wav; OUT_DIR gets the cleaned lines with the same names (never overwrites: OUT_DIR must differ).
import sys, os, glob, subprocess, torch, torchaudio
H = os.path.dirname(os.path.abspath(__file__))
REF, RNN = f'{H}/pushpam_ref_denoised.wav', f'{H}/sh.rnnn'
src, dst = sys.argv[1], sys.argv[2]
assert os.path.abspath(src) != os.path.abspath(dst), 'OUT_DIR must differ from IN_DIR'
os.makedirs(dst, exist_ok=True); torch.set_num_threads(int(os.environ.get('VC_THREADS', '4')))
from chatterbox.vc import ChatterboxVC
m = ChatterboxVC.from_pretrained('cpu')
for f in sorted(glob.glob(f'{src}/vo-*.wav')):
    out = f'{dst}/{os.path.basename(f)}'
    if os.path.exists(out): print('skip', out); continue
    o, osr = torchaudio.load(f); w = m.generate(f, target_voice_path=REF)
    n = int(o.shape[1] * m.sr / osr); w = torch.nn.functional.pad(w, (0, max(0, n - w.shape[1])))[:, :n]
    tmp = out + '.vc.wav'; torchaudio.save(tmp, w, m.sr)
    subprocess.run(['ffmpeg', '-nostdin', '-y', '-loglevel', 'error', '-i', tmp, '-af', f'highpass=f=80,arnndn=m={RNN}:mix=0.5',
                    '-ar', str(osr), '-ac', '1', out], check=True); os.remove(tmp); print('clean', out, flush=True)
