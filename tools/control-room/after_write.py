#!/usr/bin/env python3
"""After a board write: back up state, adopt the written docs, record versions, log.
Usage: python3 after_write.py STATE_DIR dash=186 cal2=215   (only the docs written)"""
import json, os, shutil, sys
from datetime import datetime, timezone

S = sys.argv[1]
stamp = datetime.now(timezone.utc).strftime("%Y%m%d_%H%M")
bk = os.path.join(S, "backup"); os.makedirs(bk, exist_ok=True)
vp = os.path.join(S, "versions.json")
v = json.load(open(vp)) if os.path.exists(vp) else {}
if os.path.exists(vp):
    shutil.copy(vp, os.path.join(bk, f"versions_v_{stamp}.json"))
done = []
for a in sys.argv[2:]:
    doc, ver = a.split("=")
    cur = os.path.join(S, doc + ".json")
    if os.path.exists(cur):
        shutil.copy(cur, os.path.join(bk, f"{doc}_v_{stamp}.json"))
    shutil.copy(os.path.join(S, "out", doc + ".json"), cur)
    v[doc] = int(ver); done.append(f"{doc} v{ver}")
json.dump(v, open(vp, "w"))
with open(os.path.join(S, "LOG.md"), "a") as f:
    f.write(f"- {datetime.now(timezone.utc):%d %b %H:%M} UTC: wrote {', '.join(done)}.\n")
print(v)
