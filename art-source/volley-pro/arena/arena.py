# Builds the Bolleyvall beach arena in Blender and path-traces the game's backdrop.
# usage: arena.py <job> [options]   jobs: plate, shade, pano, env, crowd
import bpy,sys,os,glob,json,argparse,time,numpy as np
from PIL import Image,ImageDraw,ImageFont
from scipy import ndimage
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import people as PP
ap=argparse.ArgumentParser();ap.add_argument('job');ap.add_argument('--out',default='out');ap.add_argument('--w',type=int,default=1024);ap.add_argument('--spp',type=int,default=32);ap.add_argument('--grid',type=float,default=.024);ap.add_argument('--mode',default='sit');ap.add_argument('--frames',default='0:1');ap.add_argument('--n',type=int,default=40);ap.add_argument('--crop',default='');O=ap.parse_args()
HERE='/home/claude/ph/';SPEC='/home/claude/work/spec/spec%d.glb';FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
CAM=(2.0,6.3,23.5);AIM=(0,1.7,0);HFOV=72.;ASPECT=2.2
rng=np.random.default_rng(11);os.makedirs(O.out,exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene
B=lambda p:np.stack([p[...,0],-p[...,2],p[...,1]],-1)  # game space (y up) to Blender (z up)
def lin(h):
    h=h.lstrip('#');c=np.array([int(h[i:i+2],16) for i in(0,2,4)])/255;return (*np.where(c<.04045,c/12.92,((c+.055)/1.055)**2.4),1)
def mat(name,color='#ffffff',rough=.6,metal=0,img=None,emit=0,bump=None,alpha=False,var=0,sheen=0,sub=0,scale=None):
    m=bpy.data.materials.new(name);m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Base Color'].default_value=lin(color);b.inputs['Roughness'].default_value=rough;b.inputs['Metallic'].default_value=metal
    if sheen:b.inputs['Sheen Weight'].default_value=sheen
    if sub:b.inputs['Subsurface Weight'].default_value=sub;b.inputs['Subsurface Radius'].default_value=(.02,.008,.004)
    if img is not None:
        t=n.new('ShaderNodeTexImage');t.image=img;src=t.outputs['Color']
        if var:
            o=n.new('ShaderNodeObjectInfo');h=n.new('ShaderNodeHueSaturation');h.inputs['Saturation'].default_value=.82;mr=n.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=.5-var;mr.inputs['To Max'].default_value=.5+var;l.new(o.outputs['Random'],mr.inputs['Value']);l.new(mr.outputs[0],h.inputs['Hue']);l.new(src,h.inputs['Color']);src=h.outputs[0]
        l.new(src,b.inputs['Base Color'])
        if emit:l.new(src,b.inputs['Emission Color']);b.inputs['Emission Strength'].default_value=emit
        if alpha:l.new(t.outputs['Alpha'],b.inputs['Alpha'])
    if bump:
        nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=bump[0];nz.inputs['Detail'].default_value=4;bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=bump[1];bp.inputs['Distance'].default_value=.01;co=n.new('ShaderNodeTexCoord');l.new(co.outputs['Object'],nz.inputs['Vector']);l.new(nz.outputs['Fac'],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    return m
def pil(im,name,srgb=True):
    im=im.convert('RGBA');a=np.asarray(im)[::-1].astype(np.float32)/255;i=bpy.data.images.new(name,im.width,im.height,alpha=True);i.colorspace_settings.name='sRGB' if srgb else 'Non-Color';i.alpha_mode='CHANNEL_PACKED';i.pixels.foreach_set(a.ravel());i.pack();return i
def mesh(name,V,F,m,uv=None,smooth=False,game=True):
    me=bpy.data.meshes.new(name);V=B(np.asarray(V,float)) if game else np.asarray(V,float);F=np.asarray(F);k=F.shape[1]
    me.vertices.add(len(V));me.vertices.foreach_set('co',V.astype(np.float32).ravel());me.loops.add(F.size);me.loops.foreach_set('vertex_index',F.astype(np.int32).ravel());me.polygons.add(len(F));me.polygons.foreach_set('loop_start',np.arange(0,F.size,k,dtype=np.int32));me.polygons.foreach_set('loop_total',np.full(len(F),k,np.int32))
    if uv is not None:me.uv_layers.new().data.foreach_set('uv',np.asarray(uv,np.float32)[F.ravel()].ravel())
    me.polygons.foreach_set('use_smooth',np.full(len(F),smooth));me.update(calc_edges=True)
    if m:me.materials.append(m)
    return me
def obj(me,pos=(0,0,0),ry=0,scale=1,rx=0):
    o=bpy.data.objects.new(me.name,me);o.location=B(np.array(pos,float));o.rotation_euler=(rx,0,ry);o.scale=(scale,)*3 if np.isscalar(scale) else scale;S.collection.objects.link(o);return o
CUBE=np.array([[x,y,z] for x in(-.5,.5) for y in(-.5,.5) for z in(-.5,.5)]);CF=[[0,1,3,2],[4,6,7,5],[0,4,5,1],[2,3,7,6],[0,2,6,4],[1,5,7,3]]
class Batch:
    """many boxes in one mesh"""
    def __init__(s):s.V=[];s.F=[]
    def box(s,w,h,d,x,y,z,ry=0,rx=0,rz=0,tr=None):
        v=CUBE*(w,h,d)
        for ax,a in(((1,0,0),rx),((0,0,1),rz),((0,1,0),ry)):
            if a:v=v@PP.rot(ax,a).T
        v=v+(x,y,z)
        if tr:v=tr(v)
        s.F+= (np.array(CF)+8*len(s.V)).tolist();s.V.append(v)
    def tube(s,a,b,r,tr=None):
        a=np.array(a,float);b=np.array(b,float);d=b-a;L=np.linalg.norm(d);R=PP.aim(np.array([0,1.,0]),d);v=(CUBE*(2*r,L,2*r))@R.T+(a+b)/2
        if tr:v=tr(v)
        s.F+=(np.array(CF)+8*len(s.V)).tolist();s.V.append(v)
    def done(s,name,m,bevel=.012):
        o=obj(mesh(name,np.concatenate(s.V),s.F,m))
        if bevel:
            b=o.modifiers.new('b','BEVEL');b.width=bevel;b.segments=2;b.limit_method='ANGLE'
        return o
def cyl(r,h,n=20,r2=None):
    a=np.linspace(0,PP.TAU,n,endpoint=False);r2=r if r2 is None else r2;V=np.concatenate([np.c_[np.cos(a)*r,0*a,np.sin(a)*r],np.c_[np.cos(a)*r2,0*a+h,np.sin(a)*r2]]);return V,[[i,(i+1)%n,(i+1)%n+n,i+n] for i in range(n)]
def fnoise(shape,scale,seed):
    r=np.random.default_rng(seed);n=(max(2,int(shape[0]/scale)+2),max(2,int(shape[1]/scale)+2));z=ndimage.zoom(r.random(n)-.5,(shape[0]/n[0]*1.0,shape[1]/n[1]*1.0),order=3);o=np.zeros(shape);h=min(shape[0],z.shape[0]);w=min(shape[1],z.shape[1]);o[:h,:w]=z[:h,:w];return o
# ---------- light ----------
def world():
    w=bpy.data.worlds.new('w');S.world=w;w.use_nodes=True;n=w.node_tree.nodes;l=w.node_tree.links
    im=bpy.data.images.load(HERE+'polyhaven-hdris-pure-skies/kloofendal_48d_partly_cloudy_puresky/kloofendal_48d_partly_cloudy_puresky_2k.hdr');W,H=im.size;a=np.array(im.pixels[:],np.float32).reshape(H,W,4);L=a[...,:3].max(-1)
    y,x=np.unravel_index(L.argmax(),L.shape);a[...,:3]*=np.minimum(1,6/np.maximum(L,1e-6))[...,None]*np.array([.92,1.12,1.42],np.float32) # the photographed sun is replaced by a lamp
    im2=bpy.data.images.new('sky',W,H,float_buffer=True);im2.colorspace_settings.name='Linear Rec.709';im2.pixels.foreach_set(a.ravel());im2.pack()
    t=n.new('ShaderNodeTexEnvironment');t.image=im2;co=n.new('ShaderNodeTexCoord');mp=n.new('ShaderNodeMapping');mp.inputs['Rotation'].default_value=(0,0,SKYROT(x/W)+3.33);l.new(co.outputs['Generated'],mp.inputs[0]);l.new(mp.outputs[0],t.inputs[0]);l.new(t.outputs[0],n['Background'].inputs[0]);n['Background'].inputs[1].default_value=.95
SUN=np.array([-13.,7.9,5.2]);SUN/=np.linalg.norm(SUN)
def SKYROT(u):
    # put the photo's bright side where the lamp is: Blender maps u to azimuth atan2(y,-x)
    az=(u-.5)*PP.TAU;d=B(SUN[None])[0];want=np.arctan2(d[1],-d[0]);return want-az if False else -(np.arctan2(d[1],d[0])-(np.pi-az))
def sunlamp():
    d=bpy.data.lights.new('sun','SUN');d.energy=9.5;d.angle=np.radians(.6);d.color=(1,.80,.56);o=bpy.data.objects.new('sun',d);S.collection.objects.link(o);from mathutils import Vector;o.rotation_euler=Vector(B(SUN[None])[0]).to_track_quat('Z','Y').to_euler();return o
# ---------- sand ----------
X0,X1,Z0,Z1=-23.,23.,-13.,20.5
def sandheight():
    g=O.grid;nx=int((X1-X0)/g);nz=int((Z1-Z0)/g);sh=(nz,nx);h=.08*fnoise(sh,2.6/g,1)+.115*fnoise(sh,.8/g,2)+.10*fnoise(sh,.34/g,3)+.035*fnoise(sh,.15/g,4)
    xs=X0+np.arange(nx)*g;zs=Z0+np.arange(nz)*g;k=int(.30/g);yy,xx=np.mgrid[-k:k+1,-k:k+1]*g
    for gen,(per,amp) in enumerate([(5.0,.030),(3.0,.034),(1.1,.042)]):
        n=int(per*(X1-X0)*(Z1-Z0));cx=rng.integers(k,nx-k,n);cz=rng.integers(k,nz-k,n);d=np.zeros(sh)
        # busier in the court than behind the boards
        for i in range(0,n,2000):
            c=slice(i,i+2000);a=rng.random(len(cx[c]))*PP.TAU;ca,sa=np.cos(a)[:,None,None],np.sin(a)[:,None,None];u=xx*ca+yy*sa;v=-xx*sa+yy*ca;sc=rng.uniform(.9,1.6,len(a))[:,None,None];u/=sc;v/=sc
            heel=np.exp(-((u+.085)**2/.0024+v**2/.0016));toe=np.exp(-((u-.06)**2/.0040+v**2/.0026));rim=np.exp(-((np.sqrt((u/1.7)**2+v**2)-.095)/.028)**2);p=-(heel+.9*toe)+.42*rim*(1+.6*np.sign(u))
            p*=amp*rng.uniform(.5,1.2,len(a))[:,None,None];np.add.at(d,(cz[c][:,None,None]+np.arange(-k,k+1)[None,:,None],cx[c][:,None,None]+np.arange(-k,k+1)[None,None,:]),p)
        h=ndimage.gaussian_filter(h,.018/g)*.9+np.clip(d,-.06,.035)
    h+=.006*fnoise(sh,.09/g,5);return xs,zs,h-h.mean()-.012
def sandmat():
    m=bpy.data.materials.new('sand');m.use_nodes=True;n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];b.inputs['Roughness'].default_value=.93;b.inputs['Specular IOR Level'].default_value=.25
    ge=n.new('ShaderNodeNewGeometry');T=HERE+'polyhaven-textures-ground-and-terrain/dense_sand/2k/dense_sand_'
    def im(f,sc,cs):
        t=n.new('ShaderNodeTexImage');t.image=bpy.data.images.load(T+f,check_existing=True);t.image.colorspace_settings.name=cs;p=n.new('ShaderNodeMapping');p.inputs['Scale'].default_value=(sc,)*3;l.new(ge.outputs['Position'],p.inputs[0]);l.new(p.outputs[0],t.inputs[0]);return t
    d=im('diff_2k.jpg',.42,'sRGB');nz=n.new('ShaderNodeTexNoise');nz.inputs['Scale'].default_value=.55;nz.inputs['Detail'].default_value=6;l.new(ge.outputs['Position'],nz.inputs['Vector'])
    r=n.new('ShaderNodeValToRGB');r.color_ramp.elements[0].position=.3;r.color_ramp.elements[0].color=(1.12,1.10,1.10,1);r.color_ramp.elements[1].position=.72;r.color_ramp.elements[1].color=(1.55,1.48,1.38,1);l.new(nz.outputs['Fac'],r.inputs[0])
    mx=n.new('ShaderNodeMix');mx.data_type='RGBA';mx.blend_type='MULTIPLY';mx.inputs[0].default_value=1;l.new(d.outputs[0],mx.inputs[6]);l.new(r.outputs[0],mx.inputs[7])
    # single grains: darker and lighter specks
    v=n.new('ShaderNodeTexWhiteNoise');v.noise_dimensions='3D';sn=n.new('ShaderNodeVectorMath');sn.operation='SNAP';sn.inputs[1].default_value=(.006,.006,.006);l.new(ge.outputs['Position'],sn.inputs[0]);l.new(sn.outputs[0],v.inputs[0]);mr=n.new('ShaderNodeMapRange');mr.inputs['To Min'].default_value=.86;mr.inputs['To Max'].default_value=1.12;l.new(v.outputs['Value'],mr.inputs['Value']);m2=n.new('ShaderNodeVectorMath');m2.operation='SCALE';l.new(mx.outputs[2],m2.inputs[0]);l.new(mr.outputs[0],m2.inputs['Scale']);l.new(m2.outputs[0],b.inputs['Base Color'])
    dp=im('disp_2k.jpg',.9,'Non-Color');bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.55;bp.inputs['Distance'].default_value=.02;l.new(dp.outputs[0],bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal']);return m
def sand():
    xs,zs,h=sandheight();SM=sandmat();nz,nx=h.shape;e=np.minimum(np.minimum(np.arange(nx),np.arange(nx)[::-1])[None],np.minimum(np.arange(nz),np.arange(nz)[::-1])[:,None])*O.grid;h=np.where(e<1,h*e-.02*(1-e),h)
    X,Z=np.meshgrid(xs,zs);i=np.arange(nx*nz).reshape(nz,nx);F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4);obj(mesh('sand',np.stack([X,h,Z],-1).reshape(-1,3),F,SM,smooth=True))
    # the rest of the beach, coarser, falling to the water
    gx=np.linspace(-160,160,500);gz=np.linspace(-90,60,320);X,Z=np.meshgrid(gx,gz);H=.22*fnoise(X.shape,14,8)+.10*fnoise(X.shape,3,9);ins=(X>X0+.7)&(X<X1-.7)&(Z>Z0+.7)&(Z<Z1-.7);near=np.clip(np.maximum(np.maximum(X0-X,X-X1),np.maximum(Z0-Z,Z-Z1))/6,0,1);H=H*near-.03-.35*ins-np.clip((-Z-48)/42,0,1)*1.6;i=np.arange(X.size).reshape(X.shape);F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4);obj(mesh('beach',np.stack([X,H,Z],-1).reshape(-1,3),F,SM,smooth=True));return xs,zs,h
