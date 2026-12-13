# swap_media_gv_v1.py (13 Dec): replace the video on the booked God Valley post (anime clips v11). Reuses zernio_book.py's api/up helpers.
import json, sys
src = open('/mnt/project-files/manga-comics-channel/Tools/zernio_book.py').read()
exec(src[:src.index('video,thumb,md,when,out')])
post, video, thumb, out = sys.argv[1:5]
vu = up(video, 'video/mp4')
r = api('PUT', '/posts/' + post, {'mediaItems': [{'type': 'video', 'url': vu, 'thumbnail': thumb}]})
json.dump(r, open(out, 'w'), ensure_ascii=False, indent=1)
p = r.get('post', r); print(p.get('_id'), p.get('status'), p.get('scheduledFor'), p['mediaItems'][0]['url'][-40:], p['mediaItems'][0].get('thumbnail', '')[-30:])
