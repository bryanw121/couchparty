# Builds realistic athletes (GLB) from the MakeHuman CC0 base mesh. usage: build_ath.py <outdir> [name...]
import json,gzip,sys,os,io,struct,glob
import numpy as np
from PIL import Image,ImageFilter,ImageDraw,ImageFont
from scipy import ndimage
from scipy.spatial import cKDTree
MP='/home/claude/mpfb2/src/mpfb/data/';MD='/home/claude/mhdata/public/data/'
OUT=sys.argv[1] if len(sys.argv)>1 else 'ath';os.makedirs(OUT,exist_ok=True)
def load_obj(p):
    V=[];VT=[];F=[];g=''
    for l in open(p):
        a=l.split()
        if not a:continue
        if a[0]=='v':V.append([float(x) for x in a[1:4]])
        elif a[0]=='vt':VT.append([float(x) for x in a[1:3]])
        elif a[0]=='g':g=a[1]
        elif a[0]=='f':F.append((g,[tuple(int(i)-1 if i else -1 for i in (c.split('/')+[''])[:2]) for c in a[1:]]))
    return np.array(V),np.array(VT),F
BV,BVT,BF=load_obj('/home/claude/mh/makehuman/data/3dobjs/base.obj')
NB=13380
W=json.load(open(MP+'rigs/standard/weights.game_engine.json'))['weights']
RIG=json.load(open(MP+'rigs/standard/rig.game_engine.json'));RIG=RIG.get('bones',RIG)
order=[]
def add(n):
    if n in order:return
    if RIG[n]['parent']:add(RIG[n]['parent'])
    order.append(n)
for n in RIG:add(n)
BI={n:i for i,n in enumerate(order)}
WM=np.zeros((len(BV),len(order)))
for n,l in W.items():
    for i,w in l:WM[i,BI[n]]+=w
s=WM.sum(1);WM[s==0,BI['pelvis']]=1;WM/=WM.sum(1,keepdims=True)
cubes={}
for g,f in BF:
    if g.startswith('joint-'):cubes.setdefault(g,set()).update(i for i,_ in f)
def target(name):
    p=[q for q in glob.glob(MP+'targets/**/'+name+'.target.gz',recursive=True)]
    if not p:raise SystemExit('no target '+name)
    D=np.zeros_like(BV)
    for l in gzip.open(p[0],'rt'):
        a=l.split()
        if len(a)==4 and a[0]!='#':D[int(a[0])]=[float(x) for x in a[1:]]
    return D
def shape(sp):
    V=BV.copy()
    for n,w in sp['t'].items():V+=w*target(n)
    return V
def bones(V):
    J={}
    for n in order:
        r=[]
        for e in('head','tail'):
            d=RIG[n][e]
            if d['strategy']=='CUBE':r.append(V[list(cubes[d['cube_name']])].mean(0))
            elif d['strategy']=='VERTEX':r.append(V[d['vertex_index']])
            elif d['strategy']=='MEAN':r.append(V[d['vertex_indices']].mean(0))
            else:raise SystemExit(d)
        J[n]=r
    return J
def tri(polys):
    T=[]
    for f in polys:
        for k in range(1,len(f)-1):T.append((f[0],f[k],f[k+1]))
    return np.array(T)
def normals(P,T):
    n=np.zeros_like(P);a=np.cross(P[T[:,1]]-P[T[:,0]],P[T[:,2]]-P[T[:,0]])
    for k in range(3):np.add.at(n,T[:,k],a)
    return n/np.maximum(np.linalg.norm(n,axis=1,keepdims=True),1e-12)
PX={}
def proxy(kind,name,V):
    f=glob.glob(f'{MD}proxies/{kind}/{name}/{name}.json')[0]
    d=json.load(open(f));m=d['metadata'];r=np.array(m['ref_vIdxs']);w=np.array(m['weights']);o=np.array(m['offsets'])
    P=(V[r]*w[...,None]).sum(1)+o*1.0
    wm=(WM[r]*w[...,None]).sum(1);wm=np.maximum(wm,0);wm/=np.maximum(wm.sum(1,keepdims=True),1e-9)
    # three.js json format 3.1 faces
    F=d['faces'];i=0;polys=[]
    nl=len([u for u in d['uvs'] if len(u)])
    while i<len(F):
        t=F[i];i+=1;q=4 if t&1 else 3;vs=F[i:i+q];i+=q
        if t&2:i+=1
        us=vs
        if t&4:i+=1
        if t&8:us=F[i:i+q];i+=q*nl
        if t&16:i+=1
        if t&32:i+=q
        if t&64:i+=1
        if t&128:i+=q
        polys.append(list(zip(vs,us)))
    uv=np.array(d['uvs'][0]).reshape(-1,2)
    return P,uv,polys,wm,np.array(m['deleteVerts'],bool) if m.get('deleteVerts') else np.zeros(len(V),bool)
def components(n,polys):
    p=np.arange(n)
    def f(a):
        while p[a]!=a:p[a]=p[p[a]];a=p[a]
        return a
    for q in polys:
        for (a,_) in q[1:]:p[f(a)]=f(q[0][0])
    return np.array([f(a) for a in range(n)])
