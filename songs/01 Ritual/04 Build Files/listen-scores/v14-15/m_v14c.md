# qa_listen: v14c.mp3
kind song | 3.2 min | model gemini-3.5-flash | AUDIO TOKENS 4861: VERIFIED (model received the audio)

Here is an in-depth, producer-level audit of the track.

---

### **Timestamped Issues & Analysis**

#### **0:00 – 0:43 (Intro & Verse 1)**
* **0:04 – 0:08 | Vocal Pitch & Tuning (Severity: MEDIUM):** On *"out of service"*, the auto-tune/pitch correction catches the pitch shift abruptly. The retune speed feels a fraction too fast, creating a slight robotic snapping artifact rather than a natural R&B glide.
* **0:20 – 0:24 | Naturalness / Pitch (Severity: LOW):** On *"12:05"*, there is subtle pitch warble on the sustained note. The voice loses body for a moment, sounding thin/phasey.
* **0:38 – 0:43 | Lyric Clarity & Mix (Severity: MEDIUM):** The line *"I say just an hour… light off"* gets slightly swallowed by the low-mid frequency build-up in the electric piano/bass (around 300 Hz – 500 Hz). The lead vocal lacks 2–4 kHz presence to cut cleanly through without raising the overall vocal fader.

#### **0:44 – 1:03 (Chorus 1)**
* **0:47 – 0:54 | Vocal Pitch & Stack Alignment (Severity: HIGH):** On *"out of service... Swear it's the last time"*, the background vocal harmonies are slightly out of time with the lead phrasing. The pitch correction on the lead note at 0:51–0:53 wobbles slightly under the stereo width of the stacks, creating micro-phasing.
* **1:04 | Mix / SFX (Severity: LOW):** Phone disconnect sound effect is a nice stylistic choice, but it is a bit loud/harsh in the 4 kHz region compared to the vocal level.

#### **1:05 – 1:25 (Verse 2)**
* **1:13 – 1:19 | Diction & Clarity (Severity: MEDIUM):** On *"headlights like a wedding ring... mama says stay away"*, the diction gets slurred on *"wedding ring"*, making the lyric hard to decipher on a first listen without context. 
* **1:22 – 1:25 | Vocal Dynamics (Severity: LOW):** Good transition into the pre-chorus vibe, but the vocal level stays relatively flat dynamically compared to Verse 1.

#### **1:26 – 1:52 (Chorus 2)**
* **1:35 – 1:45 | Mix & Sibilance (Severity: MEDIUM):** As the vocal stacks multiply, sibilance (the "S" sounds in *"service"* and *"stairs"*) begins to build up in the 6 kHz–8 kHz range. Needs tighter de-essing on the backing vocal tracks.

#### **1:53 – 2:04 (Bridge / Countdown)**
* **1:53 – 2:04 | Concept & Dynamics (Severity: LOW):** The spoken/whispered countdown ("3, I'm leaving, 2, I mean it...") works well conceptually, creating effective tension right before the brass/beat drop at 2:05.

#### **2:05 – 2:40 (Chorus Climax / Horn Drop)**
* **2:05 – 2:25 | Mix Balance & Frequency Masking (Severity: HIGH):** When the full instrumentation drops (horns/strings), the lead vocal gets heavily masked in the mid-range (1 kHz – 3 kHz). The horns compete directly with the lead vocal's core resonance. The vocal loses lead authority right when the emotional peak hits.
* **2:14 – 2:21 | Pitch & Tuning (Severity: MEDIUM):** The high belt/run on *"said that last time"* shows noticeable pitch snapping/artifacts on the higher notes. The tuning algorithm is pulling hard on the vocal formants.

#### **2:41 – 3:14 (Outro)**
* **2:45 – 3:00 | Dynamics & Vocal Control (Severity: LOW):** Smooth vocal runs to close out the track. The fade and space feel natural, though a bit more high-end air (10 kHz+ shelf) would give the final melismas a more premium polish.

---

### **Category Scores (out of 10)**

* **Vocal Naturalness:** **6.5 / 10** *(Tuning artifacts/pitch snapping are noticeable in several sustained passages and runs).*
* **Vocal Pitch:** **7.0 / 10** *(Performance is generally solid, but relies heavily on obvious pitch correction).*
* **Lyric Clarity:** **7.0 / 10** *(Verses are smooth, but some phrases get slurred or buried in low-mid instrument clutter).*
* **Dynamics & Emotion:** **8.5 / 10** *(Excellent structural arc; the countdown bridge into the brass drop delivers a strong payoff).*
* **Mix Quality:** **6.5 / 10** *(Good low-end punch, but vocal masking during the climax and stack sibilance need work).*
* **OVERALL RATING:** **7.1 / 10**

---

### **Prioritised Fix List**

1. **Unmask Lead Vocal in the Climax (2:05 – 2:35):** 
   * Apply sidechain dynamic EQ or dip 1.5 kHz – 3 kHz slightly on the horn/synth stack whenever the lead vocal is active. 
2. **Smooth Out Pitch Correction (0:04, 0:52, 2:15):** 
   * Slow down the retune speed / transition speed on long notes and pitch slides to eliminate robotic snapping and formant warble.
3. **De-Ess Backing Vocal Stacks (0:44 – 1:45):** 
   * Insert aggressive de-essing on the vocal bus/background stacks so the accumulated "S" sounds don't harsh up the top end.
4. **Carve Space in Low-Mids for Verses (0:10 – 0:40):** 
   * Cut 250 Hz – 400 Hz slightly on the electric piano/bass track to allow the lead vocal's body and warm chest tone to sit clearly without muddiness.
5. **Tighten Vocal Diction & Alignment (1:13 – 1:19 & 0:47):** 
   * Edit/align backing vocal transient starts to match the lead precisely, preventing double-strikes on consonants.
