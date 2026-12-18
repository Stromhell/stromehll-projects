# qa_listen: DBJF_ES_v5.mp4
kind full | 5.4 min | model gemini-3.8-flash | AUDIO TOKENS 8057: VERIFIED (model received the audio)

Here is the broadcast audio quality control report:

---

### Detailed QC Log (Timestamps & Issues)

| Timestamp | Category | Severity | Description |
|---|---|---|---|
| **0:11–0:13** | Voice-over | **MEDIUM** | **Mispronunciation:** *"Metaphor ReFantazio"* is slurred/misread phonetically as *"Metafor er Fantazio"* instead of *"Re-Fantazio"*. |
| **0:24–0:26** | Sound design | **LOW** | Abrupt drop to near-dry audio before the riser/transition impact at 0:25. |
| **2:05, 3:06, 4:45** | Voice-over | **LOW** | *"V Jump"* is pronounced phonetically as *"Bi-llomp"* / *"Bi-yomp"*. While understandable in Spanish, standard broadcast pronunciation usually keeps *"Vi-Yamp"* or *"Ube-Yamp"*. |
| **2:52–2:54** | Voice-over | **LOW** | *"Bird Studio"* pronounced heavily accented / anglicized as *"Berd Estudio"*. |
| **3:49–3:50** | Voice-over / Script | **MEDIUM** | **Script deviation:** The voice reads *"Dragon Ball Super Bills"* instead of the written script *"Dragon Ball Super: Beerus"*. (While *Bills* is the regional Latin American localized name, it diverges from the supplied copy). |
| **Entire Track** | Voice-over | **MEDIUM** | Synthetic TTS cadence (Chatterbox): Unnatural downward pitch inflections at sentence mid-points, noticeably metallic high-frequency sibilance, and robotic rhythm, especially across explanatory lists (e.g., 1:12–1:17 and 4:26–4:46). |
| **Entire Track** | Mix Balance | **LOW** | Background music / bed is mixed excessively low (−18 dB to −24 dB under dialogue), leaving the AI voice feeling isolated, dry, and stark. |
| **5:18–5:23** | Sound Design / Ending | **HIGH** | **Dead Air on End Screen:** After the final whoosh SFX at 5:17, audio cuts to total digital black (absolute zero silence) for 5 full seconds while the video is still playing. |

---

### Category Evaluation

* **Voice-Over:** Entire script is covered without dropped sentences. Delivery is clearly an AI model with noticeable resonance around 250–350 Hz, metallic sibilance, and rigid pacing. Two notable misreads (*"ReFantazio"* and reading *"Beerus"* as *"Bills"*).
* **Levels:** Speech is consistent in loudness with no audible clipping or distortion. However, the backing track is pushed down too far beneath the dialogue.
* **Sound Design:** Transition hits and whooshes are well-placed at chapter breaks, but background music is too sparse and inconsistent, making the edit sound like raw TTS stems interspersed with SFX.
* **Ending:** Sub-standard. Dropping into absolute silence on an end screen feels broken or clipped rather than an intentional finish.

---

### Scores (out of 10)

* **Voice Naturalness:** 5.5/10  
* **Clarity:** 8.5/10  
* **Mix Balance:** 6.5/10  
* **Sound Design:** 6.0/10  
* **Overall Score:** **6.5/10**

---

### Prioritised Fix List

1. **Fix the End-Screen Dead Silence (5:18–5:23):** Extend the background music or an ambient tail through to the very last frame at 5:23 with a smooth fade-out instead of cutting to dead air.
2. **Re-record/Correct TTS Misreads:**
   - **0:11:** Re-synthesize *"Metaphor ReFantazio"* so "Re" is clearly articulated.
   - **3:49:** Correct *"Bills"* to *"Beerus"* to match the intended script (or amend the script if "Bills" was desired).
3. **Raise and Smooth Background Music:** Bring the BGM up by roughly 2.5–4 dB throughout the body of the video to mask the synthetic room dryness and TTS processing artifacts.
4. **De-resonate Voice Track:** Apply a gentle dynamic EQ notch around 280 Hz to tame AI "boxiness" and a high-shelf/de-esser around 6.5–8 kHz to soften harsh digital sibilants.
