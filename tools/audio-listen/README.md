# audio-listen — let Claude "hear" audio (installed 8 Dec 2026, Pushpam's ask)
Claude can't hear audio itself. This tool sends a file to Google Gemini (audio-understanding model, free tier on the project GEMINI_API_KEY) and returns a timestamped critique.
- Song critique: `python3 /mnt/project-files/tools/audio-listen/listen.py SONG.mp3 --mode song --out report.md`
- Voice-over check: `--mode voice`; anything else: `--mode general --ask "question"`
- Default model gemini-3.5-flash-lite, falls back to gemini-flash-lite-latest / gemini-flash-latest.
- Combine with objective checks: `python3 vocal_metrics.py DRY_VOCAL.wav` (pitch wobble per second, needs librosa).
- Note: an AI listener is a second opinion, not a human ear; always verify issues it reports against numbers/transcripts where possible.