class Mesh:
    morph=None
    def __init__(s,P,uv,polys,wm,N=None):
        T=tri(polys) # (n,3,2)
        s.N0=N if N is not None else normals(P,T[:,:,0])
        key,inv=np.unique(T.reshape(-1,2),axis=0,return_inverse=True)
        s.P=P[key[:,0]];s.uv=uv[key[:,1]].copy();s.W=wm[key[:,0]];s.N=s.N0[key[:,0]];s.T=inv.reshape(-1,3);s.src=key[:,0];s.fullT=T[:,:,0]
    def clip(s,f):
        """keep f>=0, splitting triangles on the boundary"""
        d=f(s.P);P=[*s.P];uv=[*s.uv];Wm=[*s.W];N=[*s.N];T=[];c={}
        def cut(a,b):
            k=(min(a,b),max(a,b))
            if k not in c:
                t=d[a]/(d[a]-d[b]);c[k]=len(P)
                P.append(s.P[a]+t*(s.P[b]-s.P[a]));uv.append(s.uv[a]+t*(s.uv[b]-s.uv[a]));Wm.append(s.W[a]+t*(s.W[b]-s.W[a]));N.append(s.N[a]+t*(s.N[b]-s.N[a]))
            return c[k]
        for t in s.T:
            q=[]
            for k in range(3):
                a,b=t[k],t[(k+1)%3]
                if d[a]>=0:q.append(a)
                if (d[a]>=0)!=(d[b]>=0):q.append(cut(a,b))
            for k in range(1,len(q)-1):T.append((q[0],q[k],q[k+1]))
        s.P=np.array(P);s.uv=np.array(uv);s.W=np.array(Wm);s.N=np.array(N);s.T=np.array(T);s.compact();return s
    def compact(s):
        u,i=np.unique(s.T,return_inverse=True);s.T=i.reshape(-1,3);s.P=s.P[u];s.uv=s.uv[u];s.W=s.W[u];s.N=s.N[u]
    def renorm(s):
        q,i=np.unique(np.round(s.P,4),axis=0,return_inverse=True);i=i.ravel();n=normals(q,i[s.T]);s.N=n[i]
    def raster(s,size,*attrs):
        """bake per-vertex attributes to UV space"""
        out=[np.zeros((size,size,a.shape[1]),np.float32) for a in attrs];mask=np.zeros((size,size),bool)
        U=np.stack([s.uv[:,0]*size-.5,(1-s.uv[:,1])*size-.5],1)
        for t in s.T:
            a,b,c=U[t];x0,y0=np.floor(np.minimum(np.minimum(a,b),c)).astype(int);x1,y1=np.ceil(np.maximum(np.maximum(a,b),c)).astype(int)
            x0,y0=max(x0,0),max(y0,0);x1,y1=min(x1,size-1),min(y1,size-1)
            if x1<x0 or y1<y0:continue
            X,Y=np.meshgrid(np.arange(x0,x1+1),np.arange(y0,y1+1));D=(b[0]-a[0])*(c[1]-a[1])-(c[0]-a[0])*(b[1]-a[1])
            if abs(D)<1e-9:continue
            v=((X-a[0])*(c[1]-a[1])-(c[0]-a[0])*(Y-a[1]))/D;w=((b[0]-a[0])*(Y-a[1])-(X-a[0])*(b[1]-a[1]))/D;u=1-v-w
            e=-.02;m=(u>=e)&(v>=e)&(w>=e)
            for o,at in zip(out,attrs):
                val=u[...,None]*at[t[0]]+v[...,None]*at[t[1]]+w[...,None]*at[t[2]];o[Y[m],X[m]]=val[m]
            mask[Y[m],X[m]]=True
        idx=ndimage.distance_transform_edt(~mask,return_indices=True,return_distances=False)
        return [o[idx[0],idx[1]] for o in out]+[mask]
def srgb(h):h=h.lstrip('#');return np.array([int(h[i:i+2],16) for i in(0,2,4)],float)/255
def noise(size,scale,seed,oct=4):
    r=np.random.default_rng(seed);o=np.zeros((size,size));a=1
    for k in range(oct):
        n=max(2,int(scale*2**k));g=r.random((n,n));z=ndimage.zoom(g,size/n,order=1,mode='grid-wrap',grid_mode=True)[:size,:size];o+=a*(z-.5);a*=.55
    return o
def nmap(h,strength):
    gx=(np.roll(h,-1,1)-np.roll(h,1,1))*strength;gy=(np.roll(h,-1,0)-np.roll(h,1,0))*strength
    n=np.stack([-gx,gy,np.ones_like(h)],-1);n/=np.linalg.norm(n,axis=-1,keepdims=True);return ((n*.5+.5)*255).astype(np.uint8)
