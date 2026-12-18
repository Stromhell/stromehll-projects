# No-overwrite Drive uploader (NO-DELETE rule): drive_up.py DEST FILE... ; skips a same-name file with the same md5, else uploads as name_vN.
import sys, os, hashlib, shutil, tempfile
sys.path.insert(0, '/mnt/project-files/tools'); import gdrive_upload as G
dest = sys.argv[1]; fid = G.ensure_path(dest)
def md5(p):
    h = hashlib.md5()
    with open(p, 'rb') as f:
        for b in iter(lambda: f.read(1 << 20), b''): h.update(b)
    return h.hexdigest()
for p in sys.argv[2:]:
    name = os.path.basename(p); base, ext = os.path.splitext(name); m = md5(p); k = 1; up = name
    while True:
        _, _, d = G.request('GET', G.API + '/files', {'q': f"name = '{G.q_escape(up)}' and '{fid}' in parents and trashed = false", 'fields': 'files(id,md5Checksum)', 'supportsAllDrives': 'true', 'includeItemsFromAllDrives': 'true'})
        hits = d.get('files', [])
        if not hits: break
        if any(h.get('md5Checksum') == m for h in hits): up = None; break
        k += 1; up = f'{base}_v{k}{ext}'
    if up is None: print('same', name); continue
    src = p
    if up != name: td = tempfile.mkdtemp(); src = os.path.join(td, up); shutil.copy(p, src)
    r = G.upload(src, fid, keep_both=True); print('up', r['name'], r.get('link'))
