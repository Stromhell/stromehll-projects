# qa_listen: SKA_S37_v10.mp4
kind reel | 0.6 min | model gemini-3.5-flash | AUDIO TOKENS 961: VERIFIED (model received the audio)

Here is the broadcast audio QC report and editing feedback for the track:

---

### **Timestamped Audio QC Issues**

| Timestamp | Severity | Category | Issue Description |
| :--- | :--- | :--- | :--- |
| **0:00 – 0:36** | **MEDIUM** | Voice-over | Clear synthetic / AI TTS voice delivery. The ultra-fast pacing and uniform cadence sound automated and lack genuine emotional dynamic range for dramatic anime narration. |
| **0:06 – 0:07** | **LOW** | Voice-over | Micro-pause/cut between *"sanos y salvos"* and *"En el segundo"* feels unnaturally clipped without a realistic breath pause. |
| **0:15 – 0:17** | **LOW** | Voice-over | High-speed articulation on *"arrancarle los ojos, Hidari lo detuvo"* sounds slightly squashed/slurred due to time-compression. |
| **0:30 – 0:35** | **LOW** | Levels / Mix | Heavy master bus limiting causes slight audio pumping when low-end risers and voiceover trigger simultaneously. |
| **0:36 – 0:38** | **MEDIUM** | Ending | The outro call-to-action ("*Suscríbete para más*") cuts off abruptly at 0:38 along with the background reverberation instead of fading out smoothly. |

---

### **Scores (/10)**

* **Voice Naturalness:** 5.0 / 10 *(Distinguishably automated AI voice with unnaturally rapid tempo)*
* **Clarity:** 8.5 / 10 *(Words and anime terminology are clearly intelligible despite high speed)*
* **Mix Balance:** 7.5 / 10 *(Voice sits well above the background bed, though heavy master limiting creates minor pumping)*
* **Sound Design:** 7.0 / 10 *(Effective placement of impact SFX, but music cut at the end is unrefined)*
* **Overall Score:** **7.0 / 10**

---

### **Prioritised Fix List**

1. **Slow down VO playback speed (5–10% reduction):** Give key plot reveals (e.g., *Hidari*, *Jura*, *precognition*) room to breathe so the voice sounds less like a sped-up AI bot.
2. **Clean up the Outro Fade (0:36 – 0:38):** Add a gentle 0.5s Exponential Fade-Out to the music/reverb tail at the end so it doesn't drop off mid-decay.
3. **Ease Master Limiter Threshold:** Lower the master limiter gain reduction by 2–3 dB to prevent low-end SFX risers from ducking the clarity of the voiceover in the final seconds.