def tex(p,size):return np.asarray(Image.open(p).convert('RGBA').resize((size,size),Image.LANCZOS)).astype(np.float32)/255
class Glb:
    def __init__(s):s.b=bytearray();s.j=dict(asset={'version':'2.0','generator':'couchparty build_ath'},scene=0,scenes=[{'nodes':[]}],nodes=[],meshes=[],skins=[],materials=[],textures=[],images=[],samplers=[{'magFilter':9729,'minFilter':9987,'wrapS':10497,'wrapT':10497}],accessors=[],bufferViews=[],buffers=[])
    def view(s,d,t=None):
        while len(s.b)%4:s.b.append(0)
        v={'buffer':0,'byteOffset':len(s.b),'byteLength':len(d)}
        if t:v['target']=t
        s.b+=d;s.j['bufferViews'].append(v);return len(s.j['bufferViews'])-1
    def acc(s,a,typ,ct,t=None,norm=False):
        d={'bufferView':s.view(a.tobytes(),t),'componentType':ct,'count':len(a),'type':typ}
        if norm:d['normalized']=True
        if typ=='VEC3' and ct==5126:d['min']=a.min(0).tolist();d['max']=a.max(0).tolist()
        s.j['accessors'].append(d);return len(s.j['accessors'])-1
    def image(s,arr,fmt='JPEG',q=88):
        # WebP throughout: about half the size of JPEG/PNG at the same look.
        exact=fmt=='PNG';fmt='WEBP';s.j['extensionsUsed']=s.j['extensionsRequired']=['EXT_texture_webp']
        im=Image.fromarray(arr if arr.dtype==np.uint8 else (np.clip(arr,0,1)*255).astype(np.uint8));f=io.BytesIO();im.save(f,fmt,quality=q-6,method=6,exact=exact)
        s.j['images'].append({'bufferView':s.view(f.getvalue()),'mimeType':'image/'+fmt.lower()});s.j['textures'].append({'extensions':{'EXT_texture_webp':{'source':len(s.j['images'])-1}},'sampler':0});return len(s.j['textures'])-1
    def mat(s,name,base=None,color=(1,1,1),rough=.6,normal=None,mr=None,cut=None,double=False,nscale=1):
        m={'name':name,'pbrMetallicRoughness':{'baseColorFactor':[*color,1],'roughnessFactor':rough,'metallicFactor':0}}
        if base is not None:m['pbrMetallicRoughness']['baseColorTexture']={'index':base}
        if mr is not None:m['pbrMetallicRoughness']['metallicRoughnessTexture']={'index':mr}
        if normal is not None:m['normalTexture']={'index':normal,'scale':nscale}
        if cut:m['alphaMode']='MASK';m['alphaCutoff']=cut
        if double:m['doubleSided']=True
        s.j['materials'].append(m);return len(s.j['materials'])-1
    def prim(s,m,mat):
        k=np.argsort(-m.W,1)[:,:4];w=np.take_along_axis(m.W,k,1);w/=w.sum(1,keepdims=True);w8=np.round(w*255).astype(int);w8[:,0]+=255-w8.sum(1);k=np.where(w8>0,k,0)
        uv=m.uv.copy();uv[:,1]=1-uv[:,1];N=m.N/np.maximum(np.linalg.norm(m.N,axis=1,keepdims=True),1e-9)
        return {'attributes':{**({'_AO':s.acc(m.ao.astype(np.float32),'SCALAR',5126,34962)} if getattr(m,'ao',None) is not None else {}),'POSITION':s.acc((m.P*SC).astype(np.float32),'VEC3',5126,34962),'NORMAL':s.acc(N.astype(np.float32),'VEC3',5126,34962),'TEXCOORD_0':s.acc(uv.astype(np.float32),'VEC2',5126,34962),'JOINTS_0':s.acc(k.astype(np.uint8),'VEC4',5121,34962),'WEIGHTS_0':s.acc(w8.astype(np.uint8),'VEC4',5121,34962,True)},'indices':s.acc(m.T.astype(np.uint16).ravel(),'SCALAR',5123,34963),'material':mat,**({'targets':[{'POSITION':s.sparse(d*SC),'NORMAL':s.sparse(n)} for d,n in m.morph]} if m.morph else {})}
    def sparse(s,a):
        a=a.astype(np.float32);i=np.nonzero(np.abs(a).max(1)>2e-5)[0]
        if not len(i):i=np.array([0])
        s.j['accessors'].append({'componentType':5126,'count':len(a),'type':'VEC3','min':np.minimum(a.min(0),0).tolist(),'max':np.maximum(a.max(0),0).tolist(),'sparse':{'count':len(i),'indices':{'bufferView':s.view(i.astype(np.uint16).tobytes()),'componentType':5123},'values':{'bufferView':s.view(a[i].tobytes())}}});return len(s.j['accessors'])-1
    def save(s,p):
        while len(s.b)%4:s.b.append(0)
        s.j['buffers']=[{'byteLength':len(s.b)}];j=json.dumps(s.j,separators=(',',':')).encode();j+=b' '*(-len(j)%4)
        open(p,'wb').write(struct.pack('<4sII',b'glTF',2,28+len(j)+len(s.b))+struct.pack('<I4s',len(j),b'JSON')+j+struct.pack('<I4s',len(s.b),b'BIN\0')+s.b)
        print(p,round(os.path.getsize(p)/1e6,2),'MB')
SC=.1
TEAM=[dict(main='#12a594',dark='#0b3b46',trim='#f4fbf8'),dict(main='#f0532d',dark='#5a1420',trim='#fff4ea')]
F='young'
def body(sex,mus,wt,eth):
    """macro blend: mus in 0..1 above average, wt -1..1"""
    t={f'{e}-{sex}-young':w for e,w in eth.items()}
    wn='minweight' if wt<0 else 'maxweight';a=abs(wt)
    for mn,mw in(('averagemuscle',1-mus),('maxmuscle',mus)):
        for n,w in((wn,a),('averageweight',1-a)):
            if mw*w>0:t[f'universal-{sex}-young-{mn}-{n}']=mw*w
    return t
