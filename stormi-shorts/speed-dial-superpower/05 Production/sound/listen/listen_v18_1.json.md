# qa_listen: mix_v18.wav
kind reel | 1.2 min | model gemini-3.8-flash | AUDIO TOKENS 1846: VERIFIED (model received the audio)

Here is the audio quality control report:

---

### Audio QC Log

| Timestamp | Issue | Severity | Description |
| :--- | :--- | :--- | :--- |
| **0:05 – 0:11** | Voice-over / Tone | **MEDIUM** | Synthetic/AI cadence in male narration; delivery is overly detached and rhythmic despite the high-stakes narrative. |
| **0:42 – 0:48** | Voice-over / Emotion | **HIGH** | The narrator sets up "Mia screamed the one number that mattered," but Mia’s line ("Eleven thousand two hundred! Hit that...") is spoken in a calm, cheerful, flat AI delivery with zero panic or strain. |
| **0:50 – 0:52** | Voice-over / Pronunciation | **LOW** | "11,190" is pronounced as *"eleven thousand one-and-ninety"* / compressed without a clear "hundred and". |
| **0:58 – 1:00** | Voice-over / Cadence | **MEDIUM** | Stilted, robotic pacing across *"a thousand G. Fighter pilots black out at nine."* |
| **1:10 – 1:14** | Ending / Music Cut | **MEDIUM** | After speech ends at 01:10, music plays out briefly and cuts off abruptly at 01:14 with an unnatural chop rather than a clean reverb ring-out or smooth fade. |

---

### Script Adherence
* **Script Accuracy:** 98%. All lines are present. Mia’s dialogue matches text verbatim, but the delivery completely contradicts the narrative direction ("screamed").

---

### Scores (out of 10)
* **Voice Naturalness:** 6.0/10 *(Clear synthetic/TTS inflection throughout; total lack of urgency on Mia's dialogue)*
* **Clarity & Intelligibility:** 9.0/10 *(All words are crisp and legible)*
* **Mix Balance:** 8.0/10 *(SFX and music ducking are well-placed, though explosions are slightly hot)*
* **Sound Design:** 8.5/10 *(Good pacing of whooshes, sonic booms, and speed cues)*
* **Overall Score:** 7.2/10

---

### Prioritised Fix List
1. **Rerecord/Regenerate Mia’s line (0:45–0:48):** Needs genuine panic, screaming intensity, and wind/cockpit-style processing to match being strapped to someone moving at Mach 30+.
2. **Clean up outro (1:10–1:14):** Apply a short fade-out or allow a cymbal/reverb tail to naturally decay before cutting at the final frame.
3. **Refine male TTS inflection (0:58–1:01):** Adjust pitch/pacing around *"over a thousand G. Fighter pilots black out at nine"* to remove synthetic cadence.
