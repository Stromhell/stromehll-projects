# Humanize an AI vocal (8-9 Dec 2026)
1. demucs -n htdemucs --two-stems vocals SONG.mp3
2. python humanize.py vocals.wav voc_h.wav 25 16   (WORLD: pitch snaps -> 25 ms glides, vibrato 16 c on held notes, slow drift)
3. python breath_nudge.py voc_h.wav voc_hb.wav -24  (soft breath before each phrase, phrases nudged -12..+18 ms)
4. ffmpeg mix: highpass 90, deesser, EQ -2.5 dB @3.2k and @8.5k, gentle comp, atan softclip, short room echo, vocal x1.12 over no_vocals, loudnorm -14
Results on take A (flash-lite judge): raw-polish 5.4, h25 6.2, h25+breaths 7.0, h35 (stronger) worse (metallic).
