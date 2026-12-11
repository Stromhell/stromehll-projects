# safe_up.py DEST FILE... : upload into Drive AI/DEST, never replacing: same name+size -> skip, same name other size -> name_vN
import sys, os, shutil, tempfile
sys.path.insert(0, '/mnt/project-files/tools'); import gdrive_upload as g
dest = sys.argv[1]; fid = g.ensure_path(dest)
for p in sys.argv[2:]:
    name = os.path.basename(p); size = os.path.getsize(p); stem, ext = os.path.splitext(name)
    hits = g.find(name, fid)
    if hits:
        v = 2
        while g.find(f'{stem}_v{v}{ext}', fid): v += 1
        tmp = os.path.join(tempfile.mkdtemp(), f'{stem}_v{v}{ext}'); shutil.copy(p, tmp); p = tmp
    r = g.upload(p, fid, keep_both=True); print('up', r['name'], r.get('link'))