def lines(xs,zs,h):
    m=mat('webbing','#1546a8',.6,bump=(220,.25));g=O.grid
    def at(x,z):return ndimage.map_coordinates(ndimage.gaussian_filter(h,.05/g),[(z-Z0)/g,(x-X0)/g],order=1)
    V=[];F=[]
    for (x0,z0,x1,z1) in((-9,-4.5,9,-4.5),(-9,4.5,9,4.5),(-9,-4.5,-9,4.5),(9,-4.5,9,4.5)):
        L=max(abs(x1-x0),abs(z1-z0));n=int(L/.05);t=np.linspace(0,1,n+1);x=x0+(x1-x0)*t;z=z0+(z1-z0)*t;dx,dz=(0,.045) if x0!=x1 else (.045,0);y=np.maximum(ndimage.maximum_filter1d(at(x,z),5),-.004)+.009;y=ndimage.gaussian_filter1d(y,3)
        b=sum(map(len,V));V+=[np.stack([x-dx,y,z-dz],-1),np.stack([x+dx,y,z+dz],-1)];F+=[[b+i,b+n+1+i,b+n+2+i,b+i+1] for i in range(n)]
    o=obj(mesh('lines',np.concatenate(V),F,m));s=o.modifiers.new('s','SOLIDIFY');s.thickness=.004
