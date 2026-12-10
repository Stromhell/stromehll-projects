"""Fill the client's Script 7 storyboard deck format (exported .pptx) with our frames.
usage: python3 fill_client_template_s7_v1.py TEMPLATE.pptx OUT.pptx SCENES.json FRAMES_DIR
One slide per frame, same layout as the client's deck: 'Frame N' label, frame image, Visual / Voiceover / Super text."""
import sys, json, copy, os
from pptx import Presentation
tpl, out, scenes, fdir = sys.argv[1:5]
S = json.load(open(scenes)); prs = Presentation(tpl); base = prs.slides[1]
pic = next(sh for sh in base.shapes if sh.shape_type == 13)
label = next(sh for sh in base.shapes if sh.has_text_frame and sh.text_frame.text.startswith("Frame"))
body = next(sh for sh in base.shapes if sh.has_text_frame and "Visual" in sh.text_frame.text)
W = 4460875; Hh = round(W * 9 / 16); L = 4345625; T = 1454525   # frame box of the client's slide 1 (16:9)
def set_par(p, text):
    r = p.runs; r[0].text = text
    for x in r[1:]: x._r.getparent().remove(x._r)
n0 = len(prs.slides)
for n, s in enumerate(S, 1):
    sl = prs.slides.add_slide(base.slide_layout)
    for ph in list(sl.placeholders): ph._element.getparent().remove(ph._element)
    for src in (label, body): sl.shapes._spTree.append(copy.deepcopy(src._element))
    sl.shapes.add_picture(os.path.join(fdir, s["id"] + ".png"), L, T, W, Hh)
    for sh in sl.shapes:
        if not sh.has_text_frame: continue
        tf = sh.text_frame
        if tf.text.startswith("Frame"): set_par(tf.paragraphs[0], f"Frame {n}")
        else:
            ps = tf.paragraphs
            set_par(ps[1], s["visual"] + ("  Animation: " + s["motion"] if s.get("motion") else ""))
            set_par(ps[4], s["vo"]); set_par(ps[7], s.get("ost") or "(none)")
lst = prs.slides._sldIdLst
for sid in list(lst)[:n0]:
    prs.part.drop_rel(sid.rId); lst.remove(sid)
prs.save(out); print(len(S), "slides ->", out)
