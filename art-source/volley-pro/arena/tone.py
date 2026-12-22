# three.js ACESFilmic tone curve, so rendered plates match the live scene.  tone.py in.exr out.(jpg|webp|png) exposure
import bpy,sys,numpy as np
from PIL import Image
def load(p):
    im=bpy.data.images.load(p);im.colorspace_settings.name='Non-Color';w,h=im.size;a=np.empty(w*h*im.channels,np.float32);im.pixels.foreach_get(a);bpy.data.images.remove(im);return a.reshape(h,w,-1)[::-1,:,:3]
A=np.array([[.59719,.35458,.04823],[.07600,.90834,.01566],[.02840,.13383,.83777]],np.float32);Bm=np.array([[1.60475,-.53108,-.07367],[-.10208,1.10813,-.00605],[-.00327,-.07276,1.07602]],np.float32)
def aces(c,exp):
    c=c*(exp/.6)@A.T;c=(c*(c+.0245786)-.000090537)/(c*(.983729*c+.4329510)+.238081);c=np.clip(c@Bm.T,0,1);return np.where(c<.0031308,c*12.92,1.055*np.maximum(c,1e-6)**(1/2.4)-.055)
if __name__=='__main__':
    im=Image.fromarray((aces(load(sys.argv[1]),float(sys.argv[3]))*255+.5).astype(np.uint8));im.save(sys.argv[2],quality=int(sys.argv[4]) if len(sys.argv)>4 else 92)