# ---------- sea, land, palms ----------
def haze(m,near,far,col):
    n=m.node_tree.nodes;l=m.node_tree.links;out=n['Material Output'];src=out.inputs[0].links[0].from_socket;c=n.new('ShaderNodeCameraData');mr=n.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=near;mr.inputs['From Max'].default_value=far;mr.inputs['To Max'].default_value=.8;l.new(c.outputs['View Distance'],mr.inputs['Value']);e=n.new('ShaderNodeEmission');e.inputs[0].default_value=col;mx=n.new('ShaderNodeMixShader');l.new(mr.outputs[0],mx.inputs[0]);l.new(src,mx.inputs[1]);l.new(e.outputs[0],mx.inputs[2]);l.new(mx.outputs[0],out.inputs[0])
def sea():
    m=mat('sea','#0b5566',.12);n=m.node_tree.nodes;l=m.node_tree.links;b=n['Principled BSDF'];co=n.new('ShaderNodeNewGeometry');hs=None
    for sc,st in(((.10,.28,1),1.0),((.5,1.1,1),.30),((2.1,3.4,1),.08)):
        mp=n.new('ShaderNodeMapping');mp.inputs['Scale'].default_value=sc;l.new(co.outputs['Position'],mp.inputs[0]);t=n.new('ShaderNodeTexNoise');t.inputs['Detail'].default_value=5;l.new(mp.outputs[0],t.inputs['Vector']);mu=n.new('ShaderNodeMath');mu.operation='MULTIPLY';mu.inputs[1].default_value=st;l.new(t.outputs['Fac'],mu.inputs[0])
        if hs is None:hs=mu.outputs[0]
        else:ad=n.new('ShaderNodeMath');ad.operation='ADD';l.new(hs,ad.inputs[0]);l.new(mu.outputs[0],ad.inputs[1]);hs=ad.outputs[0]
    bp=n.new('ShaderNodeBump');bp.inputs['Strength'].default_value=.9;bp.inputs['Distance'].default_value=.9;l.new(hs,bp.inputs['Height']);l.new(bp.outputs[0],b.inputs['Normal'])
    # turquoise shallows turning deep blue, broken white water at the shore
    sx=n.new('ShaderNodeSeparateXYZ');l.new(co.outputs['Position'],sx.inputs[0]);r=n.new('ShaderNodeValToRGB');mr=n.new('ShaderNodeMapRange');mr.inputs['From Min'].default_value=70;mr.inputs['From Max'].default_value=420;l.new(sx.outputs['Y'],mr.inputs['Value']);l.new(mr.outputs[0],r.inputs[0]);e=r.color_ramp.elements;e[0].color=lin('#5fc0b8');e[1].color=lin('#0a4a78');e.new(.25).color=lin('#1f8c9c')
    w=n.new('ShaderNodeTexWave');w.bands_direction='Y';w.inputs['Scale'].default_value=.018;w.inputs['Distortion'].default_value=7;w.inputs['Detail'].default_value=5;w.inputs['Detail Scale'].default_value=3;l.new(co.outputs['Position'],w.inputs['Vector']);cr=n.new('ShaderNodeValToRGB');cr.color_ramp.elements[0].position=.86;cr.color_ramp.elements[1].position=.95;l.new(w.outputs['Fac'],cr.inputs[0]);inv=n.new('ShaderNodeMapRange');inv.inputs['From Min'].default_value=70;inv.inputs['From Max'].default_value=190;inv.inputs['To Min'].default_value=1;inv.inputs['To Max'].default_value=0;l.new(sx.outputs['Y'],inv.inputs['Value']);mu=n.new('ShaderNodeMath');mu.operation='MULTIPLY';l.new(cr.outputs[0],mu.inputs[0]);l.new(inv.outputs[0],mu.inputs[1]);mx=n.new('ShaderNodeMix');mx.data_type='RGBA';l.new(mu.outputs[0],mx.inputs[0]);l.new(r.outputs[0],mx.inputs[6]);mx.inputs[7].default_value=(.9,.92,.92,1);l.new(mx.outputs[2],b.inputs['Base Color'])
    haze(m,300,7000,(.36,.58,.82,1));V=[[-9000,-.9,-70],[9000,-.9,-70],[9000,-.9,-9000],[-9000,-.9,-9000]];obj(mesh('sea',V,[[0,1,2,3]],m))
