import json
# (start,end,text,style)  styles: night, phone, serif, drum, blur, nosvc, chat, count, off
L=[
(1.2,6.6,"Tell my friends I'm out of service","night"),
(7.4,14.0,"Car's been outside yours since Tuesday","night"),
(17.7,21.2,"I muted your number at midnight","phone"),
(21.2,24.6,"At 12:05 I was there","phone"),
(25.3,28.9,"Clock on your stove still blinking twelve","phone"),
(29.0,32.6,"Time don't work in here","phone"),
(33.1,35.6,"Found your earring in my car seat","phone"),
(35.7,38.9,"Riding shotgun like you're near","phone"),
(39.1,41.0,"I say \"just an hour\"","serif"),
(41.0,42.5,"You say \"mm-hm\"","serif"),
(42.5,43.7,"Light off, door locked","serif"),
(43.7,46.3,"One finger in my belt loop","serif"),
(46.4,50.1,"I'm out of service, baby, out of service","drum"),
(50.2,52.9,"\"Swear it's the last time\"","blur"),
(53.0,55.9,"\"You said that last time\"","blur"),
(56.0,58.2,"Name down my back in cursive","drum"),
(58.3,61.5,"Creaky stairs, I skip 'em on purpose","drum"),
(61.6,63.6,"Out of service","nosvc"),
(67.7,70.9,"You saved yourself in my phone as \"Don't\"","chat"),
(71.0,72.7,"I text \"Don't\" anyway","chat"),
(72.8,75.5,"Wear your hair tie like a wedding ring","phone"),
(75.7,77.4,"Mama says \"stay away\"","phone"),
(77.5,79.6,"She says \"baby, who is she?\"","phone"),
(79.7,81.2,"I say \"nobody, it's done\"","phone"),
(81.3,83.0,"Then my keys are in my hand","serif"),
(83.1,84.9,"And my shoes are already on","serif"),
(85.0,86.6,"I say \"just an hour\"","serif"),
(86.7,88.4,"You say \"mm-hm\"","serif"),
(88.5,90.4,"Light off, door locked","serif"),
(90.5,92.5,"One finger in my belt loop","serif"),
(92.6,96.1,"I'm out of service, baby, out of service","drum"),
(96.2,99.3,"\"Swear it's the last time\"","blur"),
(99.4,102.0,"\"You said that last time\"","blur"),
(102.1,104.3,"Name down my back in cursive","drum"),
(104.4,107.6,"Creaky stairs, I skip 'em on purpose","drum"),
(107.7,111.0,"Out of service","nosvc"),
(112.3,115.5,"Count it down with me","count"),
(115.7,117.3,"Three, I'm leaving","count"),
(117.4,119.7,"Two, I mean it","count"),
(119.8,122.0,"One...","count"),
(122.1,124.5,"Okay... phone off. Come here.","off"),
(124.6,128.4,"I'm out of service, baby, out of service","drum"),
(128.5,131.2,"I'm out of service, baby, out of service","blur"),
(131.3,135.0,"\"Swear it's the last time\"","phone"),
(135.2,140.2,"\"Yeah... I said that last time\"","serif"),
(140.3,142.9,"Out of service, baby, out of service","blur"),
(143.0,146.1,"Creaky stairs, I skip 'em on purpose","drum"),
(146.2,149.2,"\"You said that last time\"","blur"),
(149.3,151.5,"Name down my back in cursive","drum"),
(151.6,156.0,"Creaky stairs, I skip 'em on purpose","drum"),
(157.2,161.5,"Out of service","nosvc"),
(162.1,167.9,"Car's been outside yours since Tuesday","night"),
(168.0,171.0,"It's Sunday","night"),
(171.2,176.0,"Out of service","night"),
]
import re
def syl(w):
  w=re.sub(r"[^a-z0-9]","",w.lower()); 
  return max(1,len(re.findall(r"[aeiouy]+",w))) if w else 1
out=[]
for s,e,txt,st in L:
  ws=txt.split(); wt=[syl(w) for w in ws]; tot=sum(wt); dur=(e-s)*0.82; t=s; arr=[]
  for w,k in zip(ws,wt): arr.append([round(t,3),w]); t+=dur*k/tot
  out.append({"s":s,"e":e,"st":st,"w":arr})
json.dump(out,open("lines.json","w"))
print(len(out))
W=[w for sg in json.load(open("../words.json")) for w in sg["w"]]
n=0
for ln in out:
  ww=[w for w in W if ln["s"]-0.15<=w[0]<ln["e"]]
  if len(ww)==len(ln["w"]):
    for a,b in zip(ln["w"],ww): a[0]=round(max(b[0],ln["s"]),3)
    n+=1
json.dump(out,open("lines.json","w")); print("matched",n)