ATH={
 'mia':dict(team=0,num='7',sex='female',skin='young_caucasian_female/textures/young_lightskinned_female_diffuse2',tan=(.98,.88,.79),hair='ponytail01',hc='#7a5232',brow='eyebrow010',h=1.80,t={**body('female',.62,-.35,{'caucasian':.8,'asian':.2}),'chin-width-decr':.3,'nose-scale-horiz-decr':.25}),
 'rio':dict(shades='#15171a',team=1,num='11',sex='male',skin='young_african_male/textures/young_darkskinned_male_diffuse',tan=(1.3,1.24,1.18),hair='short04',hc='#15100d',brow='eyebrow001',h=1.96,t={**body('male',.72,-.2,{'african':.85,'caucasian':.15}),'chin-width-incr':.2}),
 'dev':dict(team=0,num='4',sex='male',skin='young_asian_male/textures/young_lightskinned_male_diffuse3',tan=(.98,.85,.74),hair='short02',hc='#1d1512',brow='eyebrow001',h=1.90,t={**body('male',.66,-.3,{'caucasian':.6,'asian':.4}),'nose-scale-vert-incr':.2}),
 'ari':dict(shades='#f4f4f0',team=1,num='9',sex='female',skin='young_african_female/textures/young_darkskinned_female_diffuse',tan=(1.6,1.45,1.34),hair='Braid01',hc='#1a110d',brow='eyebrow010',h=1.83,t={**body('female',.6,-.35,{'african':.7,'caucasian':.3}),'nose-scale-horiz-decr':.2}),
}
FONT='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
def number(txt,size=512):
    im=Image.new('L',(size,size));d=ImageDraw.Draw(im);f=ImageFont.truetype(FONT,int(size*.72));b=d.textbbox((0,0),txt,font=f);d.text(((size-b[2]-b[0])/2,(size-b[3]-b[1])/2),txt,fill=255,font=f);return np.asarray(im)/255.
def stamp(img,pos,nrm,txt,cx,cy,w,h,back,col):
    n=number(txt);u=(pos[...,0]-cx)/w+.5 if not back else .5-(pos[...,0]-cx)/w;v=.5-(pos[...,1]-cy)/h
    ok=(u>0)&(u<1)&(v>0)&(v<1)&((nrm[...,2]<-.1) if back else (nrm[...,2]>.1))
    a=np.zeros(u.shape);a[ok]=ndimage.map_coordinates(n,[v[ok]*511,u[ok]*511],order=1);return img*(1-a[...,None])+col*a[...,None]
EXPR={ # blended from MakeHuman's facial units; mouth-open is avoided because it drags the upper teeth down
 'joy':{'mouth-corner-puller':.72,'mouth-upward-retraction':.72,'eye-left-slit':.4,'eye-right-slit':.4,'eyebrows-left-inner-up':.4,'eyebrows-right-inner-up':.4},
 'effort':{'mouth-retraction':.55,'mouth-part-later':.4,'eyebrows-left-down':.9,'eyebrows-right-down':.9,'eye-left-slit':.5,'eye-right-slit':.5,'nose-left-elevation':.6,'nose-right-elevation':.6},
 'sad':{'mouth-depression':.75,'mouth-compression':.3,'eyebrows-left-inner-up':.9,'eyebrows-right-inner-up':.9,'eye-left-slit':.3,'eye-right-slit':.3},
 'blink':{'eye-left-closure':1,'eye-right-closure':1}}
def unit(name,eth):
    D=np.zeros_like(BV)
    for l in gzip.open(f'{MP}targets/expression/units/{eth}/{name}.target.gz','rt'):
        a=l.split()
        if len(a)==4 and a[0]!='#':D[int(a[0])]=[float(x) for x in a[1:]]
    return D
def morph(m,fn,V,D):
    P0=fn(V);src=m.src;m.morph=[]
    T=m.fullT
    for d in D:
        P1=fn(V+d);m.morph.append(((P1-P0)[src],(normals(P1,T)-normals(P0,T))[src]))
def subset(m,keep):
    o=Mesh.__new__(Mesh);u,i=np.unique(m.T[keep],return_inverse=True);o.T=i.reshape(-1,3);o.P=m.P[u];o.uv=m.uv[u];o.W=m.W[u];o.N=m.N[u];o.ao=m.ao[u] if getattr(m,'ao',None) is not None else None;o.morph=[(a[u],b[u]) for a,b in m.morph] if m.morph else None;return o
def refine(m):
    """split every triangle in four"""
    e=np.sort(np.concatenate([m.T[:,[0,1]],m.T[:,[1,2]],m.T[:,[2,0]]]),1);u,i=np.unique(e,axis=0,return_inverse=True);i=i.ravel();n=len(m.P);k=len(m.T);a,b,c=i[:k]+n,i[k:2*k]+n,i[2*k:]+n
    for f in('P','uv','W','N'):v=getattr(m,f);setattr(m,f,np.concatenate([v,(v[u[:,0]]+v[u[:,1]])/2]))
    T=m.T;m.T=np.concatenate([np.stack(x,1) for x in((T[:,0],a,c),(a,T[:,1],b),(c,b,T[:,2]),(a,b,c))]);return m
def drape(m,body,faces,pin,frames=45,stiff=3.,seed=0):
    """let the loosened garment fall on the body in Blender's cloth solver, for real folds"""
    import bpy
    bpy.ops.wm.read_factory_settings(use_empty=True);S=bpy.context.scene;q,i=np.unique(np.round(m.P,4),axis=0,return_inverse=True);i=i.ravel();Z=lambda p:np.stack([p[:,0],-p[:,2],p[:,1]],1)*SC
    def add(n,P,F):
        me=bpy.data.meshes.new(n);me.from_pydata(Z(P).tolist(),[],F);me.update();o=bpy.data.objects.new(n,me);S.collection.objects.link(o);return o
    b=add('body',body,faces);c=b.modifiers.new('c','COLLISION');b.collision.thickness_outer=.004;b.collision.cloth_friction=12
    T=i[m.T];T=T[(T[:,0]!=T[:,1])&(T[:,1]!=T[:,2])&(T[:,0]!=T[:,2])];g=add('cloth',q,T.tolist());w=g.vertex_groups.new(name='pin');pw=pin(q)
    for k in np.nonzero(pw>.01)[0]:w.add([int(k)],float(pw[k]),'REPLACE')
    d=g.modifiers.new('cloth','CLOTH');t=d.settings;t.quality=8;t.mass=.18;t.tension_stiffness=t.compression_stiffness=stiff*5;t.shear_stiffness=stiff;t.bending_stiffness=.02;t.air_damping=2;t.vertex_group_mass='pin';d.collision_settings.collision_quality=3;d.collision_settings.distance_min=.004;d.collision_settings.use_self_collision=False;d.point_cache.frame_end=frames
    for f in range(1,frames+1):S.frame_set(f)
    ev=g.evaluated_get(bpy.context.evaluated_depsgraph_get());v=np.array([x.co[:] for x in ev.data.vertices])/SC;v=np.stack([v[:,0],v[:,2],-v[:,1]],1);print('drape moved',round(float(np.abs(v-q).max()),2),'dm',len(q),'verts');m.P=v[i];m.renorm();return m
