# qa_listen: SM_ES_v8b.mp4
kind full | 9.5 min | model gemini-3.8-flash | AUDIO TOKENS 14284: VERIFIED (model received the audio)

Here is the strict broadcast audio Quality Control (QC) report for the full audio track:

---

### **Executive Summary & Overall Impression**
The track is produced in the high-energy recap style common to modern anime YouTube channels. Narration is generated via an AI/TTS voice engine (consistent tone, fast pacing, neutral-dramatic inflections). While vocal intelligibility is generally high, there are distinct TTS pronunciation anomalies (particularly with foreign/Japanese names adapted to phonetic spellings), occasional vocal slurring, and transition sound effects (risers, impacts, whooshes) that spike 3–5 dB above dialogue levels, fatiguing the listener over a 9-minute runtime.

---

### **Detailed Timestamped QC Issues**

#### **1. Voice-over & Delivery**
* **0:04 – 0:06 | LOW**: Pronunciation of *Kashin Koji* leans heavily into an awkward affricate ("Kashin Kochi/Koyi"), sounding synthetic.
* **0:46 – 0:48 | MEDIUM**: Slurred delivery on *"mientras Code se la llevaba"* — the verb sounds distorted/slurred like *"se la arribaba"*.
* **1:18 – 1:21 | LOW**: Synthetic pitch drop and artificial vocal fry on *"Fíjate en eso"*.
* **2:12 – 2:16 | LOW**: Robotic pacing across *"No te conoces a ti misma. Quieres ser fuerte, pero te estás engañando."* Micro-pauses between clauses are unnaturally uniform.
* **3:00 – 3:02 | MEDIUM**: Emotion mismatch: The script reads *"¡son el Manguekió Sharinguan!"* with exclamation, but delivery remains completely flat and monotone.
* **5:44 – 5:46 | LOW**: Pronunciation of *Daemon* as *"Dímon"* sounds unnatural in context, though faithful to Chatterbox phonetic spelling.
* **8:15 – 8:17 | HIGH**: Pronunciation glitch: *"Code intenta resistirse"* sounds audibly garbled/misread as *"Curin/Curi intenta resistirse"*.
* **8:24 – 8:26 | LOW**: Pronunciation of *Uzuhiko* sounds slightly slurred/clipped (*"Usuiko"*).

---

#### **2. Levels & Mix Balance**
* **0:11 – 0:13 | MEDIUM**: Heavy riser and impact transition SFX peaks noticeably higher (+3 to +4 dB) than speech RMS.
* **1:43 – 1:46 | MEDIUM**: Whoosh/hit SFX hits too hot right as chapter exposition begins.
* **2:40 – 2:45 | LOW**: Sub-bass rumble and riser slightly clash with lower-mid frequencies of the narrator's voice.
* **4:11 – 4:14 | MEDIUM**: Aggressive riser transition spike prior to *"Entonces, ¿Koji es un héroe...?"* creates sudden volume jump.
* **5:53 – 5:56 | MEDIUM**: Riser and transition whoosh mask the tail of the preceding sentence and start of *"Mi teoría"*.
* **6:17 – 6:19 | LOW**: Sub-boom impact is excessively boomy, lacking high-pass control below 35 Hz.
* **7:49 – 7:52 | LOW**: Impact SFX before *"Eligió la misión..."* is hot compared to speech average.

---

#### **3. Sound Design & Ending**
* **Throughout**: Sound design is dynamic, well-paced with comic beats, but relies heavily on recurring risers and high-pass sweeps at almost every sentence break, causing listener fatigue.
* **09:12 – 09:30 | PASS**: End screen / CTA music bed swells appropriately and fades out cleanly without an abrupt cutoff or clipping.

---

### **Script / Text Accuracy Review**

| Script Text | Spoken Audio | Status |
| :--- | :--- | :--- |
| *mientras Coud se la llevaba* (0:47) | Slurred (*"se la arribaba/llevaba"*) | **Minor Defect** |
| *¡son el Manguekió Sharinguan!* (3:01) | Read flat/unexcited | **Tone Defect** |
| *Coud intenta resistirse* (8:15) | Garbled as *"Curi / Curin"* | **Defect (Rerecord)** |
| *Rasengan Uzuhiko* (8:25) | Slightly clipped (*"Usuiko"*) | **Acceptable / Minor** |

*(All other lines match the supplied script with intended phonetic transliterations).*

---

### **QC Scores (out of 10)**

* **Voice Naturalness**: **6.5 / 10** *(Clear AI delivery; lacks dynamic emotional range for high-stakes manga moments).*
* **Clarity / Intelligibility**: **8.5 / 10** *(High phonetic clarity overall, with only isolated slurring/glitches).*
* **Mix Balance**: **7.0 / 10** *(Transitions and whoosh/impact SFX peak too loud over dialogue).*
* **Sound Design**: **8.0 / 10** *(Atmospheric, punchy, and fits the manga recap genre well).*
* **Overall Broadcast/QC Score**: **7.3 / 10**

---

### **Prioritised Fix List**

1. **Fix TTS Glitch at 08:15**: Re-generate the phrase *"Code intenta resistirse"* to eliminate the garbled *"Curi/Curin"* mispronunciation.
2. **Re-generate / Adjust 0:47**: Fix the slurred delivery on *"mientras Code se la llevaba"*.
3. **Tame Transition SFX Peaks**: Apply a master bus limiter or automate downward by -3 dB to -4 dB the transition risers and impacts at **0:11, 4:12, 5:54, and 6:17** so they don't overpower speech.
4. **Inject Emotion at 03:00**: Re-prompt the voice model for an excited/dramatic delivery on *"¡Sus ojos son el Mangekyo Sharingan!"*.
