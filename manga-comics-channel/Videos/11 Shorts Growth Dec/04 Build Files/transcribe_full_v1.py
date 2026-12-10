import sys,subprocess,soundfile as sf,json
from faster_whisper import WhisperModel
src,out=sys.argv[1:3]
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-ac','1','-ar','16000',out+'.wav'],check=True)
a,_=sf.read(out+'.wav',dtype='float32')
m=WhisperModel('small',device='cpu',compute_type='int8',cpu_threads=4)
segs,_=m.transcribe(a,language='es',word_timestamps=True)
res=[{'s':round(s.start,2),'e':round(s.end,2),'t':s.text.strip(),'w':[(round(w.start,2),round(w.end,2),w.word) for w in s.words]} for s in segs]
json.dump(res,open(out+'.json','w'),ensure_ascii=False)
