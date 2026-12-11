import sys, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m = WhisperModel('medium.en', compute_type='int8', cpu_threads=4)
for f in sys.argv[1:]:
    sr, x = wavfile.read(f); x = x.astype(np.float32) / 32768; x = x.mean(1) if x.ndim > 1 else x
    s, _ = m.transcribe(resample_poly(x, 16000, sr).astype(np.float32), initial_prompt="Umm, uh, er.")
    print(f.split('/')[-1], f'{len(x)/sr:.1f}s', ' '.join(t.text for t in s), flush=True)
