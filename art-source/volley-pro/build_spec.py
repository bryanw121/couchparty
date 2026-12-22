# Spectators for the crowd sheet: whole MakeHuman outfits, recoloured.
from build_ath import *
import colorsys
rng=np.random.default_rng(7)
ETH={'caucasian':['young_caucasian_%s/textures/young_lightskinned_%s_diffuse','middleage_caucasian_%s/textures/middleage_lightskinned_%s_diffuse','young_caucasian_%s/textures/young_lightskinned_%s_diffuse2'],'african':['young_african_%s/textures/young_darkskinned_%s_diffuse','middleage_african_%s/textures/middleage_darkskinned_%s_diffuse'],'asian':['young_asian_%s/textures/young_lightskinned_%s_diffuse3','middleage_asian_%s/textures/middleage_lightskinned_%s_diffuse2']}
CL={'male':['male_casualsuit01','male_casualsuit02','male_casualsuit04','male_casualsuit06'],'female':['female_casualsuit01','female_casualsuit02','female_sportsuit01']}
HR={'male':['short01','short02','short04','afro01'],'female':['ponytail01','bob01','bob02','long01','Braid01','short03']}
SHIRT=['#f4f1ea','#e2483a','#f2b134','#2f7fc1','#1fa08d','#22303c','#e98aa5','#8fbf5a','#f07c2e','#ffffff','#5b4a8a','#c9d6df','#d9c08c','#f4f1ea']
def spec(i):
    sex=['male','female'][i%2];e=['caucasian','african','asian','caucasian'][int(rng.integers(4))];A=dict(t=body(sex,float(rng.random()*.4),float(rng.random()*.9-.3),{e:1.}))
    V=shape(A);lo=V[:NB,1].min();V=(V-[0,lo,0])*(10*(1.78 if sex=='male' else 1.66)*(.96+.08*rng.random())/(V[:NB,1].max()-lo));J=bones(V);g=Glb();nodes=g.j['nodes'];ids={}
    for n in order:
        p=RIG[n]['parent'];ids[n]=len(nodes);nodes.append({'name':n,'translation':(J[n][0]*SC-(J[p][0]*SC if p else 0)).tolist()})
        if p:nodes[ids[p]].setdefault('children',[]).append(ids[n])
    ibm=np.tile(np.eye(4,dtype=np.float32),(len(order),1,1))
    for k,n in enumerate(order):ibm[k,3,:3]=-(J[n][0]*SC)
    g.j['skins'].append({'joints':[ids[n] for n in order],'inverseBindMatrices':g.acc(ibm,'MAT4',5126)});prims=[]
    c=CL[sex][int(rng.integers(len(CL[sex])))];P,uv,po,wm,dv=proxy('clothes',c,V);S=512;d=tex(f'{MD}proxies/clothes/{c}/textures/{c}_diffuse.png',S);co=components(len(P),po);m=Mesh(P,uv,po,wm)
    # recolour the shirt (upper body) only, keep the denim
    pos,_=m.raster(S,m.P);y=pos[...,1];l=d[...,:3].mean(-1);sh=srgb(SHIRT[i%len(SHIRT)]);top=y>J['pelvis'][0][1]+.2
    ll=np.clip(.72+(l-np.median(l[top]))*.8,.3,1.05);col=np.where(top[...,None],sh*ll[...,None],d[...,:3]*1.15)
    if c in('male_casualsuit01','male_casualsuit04','female_casualsuit01','female_casualsuit02') and i%3==0:col=np.where((top&((pos[...,1]*1.6%1)<.5))[...,None],col*.0+srgb('#f7f4ec')*ll[...,None],col)
    prims.append(g.prim(m,g.mat('cloth',g.image(col),rough=.85,double=True)))
    bp=[f for gr,f in BF if gr=='body'];bp=[f for f in bp if not all(dv[a] for a,_ in f)];B=Mesh(V,BVT,bp,WM);B.P=B.P-B.N*(dv[B.src]*.05)[:,None]
    sk=tex(f"{MD}skins/{ETH[e][int(rng.integers(len(ETH[e])))]%(sex,sex)}.png",512)[...,:3]*np.array([.93,.83,.75] if e!='african' else [1.15,1.08,1.02]);prims.append(g.prim(B,g.mat('skin',g.image(sk),rough=.55)))
    n=HR[sex][int(rng.integers(len(HR[sex])))];P,uv,po,wm,_=proxy('hair',n,V);tf=[f for f in glob.glob(f'{MD}proxies/hair/{n}/textures/*.png') if 'normal' not in f][0];a=tex(tf,512);l=a[...,:3].mean(-1);l=np.clip(l/((l*a[...,3]).sum()/a[...,3].sum()),.3,2)
    hc=srgb(['#1a120e','#3a2417','#6b4526','#b08a52','#15100d','#8a8078'][int(rng.integers(6)) if e=='caucasian' else int(rng.integers(2))]);prims.append(g.prim(Mesh(P,uv,po,wm),g.mat('hair',g.image(np.dstack([np.clip(hc*l[...,None],0,1),a[...,3]]),'PNG'),rough=.6,cut=.4,double=True)))
    if i%3==1: # sunglasses band, simple dark lenses on the eye mesh
        pass
    P,uv,po,wm,_=proxy('eyes','HighPolyEyes',V);prims.append(g.prim(Mesh(P,uv,po,wm),g.mat('eye',g.image((tex(MD+'proxies/eyes/HighPolyEyes/textures/brown_eye.png',128)*255).astype(np.uint8),'PNG'),rough=.2,cut=.5)))
    g.j['meshes'].append({'primitives':prims});nodes.append({'name':'spec','mesh':0,'skin':0});g.j['scenes'][0]['nodes']=[ids['Root'],len(nodes)-1];g.save(f'spec/spec{i}.glb')
os.makedirs('spec',exist_ok=True)
for i in range(32):
    s=rng.bit_generator.state
    if i%4==int(sys.argv[2]):rng=np.random.default_rng(100+i);spec(i)
