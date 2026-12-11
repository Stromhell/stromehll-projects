import sys, glob, numpy as np
from scipy.io import wavfile
from scipy.signal import resample_poly
from faster_whisper import WhisperModel
m = WhisperModel('medium.en', compute_type='int8', cpu_threads=4)
for f in sorted(glob.glob(sys.argv[1] + '/vo-*.wav')):
    sr, a = wavfile.read(f); a = a.astype(np.float32); a = a.mean(1) if a.ndim > 1 else a
    if np.abs(a).max() > 2: a /= 32768
    s, _ = m.transcribe(resample_poly(a, 16000, sr).astype(np.float32), initial_prompt='Umm, uh, er.')
    print(f.split('/')[-1], '%.1fs' % (len(a) / sr), '|', ' '.join(x.text for x in s), flush=True)
