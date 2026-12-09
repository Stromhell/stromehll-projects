# make resumable Drive upload session URLs (no token inside the URL's use: PUT bytes only)
import sys,json,urllib.request,urllib.parse
sys.path.insert(0,'/mnt/project-files/tools');import gdrive_upload as g
def folder(): return g.ensure_path("Stormi Explain Everything/What If Calf Bull 10 min (AI anime)/03 Frames/gemini key art")
def session(name,fid,tok):
    req=urllib.request.Request("https://www.googleapis.com/upload/drive/v3/files?uploadType=resumable&fields=id,name,size",
        data=json.dumps({"name":name,"parents":[fid]}).encode(),method="POST",
        headers={"Authorization":"Bearer "+tok,"Content-Type":"application/json; charset=UTF-8","X-Upload-Content-Type":"application/octet-stream","Origin":"https://gemini.google.com"})
    return urllib.request.urlopen(req).headers["Location"]
if __name__=="__main__":
    fid=folder();tok=g.access_token();out={}
    for n in sys.argv[1:]: out[n]=session(n,fid,tok)
    json.dump({"folder":fid,"s":out},open('/tmp/gk/sess_last.json','w'));print(fid,len(out));
    for n,u in out.items(): print(n,u[:60]+'...',len(u))
