# Voice-convert every finished VO line to a denoised copy of the clone reference (keeps timing exactly). Usage: vc_batch.py REF src out src out ...
import sys, torch, torchaudio
torch.set_num_threads(4)
from chatterbox.vc import ChatterboxVC
m = ChatterboxVC.from_pretrained("cpu")
ref = sys.argv[1]
for src, out in zip(sys.argv[2::2], sys.argv[3::2]):
    w = m.generate(src, target_voice_path=ref); torchaudio.save(out, w, m.sr); print('vc', out, flush=True)