def occlusion(ms,occ,n=40):
    """ambient occlusion per vertex, by rays against skin and cloth"""
    import bpy
    from mathutils.bvhtree import BVHTree
    P=np.concatenate([m.P for m in occ]);T=[];b=0
    for m in occ:T.append(m.T+b);b+=len(m.P)
    bv=BVHTree.FromPolygons(P.tolist(),np.concatenate(T).tolist());k=np.arange(n)+.5;z=np.sqrt(1-k/n);a=k*2.39996;D=np.stack([np.cos(a)*np.sqrt(1-z*z),np.sin(a)*np.sqrt(1-z*z),z],1)
    for m in ms:
        N=m.N/np.maximum(np.linalg.norm(m.N,axis=1,keepdims=True),1e-9);q,first,inv=np.unique(np.round(m.P,3),axis=0,return_index=True,return_inverse=True);o=np.zeros(len(q))
        for j,f in enumerate(first):
            nn=N[f];t=np.cross(nn,[0,1,0] if abs(nn[1])<.9 else [1,0,0]);t/=np.linalg.norm(t);u=np.cross(nn,t);dirs=D[:,:1]*t+D[:,1:2]*u+D[:,2:]*nn;org=(m.P[f]+nn*.05).tolist();h=0
            for d in dirs.tolist():
                hit=bv.ray_cast(org,d,5)[3]
                if hit is not None:h+=1-hit/5*.8
            o[j]=max(.22,1-h/n)
        m.ao=o[inv.ravel()]
def shades(V,wm,eyes):
    """wraparound sports sunglasses fitted to the eyes"""
    L=eyes[eyes[:,0]>0];c=(L.max(0)+L.min(0))/2;front=eyes[:,2].max()+.13;R=.86;zc=front-R;u=np.linspace(-1.28,1.28,53);a=np.abs(u);x=c[0]/R
    top=.17+.03*np.cos(a*2);bot=-.24*np.clip((a-.10)/.16,0,1)**.6*np.clip((1.3-a)/.55,0,1)**.55-.02;P=[];F=[]
    rows=[(0,.0),(.12,.035),(.5,.05),(.88,.03),(1,0)];n=len(u)
    for t,b in rows:y=c[1]+.02+top*(1-t)+bot*t;P.append(np.stack([np.sin(u)*(R+b),y,zc+np.cos(u)*(R+b)*1.0],1))
    P=np.concatenate(P);F=[(k*n+i,(k+1)*n+i,(k+1)*n+i+1,k*n+i+1) for k in range(len(rows)-1) for i in range(n-1)]
    def solid(P,F,mat):return P,F
    arms=[];AF=[]
    for sg in(-1,1):
        p0=np.array([sg*np.sin(1.24)*(R+.02),c[1]+.12,zc+np.cos(1.24)*R]);p1=np.array([sg*(R-.02),c[1]+.10,p0[2]-1.0]);p2=p1+[0,-.12,-.22]
        for A,B in((p0,p1),(p1,p2)):
            b=len(arms);arms+=[A+[0,-.045,0],A+[0,.045,0],B+[0,.03,0],B+[0,-.03,0],A+[sg*.035,-.045,0],A+[sg*.035,.045,0],B+[sg*.035,.03,0],B+[sg*.035,-.03,0]];AF+=[(b+4,b+5,b+6,b+7),(b,b+1,b+5,b+4),(b+3,b+2,b+6,b+7),(b+1,b+2,b+6,b+5),(b,b+3,b+7,b+4),(b,b+1,b+2,b+3)]
    # a thin frame line along the top edge
    fr=[np.stack([np.sin(u)*(R+b),c[1]+.02+top+h,zc+np.cos(u)*(R+b)],1) for b,h in((.0,.0),(.05,.02),(.055,-.05))];b=len(arms);arms=np.concatenate([np.array(arms)]+fr);AF+=[(b+k*n+i,b+k*n+i+1,b+(k+1)*n+i+1,b+(k+1)*n+i) for k in(0,1) for i in range(n-1)]
    w=np.zeros((1,wm.shape[1]));w[0,BI['head']]=1;out=[]
    for P_,F_ in((P,F),(arms,AF)):
        uv=np.zeros((len(P_),2));m=Mesh(np.array(P_),uv,[[(i,i) for i in f] for f in F_],np.repeat(w,len(P_),0));cen=np.array([0,c[1],zc-.3]);out.append(m)
        if ((m.N*(m.P-cen)).sum(1)).mean()<0:m.N=-m.N;m.T=m.T[:,::-1]
    return out
