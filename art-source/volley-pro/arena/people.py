# Rigged MakeHuman spectators (spec*.glb) posed with plain numpy skinning, looped motion.
import json,struct,io,numpy as np
from PIL import Image
CT={5121:np.uint8,5123:np.uint16,5126:np.float32};NC={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}
def rot(axis,a):
    x,y,z=np.array(axis,float)/np.linalg.norm(axis);c,s=np.cos(a),np.sin(a);C=1-c
    return np.array([[x*x*C+c,x*y*C-z*s,x*z*C+y*s],[y*x*C+z*s,y*y*C+c,y*z*C-x*s],[z*x*C-y*s,z*y*C+x*s,z*z*C+c]])
def euler(x=0,y=0,z=0):return rot((0,1,0),y)@rot((1,0,0),x)@rot((0,0,1),z)
def aim(a,b):
    a=a/np.linalg.norm(a);b=np.array(b,float);b/=np.linalg.norm(b);v=np.cross(a,b);n=np.linalg.norm(v)
    return np.eye(3) if n<1e-6 else rot(v,np.arctan2(n,a@b))
class Person:
    def __init__(s,path):
        d=open(path,'rb').read();jl=struct.unpack('<I',d[12:16])[0];s.j=j=json.loads(d[20:20+jl]);b=d[28+jl:]
        def acc(i):
            a=j['accessors'][i];v=j['bufferViews'][a['bufferView']];n=NC[a['type']];t=CT[a['componentType']]
            r=np.frombuffer(b,t,a['count']*n,v['byteOffset']).reshape(-1,n);return r.astype(np.float32)/255 if a.get('normalized') else r
        s.names=[j['nodes'][i]['name'] for i in j['skins'][0]['joints']];par={c:i for i,n in enumerate(j['nodes']) for c in n.get('children',[])}
        idx={n:k for k,n in enumerate(j['skins'][0]['joints'])};s.parent=[idx.get(par.get(n),-1) for n in j['skins'][0]['joints']]
        s.J=np.zeros((len(s.names),3))
        for k,n in enumerate(j['skins'][0]['joints']):s.J[k]=np.array(j['nodes'][n]['translation'])+(s.J[s.parent[k]] if s.parent[k]>=0 else 0)
        s.I={n:i for i,n in enumerate(s.names)};s.prims=[]
        for p in j['meshes'][0]['primitives']:
            A=p['attributes'];m=j['materials'][p['material']];ti=m['pbrMetallicRoughness']['baseColorTexture']['index'];t=j['textures'][ti];im=j['images'][t['extensions']['EXT_texture_webp']['source']];v=j['bufferViews'][im['bufferView']]
            s.prims.append(dict(P=acc(A['POSITION']),uv=acc(A['TEXCOORD_0']),J=acc(A['JOINTS_0']).astype(int),W=acc(A['WEIGHTS_0']),T=acc(p['indices']).reshape(-1,3).astype(np.int32),name=m['name'],cut=m.get('alphaCutoff'),img=Image.open(io.BytesIO(b[v['byteOffset']:v['byteOffset']+v['byteLength']])).convert('RGBA')))
        s.top=max(p['P'][:,1].max() for p in s.prims)
    def dirv(s,a,b):return s.J[s.I[b]]-s.J[s.I[a]]
    def pose(s,q):
        """q: {'pelvis':offset, 'R':{bone:global rotation}}; returns vertex arrays per primitive"""
        R=[None]*len(s.names);P=np.zeros_like(s.J)
        for k,n in enumerate(s.names):
            p=s.parent[k];R[k]=q['R'].get(n,R[p] if p>=0 else np.eye(3))
            if q.get('add') and n in q['add']:R[k]=R[k]@q['add'][n]
            P[k]=s.J[k] if p<0 else P[p]+R[p]@(s.J[k]-s.J[p])
            if n=='pelvis':P[k]=P[k]+q['pelvis']
        R=np.array(R);s.head=(R[s.I['head']],P[s.I['head']]);out=[]
        for m in s.prims:
            v=np.zeros_like(m['P'],dtype=np.float64)
            for c in range(4):
                j=m['J'][:,c];v+=m['W'][:,c:c+1]*(np.einsum('nij,nj->ni',R[j],m['P']-s.J[j])+P[j])
            out.append(v)
        return out,P
S=np.sin;TAU=2*np.pi
def limbs(s,R,ul,ll,ur,lr,hl=None,hr=None):
    for sd,u,l,h in(('l',ul,ll,hl),('r',ur,lr,hr)):
        R['upperarm_'+sd]=aim(s.dirv('upperarm_'+sd,'lowerarm_'+sd),u);R['lowerarm_'+sd]=aim(s.dirv('lowerarm_'+sd,'hand_'+sd),l)
        if h is not None:R['hand_'+sd]=aim(s.dirv('hand_'+sd,'middle_01_'+sd),h)
