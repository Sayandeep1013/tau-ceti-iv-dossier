"""Usage: python -I tools/measure/period.py <image> <x0%> <y0%> <x1%> <y1%> <axis: x|y>
FFT of the mean luminance profile inside the crop box; prints the strongest periods in px.
The CRT-line figure in 09/00 used: ref-wiki-bioart-rook.png 50 50 100 100 x (bottom-right quadrant)."""
import sys
from PIL import Image
import numpy as np
src=sys.argv[1]; box=[float(v) for v in sys.argv[2:6]]; axis=sys.argv[6]
im=Image.open(src).convert('L'); W,H=im.size
c=np.asarray(im.crop((int(W*box[0]/100),int(H*box[1]/100),int(W*box[2]/100),int(H*box[3]/100)))).astype(float)
prof=c.mean(0) if axis=='x' else c.mean(1)
prof=prof-np.convolve(prof,np.ones(25)/25,'same')
f=np.abs(np.fft.rfft(prof*np.hanning(len(prof))))
fr=np.fft.rfftfreq(len(prof))
k=np.argsort(-f[3:])[:4]+3
print(src.split('/')[-1],W,H,'axis',axis,'n',len(prof),'top periods(px):',[round(1/fr[i],2) for i in k],'rel',[round(f[i]/f[3:].mean(),1) for i in k])
