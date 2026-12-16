"""yt_research_v2.py (16 Dec 2026; v2 = Spanish-only filter, competitors by name via search) - Stormi Knows Anime niche research with the YouTube Data API (public data only).
Pushpam 16 Dec 21:48 UTC: use the API key from now on for research. Key: /mnt/project-files/secrets/stormi-knows-anime-youtube-api.env (never print).
Writes 11 Shorts Growth Dec/00 Plan/studio-research/api/API-RESEARCH-YYYY-MM-DD[_vN].json + .md:
 1 trending: search ES videos (last 7 d) per query, ranked by views/hour; outlier = views / channel subs
 2 competitors: latest uploads of tracked channels (title, tags, views, likes, comments, v/h)
 3 comments: top comments of the 3 biggest hits (what fans ask)
 4 ours: public stats of our channel + latest uploads
Quota: ~100 units per search; default run ~1.6k of the 10k/day."""
import json, os, re, sys, glob, datetime as dt, urllib.request, urllib.parse
KEY = [l.split('=', 1)[1].strip().strip('"') for l in open('/mnt/project-files/secrets/stormi-knows-anime-youtube-api.env') if l.startswith('YOUTUBE_API_KEY')][0]
OUT = '/mnt/project-files/manga-comics-channel/Videos/11 Shorts Growth Dec/00 Plan/studio-research/api'
OURS = 'UCVkbSHY2Eilq0h4cLeOxE3g'
QUERIES = ['one piece spoilers', 'one piece teoria', 'one piece capitulo', 'imu one piece', 'boruto two blue vortex', 'boruto capitulo',
           'naruto shadow rising', 'naruto noticias', 'jump festa 2027', 'anime noticias']
COMPETITORS = ['RayXaX', 'DonTmaui', 'noticias nakamas', 'PokeDra Clover', 'Geeks Ganbare', 'Tigre de Bengala', 'OP Dice', 'Gear Five', 'Gaditoo', 'UchiHax', 'The Last Zoan', 'Full Haki Marco']
now = dt.datetime.now(dt.timezone.utc)
def api(path, **p):
    p['key'] = KEY
    try: return json.load(urllib.request.urlopen('https://www.googleapis.com/youtube/v3/' + path + '?' + urllib.parse.urlencode(p), timeout=60))
    except urllib.error.HTTPError as e: return {'error': e.code, 'items': []}
def chunks(l, n=50): return [l[i:i + n] for i in range(0, len(l), n)]
def videos(ids):
    out = []
    for c in chunks(list(dict.fromkeys(ids))):
        out += api('videos', part='snippet,statistics,contentDetails', id=','.join(c)).get('items', [])
    return out
def channels(ids=None, handle=None):
    if handle: return api('channels', part='snippet,statistics,contentDetails', forHandle=handle).get('items', [])
    out = []
    for c in chunks(list(dict.fromkeys(ids))):
        out += api('channels', part='snippet,statistics', id=','.join(c)).get('items', [])
    return out
def dur(s):
    m = re.match(r'PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?', s or ''); return sum(int(x or 0) * k for x, k in zip(m.groups(), (3600, 60, 1))) if m else 0
NONES = re.compile(r'[\u3040-\u30ff\u4e00-\u9fff\uac00-\ud7af]|\b(você|não|vão|então|mano|eles|pra|minha|parou|segredos|und|der|die|ekelhaft)\b', re.I)
def spanish(v):
    sn = v['snippet']; lang = (sn.get('defaultAudioLanguage') or sn.get('defaultLanguage') or '')[:2]
    if lang and lang != 'es': return False
    return not NONES.search(sn['title'] + ' ' + sn.get('description', '')[:200])
def row(v, subs):
    st, sn = v.get('statistics', {}), v['snippet']; age = max(1, (now - dt.datetime.fromisoformat(sn['publishedAt'].replace('Z', '+00:00'))).total_seconds() / 3600)
    views = int(st.get('viewCount', 0)); s = subs.get(sn['channelId'], 0)
    return {'id': v['id'], 'title': sn['title'], 'channel': sn['channelTitle'], 'subs': s, 'views': views, 'likes': int(st.get('likeCount', 0)),
            'comments': int(st.get('commentCount', 0)), 'age_h': round(age), 'vph': round(views / age, 1), 'outlier': round(views / s, 2) if s else None,
            'sec': dur(v.get('contentDetails', {}).get('duration')), 'tags': sn.get('tags', [])[:15]}
