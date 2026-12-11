# qa_listen: SM_ES_v9.mp4
kind full | 9.5 min | model gemini-3.5-flash-lite | AUDIO TOKENS 14314: VERIFIED (model received the audio)

Here is the QC report for the YouTube video audio track.

### **Quality Report**

*   **Voice-over:** 
    *   [00:28] - Pronunciation issue: "Ohirume" is pronounced flatly with an AI-like cadence.
    *   [01:56] - Pronunciation issue: "Yodo" sounds slightly robotic.
    *   [03:12] - Mispronounced name: "Ohirume" stress is misplaced.
    *   [04:22] - Pronunciation issue: "Ohirume" in reality.
    *   [08:13] - Pronunciation issue: "Code" (pronounced as "Cod" instead of "Co-de").
    *   Overall tone is mostly even, but has some robotic pacing anomalies typical of TTS generation.
*   **Levels:** 
    *   [00:00 - 09:32] - Mix balance is generally okay, but background music (anime instrumental track) is slightly too loud in parts (e.g., around [01:25] and [04:30]), masking the voice-over slightly.
    *   [03:45] - Sudden music swell/jump during the combat scene audio bed.
*   **Sound design:** 
    *   [00:11], [00:38], [01:32], etc. - Good use of impact SFX (punches/hits), matching the action beats.
    *   [09:04] - Abrupt music cut right before the outro call to action.
    *   [09:31] - End screen music cuts off abruptly without a clean fade-out.

---

### **Scores (/10)**
*   **Voice naturalness:** 6.5/10 (AI TTS cadence is noticeable)
*   **Clarity:** 8.0/10
*   **Mix balance:** 6.5/10 (BGM slightly too loud over voice at points)
*   **Sound design:** 7.0/10
*   **Overall:** 7.0/10

---

### **Prioritised Fix List**
1.  **Lower BGM volume** by 2-3 dB across the entire track, especially during dense dialogue sections (e.g., around [01:25] and [04:30]).
2.  **Fix end screen / outro transition** at [09:31] to include a clean audio fade-out instead of an abrupt cut.
3.  **Re-generate or smooth out** the pronunciation of "Ohirume" and "Code" (ensuring "Code" is pronounced properly rather than "Cod") if doing a re-export.
4.  **Normalize music swells** (such as the one at [03:45]) so they don't overpower the narration.
