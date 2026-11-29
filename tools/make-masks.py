"""Generate the site's procedural mask tiles (our own marks, never official art).

Usage:  python -I tools/make-masks.py
Writes to assets/masks/:
  bayer-0.png … bayer-8.png   8x8 1-bit alpha tiles; bayer-k has the cells whose Bayer
                              threshold < k/8 opaque. 0 = fully transparent (hidden),
                              8 = fully opaque (shown). X2 / transfer masks (A9).
  lamp.png                    160x160 square, opaque core, 2-cell (8px) Bayer fringe (E11).
  cell-3on4.png               4x4 tile, 3x3 white square: 30,000-cell block, desktop (E5).
  cell-1on2.png               2x2 tile, 1x1 white square: 30,000-cell block, mobile (E5).
  hatch.png                   12x12 45-degree hatch tile, 1px lines, 6px pitch (C8).
  scatter-404.png             static no-JS fallback for the 404 scatter (E21).
"""
import os, random
from PIL import Image

OUT = os.path.join(os.path.dirname(__file__), '..', 'assets', 'masks')
os.makedirs(OUT, exist_ok=True)

B8 = [0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26,
      12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62, 30, 54, 22,
      3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25,
      15, 47, 7, 39, 13, 45, 5, 37, 63, 31, 55, 23, 61, 29, 53, 21]

def bayer(x, y):
    return (B8[(y % 8) * 8 + (x % 8)] + 0.5) / 64

for k in range(9):
    im = Image.new('LA', (8, 8), (0, 0))
    for y in range(8):
        for x in range(8):
            if bayer(x, y) < k / 8:
                im.putpixel((x, y), (0, 255))
    im.save(os.path.join(OUT, f'bayer-{k}.png'))

# Lamp: 160px; core opaque, outer 16px fringe dithered at 4px cells (2 cells of 8px read as fringe)
S, F, C = 160, 16, 4
lamp = Image.new('LA', (S, S), (0, 0))
for y in range(S):
    for x in range(S):
        d = min(x, y, S - 1 - x, S - 1 - y)  # distance to edge
        if d >= F:
            a = 255
        else:
            t = d / F  # 0 at edge -> 1 at core
            a = 255 if bayer(x // C, y // C) < t else 0
        lamp.putpixel((x, y), (0, a))
lamp.save(os.path.join(OUT, 'lamp.png'))

def cell(tile, sq, name):
    im = Image.new('LA', (tile, tile), (0, 0))
    for y in range(sq):
        for x in range(sq):
            im.putpixel((x, y), (255, 255))
    im.save(os.path.join(OUT, name))

cell(4, 3, 'cell-3on4.png')
cell(2, 1, 'cell-1on2.png')

h = Image.new('LA', (12, 12), (0, 0))
for i in range(12):
    for off in (0, 6):
        h.putpixel(((i + off) % 12, 11 - i), (255, 255))
h.save(os.path.join(OUT, 'hatch.png'))

# 404 fallback: ~400 12px squares settled near the floor, seeded
rng = random.Random(404)
W, H, Q = 1200, 420, 12
sc = Image.new('RGBA', (W, H), (0, 0, 0, 0))
cols = W // Q
heights = [0] * cols
for _ in range(400):
    c = min(cols - 1, max(0, int(rng.gauss(cols / 2, cols / 6))))
    for dc in (0, -1, 1, -2, 2):  # settle into a lower neighbour if one exists
        n = c + dc
        if 0 <= n < cols and heights[n] < heights[c]:
            c = n
    y = H - (heights[c] + 1) * Q
    heights[c] += 1
    if y < 0:
        continue
    for yy in range(Q):
        for xx in range(Q):
            sc.putpixel((c * Q + xx, y + yy), (0xF2, 0x47, 0x23, 255))
sc.save(os.path.join(OUT, 'scatter-404.png'))
print('masks written to', os.path.abspath(OUT))
