"""Usage: python -I tools/measure/floods.py assets/official
Dominant saturated hue (S>0.45, V>0.25, 12 bins, 160x90) of each shell bio art (runners/ref-wiki-bioart-*.png),
each cinematic thumbnail (left 60%) and the Bishop splash. Source of DESIGN-SPEC 3.2 shell floods."""
import sys, os, colorsys, glob
from PIL import Image
root = sys.argv[1]
files = sorted(glob.glob(os.path.join(root, 'runners', 'ref-wiki-bioart-*.png')) +
               glob.glob(os.path.join(root, 'runners', '*-cinematic-yt.jpg')) +
               [os.path.join(root, 'runners', 'ref-wiki-bishop-splash.jpg')])

def stats(path, crop=None):
    im = Image.open(path).convert('RGB')
    if crop:
        w, h = im.size
        im = im.crop((int(w*crop[0]), int(h*crop[1]), int(w*crop[2]), int(h*crop[3])))
    im = im.resize((160, 90))
    px = list(im.getdata())
    # field = median of all pixels; flood = median of saturated, mid-bright pixels in the dominant hue bin
    bins = {}
    for r, g, b in px:
        h, s, v = colorsys.rgb_to_hsv(r/255, g/255, b/255)
        if s > 0.45 and v > 0.25:
            k = int(h*12) % 12
            bins.setdefault(k, []).append((r, g, b))
    def med(lst):
        if not lst: return None
        rs = sorted(p[0] for p in lst); gs = sorted(p[1] for p in lst); bs = sorted(p[2] for p in lst)
        m = len(lst)//2
        return '#%02X%02X%02X' % (rs[m], gs[m], bs[m])
    ranked = sorted(bins.items(), key=lambda kv: -len(kv[1]))
    out = []
    for k, lst in ranked[:3]:
        out.append(f'{med(lst)} ({100*len(lst)/len(px):.0f}%)')
    return med(px), out

for f in files:
    if not os.path.exists(f):
        continue
    # cinematic thumbnails: sample the left 60% to avoid the burned-in lime slab on the right
    crop = (0, 0, 0.6, 1) if f.endswith('-cinematic-yt.jpg') else None
    field, top = stats(f, crop)
    print(os.path.basename(f), '| field', field, '| top hues', ', '.join(top))
