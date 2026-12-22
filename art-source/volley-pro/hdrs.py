import numpy as np
from PIL import Image
def rd(p):
    f=open(p,'rb');
    while f.readline().strip():pass
    a=f.readline().split();h,w=int(a[1]),int(a[3]);d=np.frombuffer(f.read(),np.uint8).astype(int);o=np.zeros((h,w,4),np.uint8);i=0
    for y in range(h):
        i+=4
        for c in range(4):
            x=0
            while x<w:
                n=d[i];i+=1
                if n>128:o[y,x:x+n-128,c]=d[i];i+=1;x+=n-128
                else:o[y,x:x+n,c]=d[i:i+n];i+=n;x+=n
    return o[...,:3].astype(float)*np.exp2(o[...,3:].astype(float)-136)
if __name__=='__main__':
    ims=[]
    for n in('blouberg_sunrise_2_1k','venice_sunset_1k','quarry_01_1k','spruit_sunrise_1k'):
        a=rd(f'hdr/{n}.hdr');L=a.mean(-1);p=np.unravel_index(L.argmax(),L.shape);print(n,a.shape,L.max(),p);x=a/np.median(L)*.35;ims.append(np.clip(x/(1+x*.6),0,1)**(1/2.2))
    Image.fromarray((np.vstack([np.hstack(ims[:2]),np.hstack(ims[2:])])*255).astype(np.uint8)).save('hdrs.jpg')
