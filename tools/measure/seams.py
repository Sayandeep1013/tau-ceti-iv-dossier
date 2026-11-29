"""Usage: python -I tools/measure/seams.py <image> [...]
Finds hard vertical/horizontal colour seams (panel edges, slab edges) by column/row colour jumps. 09 1a/1b."""
import sys
from PIL import Image
import numpy as np
for src in sys.argv[1:]:
    im=Image.open(src).convert('RGB'); W,H=im.size
    s=1000/W; im2=im.resize((1000,round(H*s)))
    a=np.asarray(im2).astype(float); h,w,_=a.shape
    # vertical seams: column diff, measure fraction of rows with big jump
    dx=np.abs(a[:,1:]-a[:,:-1]).sum(2)  # h x w-1
    dy=np.abs(a[1:]-a[:-1]).sum(2)
    print('==',src,W,H)
    # per column, compute over row bands (top half, bottom half, full)
    for name,rows in [('full',slice(0,h)),('top',slice(0,h//2)),('bot',slice(h//2,h))]:
        frac=(dx[rows]>60).mean(0)
        idx=[i for i in np.argsort(-frac)[:6] if frac[i]>0.5]
        print(' vseam',name,[(round((i+1)/w*100,1),round(frac[i],2)) for i in sorted(idx)])
    for name,cols in [('full',slice(0,w)),('left',slice(0,w//2)),('right',slice(w//2,w))]:
        frac=(dy[:,cols]>60).mean(1)
        idx=[i for i in np.argsort(-frac)[:6] if frac[i]>0.5]
        print(' hseam',name,[(round((i+1)/h*100,1),round(frac[i],2)) for i in sorted(idx)])
