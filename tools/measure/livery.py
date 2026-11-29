"""Usage: python -I tools/measure/livery.py <image>[@x0,y0,x1,y1 in %] ...
Livery swatches for DESIGN-SPEC C7: on a 160x90 downsample,
  - the 5 most populated saturated hue bins (S > 0.35, V > 0.20, 12 bins), each as its median colour;
  - the median of the darkest 10% of pixels (shadow neutral);
  - the median of the brightest 10% of pixels (highlight neutral).
Prints up to 7 hex values with their pixel share.
"""
import sys, os, colorsys
from PIL import Image


def med(lst):
    m = len(lst) // 2
    return '#%02X%02X%02X' % tuple(sorted(p[i] for p in lst)[m] for i in range(3))


for arg in sys.argv[1:]:
    path, box = (arg.split('@') + ['0,0,100,100'])[:2]
    b = [float(v) for v in box.split(',')]
    im = Image.open(path).convert('RGB')
    w, h = im.size
    im = im.crop((int(w * b[0] / 100), int(h * b[1] / 100), int(w * b[2] / 100), int(h * b[3] / 100))).resize((160, 90))
    px = list(im.getdata())
    bins = {}
    for r, g, bl in px:
        hh, s, v = colorsys.rgb_to_hsv(r / 255, g / 255, bl / 255)
        if s > 0.35 and v > 0.20:
            bins.setdefault(int(hh * 12) % 12, []).append((r, g, bl))
    top = sorted(bins.values(), key=len, reverse=True)[:5]
    lum = sorted(px, key=lambda p: 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2])
    n = max(1, len(px) // 10)
    out = [f'{med(l)} ({100 * len(l) / len(px):.0f}%)' for l in top]
    out.append(f'{med(lum[:n])} (shadow)')
    out.append(f'{med(lum[-n:])} (highlight)')
    print(f'{os.path.basename(path)} | ' + ', '.join(out))
