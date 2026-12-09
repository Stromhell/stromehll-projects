# Pushpam voice denoise (the "use my voice" clean-up)
Learned on "How Gaza Was Changed Forever" (8 Dec 2026). Files: pushpam_ref_denoised.wav (reference voice cleaned with highpass + 2x arnndn + afftdn), sh.rnnn (RNNoise model), vc_batch.py (original Gaza script), denoise_lines.py (one-step tool).
Run after the Chatterbox lines are final: `~/.cache/pushpam-voice/venv/bin/python denoise_lines.py voice/act1 voice_clean/act1`, then build timing/VO from voice_clean.
Result on Gaza: PESQ ~2.25 -> ~3.25 on every act, whisper heard the same words. Heavy EQ/compression/room tone made it worse; keep only highpass 80 + arnndn mix 0.5.
