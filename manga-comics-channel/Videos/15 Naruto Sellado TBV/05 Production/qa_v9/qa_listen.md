# qa_listen: NST_ES_v9h.mp4
kind full | 7.2 min | model gemini-3.5-flash-lite | AUDIO TOKENS 10871: VERIFIED (model received the audio)

Here is the audio quality control report for the video:

### **Quality Control Report**

* **Voice-over:** 
  * [00:01] - Mispronounced "Hinata" as "Jinata" (Repeated throughout the video: [00:11], [00:56], etc.).
  * [00:23] - Unnatural pause after "está ahí".
  * [00:50] - Mispronounced "Daikokuten" as "Daikokúten" / "Daikokūten" inconsistently.
  * [01:52] - Mispronounced "Code" / "Koji Kashin" variants (e.g., "Coud" at [01:52], [05:37]).
  * [02:00] - Pacing feels a bit rushed and robotic in standard AI-TTS style (flat intonation contours).
  * [03:06] - Mispronounced "Himawari" as "Jimawari" (Repeated throughout: [03:15], [03:42], etc.).
  * [03:45] - Mispronounced "Uzumaki" slightly ("Os-u-maki" cadence).
  * [04:30] - Mispronounced "Delta" or character names occasionally due to automated training artifacts.

* **Levels:** 
  * [00:00 - 07:14] - Background music (epic anime instrumental tracks) is exceptionally loud compared to the voiceover, frequently masking speech details and causing listener fatigue (MEDIUM severity mix issue).
  * [02:39] - Noticeable abrupt volume ducking/pumping on the music bed.

* **Sound Design:** 
  * [00:03] - Loud sword/impact sound effect abruptly cuts off.
  * [03:18] - Awkward 1-second silent gap with no music transition before the next paragraph.
  * [07:14] - Abrupt music cut at the very end of the video file (END SCREEN not clean).

---

### **Scores /10**
* **Voice Naturalness:** 5.5 / 10
* **Clarity:** 6.0 / 10
* **Mix Balance:** 4.0 / 10 *(Music too loud)*
* **Sound Design:** 5.0 / 10
* **Overall:** 5.1 / 10

---

### **Prioritised Fix List**
1. **[High Priority]** Lower the background music volume by at least 4-6 dB throughout the entire video so the voiceover is clearly intelligible without straining.
2. **[High Priority]** Fix recurring character name mispronunciations in the TTS generation: "Hinata" (currently "Jinata"), "Himawari" (currently "Jimawari"), and "Code" (currently "Coud").
3. **[Medium Priority]** Smooth out the audio fade-out at the very end (07:14) to prevent an abrupt stop.
4. **[Low Priority]** Eliminate awkward silent gaps between paragraphs (e.g., around 03:18).
