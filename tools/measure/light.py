"""Usage: python -I tools/measure/light.py <image> [...]
Lighting signature per image: mean saturation, chroma%, black% (L<20), clip% (L>240), leading hue band (09 3a)."""
import sys, os, colorsys
from PIL import Image
import numpy as np
bands=[('red',345,15),('orange',15,45),('yellow',45,70),('lime',70,100),('green',100,150),('teal',150,195),('blue',195,250),('violet',250,290),('magenta',290,345)]
print('%-42s %4s %4s %5s %5s %5s  %s'%('file','Lmu','Lsd','blk%','clip%','sat','top hue bands (share of sat>.35 px; of all px)'))
for src in sys.argv[1:]:
    im=Image.open(src).convert('RGB'); im=im.resize((480,round(480*im.height/im.width)))
    hsv=np.asarray(im.convert('HSV')).astype(float); a=np.asarray(im).astype(float)
    L=0.2126*a[...,0]+0.7152*a[...,1]+0.0722*a[...,2]
    h=hsv[...,0]/255*360; s=hsv[...,1]/255; v=hsv[...,2]/255
    m=(s>0.35)&(v>0.15)
    res=[]
    for n,lo,hi in bands:
        sel=((h>=lo)|(h<hi)) if lo>hi else ((h>=lo)&(h<hi))
        res.append((n,(sel&m).sum()))
    tot=m.sum() or 1
    res.sort(key=lambda x:-x[1])
    print('%-42s %4d %4d %5.1f %5.1f %5.2f  %s  chroma%%=%.0f'%(os.path.basename(src)[:42],L.mean(),L.std(),(L<20).mean()*100,(L>240).mean()*100,s[v>0.15].mean(),' '.join('%s %d%%'%(n,c*100/tot) for n,c in res[:3]),m.mean()*100))
