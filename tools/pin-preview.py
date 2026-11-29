"""Draw numbered pins (and optional crop boxes) on an official image so their placement can be checked by eye.

Usage:
  python -I tools/pin-preview.py <file under assets/official> <out.png> [--crop x0,y0,x1,y1] [--pins x,y;x,y;...] [--boxes x0,y0,x1,y1;...]

--crop   crops first (percent of the source), exactly as the site does; pins are then percent of the CROPPED image.
--pins   numbered from 01 in the order given.
--boxes  draws rectangles (percent of the cropped image), e.g. to preview `details` crops on their source.
The preview is downscaled to at most 1600 px wide.
"""
import sys, os
from PIL import Image, ImageDraw

HERE = os.path.dirname(os.path.abspath(__file__))
OFF = os.path.join(HERE, '..', 'assets', 'official')
args = sys.argv[1:]
if len(args) < 2:
    print(__doc__); sys.exit(1)
src, out = args[0], args[1]
opts = {}
i = 2
while i < len(args):
    opts[args[i].lstrip('-')] = args[i + 1]; i += 2
im = Image.open(os.path.join(OFF, src)).convert('RGB')
W, H = im.size
if 'crop' in opts:
    c = [float(v) for v in opts['crop'].split(',')]
    im = im.crop((int(W * c[0] / 100), int(H * c[1] / 100), int(W * c[2] / 100), int(H * c[3] / 100)))
if im.width > 1600:
    im = im.resize((1600, round(im.height * 1600 / im.width)))
d = ImageDraw.Draw(im)
w, h = im.size
for j, b in enumerate([s for s in opts.get('boxes', '').split(';') if s.strip()]):
    x0, y0, x1, y1 = [float(v) for v in b.split(',')]
    for k in range(3):
        d.rectangle((w * x0 / 100 - k, h * y0 / 100 - k, w * x1 / 100 + k, h * y1 / 100 + k), outline=(192, 254, 4))
    d.rectangle((w * x0 / 100, h * y0 / 100, w * x0 / 100 + 26, h * y0 / 100 + 18), fill=(192, 254, 4))
    d.text((w * x0 / 100 + 4, h * y0 / 100 + 3), '%02d' % (j + 1), fill=(0, 0, 0))
for j, p in enumerate([s for s in opts.get('pins', '').split(';') if s.strip()]):
    x, y = [float(v) for v in p.split(',')]
    cx, cy = w * x / 100, h * y / 100
    d.rectangle((cx - 13, cy - 13, cx + 13, cy + 13), outline=(0, 0, 0), width=3)
    d.rectangle((cx - 11, cy - 11, cx + 11, cy + 11), outline=(255, 255, 255), width=2, fill=(0, 0, 0))
    d.text((cx - 7, cy - 6), '%02d' % (j + 1), fill=(255, 255, 255))
    d.line((cx - 30, cy, cx - 15, cy), fill=(192, 254, 4), width=2); d.line((cx + 15, cy, cx + 30, cy), fill=(192, 254, 4), width=2)
os.makedirs(os.path.dirname(os.path.abspath(out)), exist_ok=True)
im.save(out)
print('wrote', out, im.size)
