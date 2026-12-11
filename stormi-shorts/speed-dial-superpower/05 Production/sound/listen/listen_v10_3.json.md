# qa_listen: mix_v10.wav
kind reel | 1.2 min | model gemini-3.5-flash | AUDIO TOKENS 1831: VERIFIED (model received the audio)

Here is the broadcast audio QC report for the provided video:

---

### **Detailed Audio QC Report**

#### **Voice-Over & Script Deviations**
* **0:00–1:09 (HIGH)** — **AI/TTS Delivery & Cadence:** The voiceover is clearly an AI text-to-speech voice with unnatural phrasing, stiff cadence, and flat emotional expression despite the dramatic narration (e.g., escaping Earth, supersonic speeds).
* **0:05 (HIGH)** — **Mispronounced Word:** The voice says *"My **best** dial sets..."* instead of the script line *"My **belt** dial sets..."*.
* **0:42 (LOW)** — **Missing Word:** Voiceover says *"Then Mia screamed **one** number..."* missing the word *"the"* from the script (*"screamed **the** one number"*).

---

#### **Audio Levels & Mix**
* **0:18–0:58 (HIGH)** — **SFX Overpowering Speech:** The wind/jet-engine rush sound effect is mixed too loud relative to the dialogue, partially masking the voice-over clarity during the speed build-up (0:20 to 0:55).
* **0:00 (MEDIUM)** — **Explosion SFX Level:** The opening explosion effect is harsh and clips slightly on initial attack.

---

#### **Sound Design & Editing**
* **0:00–1:10 (MEDIUM)** — **Lack of Musical Score:** The track relies entirely on stock sound effects (ticking clock, explosion, wind roar) without a musical bed, making the pacing feel empty during narrations between numbers.
* **0:59–1:04 (MEDIUM)** — **Unnatural Ticking FX:** The clock/dial ticking sound effect continues at a constant tempo while the narrator describes spinning the dial down over two minutes, breaking realism.
* **1:09–1:10 (LOW)** — **Abrupt Audio Cutoff:** The tail of the background ambient wind/rumble cuts off abruptly right at the last word without a smooth fade-out.

---

### **Scores (/10)**

* **Voice Naturalness:** `3 / 10` (Monotone AI voice, robotic pacing)
* **Clarity:** `6 / 10` (Speech readable, but heavily masked by wind noise mid-track)
* **Mix Balance:** `5 / 10` (SFX overpower voice-over from 0:20 to 0:55)
* **Sound Design:** `5 / 10` (Basic stock SFX used; lacks music layer or dynamic sonic arc)
* **Overall Audio Score:** `4.8 / 10`

---

### **Prioritised Fix List**

1. **Re-record / Replace VO:** Use a human voice actor or higher-quality conversational AI model with dynamic emotional range. 
2. **Correct Script Errors:** Fix 0:05 (*"belt dial"* instead of *"best dial"*).
3. **Duck SFX under Dialogue:** Lower the wind/sonic boom rumble track by **-4 dB to -6 dB** between 0:20 and 0:55 so the narration remains clear.
4. **Add Background Music:** Insert an intense, building cinematic music track underneath to complement the high-speed narrative.
5. **Smooth the Ending:** Add a brief (0.5s) fade-out on the background audio tail at 1:09.
