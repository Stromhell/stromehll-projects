#!/usr/bin/env python3
"""Listening Kit sheet (like the 'Sleepwalk Bops' kits): waveform, mel spectrogram, energy contour, chromagram
+ metrics (key + confidence, BPM, spectral centroid/bandwidth, mean energy, onset density, energy per section).
Usage: python listening_kit.py SONG.mp3 [--out sheet.png] [--title "Name"]   (needs numpy, librosa, matplotlib)"""
import argparse, json, numpy as np, librosa, librosa.display, matplotlib
matplotlib.use("Agg"); import matplotlib.pyplot as plt
ap=argparse.ArgumentParser(); ap.add_argument("file"); ap.add_argument("--out"); ap.add_argument("--title", default=""); a=ap.parse_args()
y,sr=librosa.load(a.file,sr=22050,mono=True); dur=len(y)/sr
rms=librosa.feature.rms(y=y,hop_length=512)[0]; edb=librosa.amplitude_to_db(rms,ref=1.0); t=librosa.times_like(rms,sr=sr,hop_length=512)
chroma=librosa.feature.chroma_cqt(y=y,sr=sr,hop_length=512); prof=chroma.mean(1)
maj=np.array([6.35,2.23,3.48,2.33,4.38,4.09,2.52,5.19,2.39,3.66,2.29,2.88]); mnr=np.array([6.33,2.68,3.52,5.38,2.60,3.53,2.54,4.75,3.98,2.69,3.34,3.17])
N=['C','C#','D','D#','E','F','F#','G','G#','A','A#','B']; best=[]
for i in range(12):
    best.append((np.corrcoef(prof,np.roll(maj,i))[0,1],f"{N[i]} major")); best.append((np.corrcoef(prof,np.roll(mnr,i))[0,1],f"{N[i]} minor"))
best.sort(reverse=True)
tempo,_=librosa.beat.beat_track(y=y,sr=sr); tempo=float(np.atleast_1d(tempo)[0])
on=librosa.onset.onset_detect(y=y,sr=sr,units='time')
cen=float(librosa.feature.spectral_centroid(y=y,sr=sr).mean()); bw=float(librosa.feature.spectral_bandwidth(y=y,sr=sr).mean())
seg=[(int(s),round(float(edb[(t>=s)&(t<s+15)].mean()),1)) for s in range(0,int(dur),15)]
m={"duration_s":round(dur,1),"key":best[0][1],"key_conf":round(float(best[0][0]),3),"runner_up":best[1][1],"tempo_bpm":round(tempo,1),
   "spectral_centroid_hz":round(cen),"spectral_bandwidth_hz":round(bw),"mean_energy_db":round(float(edb.mean()),1),
   "onsets_total":len(on),"onsets_per_s":round(len(on)/dur,2),"energy_per_15s":seg,
   "dominant_pitch":N[int(prof.argmax())]}
print(json.dumps(m,indent=1))
out=a.out or a.file.rsplit('.',1)[0]+"_kit.png"
fig,ax=plt.subplots(4,1,figsize=(20,17),facecolor="#0b0b10")
for x in ax: x.set_facecolor("#0b0b10"); x.tick_params(colors="#aaa")
ax[0].plot(np.linspace(0,dur,len(y)),y,color="#d08000",lw=0.3); ax[0].set_title("Waveform",color="#ddd")
S=librosa.power_to_db(librosa.feature.melspectrogram(y=y,sr=sr,n_mels=128),ref=np.max)
librosa.display.specshow(S,sr=sr,x_axis='time',y_axis='mel',ax=ax[1],cmap="Oranges_r"); ax[1].set_title("Mel Spectrogram",color="#ddd")
ax[2].fill_between(t,edb,edb.min(),color="#7a4a00"); ax[2].plot(t,edb,color="#ffa500",lw=0.6); ax[2].set_title("Dynamic Energy Contour (dB)",color="#ddd")
for s in range(0,int(dur),30): ax[2].axvline(s,color="#333",lw=0.5)
librosa.display.specshow(chroma,sr=sr,x_axis='time',y_axis='chroma',ax=ax[3],cmap="Oranges_r"); ax[3].set_title("Chromagram",color="#ddd")
fig.suptitle(f"{a.title or a.file.split('/')[-1]} — key {m['key']} ({m['key_conf']}), {m['tempo_bpm']} BPM, centroid {m['spectral_centroid_hz']} Hz",color="#ffa500",fontsize=20)
plt.tight_layout(rect=[0,0,1,0.96]); plt.savefig(out,dpi=90); print("sheet:",out)
