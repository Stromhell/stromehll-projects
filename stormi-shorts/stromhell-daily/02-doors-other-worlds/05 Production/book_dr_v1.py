# Book "Doors" Short on Stromhell YouTube via Zernio (anime key). Writes booked_v1.json; refuses to double-book.
import json, os, subprocess, urllib.request
key = [l.split('=', 1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-zernio.env') if l.startswith('ZERNIO_API_KEY')][0]
B = 'https://zernio.com/api/v1'; OUT = '/tmp/dr/book/booked_v1.json'
if os.path.exists(OUT): print('already booked', open(OUT).read()); raise SystemExit
def api(m, p, body=None):
    r = urllib.request.Request(B + p, method=m, data=json.dumps(body).encode() if body else None, headers={'Authorization': 'Bearer ' + key, 'Content-Type': 'application/json'})
    return json.load(urllib.request.urlopen(r, timeout=300))
def up(path, ct):
    pr = api('POST', '/media/presign', {'filename': os.path.basename(path), 'contentType': ct})
    subprocess.run(['curl', '-sS', '-f', '-X', 'PUT', pr['uploadUrl'], '-H', 'Content-Type: ' + ct, '-T', path, '-o', '/dev/null'], check=True)
    return pr['publicUrl']
kit = open('/tmp/dr/out/05 Production/launch_kit_v1.md').read()
title = kit.split('## Title\n')[1].split('\n')[0].strip()
desc = kit.split('## Description\n')[1].split('\n## Tags')[0].strip()
tags = [t.strip() for t in kit.split('## Tags\n')[1].split('\n')[0].split(',')]
first = kit.split('## First comment\n')[1].strip().split('\n')[0]
vu = up('/tmp/dr/out/Renders/dr_short_v2.mp4', 'video/mp4'); tu = up('/tmp/dr/out/Thumbnails/dr_thumb_v3.jpg', 'image/jpeg')
body = {'content': desc, 'mediaItems': [{'type': 'video', 'url': vu, 'thumbnail': tu}], 'scheduledFor': '2026-12-15T14:30:00Z', 'timezone': 'UTC', 'tags': tags, 'visibility': 'public',
        'platforms': [{'platform': 'youtube', 'accountId': '6b00ba1efb1d2b8e73f2318a', 'platformSpecificData': {'title': title[:100], 'categoryId': '27', 'visibility': 'public', 'madeForKids': False, 'firstComment': first, 'containsSyntheticMedia': False}}]}
r = api('POST', '/posts', body); p = r.get('post', r)
res = {'_id': p.get('_id'), 'status': p.get('status'), 'scheduledFor': p.get('scheduledFor'), 'title': title, 'video_url': vu, 'thumb_url': tu}
json.dump(res, open(OUT, 'w'), indent=1); print(json.dumps(res))