def make(name):
    A=ATH[name];sex=A['sex'];tm=TEAM[A['team']];V=shape(A)
    # scale to height, feet on the ground
    lo=V[:NB,1].min();hgt=V[:NB,1].max()-lo;k=A['h']*10/hgt;V=(V-[0,lo,0])*k
    eth='african' if 'african' in A['skin'] else 'asian' if 'asian' in A['skin'] else 'caucasian'
    DX=[sum(w*unit(u,eth) for u,w in e.items())*k for e in EXPR.values()];face=[]
    J=bones(V);g=Glb()
    # skeleton: joints with identity world rotation at rest (simple to retarget onto)
    nodes=g.j['nodes'];ids={}
    for n in order:
        p=RIG[n]['parent'];h=J[n][0]*SC;q=(h-(J[p][0]*SC if p else 0));ids[n]=len(nodes);nodes.append({'name':n,'translation':q.tolist()})
        if p:nodes[ids[p]].setdefault('children',[]).append(ids[n])
    ibm=np.tile(np.eye(4,dtype=np.float32),(len(order),1,1))
    for i,n in enumerate(order):ibm[i,3,:3]=-(J[n][0]*SC)
    g.j['skins'].append({'joints':[ids[n] for n in order],'inverseBindMatrices':g.acc(ibm,'MAT4',5126)})
    g.j['nodes'][ids['Root']]['extras']={'tails':{n:(J[n][1]*SC).tolist() for n in order}}
    prims=[]
    # --- clothes
    dele=np.zeros(len(V),bool);S=2048
    bodyN=normals(V,tri([[a for a,_ in f] for gr,f in BF if gr=='body']))
    EY=proxy('eyes','HighPolyEyes',V)[0];crotch=J['thigh_l'][0][1];knee=J['calf_l'][0][1];thighlen=crotch-knee
    if sex=='male':
        src='male_casualsuit04';P,uv,po,wm,dv=proxy('clothes',src,V)
        c=components(len(P),po);top=np.zeros(len(P),bool)
        for q in np.unique(c):
            if P[c==q,1].max()>J['spine_03'][0][1]:top[c==q]=True
        hem=knee+thighlen*.22
    else:
        src='female_sportsuit01';P,uv,po,wm,dv=proxy('clothes',src,V)
        c=components(len(P),po);top=np.zeros(len(P),bool)
        for q in np.unique(c):
            if P[c==q,1].max()>J['spine_03'][0][1]:top[c==q]=True
        hem=knee+thighlen*.62
    d0=tex(f'{MD}proxies/clothes/{src}/textures/{src}_diffuse.png',S);ao=tex(f'{MD}proxies/clothes/{src}/textures/{src}_ao.png',S)[...,0];nm0=(tex(f'{MD}proxies/clothes/{src}/textures/{src}_normal.png',S)[...,:3])
    N=normals(P,tri(po)[:,:,0])
    if sex=='male': # board shorts hang away from the leg
        t=np.clip((crotch+.6-P[:,1])/(crotch+.6-hem),0,1);b=~top
        P=P.copy();P[b]+=N[b]*(t[b]**1.2*.32)[:,None]*np.array([1,0,1]);P[top]+=N[top]*.04
    shoulder=abs(J['upperarm_l'][0][0])
    mt=Mesh(P,uv,[q for q in po if top[q[0][0]]],wm,N);mb=Mesh(P,uv,[q for q in po if not top[q[0][0]]],wm,N)
    mb.clip(lambda p:p[:,1]-hem)
    # sleeveless: cut along a plane just outside the shoulder joint
    ARM=[BI[n] for n in order if n.split('_')[0] in('upperarm','lowerarm','hand','index','middle','ring','pinky','thumb')]
    lim=.46 if sex=='male' else .4
    wa=mt.W[:,ARM].sum(1);tree=cKDTree(mt.P)
    shy=J['upperarm_l'][0][1]
    def arm(p):
        # a clean armhole: narrow at the shoulder strap, wide under the arm
        d=np.clip((shy-p[:,1])/1.7,0,1);cut=shoulder*((.78 if sex=='male' else .70)+(.20 if sex=='male' else .24)*d**1.3)-np.abs(p[:,0]);far=p[:,1]<shy-1.9;return np.where(far&(wa[tree.query(p,k=1)[1]]<.3),1,cut)
    mt.clip(arm)
    mb.renorm();mt.renorm();ax=J['spine_02'][0]
    for m,hi in((mt,J['spine_03'][0][1]),(mb,-99)): # drop turned-in hem lips and loose sleeve scraps
        a,b,c=[m.P[m.T[:,k]] for k in range(3)];n=np.cross(b-a,c-a);q=(a+b+c)/3-ax;q[:,1]=0;m.T=m.T[~(((n*q).sum(1)<0)&((a+b+c)[:,1]/3<hi))]
        _,i=np.unique(np.round(m.P,3),axis=0,return_inverse=True);i=i.ravel();lab=components(i.max()+1,[[(x,0) for x in t] for t in i[m.T]]);l=lab[i[m.T[:,0]]];u,k=np.unique(l,return_counts=True);m.T=m.T[l==u[k.argmax()]] if m is mt else m.T;m.compact()
    # the shirt follows the chest, only a little of the raised arm
    k=ARM;give=mt.W[:,k]*.55;mt.W[:,k]-=give;mt.W[:,BI['spine_03']]+=give.sum(1)
    bodyF=[[a for a,_ in f] for gr,f in BF if gr=='body'];ax=J['spine_02'][0]
    if sex=='male':
        for m,sx,sz in((mt,1.10,1.13),(mb,1.05,1.07)):
            refine(m)
            if m is mt:refine(m);t=np.clip((shy-m.P[:,1])/2.2,0,1);m.P[:,0]*=1+(sx-1)*t;m.P[:,2]=ax[2]+(m.P[:,2]-ax[2])*(1+(sz-1)*t)
            else:t=np.clip((crotch+1.2-m.P[:,1])/2,0,1);m.P=m.P+m.N*(.10*t)[:,None]
            m.renorm()
        for m in(mt,mb):m.W=np.hstack([m.W,m.P]) # the print stays on the cloth, not in space
        drape(mt,V[:NB],bodyF,lambda q:np.clip((q[:,1]-(shy+.05))/.35,0,1));top0=mb.P[:,1].max();drape(mb,V[:NB],bodyF,lambda q:np.clip((q[:,1]-(top0-.55))/.35,0,1));hs=np.median(mt.P[mt.P[:,1]<mt.P[:,1].min()+.3,1]);mb.clip(lambda p:hs+.75-p[:,1]);mb.P-=mb.N*(np.clip((mb.P[:,1]-hs+.25)/.3,0,1)*.17)[:,None]
        for m in(mt,mb):m.P0=m.W[:,-3:];m.W=m.W[:,:-3]
    else:
        refine(mt);refine(mb);mt.renorm();mb.renorm();mt.P0,mb.P0=mt.P,mb.P
    both=[]
    pos1,n1,m1=mt.raster(S,mt.P0,mt.N);pos2,n2,m2=mb.raster(S,mb.P0,mb.N)
    # which texel belongs to which garment: nearest covered
    dist1=ndimage.distance_transform_edt(~m1);dist2=ndimage.distance_transform_edt(~m2)
    pick=(dist1<=dist2)[...,None];pos=np.where(pick,pos1,pos2);nr=np.where(pick,n1,n2);isT=pick[...,0]
    main,dark,trim=srgb(tm['main']),srgb(tm['dark']),srgb(tm['trim'])
    y=pos[...,1];x=np.abs(pos[...,0]);col=np.where(isT[...,None],main,dark)
    weave=noise(S,600,3,1)*.05
    ang=np.abs(np.arctan2(pos[...,2]-ax[2],np.abs(pos[...,0])));legx=np.abs(J['calf_l'][0][0]);lang=np.arctan2(np.abs(pos[...,2]-J['thigh_l'][0][2]),np.abs(pos[...,0])-legx*.95);side=np.where(isT,np.cos(ang),np.cos(lang))
    chestY=J['spine_03'][0][1];waist=J['spine_01'][0][1]
    if sex=='male':
        # darker yoke fade toward the hem plus side panels
        f=np.clip((chestY-y)/6,0,1)*isT;col=col*(1-f[...,None]*.45)+dark*f[...,None]*.45
        s=(isT)&(side>.93);col[s]=dark
        st=(~isT)&(side>.95);col[st]=main
        he=(~isT)&(y<hem+.28);col[he]=main;he2=(~isT)&(y>hem+.28)&(y<hem+.42);col[he2]=trim
    else:
        s=isT&(side>.93);col[s]=dark
        st=(~isT)&(side>.955);col[st]=main
        he=(~isT)&(y<hem+.22);col[he]=main
    nb=J['spine_03'][0][1]+(.95 if sex=='male' else 1.2);sz=2.1 if sex=='male' else 1.35
    c2=stamp(col,pos,nr,A['num'],0,nb,sz*1.25,sz,False,trim);c2=stamp(c2,pos,nr,A['num'],0,nb+(.3 if sex=='male' else 0),sz*1.5,sz*1.36,True,trim);col=np.where((isT&(side<.93))[...,None],c2,col)
    shade=(.35+.65*ao);col=col*shade[...,None]*(1+weave[...,None])
    wv=noise(S,800,5,1)*.5
    nd=nmap(wv,.35)/255.*2-1;nn=nm0*2-1;nn[...,:2]=nn[...,:2]*1.15+nd[...,:2]*.6;nn[...,2]=1;nn/=np.linalg.norm(nn,axis=-1,keepdims=True)
    cm=g.mat('uniform',g.image(col,q=90),rough=.78,normal=g.image(nn*.5+.5,q=88),double=True)
    # --- body, minus what the clothes hide
    hide=dv&(V[:,1]>hem+.55)&(WM[:,ARM].sum(1)<.22)&~(V[:,1]>(J['spine_02'][0][1] if sex=='male' else J['clavicle_l'][0][1]-.15))
    bp=[f for gr,f in BF if gr=='body'];bp=[f for f in bp if not all(hide[a] for a,_ in f)]
    Bm=Mesh(V,BVT,bp,WM,bodyN)
    # tuck skin slightly under cloth so it never pokes through
    tuck=(dv&~hide)[Bm.src];Bm.P=Bm.P-Bm.N*(tuck*(.09 if sex=='male' else .17))[:,None]
    S2=2048;sk=tex(f"{MD}skins/{A['skin']}.png",S2)[...,:3]
    bpos,bn,bm=Bm.raster(S2//2,Bm.P,Bm.N);up=lambda a:np.asarray(Image.fromarray(a.astype(np.float32)).resize((S2,S2),Image.BILINEAR))
    lum=sk.mean(-1);mott=noise(S2,40,11,4)*.09+noise(S2,500,12,2)*.05
    sk=np.clip(sk*np.array(A['tan']),0,1)
    # outdoor skin: warmer, flushed joints, freckle/pore variation, sand dust on lower legs and feet
    sk=sk*(1+mott[...,None]*np.array([.7,1,1.2]))
    by=up(bpos[...,1]);dust=np.clip((1.1-by)/1.1,0,1)*(noise(S2,60,21,5)*1.5+.55);dust=np.clip(dust,0,.75)[...,None]
    dust=dust*(by[...,None]<1.4);sk=sk*(1-dust)+srgb('#d9b98c')*dust
    hp=proxy('hair',A['hair'],V)[0];dh=cKDTree(hp).query(bpos.reshape(-1,3),distance_upper_bound=1)[0].reshape(bpos.shape[:2]);dh=up(np.minimum(dh,1))
    cap=np.clip((.2-dh+noise(S2,200,61,3)*.12)/.14,0,1)*np.clip((by-(J['head'][0][1]+.45))/.55,0,1)*np.clip((.45-up(bn[...,2]))/.3,0,1);cap=cap[...,None]*.85;sk=sk*(1-cap)+srgb(A['hc'])*.55*cap
    pores=noise(S2,420,31,2)*.45+ndimage.gaussian_filter(lum-ndimage.gaussian_filter(lum,12),1)*3.5
    small=lambda a:np.asarray(Image.fromarray(a).resize((1024,1024),Image.LANCZOS))
    # roughness: sweat sheen on shoulders/forehead, dry sand on the feet
    rough=np.clip(.47+noise(1024,24,41,4)*.22+np.asarray(Image.fromarray(dust[...,0].astype(np.float32)).resize((1024,1024)))*.45,0.28,.95);mr=np.zeros((1024,1024,3));mr[...,1]=rough
    skin=(g.mat('skin',g.image(sk,q=88),rough=1,mr=g.image(mr,q=80),normal=g.image(small(nmap(pores,.9)),q=85),nscale=.55))
    # Only the front of the head can move its expression; the rest stays rigid.
    Bm.fullT=tri([[a for a,_ in f] for gr,f in BF if gr=='body']);morph(Bm,lambda v:v,V,DX)
    occlusion([Bm,mt,mb],[Bm,mt,mb]);prims+=[g.prim(mt,cm),g.prim(mb,cm)];moves=np.max([np.abs(d).max(1) for d,_ in Bm.morph],0)>1e-4;ft=moves[Bm.T].any(1);rest=subset(Bm,~ft);rest.morph=None;prims.append(g.prim(rest,skin));face.append(g.prim(subset(Bm,ft),skin))
    # --- eyes, brows, lashes
    P,uv,po,wm,_=proxy('eyes','HighPolyEyes',V);et=glob.glob(MD+'proxies/eyes/HighPolyEyes/**/brown_eye*.png',recursive=True)+['/home/claude/mh/makehuman/data/eyes/materials/brown_eye.png']
    e=tex(et[0],512);em=Mesh(P,uv,po,wm);prims.append(g.prim(em,g.mat('eye',g.image((e*255).astype(np.uint8),'PNG'),rough=.08,cut=.5)))
    hc=srgb(A['hc'])
    for kind,n,cut in(('eyebrows',A['brow'],.35),('eyelashes','eyelashes02',.35),('hair',A['hair'],.42)):
        P,uv,po,wm,_=proxy(kind,n,V);m=Mesh(P,uv,po,wm)
        if kind!='hair':morph(m,lambda v:proxy(kind,n,v)[0],V,DX)
        tf=[f for f in glob.glob(f'{MD}proxies/{kind}/{n}/textures/*.png') if 'normal' not in f][0]
        a=tex(tf,1024 if kind=='hair' else 256);l=a[...,:3].mean(-1);w=a[...,3]
        if kind=='hair':
            mean=(l*w).sum()/w.sum();l=np.clip(l/mean,.25,2.2);st=noise(1024,8,51,3)
            c=hc*(.35+.65*l[...,None])*(1+st[...,None]*.25);al=np.clip(w*1.15,0,1)
            out=np.dstack([np.clip(c,0,1),al]);nh=nmap(ndimage.gaussian_filter(l,.7),1.6)
            # keep vertical sheen readable
            prims.append(g.prim(m,g.mat('hair',g.image(out,'PNG'),rough=.52,normal=g.image(nh,q=80),cut=cut,double=True)))
        else:
            out=np.dstack([np.broadcast_to(hc*.55 if kind=='eyebrows' else np.array([.03,.02,.02]),(*w.shape,3)),w]);prims.append(g.prim(m,g.mat(kind,g.image(out,'PNG'),rough=.8,cut=cut,double=True)))
            face.append(prims.pop())
    if A.get('shades'):
        lens,frame=shades(V,WM,EY);prims.append(g.prim(lens,g.mat('lens',None,(.012,.014,.02),rough=.06,double=True)));prims.append(g.prim(frame,g.mat('frame',None,tuple(srgb(A['shades'])**2.2),rough=.35,double=True)))
    P,uv,po,wm,_=proxy('teeth','Teeth_Base',V);m=Mesh(P,uv,po,wm);morph(m,lambda v:proxy('teeth','Teeth_Base',v)[0],V,DX);tt=tex(MD+'proxies/teeth/Teeth_Base/textures/teeth.png',256);face.append(g.prim(m,g.mat('teeth',g.image(tt[...,:3]*.95),rough=.3)))
    g.j['meshes'].append({'primitives':prims});g.j['meshes'].append({'name':'face','primitives':face,'weights':[0]*len(EXPR),'extras':{'targetNames':list(EXPR)}});nodes.append({'name':name,'mesh':0,'skin':0});nodes.append({'name':'face','mesh':1,'skin':0});g.j['scenes'][0]['nodes']=[ids['Root'],len(nodes)-2,len(nodes)-1]
    g.save(f'{OUT}/pro-{name}.glb');print(name,'tris',sum(g.j['accessors'][p['indices']]['count'] for p in prims)//3)
if __name__=='__main__':
    for n in(sys.argv[2:] or ATH):make(n)
