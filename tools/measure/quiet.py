"""Usage: python -I tools/measure/quiet.py <image> [...]
5x5 grid of mean luminance (L, 0-255) and edge density (E, % of pixels) per cell.
Reference measurement (09 6). DESIGN-SPEC v1.4 puts no text on photographs, so these cells are informational."""
# report per-decile column/row mean luminance and edge density -> where text can sit
import sys
from PIL import Image, ImageFilter
import numpy as np
for src in sys.argv[1:]:
    im=Image.open(src).convert('L'); W,H=im.size
    im=im.resize((400,round(400*H/W)))
    a=np.asarray(im).astype(float)
    e=np.asarray(im.filter(ImageFilter.FIND_EDGES)).astype(float)
    h,w=a.shape
    print('==',src.split('/')[-1],W,'x',H)
    # 5x5 grid of luminance mean / edge density
    G=5
    for gy in range(G):
        row=[]
        for gx in range(G):
            blk=a[gy*h//G:(gy+1)*h//G, gx*w//G:(gx+1)*w//G]
            eb=e[gy*h//G:(gy+1)*h//G, gx*w//G:(gx+1)*w//G]
            row.append('L%3d/E%4.1f'%(blk.mean(), (eb>40).mean()*100))
        print('  ',' '.join(row))
