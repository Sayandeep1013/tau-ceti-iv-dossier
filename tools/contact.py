"""QA helper: stitch screenshots into a labelled contact sheet.
Usage: python -I tools/contact.py out.png cols shot1.png shot2.png ...
"""
import sys
from PIL import Image, ImageDraw
out, cols, files = sys.argv[1], int(sys.argv[2]), sys.argv[3:]
W = 720
tiles = []
for f in files:
    im = Image.open(f).convert('RGB'); im = im.resize((W, round(im.size[1] * W / im.size[0])))
    d = ImageDraw.Draw(im); d.rectangle((0, 0, 330, 18), fill=(255, 255, 0)); d.text((4, 3), f.split('/')[-1][:52], fill=(0, 0, 0))
    tiles.append(im)
H = max(t.size[1] for t in tiles); rows = (len(tiles) + cols - 1) // cols
sheet = Image.new('RGB', (W * cols, H * rows), (40, 40, 40))
for i, t in enumerate(tiles): sheet.paste(t, ((i % cols) * W, (i // cols) * H))
sheet.save(out)