res = {'run': now.isoformat(), 'trending': {}, 'competitors': {}, 'comments': {}, 'ours': {}}
after = (now - dt.timedelta(days=7)).strftime('%Y-%m-%dT%H:%M:%SZ')
ids = {}
for q in QUERIES:
    r = api('search', part='id', q=q, type='video', order='viewCount', publishedAfter=after, relevanceLanguage='es', regionCode='MX', maxResults=25)
    ids[q] = [i['id']['videoId'] for i in r.get('items', [])]
allv = [v for v in videos(sum(ids.values(), [])) if spanish(v)]
subs = {c['id']: int(c['statistics'].get('subscriberCount', 0)) for c in channels([v['snippet']['channelId'] for v in allv])}
vmap = {v['id']: row(v, subs) for v in allv}
for q, l in ids.items():
    res['trending'][q] = sorted([vmap[i] for i in l if i in vmap], key=lambda x: -x['vph'])[:10]
byname = {v['snippet']['channelTitle'].lower(): v['snippet']['channelId'] for v in allv}
def resolve(n):
    if n.lower() in byname: return byname[n.lower()]
    r = api('search', part='snippet', q=n, type='channel', maxResults=1, relevanceLanguage='es').get('items', [])
    return r[0]['snippet']['channelId'] if r else None
for h in COMPETITORS + [OURS]:
    cid = h if h == OURS else resolve(h)
    ch = api('channels', part='snippet,statistics,contentDetails', id=cid).get('items', []) if cid else []
    if not ch: res['competitors'][h] = 'not found'; continue
    ch = ch[0]; up = ch['contentDetails']['relatedPlaylists']['uploads']
    pl = api('playlistItems', part='contentDetails', playlistId=up, maxResults=10).get('items', [])
    s = {ch['id']: int(ch['statistics'].get('subscriberCount', 0))}
    rows = [row(v, s) for v in videos([p['contentDetails']['videoId'] for p in pl])]
    block = {'name': ch['snippet']['title'], 'subs': s[ch['id']], 'views_total': int(ch['statistics'].get('viewCount', 0)), 'latest': rows}
    if h == OURS: res['ours'] = block
    else: res['competitors'][h] = block
hits = sorted({x['id']: x for l in res['trending'].values() for x in l}.values(), key=lambda x: -x['vph'])[:3]
for v in hits:
    c = api('commentThreads', part='snippet', videoId=v['id'], order='relevance', maxResults=20).get('items', [])
    res['comments'][v['title']] = [i['snippet']['topLevelComment']['snippet']['textOriginal'][:200] for i in c]
os.makedirs(OUT, exist_ok=True)
base = os.path.join(OUT, 'API-RESEARCH-' + now.strftime('%Y-%m-%d')); n = len(glob.glob(base + '*.json'))
base = base + (f'_v{n + 1}' if n else '')
json.dump(res, open(base + '.json', 'w'), ensure_ascii=False, indent=1)
L = [f"# API research {now:%Y-%m-%d %H:%M} UTC", '', '## Top trending (ES, last 7 d) by views/hour']
top = sorted({x['id']: x for l in res['trending'].values() for x in l}.values(), key=lambda x: -x['vph'])[:25]
L += [f"- {x['vph']}/h | {x['views']:,} v | x{x['outlier']} | {x['sec']//60}m | {x['title']} — {x['channel']}" for x in top]
L += ['', '## Outliers (views/subs >= 2, last 7 d)']
L += [f"- x{x['outlier']} | {x['views']:,} v | {x['title']} — {x['channel']} ({x['subs']:,} subs)" for x in sorted([x for x in vmap.values() if (x['outlier'] or 0) >= 2], key=lambda x: -x['outlier'])[:20]]
L += ['', '## Competitors latest']
for h, b in res['competitors'].items():
    if isinstance(b, str): L.append(f'- {h}: not found'); continue
    L.append(f"### {b['name']} ({b['subs']:,} subs)"); L += [f"- {x['views']:,} v, {x['vph']}/h, {x['age_h']}h | {x['title']}" for x in b['latest'][:5]]
L += ['', '## Fans ask (top comments on biggest hits)']
for t, cs in res['comments'].items(): L.append(f'### {t}'); L += [f'- {c}' for c in cs[:8]]
o = res['ours']; L += ['', f"## Ours: {o.get('subs')} subs, {o.get('views_total')} views"] + [f"- {x['views']} v, {x['likes']} likes, {x['age_h']}h | {x['title']}" for x in o.get('latest', [])]
open(base + '.md', 'w').write('\n'.join(L)); print(base + '.md')
