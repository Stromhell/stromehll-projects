"""Swap the video file on the booked NST long, keeping its thumbnail. Usage: swap_long_media_v1.py POST_ID VIDEO OUTJSON"""
import json, os, sys, subprocess, urllib.request
K = [l.split('=',1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B = 'https://zernio.com/api/v1'
def api(m, p, d=None):
    r = urllib.request.Request(B+p, data=json.dumps(d).encode() if d is not None else None, method=m, headers={'Authorization':'Bearer '+K,'Content-Type':'application/json'})
    return json.load(urllib.request.urlopen(r, timeout=120))
pid, path, out = sys.argv[1:4]
post = api('GET', '/posts/'+pid); post = post.get('post', post)
mi = post['mediaItems'][0]
pr = api('POST', '/media/presign', {'filename': os.path.basename(path), 'contentType': 'video/mp4'})
subprocess.run(['curl','-sS','-f','-X','PUT',pr['uploadUrl'],'-H','Content-Type: video/mp4','-T',path,'-o','/dev/null'], check=True)
new = {'type':'video','url':pr['publicUrl']}
if mi.get('thumbnail'): new['thumbnail'] = mi['thumbnail']
res = api('PUT', '/posts/'+pid, {'mediaItems':[new]}); res = res.get('post', res)
rec = {'_id':pid,'status':res.get('status'),'scheduledFor':res.get('scheduledFor'),'old_media':mi.get('url'),'new_media':res['mediaItems'][0].get('url'),'thumbnail':res['mediaItems'][0].get('thumbnail'),'video':os.path.basename(path)}
json.dump(rec, open(out,'w'), indent=1); print(json.dumps(rec, indent=1))
