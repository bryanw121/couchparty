# Packs the renders into the game's files: pack.py <plate.exr> <shade.exr> <env.exr> <wide.exr> <outdir>
import sys,os,numpy as np
from PIL import Image
from scipy import ndimage
from tone import load,aces
EXP=.8;pl,sh,en,wi,out=sys.argv[1:6]
im=lambda a:Image.fromarray((aces(a,EXP)*255+.5).astype(np.uint8))
def hdr(a,p):
    m=np.maximum(a.max(-1),1e-9);e=np.ceil(np.log2(m)).astype(int);e=np.where(2.**e<=m,e+1,e);s=256/2.**e;q=np.dstack([np.clip(a*s[...,None],0,255).astype(np.uint8),(e+128).clip(0,255).astype(np.uint8)])
    open(p,'wb').write(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n'%a.shape[:2]+q.tobytes())
if pl!='-':im(load(pl)).save(out+'/arena.webp',quality=86,method=6)
if sh!='-':i=im(load(sh));i.resize((2048,round(2048*i.height/i.width)),Image.LANCZOS).save(out+'/arena-shade.webp',quality=78,method=6)
if en!='-':
    a=load(en);h,w=a.shape[:2]
    # three.js looks at -z at a quarter turn, Blender at the middle
    k=w//512;s=a[:h//k*k,:w//k*k].reshape(h//k,k,w//k,k,3).mean((1,3));hdr(np.roll(s,-s.shape[1]//4,1),out+'/sky.hdr')
    g=w/2048;n=np.stack([ndimage.gaussian_filter(a[...,c],(3.2*g,3.2*g),mode=('nearest','wrap')) for c in range(3)],-1);im(n).resize((2048,1024),Image.LANCZOS).save(out+'/arena-near.webp',quality=82,method=6)
if wi!='-':im(load(wi)).save(out+'/arena-wide.webp',quality=74,method=6)
print({f:os.path.getsize(out+'/'+f)//1000 for f in os.listdir(out) if f.startswith(('arena','sky','crowd'))})