def hills():
    m=mat('hill','#4c5a34',.95);n=m.node_tree.nodes;l=m.node_tree.links;co=n.new('ShaderNodeNewGeometry');t=n.new('ShaderNodeTexNoise');t.inputs['Scale'].default_value=.05;t.inputs['Detail'].default_value=9;l.new(co.outputs['Position'],t.inputs['Vector']);r=n.new('ShaderNodeValToRGB');e=r.color_ramp.elements;e[0].position=.36;e[0].color=lin('#26351f');e[1].position=.68;e[1].color=lin('#8c8462');e.new(.5).color=lin('#4d5c36');l.new(t.outputs['Fac'],r.inputs[0]);l.new(r.outputs[0],n['Principled BSDF'].inputs['Base Color']);bp=n.new('ShaderNodeBump');bp.inputs['Distance'].default_value=9;l.new(t.outputs['Fac'],bp.inputs['Height']);l.new(bp.outputs[0],n['Principled BSDF'].inputs['Normal']);haze(m,200,4200,(.20,.36,.58,1))
    for cx,cz,w,d,top,seed in((-1250,-1500,1500,600,190,1),(980,-1150,900,500,120,2),(1700,-2100,1700,700,260,3)):
        u=np.linspace(-1,1,260);v=np.linspace(-1,1,90);U,V=np.meshgrid(u,v);e=np.clip(1-np.abs(U)**2.2,0,1)*np.clip(1-np.abs(V)**2,0,1);H=top*e*(.62+.9*fnoise(U.shape,60,seed)+.5*fnoise(U.shape,22,seed+5)+.22*fnoise(U.shape,7,seed+9))-4;i=np.arange(U.size).reshape(U.shape);F=np.stack([i[:-1,:-1],i[1:,:-1],i[1:,1:],i[:-1,1:]],-1).reshape(-1,4);obj(mesh('hill',np.stack([cx+U*w/2,H,cz+V*d/2],-1).reshape(-1,3),F,m,smooth=True))
