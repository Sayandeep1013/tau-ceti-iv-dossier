"""Derive web images from assets/official masters (DESIGN-SPEC §7.1).

Usage:  python -I tools/derive-images.py [--force]
Reads   tools/.cache/images.json   (written by tools/build.mjs: every image the pages use)
Writes  assets/img/<slug>-<w>.avif and .webp

Rules:
- widths come from the build (640/960/1600/2560 subsets); a width larger than the
  (cropped) source is skipped, so nothing is upscaled;
- crops are only those the build passes (the §7.1 list): fractional [x0,y0,x1,y1] in %;
- AVIF q55, WebP q72 (the spec's JPEG fallback is not produced: every target browser
  decodes WebP).
"""
import json, os, sys
from PIL import Image

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
SRC = os.path.join(ROOT, 'assets', 'official')
OUT = os.path.join(ROOT, 'assets', 'img')
CACHE = os.path.join(ROOT, 'tools', '.cache', 'images.json')
force = '--force' in sys.argv
os.makedirs(OUT, exist_ok=True)

jobs = json.load(open(CACHE, encoding='utf-8'))
made = skipped = 0
for job in jobs:
    src = os.path.join(SRC, job['file'])
    im = Image.open(src)
    im = im.convert('RGBA' if im.mode in ('RGBA', 'LA', 'P') else 'RGB')
    if job.get('crop'):
        x0, y0, x1, y1 = job['crop']
        W, H = im.size
        im = im.crop((round(W * x0 / 100), round(H * y0 / 100), round(W * x1 / 100), round(H * y1 / 100)))
    if job.get('aspect'):  # cover-crop to an aspect ratio at the focal point (4:5 mobile, 1:1 roster)
        aw, ah = job['aspect']
        fx, fy = job.get('focal') or [50, 50]
        W, H = im.size
        if W / H > aw / ah:
            nw = round(H * aw / ah); cx = W * fx / 100
            left = int(min(max(cx - nw / 2, 0), W - nw)); im = im.crop((left, 0, left + nw, H))
        else:
            nh = round(W * ah / aw); cy = H * fy / 100
            top = int(min(max(cy - nh / 2, 0), H - nh)); im = im.crop((0, top, W, top + nh))
    for w in job['widths']:
        if w > im.size[0] + 2:  # +2: build.mjs and PIL round crop edges differently
            continue
        base = os.path.join(OUT, f"{job['slug']}-{w}")
        if not force and os.path.exists(base + '.webp') and os.path.exists(base + '.avif'):
            skipped += 1
            continue
        h = round(im.size[1] * w / im.size[0])
        r = im.resize((w, h), Image.LANCZOS)
        rgb = r if r.mode == 'RGB' else r
        rgb.save(base + '.webp', 'WEBP', quality=72, method=5)
        rgb.save(base + '.avif', 'AVIF', quality=55, speed=7)
        made += 1
print(f'derived {made} sizes, skipped {skipped} existing, from {len(jobs)} image jobs')
