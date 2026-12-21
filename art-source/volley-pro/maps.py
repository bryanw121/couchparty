import numpy as np
from PIL import Image
from scipy import ndimage
from build_ath import noise,nmap,srgb
import os
os.makedirs('venue',exist_ok=True);S=2048;r=np.random.default_rng(4)
# trampled beach sand, 7 m tile
h=noise(S,5,1,3)*.35+noise(S,22,2,3)*.45
def add(h,cx,cy,ang,L,W,d):
    R=int(L*2.2);y,x=np.mgrid[-R:R,-R:R].astype(float);u=x*np.cos(ang)+y*np.sin(ang);v=-x*np.sin(ang)+y*np.cos(ang)
    q=(u/L)**2+(v/W*(1+.25*u/L))**2;s=-d*np.exp(-q**1.6)+d*.42*np.exp(-((np.sqrt(q)-1.35)/.33)**2)
    yi=(np.arange(-R,R)+cy)%S;xi=(np.arange(-R,R)+cx)%S;h[np.ix_(yi,xi)]+=s
for i in range(1500): # soft old dimples
    x,y=r.integers(0,S,2);L=r.uniform(14,46);add(h,x,y,r.random()*6.3,L,L*r.uniform(.6,1),r.uniform(.04,.2))
h=ndimage.gaussian_filter(h,5,mode='wrap')
for i in range(26): # walking lines of fresh footprints
    a=r.random()*6.3;x,y=r.integers(0,S,2);n=r.integers(4,13);L=r.uniform(30,38)
    for k in range(n):
        side=(k%2*2-1)*26;add(h,int(x+np.cos(a)*k*88-np.sin(a)*side),int(y+np.sin(a)*k*88+np.cos(a)*side),a+r.normal(0,.15),L,L*.42,r.uniform(.22,.5))
yy,xx=np.mgrid[0:S,0:S]/S*2*np.pi
h+=np.sin(xx*3+yy*46+noise(S,6,71,3)*9)*.045
h=ndimage.gaussian_filter(h,2,mode='wrap');g=noise(S,700,9,2)*.09;hh=h+g
Image.fromarray(nmap(hh,3.4)).save('venue/sand-normal.jpg',quality=84)
occ=np.clip((h-ndimage.gaussian_filter(h,26,mode='wrap'))*1.1,-.5,.35);c=srgb('#dcc094')*(1+occ[...,None]*.3)*(1+noise(S,900,12,1)[...,None]*.16)*(1+noise(S,6,13,4)[...,None]*np.array([.08,.11,.17]))
Image.fromarray((np.clip(c,0,1)*255).astype(np.uint8)).resize((1024,1024),Image.LANCZOS).save('venue/sand-color.jpg',quality=86)
# water normals
w=np.zeros((512,512));y,x=np.mgrid[0:512,0:512]/512*2*np.pi
for i in range(46):
    k=r.integers(1,22);ky=r.integers(2,26);w+=np.sin(k*x*r.choice([-1,1])+ky*y+r.random()*6.3)/(np.hypot(k,ky)**1.05)
Image.fromarray(nmap(w,7)).save('venue/water-normal.jpg',quality=85)
# ball: 18 panels, 3 strips per cube face
W,H=1024,512;v,u=np.mgrid[0:H,0:W];ph=(u+.5)/W*2*np.pi;th=(v+.5)/H*np.pi
d=np.stack([-np.cos(ph)*np.sin(th),np.cos(th),np.sin(ph)*np.sin(th)],-1);a=np.abs(d);ax=a.argmax(-1);m=a.max(-1);sg=np.take_along_axis(np.sign(d),ax[...,None],-1)[...,0]
o1=np.take_along_axis(d,((ax+1)%3)[...,None],-1)[...,0]/m;o2=np.take_along_axis(d,((ax+2)%3)[...,None],-1)[...,0]/m
o1,o2=np.arctan(o1)/(np.pi/4),np.arctan(o2)/(np.pi/4);st=np.clip(((o1+1)*1.5).astype(int),0,2)
e=np.minimum(1-np.maximum(np.abs(o1),np.abs(o2)),np.minimum(np.abs(o1-1/3),np.abs(o1+1/3)))
pal=np.array([srgb('#f7c92b'),srgb('#1d4f9e'),srgb('#f4f3ee')]);idx=np.array([[0,2,0],[1,2,1],[0,1,0]])[ax,st];idx=np.where((sg<0)&(ax==0),np.array([1,0,1])[st],idx)
seam=np.clip(e/.035,0,1);col=pal[idx]*(.45+.55*seam[...,None])*(1+noise(1024,500,3,1)[:H,:,None]*.05)
Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8)).save('venue/ball-color.jpg',quality=90);Image.fromarray(nmap(np.sqrt(seam)*1.2+noise(1024,400,8,1)[:H]*.12,1.6)).save('venue/ball-normal.jpg',quality=88)
# sky/light: quarry_01 (Poly Haven CC0) with the sun disc clamped; the scene has its own sun
from hdrs import rd
q=rd('hdr/quarry_01_1k.hdr');L=q.mean(-1,keepdims=True);q=q*np.minimum(1,9/np.maximum(L,1e-6));q=q.reshape(256,2,512,2,3).mean((1,3))
def wr(p,a):
    h,w,_=a.shape;m=a.max(-1);f,e=np.frexp(np.maximum(m,1e-9));k=np.where(m>1e-9,f*256/np.maximum(m,1e-9),0);o=np.dstack([np.clip(a*k[...,None],0,255),e+128]).astype(np.uint8)
    with open(p,'wb') as F:
        F.write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n'%(h,w))
        for y in range(h):
            F.write(bytes([2,2,w>>8,w&255]))
            for c in range(4):
                for x in range(0,w,128):n=min(128,w-x);F.write(bytes([n])+o[y,x:x+n,c].tobytes())
wr('venue/sky.hdr',q)
