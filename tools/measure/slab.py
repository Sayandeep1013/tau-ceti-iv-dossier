"""Usage: python -I tools/measure/slab.py <image> <x0%> <x1%> <mode: lime|dark|...>
Bounding box of slab-coloured ink inside the vertical band x0..x1 (percent of width)."""
import sys
from PIL import Image
import numpy as np
def bbox(mask):
    ys,xs=np.where(mask)
    return xs.min(),xs.max(),ys.min(),ys.max()
src,x0,x1,mode=sys.argv[1],float(sys.argv[2]),float(sys.argv[3]),sys.argv[4]
im=Image.open(src).convert('RGB'); W,H=im.size
a=np.asarray(im).astype(int)
sl=a[:,int(W*x0/100):int(W*x1/100)]
r,g,b=sl[...,0],sl[...,1],sl[...,2]
if mode=='lime': m=(g>180)&(r>150)&(b<120)
else: m=(r+g+b)<150
# column profile: find large connected wordmark = column with most ink
colink=m.sum(0); rowink=m.sum(1)
xa,xb,ya,yb=bbox(m)
print(src,W,H,'ink bbox x%%: %.2f-%.2f  y%%: %.2f-%.2f'%((xa+W*x0/100)/W*100,(xb+W*x0/100)/W*100,ya/H*100,yb/H*100))
# find columns runs with ink > 30% of height (wordmark letters)
big=colink>0.3*H
runs=[];start=None
for i,v in enumerate(big):
    if v and start is None: start=i
    if not v and start is not None: runs.append((start,i));start=None
if start is not None: runs.append((start,len(big)))
for s,e in runs:
    ys=np.where(m[:,s:e].any(1))[0]
    print(' big run x%% %.2f-%.2f  w=%dpx  y%% %.2f-%.2f'%((s+W*x0/100)/W*100,(e+W*x0/100)/W*100,e-s,ys.min()/H*100,ys.max()/H*100))
# small runs
small=(colink>0.01*H)&~big
runs=[];start=None
for i,v in enumerate(small):
    if v and start is None: start=i
    if not v and start is not None: runs.append((start,i));start=None
for s,e in runs:
    if e-s<3: continue
    ys=np.where(m[:,s:e].any(1))[0]
    print(' small run x%% %.2f-%.2f w=%dpx y%% %.2f-%.2f'%((s+W*x0/100)/W*100,(e+W*x0/100)/W*100,e-s,ys.min()/H*100,ys.max()/H*100))
