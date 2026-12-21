# CMU mocap (BVH) -> compact clips for the athlete skeleton (identity rest rotations).
import numpy as np,json,struct,sys
from scipy.spatial.transform import Rotation as R
MAP={'pelvis':'Hips','spine_01':'LowerBack','spine_02':'Spine','spine_03':'Spine1','neck_01':'Neck','head':'Head'}
for s,S in(('l','Left'),('r','Right')):MAP.update({f'clavicle_{s}':S+'Shoulder',f'upperarm_{s}':S+'Arm',f'lowerarm_{s}':S+'ForeArm',f'hand_{s}':S+'Hand',f'thigh_{s}':S+'UpLeg',f'calf_{s}':S+'Leg',f'foot_{s}':S+'Foot',f'ball_{s}':S+'ToeBase'})
NAMES=list(MAP)
def bvh(p):
    L=open(p).read().split('MOTION');J=[];st=[];cur=None
    for l in L[0].splitlines():
        a=l.split()
        if not a:continue
        if a[0] in('ROOT','JOINT'):J.append(dict(n=a[1],p=st[-1] if st else -1,end=None));cur=len(J)-1
        elif a[0]=='End':cur='e'
        elif a[0]=='{':st.append(cur)
        elif a[0]=='}':st.pop()
        elif a[0]=='OFFSET':
            if st[-1]=='e':J[st[-2]]['end']=np.array(a[1:],float)
            else:J[st[-1]]['o']=np.array(a[1:],float)
        elif a[0]=='CHANNELS':J[st[-1]]['c']=int(a[1])
    M=np.array([l.split() for l in L[1].splitlines() if l.strip() and l.strip()[0] in '-.0123456789'],float)
    W={};Pp={};k=0
    for i,j in enumerate(J):
        if j['c']==6:pos=M[:,k:k+3];k+=3
        rot=R.from_euler('ZYX',M[:,k:k+3],degrees=True);k+=3
        if j['p']<0:W[i]=rot;Pp[i]=pos
        else:W[i]=W[j['p']]*rot;Pp[i]=Pp[j['p']]+W[j['p']].apply(j['o'])
    ch={i:[c for c,j in enumerate(J) if j['p']==i] for i in range(len(J))}
    return {j['n']:(W[i],Pp[i],Pp[ch[i][0]] if ch[i] else Pp[i]+W[i].apply(j['end'])) for i,j in enumerate(J)}
g=open('ath/pro-dev.glb','rb').read();n=struct.unpack('<I',g[12:16])[0];G=json.loads(g[20:20+n]);T={};H={}
def walk(i,o):
    nd=G['nodes'][i];o=o+np.array(nd['translation']);H[nd['name']]=o
    for c in nd.get('children',[]):walk(c,o)
walk(G['scenes'][0]['nodes'][0],np.zeros(3));T={k:np.array(v) for k,v in G['nodes'][G['scenes'][0]['nodes'][0]]['extras']['tails'].items()}
PAR={}
for nd in G['nodes']:
    for c in nd.get('children',[]):PAR[G['nodes'][c]['name']]=nd['name']
def align(a,b):
    a=a/np.linalg.norm(a);b=b/np.linalg.norm(b);v=np.cross(a,b);c=a@b
    return R.from_rotvec(v/max(np.linalg.norm(v),1e-9)*np.arctan2(np.linalg.norm(v),c))
def clip(f,a=1,b=None,step=4):
    B=bvh(f'bvh_{f}.bvh');idx=np.arange(a,b or len(B['Hips'][1]),step);W={};out=[]
    for n in NAMES:
        r,p,e=B[MAP[n]];d=r[idx]*r[0].inv()
        k=n.split('_')[0]
        if k in('upperarm','lowerarm','thigh','calf'):C=align(T[n]-H[n],(e-p)[0]);d=d*C
        elif k=='hand':d=d*C
        W[n]=d
    hip=B['Hips'][1];foot=min(B['LeftToeBase'][1][0,1],B['RightToeBase'][1][0,1]);leg=hip[0,1]-foot;sc=H['pelvis'][1]/leg
    root=(hip[idx]-[0,foot,0])*sc
    return W,root,idx
def yawfix(W,root):
    """rotate so travel (or facing) is +Z, drop travel"""
    f=W['pelvis'].apply([0,0,1]).mean(0);return R.from_rotvec([0,-np.arctan2(f[0],f[2]),0])
def pack(W,root,fps,loop=0,keepxz=False,yaw=None):
    n=len(root);y=yaw or yawfix(W,root);W={k:y*v for k,v in W.items()};root=y.apply(root)
    Q={}
    for k in NAMES:
        p=PAR[k];q=(W[p].inv()*W[k] if p in W else W[k]).as_quat()
        for i in range(1,n):
            if q[i]@q[i-1]<0:q[i]*=-1
        Q[k]=q
    ry=root[:,1]
    if loop: # crossfade the last `loop` frames into the frames before the start
        m=n-loop
        for k in NAMES:
            q=Q[k]
            for i in range(loop):
                w=(i+1)/(loop+1);a=q[m+i].copy();b=q[i]
                if a@b<0:a=-a
                c=a*(1-w)+b*w;q[i]=c/np.linalg.norm(c)
            Q[k]=q[:m]
        for i in range(loop):w=(i+1)/(loop+1);ry[i]=ry[m+i]*(1-w)+ry[i]*w
        ry=ry[:m];n=m
    return dict(fps=fps,n=n,y=np.round(ry,4).tolist(),q=np.round(np.concatenate([Q[k] for k in NAMES],1),4).ravel().tolist())
def speed(root,fps):return np.linalg.norm(np.diff(root[:,[0,2]],axis=0),axis=1)*fps
if __name__=='__main__':
    for f in sys.argv[1:]:
        W,root,idx=clip(f);sp=speed(root,30);fw=W['pelvis'].apply([0,0,1])
        print(f,'n',len(idx),'speed',np.round(sp[::max(1,len(sp)//14)],1),'\n  y',np.round(root[::max(1,len(sp)//20),1],2),'\n  lfoot-rfoot z',np.round((W['thigh_l'].apply([0,-1,0])-W['thigh_r'].apply([0,-1,0]))[::max(1,len(sp)//20)]@[0,0,1],1))
