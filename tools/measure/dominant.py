"""Dominant saturated hues of an image (same method as floods.py).

Usage: python -I tools/measure/dominant.py <image>[@x0,y0,x1,y1 in %] ...
Prints the field median and the top-3 hue bins: the median colour of pixels with
saturation > 0.45 and value > 0.25, binned into 12 hue sectors, on a 160x90 downsample.
"""
import sys, os, colorsys
from PIL import Image


def med(lst):
    if not lst:
        return None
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
        if s > 0.45 and v > 0.25:
            bins.setdefault(int(hh * 12) % 12, []).append((r, g, bl))
    top = sorted(bins.values(), key=len, reverse=True)[:3]
    print(f'{os.path.basename(path)}@{box} | field {med(px)} | ' +
          ', '.join(f'{med(l)} ({100 * len(l) / len(px):.0f}%)' for l in top))
