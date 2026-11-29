"""Usage: python -I tools/measure/ortho.py <image>[@x0,y0,x1,y1] [...]
Orthogonality index: share of the strongest 10% of gradients within +-10 deg of horizontal/vertical (random = 22%). 09 3b."""
import sys, os
from PIL import Image
import numpy as np
# share of strong gradients aligned within 10 deg of horizontal/vertical (rectilinear "prefab" index); random orientation = 22% (angles folded mod 90, window +-10 deg = 20/90)
for arg in sys.argv[1:]:
    f,box=arg.split('@') if '@' in arg else (arg,'0,0,100,100')
    b=[float(v) for v in box.split(',')]
    im=Image.open(f).convert('L'); W,H=im.size
    im=im.crop((int(W*b[0]/100),int(H*b[1]/100),int(W*b[2]/100),int(H*b[3]/100)))
    im=im.resize((max(1,im.width*960//W),max(1,im.height*960//W)))
    a=np.asarray(im).astype(float)
    gx=a[1:-1,2:]-a[1:-1,:-2]; gy=a[2:,1:-1]-a[:-2,1:-1]
    mag=np.hypot(gx,gy); thr=np.percentile(mag,90)
    ang=np.degrees(np.arctan2(gy,gx))%90
    s=mag>thr
    al=((ang<10)|(ang>80))[s].mean()
    print('%-48s box=%s ortho=%.0f%% edge-density=%.1f'%(os.path.basename(f),box,al*100,(mag>30).mean()*100))
