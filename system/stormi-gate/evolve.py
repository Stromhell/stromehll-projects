#!/usr/bin/env python3
"""evolve.py v1 (8 Dec 2026) - every rule/skill/tool change is saved as a NEW VERSION, never an overwrite.
Pushpam: "never delete or overwrite any file ... save it as a new version (_v2, _v3) next to the old one".

  python3 evolve.py save PATH NEWFILE --note "what changed" --why "lesson ids / feedback"
      PATH with a version in its name (STORMI-VIRAL-GATE-v1.md, stormi-production-system-v2.md, foo_v3.py):
          writes the next version (…-v2.md / …_v4.py) next to it. Old file untouched.
      PATH without a version (a 'live' name other tools call, e.g. RENDER-QA-CHECKLIST.md, qa_learn.py, a SKILL.md):
          first archives the current live file as <name>_vN_<date>.<ext> (if that exact content is not archived yet),
          then puts the new content at the live name. Every older state stays on disk.
  python3 evolve.py status     -> lessons added since the gate doc's last version (3+ = time to write the next version)
Every save appends a line to EVOLUTION-LOG.md. Then copy the new file to the repo branch + Drive (same folder).
"""
import argparse, glob, hashlib, json, os, re, shutil, sys, datetime as dt
HERE = os.path.dirname(os.path.abspath(__file__)); LOG = os.path.join(HERE, "EVOLUTION-LOG.md")
now = dt.datetime.now(dt.timezone.utc)
VER = re.compile(r"^(.*?)([-_])v(\d+)(\.[^.]+)?$")

def sha(p): return hashlib.sha1(open(p, "rb").read()).hexdigest()

def save(path, new, note, why):
    path = os.path.abspath(path); d, base = os.path.split(path); stem, ext = os.path.splitext(base)
    m = VER.match(stem + ext) if VER.match(base) else None
    if m:
        root, sep = m.group(1), m.group(2); ext = m.group(4) or ""
        nums = [int(VER.match(os.path.basename(f)).group(3)) for f in glob.glob(os.path.join(d, f"{root}{sep}v*{ext}")) if VER.match(os.path.basename(f))]
        out = os.path.join(d, f"{root}{sep}v{max(nums + [int(m.group(3))]) + 1}{ext}")
        shutil.copyfile(new, out); act = f"new version {os.path.basename(out)}"
    else:
        if os.path.exists(path):
            arch = sorted(glob.glob(os.path.join(d, f"{stem}_v*{ext}")))
            if not any(sha(a) == sha(path) for a in arch):
                n = len(arch) + 1; a = os.path.join(d, f"{stem}_v{n}_{now:%Y-%m-%d}{ext}")
                while os.path.exists(a): n += 1; a = os.path.join(d, f"{stem}_v{n}_{now:%Y-%m-%d}{ext}")
                shutil.copyfile(path, a)
        shutil.copyfile(new, path); out = path; act = "live file updated (previous state archived)"
    if not os.path.exists(LOG): open(LOG, "w").write("# Evolution log: every rule/skill/tool version change, append only\n")
    open(LOG, "a").write(f"- {now:%Y-%m-%d %H:%M} UTC | {out} | {act} | {note} | why: {why}\n")
    print(out)

def status():
    sys.path.insert(0, HERE); import gate_learn
    docs = sorted(glob.glob(os.path.join(HERE, "STORMI-VIRAL-GATE-v*.md")), key=lambda p: int(re.search(r"v(\d+)", p).group(1)))
    last = docs[-1] if docs else None
    t = dt.datetime.fromtimestamp(os.path.getmtime(last), dt.timezone.utc) if last else dt.datetime.min.replace(tzinfo=dt.timezone.utc)
    new = [l for l in gate_learn.active() if dt.datetime.strptime(l["added"], "%Y-%m-%d %H:%M UTC").replace(tzinfo=dt.timezone.utc) > t]
    print(f"gate doc: {os.path.basename(last) if last else 'none'}; {len(new)} lessons since it: " + ", ".join(l["id"] for l in new))
    if len(new) >= 3: print("-> write the next gate version with: evolve.py save STORMI-VIRAL-GATE-vN.md NEW.md --note ... --why ...")

if __name__ == "__main__":
    ap = argparse.ArgumentParser(); sp = ap.add_subparsers(dest="cmd", required=True)
    s = sp.add_parser("save"); s.add_argument("path"); s.add_argument("new"); s.add_argument("--note", required=True); s.add_argument("--why", required=True)
    sp.add_parser("status"); a = ap.parse_args()
    save(a.path, a.new, a.note, a.why) if a.cmd == "save" else status()