def palms():
    leaf=mat('leaf','#4f7a2c',.45,sub=0);n=leaf.node_tree.nodes;n['Principled BSDF'].inputs['Transmission Weight'].default_value=0
    l=leaf.node_tree.links;tr=n.new('ShaderNodeBsdfTranslucent');tr.inputs[0].default_value=lin('#8fb83a');ad=n.new('ShaderNodeMixShader');ad.inputs[0].default_value=.35;out=n['Material Output'];l.new(n['Principled BSDF'].outputs[0],ad.inputs[1]);l.new(tr.outputs[0],ad.inputs[2]);l.new(ad.outputs[0],out.inputs[0]);bark=mat('bark','#7d6a54',.9,bump=(9,1.));ms=[]
    for k in range(4):
        r=np.random.default_rng(50+k);H=r.uniform(9,13);bend=r.uniform(.5,2.2);V=[];F=[];n=10;rows=26
        for j in range(rows):
            t=j/(rows-1);rad=.21-.09*t+.012*(j%2)+(.10*(1-t)**8);a=np.linspace(0,PP.TAU,n,endpoint=False);V+=np.c_[bend*t*t+np.cos(a)*rad,0*a+H*t,np.sin(a)*rad].tolist()
        for j in range(rows-1):F+=[[j*n+i,j*n+(i+1)%n,(j+1)*n+(i+1)%n,(j+1)*n+i] for i in range(n)]
        trunk=mesh('trunk',V,F,bark,smooth=True);V=[];F=[];top=np.array([bend,H,0])
        for f in range(30):
            az=f*2.399+r.random()*.3;el=1.25-1.75*(f/29)+r.normal()*.08;L=r.uniform(3.0,3.9);d=np.array([np.cos(az)*np.cos(el),np.sin(el),np.sin(az)*np.cos(el)]);side=np.array([-np.sin(az),0,np.cos(az)]);p=top.copy();dr=.55+.5*(f/29);tw=r.normal()*.3
            for q in range(46):
                t=q/45;dd=d+np.array([0,-1,0])*dr*2.3*t**1.5;dd/=np.linalg.norm(dd);p2=p+dd*L/46;up=np.cross(side,dd);ln=.95*np.sin(np.pi*min(1,t*.93+.10))**.7+.05
                if q>2:
                    for sg in(-1,1):
                        o=side*sg*np.cos(tw*t)+dd*.55-up*(.35+.35*r.random())*1.0;o/=np.linalg.norm(o);tip=p+o*ln+np.array([0,-.16*ln,0]);w=dd*.036;b=len(V);V+=[p-w,p+w,p+o*ln*.55+w*.9,tip,p+o*ln*.55-w*.9];F+=[[b,b+1,b+2,b+4],[b+4,b+2,b+3,b+3]]
                b=len(V);V+=[p-up*.02-side*.02,p-up*.02+side*.02,p2+side*.015,p2-side*.015];F+=[[b,b+1,b+2,b+3]];p=p2
        F=[f if f[2]!=f[3] else f for f in F];crown=mesh('crown',V,F,leaf);ms.append((trunk,crown))
    pts=[(-15,-23),(-10.6,-25),(-7.4,-22.5),(-2.2,-27),(2.8,-23.5),(6.2,-26),(11.4,-22.6),(14.6,-25),(18.4,-24),(-19.5,-22),(23,-17),(26,-21),(31,-14),(-24,-16),(-28,-20),(-33,-13),(36,-24),(-39,-26),(9,-34),(-13,-36),(0,-38),(20,-36),(-24,-34),(29,-32)]
    for i,(x,z) in enumerate(pts):
        k=i%4;ry=rng.random()*6.3;sc=rng.uniform(.85,1.15)
        for me in ms[k]:obj(me,(x,-.1,z),ry,sc)
def beachlife():
    cols=['#d94b3a','#f3f0e8','#2f7fc1','#f2b134','#1fa08d'];top=[mat('umb%d'%i,c,.8) for i,c in enumerate(cols)];pole=mat('pole','#c9c3b5',.4,.3);V,F=[],[]
    a=np.linspace(0,PP.TAU,16,endpoint=False);V=np.concatenate([[[0,2.55,0]],np.c_[np.cos(a)*1.3,0*a+2.02,np.sin(a)*1.3],np.c_[np.cos(a)*1.3,0*a+1.86,np.sin(a)*1.3]]);F=[[0,1+i,1+(i+1)%16,1+(i+1)%16] for i in range(16)]+[[1+i,17+i,17+(i+1)%16,1+(i+1)%16] for i in range(16)];pv,pf=cyl(.025,2.5);pm=mesh('up',pv,pf,pole);ms=[mesh('um',V,F,m) for m in top];tw=Batch()
    for i in range(70):
        x=rng.uniform(-75,75);z=rng.uniform(-52,-26)
        if abs(x)>19 and rng.random()<.5:z=rng.uniform(-26,-6)
        if abs(x)<24 and z>-20:continue
        obj(ms[int(rng.integers(5))],(x,0,z),rng.random()*6,1);obj(pm,(x,0,z))
        for s in(-1,1):tw.box(.7,.18,1.9,x+s*.8,.2,z+.4,ry=rng.normal()*.2)
    tw.done('loungers',mat('lounger','#ece7da',.7),0)
# ---------- arena ----------
def font(s):return ImageFont.truetype(FONT,s)
def board(w,words,bg,fg):
    W=2048;H=int(W*.86/w);im=Image.new('RGB',(W,H));c0,c1=[np.array([int(b[i:i+2],16) for i in(1,3,5)]) for b in(bg[0],bg[-1])];g=np.linspace(0,1,W)[None,:,None];im=Image.fromarray((c0*(1-g)+c1*g).repeat(H,0).astype(np.uint8));d=ImageDraw.Draw(im)
    for i,t in enumerate(words):
        s=int(H*.5);f=font(s)
        while d.textlength(t,font=f)>W/len(words)*.86:s-=2;f=font(s)
        d.text((W*(i+.5)/len(words),H/2),t,fill=fg,font=f,anchor='mm')
    return im