SIT=.45
def sit(s,kind,t,r):
    """seated idle loop. t in 0..1, r: 6 random numbers. +z is towards the court, x left of the person"""
    w=lambda k,p=0:S(TAU*(k*t+p));lean=[.10,.48,.05,-.04,.12,.2][kind]+.02*w(1,r[0]);yaw=(r[1]-.5)*.3+.06*w(1,r[2])
    R={'spine_01':euler(lean*.6,yaw*.4),'spine_02':euler(lean*.8,yaw*.6),'spine_03':euler(lean,yaw)}
    hy=(r[3]-.5)*.5+.16*w(1,r[4])+(.8*(1 if r[5]>.5 else -1) if kind==3 else 0);R['neck_01']=euler(lean*.4,yaw+hy*.5);R['head']=euler(.04+.05*w(1,r[5]),yaw+hy,.05*w(1,r[1]))
    spread=.14+.16*r[2]
    for sd,x in(('l',1),('r',-1)):
        R['thigh_'+sd]=aim(s.dirv('thigh_'+sd,'calf_'+sd),(x*spread,-.12,1));R['calf_'+sd]=aim(s.dirv('calf_'+sd,'foot_'+sd),(x*.05*(r[4]-.3),-1,-.12+.35*(r[0]-.3)*x));R['foot_'+sd]=np.eye(3)
    if kind==0:limbs(s,R,(.22,-1,.18),(-.05,-.35,1),(-.22,-1,.18),(.05,-.35,1),(0,-.35,1),(0,-.35,1))
    elif kind==1:limbs(s,R,(.12,-.8,.62),(-.42,-.15,.8),(-.12,-.8,.62),(.42,-.15,.8))
    elif kind==2:                                       # clapping
        c=.5+.5*w(6,r[0]);limbs(s,R,(.35,-1,.35),(-.62+.28*c,.35,.8),(-.35,-1,.35),(.62-.28*c,.35,.8),(-.3,.7,.7),(.3,.7,.7))
    elif kind==3:limbs(s,R,(.3,-1,.1),(-.7,-.2,.75),(-.35,-.9,.3),(.1+.12*w(2),.35+.1*w(1),1))
    elif kind==4:limbs(s,R,(.3,-.5,.85),(-.38,.75,.5),(-.3,-.5,.85),(.38,.75,.5),(-.1,1,.1),(.1,1,.1)) # filming on a phone
    else:limbs(s,R,(.3,-1,.25),(-.75,.05,.6),(-.3,-1,.25),(.75,-.1,.55))
    return dict(pelvis=np.array([.015*w(1,r[3]),SIT+.09-s.J[s.I['pelvis']][1],0]),R=R)
def cheer(s,kind,t,r):
    w=lambda k,p=0:S(TAU*(k*t+p));hop=abs(w(3,r[0]*.5))*(.17 if kind in(0,3,4) else .04);lean=.03+.05*w(2,r[1]);yaw=(r[1]-.5)*.35
    R={'spine_01':euler(lean*.5,yaw*.4,.03*w(2,r[2])),'spine_02':euler(lean*.7,yaw*.7,.05*w(2,r[2])),'spine_03':euler(lean-.08,yaw,.07*w(2,r[2])),'head':euler(-.14+.06*w(4,r[3]),yaw+.12*w(2,r[4]))}
    bend=.35*(1-hop/.17) if kind in(0,3,4) else .06+.05*w(2)
    for sd,x in(('l',1),('r',-1)):
        R['thigh_'+sd]=aim(s.dirv('thigh_'+sd,'calf_'+sd),(x*(.08+.08*r[2]),-1,bend*.7));R['calf_'+sd]=aim(s.dirv('calf_'+sd,'foot_'+sd),(x*.03,-1,-bend*.8));R['foot_'+sd]=euler(.5*hop/.17*.8)
    a=.12*w(4,r[4]);b=.12*w(4,r[5])
    if kind==0:limbs(s,R,(.45+a,1,.15),(.12+a*2,1,.12),(-.45+b,1,.15),(-.12+b*2,1,.12),(.1,1,.1),(-.1,1,.1))
    elif kind==1:                                        # clap overhead / chest
        c=.5+.5*w(8,r[0]);limbs(s,R,(.45,.75,.6),(-.5+.3*c,1,.25),(-.45,.75,.6),(.5-.3*c,1,.25),(-.2,1,.2),(.2,1,.2))
    elif kind==2:
        c=.5+.5*w(8,r[0]);limbs(s,R,(.35,-.8,.5),(-.6+.3*c,.45,.8),(-.35,-.8,.5),(.6-.3*c,.45,.8),(-.2,.7,.6),(.2,.7,.6))
    elif kind==3:limbs(s,R,(.35,-.7,.45),(-.3,.7,.6),(-.35+b,.9,.35),(-.05+b*2,1,.05))
    else:limbs(s,R,(.8,.55+a,.2),(.3,1,.1+a),(-.8,.55+b,.2),(-.3,1,.1+b))

    q=dict(pelvis=np.zeros(3),R=R)
    leg=s.dirv('thigh_l','calf_l');L1=np.linalg.norm(leg);L2=np.linalg.norm(s.dirv('calf_l','foot_l'));drop=(L1+L2)-(L1/np.sqrt(1+(bend*.7)**2)+L2/np.sqrt(1+(bend*.8)**2))
    q['pelvis']=np.array([.03*w(2,r[2]),hop-drop,.02]);return q
def stand(s,kind,t=0,r=(.5,)*6):
    R={'head':euler(.12,.15)}
    if kind=='ref':limbs(s,R,(.22,-1,.15),(-.1,-.7,.7),(-.22,-1,.05),(-.05,-1,.2))
    elif kind=='behind':limbs(s,R,(.25,-1,-.3),(-.6,-.5,-.5),(-.25,-1,-.3),(.6,-.5,-.5))
    elif kind=='camera':R['spine_03']=euler(.18,0);limbs(s,R,(.35,-.7,.7),(-.35,.25,.9),(-.35,-.7,.7),(.35,.25,.9))
    else:limbs(s,R,(.2,-1,.05),(.02,-1,.25),(-.2,-1,.05),(-.02,-1,.25))
    for sd,x in(('l',1),('r',-1)):R['thigh_'+sd]=aim(s.dirv('thigh_'+sd,'calf_'+sd),(x*.12,-1,.02))
    return dict(pelvis=np.array([0,-.004,0]),R=R)
