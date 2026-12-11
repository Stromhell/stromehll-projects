# Swap dr_short_v3 into booked Stromhell YT post (keeps thumb, title, time). Writes swapped_v3.json.
import json, os, subprocess, urllib.request
key = [l.split('=', 1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B = 'https://zernio.com/api/v1'; PID = '6b1c5987256fc522bf839e00'; OUT = '/tmp/dr/book/swapped_v3.json'
if os.path.exists(OUT): print('done already', open(OUT).read()); raise SystemExit
def api(m, p, body=None):
    r = urllib.request.Request(B + p, method=m, data=json.dumps(body).encode() if body else None, headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(r, timeout=300))
old = api('GET', '/posts/' + PID); op = old.get('post', old)
print('before', op.get('status'), op.get('scheduledFor'), [m.get('url') for m in op.get('mediaItems', [])])
pr = api('POST', '/media/presign', {'filename': 'dr_short_v3.mp4', 'contentType': 'video/mp4'})
subprocess.run(['curl', '-sS', '-f', '-X', 'PUT', pr['uploadUrl'], '-H', 'Content-Type: video/mp4', '-T', '/tmp/dr/out/Renders/dr_short_v3.mp4', '-o', '/dev/null'], check=True)
mi = op['mediaItems'][0]; thumb = mi.get('thumbnail') or (mi.get('thumbnail_url'))
new = {'type': 'video', 'url': pr['publicUrl']}
if thumb: new['thumbnail'] = thumb if isinstance(thumb, str) else thumb.get('url')
r = api('PUT', '/posts/' + PID, {'mediaItems': [new]}); p = r.get('post', r)
res = {'_id': p.get('_id'), 'status': p.get('status'), 'scheduledFor': p.get('scheduledFor'), 'mediaItems': p.get('mediaItems'), 'video_url': pr['publicUrl']}
json.dump(res, open(OUT, 'w'), indent=1); print(json.dumps(res)[:1500])