def quad(w,h):return [[-w/2,0,0],[w/2,0,0],[w/2,h,0],[-w/2,h,0]],[[0,1,2,3]],[[0,0],[1,0],[1,1],[0,1]]
def leds():
    back=Batch();sm=mat('ledback','#14181d',.5);Q=[(8.6,-8.9,-7.6,0,['COUCHPARTY','PLAY FROM YOUR PHONE'],['#0b3b46','#12a594'],'#f4fbf8'),(8.6,0,-7.6,0,['BOLLEYVALL','BOLLEYVALL'],['#14326b','#1d4f9e'],'#f7c92b'),(8.6,8.9,-7.6,0,['SCAN  JOIN  SPIKE','COUCHPARTY'],['#f0532d','#8c1f2a'],'#fff4ea'),(10,-13.6,-1.6,np.pi/2,['BOLLEYVALL','COUCHPARTY'],['#0b3b46','#12a594'],'#f4fbf8'),(10,13.6,-1.6,-np.pi/2,['COUCHPARTY','BOLLEYVALL'],['#f0532d','#8c1f2a'],'#fff4ea')]
    for i,(w,x,z,ry,words,bg,fg) in enumerate(Q):
        V,F,U=quad(w-.06,.80);im=pil(board(w,words,bg,fg),'led%d'%i);m=mat('led%d'%i,rough=.32,img=im,emit=.55);n=np.array([np.sin(ry),0,np.cos(ry)])
        obj(mesh('led%d'%i,np.array(V)+(0,.06,.075),F,m,U),(x,0,z),ry,rx=0);t=lambda v,ry=ry,x=x,z=z:v@PP.rot((0,1,0),ry).T+(x,0,z);back.box(w,.90,.14,0,.45,0,tr=t)
        for k in range(int(w//2)+1):back.box(.05,.7,.5,-w/2+.3+k*(w-.6)/(w//2),.3,-.28,rx=.5,tr=t)
    back.done('ledback',sm,.01)
SEATS=[]
def stands():
    alu=mat('alu','#c3c8cc',.38,.85,bump=(60,.05));dark=mat('under','#20242a',.8);seat=[mat('seatA','#e9ecee',.42,bump=(30,.03)),mat('seatB','#1b6fae',.42)];cloth=mat('skirt','#123a6b',.85,bump=(3,.5));yel=mat('edge','#e8b21c',.6);A=Batch();D=Batch();Y=Batch();C=Batch();sv=Batch()
    # one moulded bucket seat
    u=np.linspace(-1,1,9);w=np.linspace(0,1,13);UU,WW=np.meshgrid(u,w);Zs=np.where(WW<.5,.21-WW*.80,-.19-(WW-.5)*.13);Ys=np.where(WW<.5,.012+.05*(UU**2)*(WW*2),.0+(WW-.5)*.70);Zs=Zs+np.where(WW<.5,0,.05*UU**2);V=np.stack([UU*.215*(1-.25*np.clip(WW-.8,0,1)*4*UU**2),Ys,Zs],-1).reshape(-1,3);i=np.arange(V.shape[0]).reshape(UU.shape);F=np.stack([i[:-1,:-1],i[:-1,1:],i[1:,1:],i[1:,:-1]],-1).reshape(-1,4);sm=[mesh('seat',V,F,m,smooth=True) for m in seat]
    def stand(cx,cz,ry,width,rows,front,sid):
        t=lambda v:v@PP.rot((0,1,0),ry).T+(cx,0,cz);dp=.86;rs=.46
        aisles=[-width/6,width/6];
        for r in range(rows):
            y=front+r*rs;z=-r*dp
            for k in range(3):A.box(width,.035,.24,0,y-.02,z+.26-k*.27,tr=t)  # deck planks with gaps
            D.box(width,rs-.09,.02,0,y-rs/2-.01,z+.40,tr=t)
            for a in aisles:
                A.box(.98,.03,.42,a,y+.225,z-.21,tr=t);A.box(.98,.22,.02,a,y+.11,z-.0,tr=t);Y.box(.98,.012,.04,a,y+.246,z-.02,tr=t);Y.box(.98,.012,.04,a,y+.006,z+.36,tr=t)
            n=int(width/.52)
            for i in range(n):
                x=-width/2+.30+i*.52
                if any(abs(x-a)<.74 for a in aisles):continue
                p=t(np.array([[x,y,z-.02]]))[0];s=obj(sm[1 if (r+int((x+width/2)/(width/3)))%4==1 else 0],(p[0],y+PP.SIT-.05,p[2]),ry);sv.box(.05,.40,.05,x,y+.2,z-.12,tr=t);SEATS.append((p,ry,sid,r,i))
        top=front+rows*rs;H=top+.75;bz=-rows*dp+.34
        for k in range(int(width/2)+1):
            x=-width/2+k*width/int(width/2);A.tube((x,0,bz),(x,H,bz),.025,t);A.tube((x,0,.42),(x,front,.42),.03,t)
        for h in(.35,.7,1.05):A.tube((-width/2,top-rs+h,bz),(width/2,top-rs+h,bz),.02,t)
        C.box(width,front-.12,.02,0,front/2-.02,.45,tr=t)
        for sg in(-1,1):
            x=sg*(width/2+.03);A.tube((x,front+1.0,.4),(x,top-rs+1.05,bz),.024,t);A.tube((x,front+.5,.4),(x,top-rs+.55,bz),.02,t)
            for r in range(0,rows+1,2):yy=front+min(r,rows-1)*rs;A.tube((x,0,.4-r*dp),(x,yy+1,.4-r*dp),.024,t)
            V=np.array([[x,.02,.42],[x,front,.42],[x,top-rs,bz],[x,.02,bz]]);obj(mesh('side',t(V),[[0,1,2,3]],cloth))
        for a in aisles:
            A.tube((a-.52,front+.95,.42),(a-.52,front,.42),.02,t);A.tube((a+.52,front+.95,.42),(a+.52,front,.42),.02,t)
        for sx in((-width/2,-width/6-.52),(-width/6+.52,width/6-.52),(width/6+.52,width/2)):A.tube((sx[0],front+.62,.43),(sx[1],front+.62,.43),.02,t);A.tube((sx[0],front+.3,.43),(sx[1],front+.3,.43),.014,t)
    stand(0,-9.6,0,30,8,.95,0);stand(-16.9,-2.0,np.pi/2,15,6,.95,1);stand(16.9,-2.0,-np.pi/2,15,6,.95,2)
    A.done('alu',alu,.006);D.done('dark',dark,0);Y.done('edge',yel,0);sv.done('sposts',alu,0);sk=C.done('skirt',cloth,0)
    # flags above the back rail
    fc=[mat('flag%d'%i,c,.75) for i,c in enumerate(['#12a594','#f0532d','#f2b820','#1d4f9e'])];P=Batch()
    for i in range(9):
        x=-14.5+i*29/8;P.tube((x,4.6,-16.2),(x,7.9,-16.2),.025);u=np.linspace(0,1,24);v=np.linspace(0,1,8);U,VV=np.meshgrid(u,v);z=.16*np.sin(U*7+i*1.9)*U;V=np.stack([x+U*1.7,7.85-VV*.95-U*U*.22+.05*np.sin(U*5+i),-16.2+z],-1).reshape(-1,3);k=np.arange(U.size).reshape(U.shape);F=np.stack([k[:-1,:-1],k[1:,:-1],k[1:,1:],k[:-1,1:]],-1).reshape(-1,4);o=obj(mesh('flag',V,F,fc[i%4],smooth=True))
    P.done('fpoles',alu,0)
def courtside():
    alu=bpy.data.materials['alu'];G=Batch();W=Batch();K=Batch();white=mat('white','#e8ebe9',.5);navy=mat('navy','#17335f',.7);black=mat('black','#15171a',.45)
    # umpire's tower at the far post
    for sx in(-.42,.42):
        G.tube((sx,0,-6.0),(sx*.8,1.55,-6.25),.028);G.tube((sx,0,-7.0),(sx*.8,1.55,-6.75),.028);G.tube((sx*.8,1.55,-6.75),(sx*.8,2.45,-6.75),.022);G.tube((sx*.8,2.45,-6.75),(sx*.8,2.45,-6.2),.022)
    for k in range(5):G.tube((-.4,.3*k+.2,-7.0+.05*k),(.4,.3*k+.2,-7.0+.05*k),.016)
    W.box(.95,.05,.7,0,1.55,-6.5)
    # team benches with cool boxes
    for sx in(-1,1):
        for k in range(2):
            x=sx*(3.6+k*.75);z=-6.85;W.box(.55,.05,.5,x,.44,z);W.box(.55,.5,.04,x,.72,z-.25,rx=-.15)
            for a in(-.24,.24):G.tube((x+a,0,z+.22),(x+a,.44,z+.2),.014);G.tube((x+a,0,z-.28),(x+a,.95,z-.26),.014)
        K.box(.62,.38,.40,sx*2.7,.2,-6.85);W.box(.64,.07,.42,sx*2.7,.42,-6.85)
        for k in range(3):K.box(.07,.22,.07,sx*(5.3+k*.13),.11,-6.8)
        cv,cf=cyl(1.15,.45,16,.02);obj(mesh('parasol',np.array(cv)+(sx*3.98,2.35,-6.95),cf,navy if sx<0 else mat('coral','#e0482f',.7)));G.tube((sx*3.98,0,-7.0),(sx*3.98,2.8,-6.95),.022)
    # broadcast cameras in the far corners
    for x in(-11.6,11.6):
        K.box(.28,.30,.62,x,1.62,-6.6,ry=-np.sign(x)*.55);K.tube((x+.02*np.sign(x),1.62,-6.35),(x-.22*np.sign(x),1.60,-5.98),.075)
        for a in range(3):K.tube((x,1.42,-6.6),(x+.55*np.cos(a*2.09),0,-6.6+.55*np.sin(a*2.09)),.022)
    G.done('gear',alu,0);W.done('gearw',white,.01);K.done('geark',black,.02)
# ---------- crowd ----------
CROWD=[];STAFF=[]
from PIL import ImageOps
def recolour(s,i):
    import colorsys
    p=next(p for p in s.prims if p['name']=='cloth');a=np.asarray(p['img'].convert('HSV')).astype(int);h,sat,v=a[...,0]/255,a[...,1]/255,a[...,2]/255;m=(h<.13)&(sat>.18)&(sat<.93)&(v>.3)
    rgb=np.asarray(p['img'].convert('RGB')).astype(float);c=np.array(lin(['#f5f3ee','#1f3558','#c8322b','#1d7f8c','#f5f3ee','#2c2f36','#3f7ec0','#e6c23a'][i%8])[:3])**(1/2.2);g=rgb.max(-1,keepdims=True)/max(1,np.percentile(rgb.max(-1)[m],85) if m.any() else 255)
    p['img']=Image.fromarray(np.where(m[...,None],np.clip(c*g*255,0,255),rgb).astype(np.uint8)).convert('RGBA')
def hat(s,kind):
    hd=s.J[s.I['head']];hair=next(p['P'] for p in s.prims if p['name']=='skin');top=hair[hair[:,1]>hd[1]+.04];cx=(top[:,0].max()+top[:,0].min())/2;cz=(top[:,2].max()+top[:,2].min())/2;R=(top[:,2].max()-top[:,2].min())/2;y0=top[:,1].max()-.085
    a=np.linspace(0,PP.TAU,20,endpoint=False);V=[];rows=[(1.13,0),(1.12,.35),(.98,.68),(.62,.93),(.05,1.02)]
    if kind==1:rows=[(1.95,-.16),(1.9,-.13),(1.15,.02)]+rows[1:]        # brimmed sun hat
    for r_,y in rows:V+=np.c_[np.cos(a)*r_*R*.86,0*a+y*.125,np.sin(a)*r_*R].tolist()
    F=[[k*20+i,k*20+(i+1)%20,(k+1)*20+(i+1)%20,(k+1)*20+i] for k in range(len(rows)-1) for i in range(20)]
    if kind==0:                                                          # cap peak
        b=len(V);u=np.linspace(-1.1,1.1,10);V+=np.c_[np.sin(u)*R*.95,0*u+.01,np.cos(u)*R*1.08].tolist()+np.c_[np.sin(u)*R*.95,-.018-.02*abs(u),np.cos(u)*R*1.08+.075*np.cos(u*1.3).clip(0)].tolist();F+=[[b+i,b+i+1,b+11+i,b+10+i] for i in range(9)]
    F=np.array(F);T=np.concatenate([F[:,[0,1,2]],F[:,[0,2,3]]]);return np.array(V)+(cx,y0,cz-.004),T
def crowd(mode,t):
    """(re)build posed meshes; instances are created once"""
    global SPECS
    if not CROWD:
        SPECS=[PP.Person(SPEC%i) for i in range(32)];mats=[]
        for i,s in enumerate(SPECS):
            ml=[];recolour(s,i)
            for p in s.prims:
                im=pil(p['img'],'sp%d%s'%(i,p['name']));ml.append(mat('sp%d%s'%(i,p['name']),rough={'cloth':.85,'skin':.5,'hair':.6,'eye':.2}[p['name']],img=im,alpha=p['cut'] is not None,var=.0 if p['name']!='cloth' else .07,sheen=.3 if p['name']=='cloth' else 0))
            mats.append(ml)
        HATM=[mat('hat%d'%k,c,.8,var=0) for k,c in enumerate(['#f2efe6','#1b3a63','#d9c39a','#c4342c','#222529','#e9dcc0','#2a8c86'])]
        for i in range(64):
            s=SPECS[i%32];r=np.random.default_rng(900+i).random(6);V=[];F=[];U=[];M=[];b=0
            for k,p in enumerate(s.prims):
                if p['name']=='eye':continue
                V.append(p['P']);U.append(p['uv']*(1,-1)+(0,1));F.append(p['T']+b);M.append(np.full(len(p['T']),k if k<3 else 3));b+=len(p['P'])
            hk=[0,1,None,0,None,None,1,None][(i*5+i//32)%8]
            if hk is not None:hv,hf=hat(s,hk);V.append(hv);U.append(np.zeros((len(hv),2)));F.append(hf+b);M.append(np.full(len(hf),4));b+=len(hv)
            else:hv=None
            me=mesh('sp%d'%i,np.concatenate(V),np.concatenate(F),None,np.concatenate(U),smooth=True);[me.materials.append(m) for m in mats[i%32]];me.materials.append(HATM[(i*3+i//32)%len(HATM)]);me.polygons.foreach_set('material_index',np.concatenate(M).astype(np.int32));CROWD.append((s,me,r,hv,int(np.random.default_rng(i+5).choice(6,p=[.30,.18,.16,.12,.08,.16])),i%5))
        recent=[]
        for p,ry,sid,row,col in SEATS:
            if rng.random()>.90:continue
            while True:
                k=int(rng.integers(64))
                if k%32 not in recent:break
            recent.append(k%32);recent[:]=recent[-13:];o=obj(CROWD[k][1],p+(rng.normal()*.02,0,0),ry+rng.normal()*.08,rng.uniform(.95,1.04))
    for i,(s,me,r,hv,ks,kc) in enumerate(CROWD):
        q=PP.sit(s,ks,t,r) if mode=='sit' else PP.cheer(s,kc,t,r);v,_=s.pose(q);Rh,Ph=s.head;v=np.concatenate([a for a,p in zip(v,s.prims) if p['name']!='eye']+([(hv-s.J[s.I['head']])@Rh.T+Ph] if hv is not None else []))
        if mode=='sit':v=v+(0,0,-.10)
        me.vertices.foreach_set('co',B(v).astype(np.float32).ravel());me.update()
def staff():
    L=[(16,'ref',(0,1.58,-6.45),0),(6,'camera',(-11.75,0,-7.25),.45),(8,'camera',(11.75,0,-7.25),-.45),(4,'behind',(-9.9,0,-5.9),.5),(12,'behind',(9.9,0,-5.9),-.5),(14,'rest',(-6.6,0,-6.9),.1),(20,'rest',(6.9,0,-6.95),-.2)]
    for i,kind,pos,ry in L:
        s=PP.Person(SPEC%i);v,_=s.pose(PP.stand(s,kind));V=[];F=[];U=[];M=[];b=0;ml=[bpy.data.materials.get('sp%d%s'%(i,p['name'])) for p in s.prims]
        for k,p in enumerate(s.prims):V.append(v[k]);U.append(p['uv']*(1,-1)+(0,1));F.append(p['T']+b);M.append(np.full(len(p['T']),k));b+=len(p['P'])
        me=mesh('staff',np.concatenate(V),np.concatenate(F),None,np.concatenate(U),smooth=True);[me.materials.append(m) for m in ml]
        im=ImageOps.grayscale(s.prims[0]['img'].convert('RGB'));me.materials[0]=mat('polo%d'%i,rough=.8,img=pil(im.point(lambda x:min(238,int(x*.35+150))) if kind!='camera' else im.point(lambda x:int(x*.12+14)),'polo%d'%i));me.polygons.foreach_set('material_index',np.concatenate(M).astype(np.int32));obj(me,pos,ry)
# ---------- render ----------
def camera(pano=None):
    from mathutils import Vector
    c=bpy.data.cameras.new('c');o=bpy.data.objects.new('c',c);S.collection.objects.link(o);S.camera=o;p=pano or CAM;o.location=B(np.array(p,float));c.clip_end=20000;c.clip_start=.05
    if pano:c.type='PANO';c.panorama_type='EQUIRECTANGULAR';o.rotation_euler=(np.pi/2,0,0)
    else:
        o.rotation_euler=(Vector(B(np.array(AIM,float)))-o.location).to_track_quat('-Z','Y').to_euler();c.angle=np.radians(HFOV);c.dof.use_dof=True;c.dof.focus_distance=23.5;c.dof.aperture_fstop=(c.lens/1000)/(2*.035)
def render(path,w,h,spp,crop=None,exr=True,transparent=False):
    R=S.render;R.engine='CYCLES';C=S.cycles;C.device='CPU';C.samples=spp;C.use_adaptive_sampling=True;C.adaptive_threshold=.03;C.use_denoising=True;C.denoiser='OPENIMAGEDENOISE';C.max_bounces=5;C.diffuse_bounces=3;C.glossy_bounces=3;C.transmission_bounces=3;C.transparent_max_bounces=12;C.sample_clamp_indirect=6;C.caustics_reflective=C.caustics_refractive=False
    R.resolution_x=w;R.resolution_y=h;R.resolution_percentage=100;R.use_persistent_data=True;R.use_border=bool(crop);R.use_crop_to_border=bool(crop)
    if crop:R.border_min_x,R.border_max_x,R.border_min_y,R.border_max_y=crop[0],crop[1],1-crop[3],1-crop[2]
    S.view_settings.view_transform='Raw';R.image_settings.file_format='OPEN_EXR';R.image_settings.color_depth='16';R.image_settings.color_mode='RGB';R.filepath=os.path.abspath(path);t=time.time();bpy.ops.render.render(write_still=True);print('rendered',path,round(time.time()-t),'s',flush=True)
if __name__=='__main__':
    t0=time.time();world();sun=sunlamp();s=sand();lines(*s);sea();hills();palms();beachlife();leds();stands();courtside();crowd(O.mode,0);staff();print('built',round(time.time()-t0),'s',flush=True)
    crop=[float(x) for x in O.crop.split(',')] if O.crop else None;H=round(O.w/ASPECT)
    if O.job=='plate':camera();render(f'{O.out}/plate.exr',O.w,H,O.spp,crop)
    if O.job=='shade':
        sun.data.energy=0;camera();render(f'{O.out}/shade.exr',O.w,H,O.spp,crop)
    if O.job=='pano':camera(CAM);render(f'{O.out}/pano.exr',O.w,O.w//2,O.spp)
    if O.job=='env':camera((0,1.5,0));render(f'{O.out}/env.exr',O.w,O.w//2,O.spp)
    if O.job=='crowd':
        camera();a,b=map(int,O.frames.split(':'))
        for f in range(a,b):
            p=f'{O.out}/{O.mode}{f:03d}.exr'
            if os.path.exists(p):continue
            crowd(O.mode,f/O.n);render(p,O.w,H,O.spp,crop)
