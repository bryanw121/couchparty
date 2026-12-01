"""Eight-second racing short: launch, drift close-up, shell hit, jump and finish.
Uses original runtime meshes. Offline animation, not a gameplay recording.
node scripts/export-menu-karts.mjs; Blender -b -t 8 --python this file [-- --class=50]
"""
import bpy,math,os,json,array,base64,sys,hashlib
from mathutils import Vector,Quaternion
from bpy_extras.object_utils import world_to_camera_view
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
animation_mode='review' if '--grip-review' in sys.argv else next((a.split('=')[1] for a in sys.argv if a.startswith('--class=')),'home')
scene.render.fps=24
def mat(name,color,rough=.5,metal=0):
 m=bpy.data.materials.new(name);m.use_nodes=True;p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=rough;p.inputs['Metallic'].default_value=metal;return m
def cube(name,pos,size,m,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=size;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(m)
 if bevel:mod=o.modifiers.new('Soft edges','BEVEL');mod.width=bevel;mod.segments=2;o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
def empty(name,parent=None,pos=(0,0,0)):
 o=bpy.data.objects.new(name,None);scene.collection.objects.link(o);o.parent=parent;o.location=pos;return o
def decode(s,t):
 a=array.array(t);a.frombytes(base64.b64decode(s));return a
def convert(p):return Vector((p[0],-p[2],p[1]))
def key(o,f,**props):
 for p,v in props.items():setattr(o,p,v);o.keyframe_insert(data_path=p,frame=f)
materials={};racers=[]
for model in json.load(open('dist/menu-karts.json')):
 root=empty(model['name']);body=empty('Suspension',root);pivots={'body':body};rotors={}
 for group,pos in model['pivots'].items():
  pivot=empty(group+' pivot',body if group in ['head','steering'] else root,convert(pos));pivots[group]=pivot
  if group in ['fl','fr','rl','rr']:rotors[group]=empty('Rolling wheel',pivot)
 pivots['steering'].rotation_mode='QUATERNION'
 root['steering_axis']=model['steeringAxis'];root['steering_angles']=model['driverAnimations'][animation_mode]['angles']
 for part in model['meshes']:
  p=decode(part['position'],'f');n=decode(part['normal'],'f');idx=decode(part['index'],'I');group=part['group'];offset=convert(model['pivots'][group]) if group!='body' else Vector((0,0,0))
  mesh=bpy.data.meshes.new('Runtime mesh');mesh.from_pydata([tuple(convert(p[k:k+3])-offset) for k in range(0,len(p),3)],[],[idx[k:k+3] for k in range(0,len(idx),3)]);mesh.update()
  for face in mesh.polygons:face.use_smooth=True
  mesh.normals_split_custom_set_from_vertices([convert(n[k:k+3]) for k in range(0,len(n),3)])
  if part['uv']:
   uv=decode(part['uv'],'f');layer=mesh.uv_layers.new()
   for loop in mesh.loops:layer.data[loop.index].uv=(uv[loop.vertex_index*2],uv[loop.vertex_index*2+1])
  material_key=tuple(part['color'])+(part['roughness'],part['metalness'],part['atlas'])
  if material_key not in materials:
   m=mat('Game paint',part['color'],part['roughness'],part['metalness']);p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Coat Weight'].default_value=.25
   if part['atlas']:
    for channel,socket in [('color','Base Color'),('roughness','Roughness')]:
     image=bpy.data.images.load(os.path.abspath('public/hero-assets/'+part['atlas']+'-'+channel+'.png'),check_existing=True);image.colorspace_settings.name='sRGB' if channel=='color' else 'Non-Color';tex=m.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image;m.node_tree.links.new(tex.outputs['Color'],p.inputs[socket])
   materials[material_key]=m
  ob=bpy.data.objects.new('Articulated '+model['name'],mesh);scene.collection.objects.link(ob);mesh.materials.append(materials[material_key]);ob.parent=rotors.get(group,pivots[group])
 # Match the browser's GLB replacement: the exported fallback driver is hidden,
 # and the current GLB is attached to the suspension/body at its native transform.
 driver=model.get('driverGlb');assert driver,'Refusing an old fallback-only model export'
 assert hashlib.sha256(open(driver['path'],'rb').read()).hexdigest()==driver['sha256'],'Driver GLB changed: export again'
 animation=model.get('driverAnimations',{}).get(animation_mode);assert animation and animation['sourceSha256']==driver['sha256'],'Bake current steering grips before rendering'
 before=set(scene.objects);bpy.ops.import_scene.gltf(filepath=os.path.abspath(animation['path']))
 imported=set(scene.objects)-before;assert any(o.type=='MESH' for o in imported)
 for ob in imported:
  if ob.parent not in imported:ob.parent=body
  if ob.type=='MESH':
   for material in ob.data.materials:
    if material and material.use_nodes:
     bs=material.node_tree.nodes.get('Principled BSDF')
     if bs and not bs.inputs['Roughness'].is_linked:bs.inputs['Roughness'].default_value=min(bs.inputs['Roughness'].default_value,.58)
 print('Imported current driver',model['name'],driver['path'],driver['sha256'],flush=True)
 racers.append((root,body,pivots,rotors))
grass=mat('Meadow',(.12,.4,.075),.9);road=mat('Asphalt',(.055,.09,.14),.8);white=mat('Ivory',(.94,.92,.81),.55);red=mat('Kerb coral',(.75,.06,.055),.55);leaf=mat('Leaf',(.045,.26,.085),.8);bark=mat('Bark',(.19,.075,.035),.8);gold=mat('Sun gold',(.95,.49,.04),.3,.5)
def center(y):return 6*math.sin(y*.06)
def slope(y):return .36*math.cos(y*.06)
def point(y,lane=0):
 d=slope(y);n=math.sqrt(1+d*d);return Vector((center(y)+lane/n,y-lane*d/n,0))
cube('Meadow ground',(0,40,-.21),(200,230,.4),grass)
# Continuous S-bend, sampled densely enough that the kerbs do not visibly facet.
verts=[];faces=[]
for j in range(291):
 y=-25+j*.5
 for lane in [-4,4]:verts.append(tuple(point(y,lane)))
 if j:faces.append((2*j-2,2*j-1,2*j+1,2*j))
mesh=bpy.data.meshes.new('S bend');mesh.from_pydata(verts,[],faces);mesh.update();ob=bpy.data.objects.new('Sweeping S-bend',mesh);scene.collection.objects.link(ob);mesh.materials.append(road)
for j in range(145):
 y=-24+j
 for side in [-1,1]:
  o=cube('Striped kerb',point(y,side*4.12)+Vector((0,0,.025)),(.26,1.03,.06),red if j%2 else white,.015);o.rotation_euler.z=-math.atan(slope(y))
 if j%3==0:
  o=cube('Lane dash',point(y)+Vector((0,0,.009)),(.075,1.1,.016),white);o.rotation_euler.z=-math.atan(slope(y))
for j in range(26):
 y=-7+j*4.5;side=-1 if j%2 else 1;pos=point(y,side*(8+j%3))
 cube('Trunk',pos+Vector((0,0,.65)),(.24,.24,1.3),bark,.04)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=1,location=pos+Vector((0,0,2)));o=bpy.context.object;o.scale=(1.1,1.1,1.45);o.data.materials.append(leaf)
 for face in o.data.polygons:face.use_smooth=True
for j in range(12):
 y=2+j*8;side=1 if j%2 else -1;pos=point(y,side*13)
 stucco=mat('Town pastel',[(.9,.63,.2),(.38,.59,.66),(.72,.37,.42),(.67,.55,.76)][j%4],.75)
 cube('Village house',pos+Vector((0,0,1.5)),(3.3,3.1,3),stucco,.12)
 bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=2.9,depth=1.4,location=pos+Vector((0,0,3.6)),rotation=(0,0,math.pi/4));bpy.context.object.data.materials.append(red)
 for dx in [-.75,.75]:cube('Window',pos+Vector((dx,-1.56,1.6)),(.55,.04,.8),white,.04)
finish_y=95
for lane in [-4.6,4.6]:cube('Finish post',point(finish_y,lane)+Vector((0,0,2.8)),(.24,.24,5.6),white,.06)
o=cube('Finish gantry',point(finish_y)+Vector((0,0,5.4)),(9.5,.3,.85),white,.05);o.rotation_euler.z=-math.atan(slope(finish_y))
for j in range(19):
 for row in range(2):
  if (j+row)%2:
   o=cube('Finish checks',point(finish_y,(j-9)*.48)+Vector((0,.17,5.16+row*.4)),(.48,.02,.4),road);o.rotation_euler.z=-math.atan(slope(finish_y))
# Spark trails are anchored in the world, behind the sliding rear wheels.
sparkmat=mat('Drift sparks',(.2,.7,1),.3);bs=sparkmat.node_tree.nodes.get('Principled BSDF');bs.inputs['Emission Color'].default_value=(.05,.35,1,1);bs.inputs['Emission Strength'].default_value=4
sparks=[]
for j in range(18):
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=1,radius=.06);o=bpy.context.object;o.name='World-space drift spark';o.data.materials.append(sparkmat);sparks.append(o)
# Staged action props: a readable item pickup, a travelling shell and a ramp.
def ball(name,parent,pos,scale,material):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=20,ring_count=10,radius=1);o=bpy.context.object;o.name=name;o.parent=parent;o.location=pos;o.scale=scale;o.data.materials.append(material)
 for face in o.data.polygons:face.use_smooth=True
 return o
green=mat('Shell emerald',(.03,.52,.09),.28);shell=empty('Travelling green shell')
ball('Shell dome',shell,(0,0,.08),(.38,.45,.24),green)
ball('Shell ivory rim',shell,(0,0,-.04),(.42,.49,.09),white)
for j in range(5):
 a=j*math.pi*2/5;seam=cube('Shell panel seam',(.22*math.sin(a),.27*math.cos(a),.23),(.035,.24,.02),white,.008);seam.parent=shell;seam.rotation_euler.z=-a
cyan=mat('Item crystal',(.035,.5,.8),.18,.2);box=cube('Mystery item box',point(23,-2.35)+Vector((0,0,1.15)),(.85,.85,.85),cyan,.12)
for sign in [-1,1]:
 curve=bpy.data.curves.new('Mystery question','FONT');curve.body='?';curve.size=.7;curve.align_x='CENTER';curve.extrude=.012
 ob=bpy.data.objects.new('Question mark',curve);scene.collection.objects.link(ob);ob.parent=box;ob.location=(0,sign*.44,-.25);ob.rotation_euler=(math.pi/2 if sign<0 else -math.pi/2,0,0);curve.materials.append(white)
ramp=cube('Jump ramp',point(65,-2.7)+Vector((0,0,.18)),(2.2,3,.3),gold,.08);ramp.rotation_euler=(.12,0,-math.atan(slope(65)))
firemat=mat('Boost flame',(.95,.2,.01),.35);bs=firemat.node_tree.nodes.get('Principled BSDF');bs.inputs['Emission Color'].default_value=(1,.17,.015,1);bs.inputs['Emission Strength'].default_value=5
flames=[]
for side in [-1,1]:flames.append(ball('Exhaust boost flame',racers[0][0],(side*.4,1.3,.35),(.16,.6,.16),firemat))
smoke=[];smokemat=mat('Tyre smoke',(.7,.76,.83),1);smokemat.node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.24
for j in range(12):smoke.append(ball('Launch tyre puff',None,(0,0,0),(.1,.1,.1),smokemat))
import random
rng=random.Random(42);confetti=[];confetti_mats=[gold,red,mat('Mint confetti',(.12,.8,.54),.4),mat('Violet confetti',(.55,.18,.9),.4),white]
for j in range(64):
 ob=cube('Finish confetti',(0,0,0),(.10,.035,.17),confetti_mats[j%5]);confetti.append((ob,6.7+rng.random()*.65,rng.uniform(-3,3),rng.uniform(-2.5,2.5),rng.uniform(-.7,.7)))
impact=[]
for j in range(8):impact.append(ball('Shell impact star',None,(0,0,0),(.08,.08,.08),gold))
data=bpy.data.cameras.new('Tracking camera');camera=bpy.data.objects.new('Tracking camera',data);scene.collection.objects.link(camera);scene.camera=camera;data.lens=37
scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.24,.5,.78,1);bg.inputs[1].default_value=.6
for pos,power,size in [((-12,20,28),2800,12),((15,65,24),2400,12)]:
 data=bpy.data.lights.new('Soft daylight','AREA');data.energy=power;data.size=size;o=bpy.data.objects.new('Soft daylight',data);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,35,0))-o.location).to_track_quat('-Z','Y').to_euler()
data=bpy.data.lights.new('Sun','SUN');data.energy=2;data.angle=.12;o=bpy.data.objects.new('Sun',data);scene.collection.objects.link(o);o.rotation_euler=(.4,-.5,-.4)
variant=next((a.split('=')[1] for a in sys.argv if a.startswith('--class=')),None)
assert variant in [None,'50','100','150']
frames=96 if variant else 192;fps=24
def travel(t):return 14*(t-.5+.5*math.exp(-2*t))
def smooth(t):t=max(0,min(1,t));return t*t*(3-2*t)
def racer_y(i,t):return [travel(t)+2.8*max(0,t-5),4+.94*travel(t)-1.8*smooth((t-3.75)/.7),12+.91*travel(t)][i]

# Mario overtakes on the left; Luigi and Peach keep a safe following distance
# on the right. Keeping their lanes separate also protects the full spin sweep.
def racer_lane(i,drift=0):return [-2.7+.35*drift,2.35,2.35][i]
def jump(t):return 0 if variant in ['50','100'] else 2.4*math.sin(math.pi*max(0,min(1,(t-5.25)/1.15)))
for frame in range(1,frames+1):
 t=(frame-1)/fps
 if variant:t={'50':.8,'100':1.1,'150':3.0}[variant]+t*{'50':.58,'100':1.,'150':1.25}[variant]
 drift=0 if variant=='50' else math.sin(math.pi*max(0,min(1,(t-1.1)/2.0)))
 for i,(root,body,pivots,rotors) in enumerate(racers):
  y=racer_y(i,t);lane=racer_lane(i,drift);pos=point(y,lane);heading=math.pi-math.atan(slope(y));slide=.46*drift if i==0 else 0
  if i==0:pos.z=jump(t)
  if i==1 and 3.75<t<4.45:pos.z=.28*math.sin(math.pi*(t-3.75)/.7)
  spin=2*math.pi*smooth((t-3.75)/.7) if i==1 else 2*math.pi*smooth((t-5.35)/.85) if i==0 else 0
  key(root,frame,location=pos,rotation_euler=(0,0,heading+slide+spin));key(body,frame,rotation_euler=(-.06*math.exp(-3*t) if i==0 else 0,-.09*drift if i==0 else .08*math.sin(spin),0))
  for group,rotor in rotors.items():
   radius=.34 if group.startswith('f') else .38
   key(rotor,frame,rotation_euler=(-y/radius,0,0))
   if group.startswith('f'):key(pivots[group],frame,rotation_euler=(0,0,-slide*.7-.08*math.sin(y*.06)))
  key(pivots['head'],frame,rotation_euler=(0,.09*drift if i==0 else 0,-slide*.35))
 main=racers[0][0].location.copy()
 for root,_,pivots,_ in racers:
  key(pivots['steering'],frame,rotation_quaternion=Quaternion(convert(root['steering_axis']),root['steering_angles'][frame-1]))
 for j,o in enumerate(sparks):
  age=(t*3+j/len(sparks))%1;past=point(racer_y(0,max(0,t-age*.25)),racer_lane(0,drift)+(-.75 if j%2 else .75));past.z=.15+.3*age
  key(o,frame,location=past,scale=(1.6*drift*(1-age),)*3)
 boost=0 if variant in ['50','100'] else (max(0,1-t/.85) if t<1 else max(0,1-abs(t-5.7)/1.0))
 for j,o in enumerate(flames):key(o,frame,scale=(.17*boost,.85*boost*(1+.13*math.sin(t*45+j)),.17*boost))
 for j,o in enumerate(smoke):
  age=(t*2+j/12)%1;pos=point(max(0,travel(max(0,t-age*.35)))-1,racer_lane(0)+(-.8 if j%2 else .8));pos.z=.2+age*.3
  size=(.16+age*.45)*max(0,1-t/1.2);key(o,frame,location=pos,scale=(size,size,size))
 key(box,frame,rotation_euler=(t*.5,t*.7,t*1.4),scale=((.9,)*3 if t<2.1 else (0,0,0)))
 start=point(racer_y(0,3.2)+.8,racer_lane(0))+Vector((0,0,.4));hit=point(racer_y(1,3.75),racer_lane(1))+Vector((0,0,.4));u=max(0,min(1,(t-3.2)/.55));shellpos=start.lerp(hit,u);shellpos.z+=.4*math.sin(u*math.pi)
 key(shell,frame,location=shellpos,rotation_euler=(0,0,t*25),scale=((1.7,)*3 if 3.2<=t<3.75 else (0,0,0)))
 for j,o in enumerate(impact):
  age=t-3.75;a=j*math.pi/4;pos=hit+Vector((math.cos(a)*age*3,math.sin(a)*age*3,age*2))
  size=.24*max(0,1-age/.45) if 0<=age<.45 else 0;key(o,frame,location=pos,scale=(size,)*3)
 for j,(o,birth,x,y,z) in enumerate(confetti):
  age=t-birth;pos=point(finish_y+x,y)+Vector((x+age*x*.5,age*y*.3,4.5-age*2+z));key(o,frame,location=pos,rotation_euler=(t*7+j,t*5,t*9),scale=((1,)*3 if age>=0 else (0,0,0)))
 group_center=sum((r[0].location for r in racers),Vector((0,0,0)))/3
 if variant=='50':target=main+Vector((0,0,1));cam=main+Vector((4.5,-7,3.4))
 elif t<1.1:target=main+Vector((0,0,1));cam=main+Vector((4.5,-7,2.7))
 elif t<3.2:target=main+Vector((0,0,1));cam=main+Vector((7,-4,3.6))
 elif t<5.1:
  pair=(racers[0][0].location+racers[1][0].location)/2;target=pair+Vector((0,0,1));cam=pair+Vector((6,12,6))
 elif t<6.6:target=main+Vector((0,0,1));cam=main+Vector((6,10,3.8))
 else:target=group_center+Vector((0,0,1));cam=group_center+Vector((10+2*math.sin(t-6.6),16,7))
 key(camera,frame,location=cam,rotation_euler=(target-cam).to_track_quat('-Z','Y').to_euler())
scene.render.engine='CYCLES';scene.cycles.samples=10;scene.cycles.use_denoising=True;scene.render.resolution_x=512;scene.render.resolution_y=288;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.25
scene.render.fps=fps;scene.frame_start=1;scene.frame_end=frames
sys.path.insert(0,os.path.abspath('scripts'))
from driver_grip_validation import validate_grips
validate_grips(racers,frames)
# Validate the actual interpolated poses at quarter-frame intervals. Every mesh
# bounding-box corner contributes to a planar swept circle around its kart root;
# it stays conservative even during Luigi's spin or Mario's aerial rotation.
# Ignoring vertical separation prevents an airborne kart clipping a driver's head.
kart_meshes=[]
for root,_,_,_ in racers:
 kart_meshes.append([o for o in root.children_recursive if o.type=='MESH'])
minimum_clearance=float('inf')
for sample in range((frames-1)*4+1):
 scene.frame_set(1+sample//4,subframe=(sample%4)/4);bpy.context.view_layer.update()
 centers=[r[0].matrix_world.translation.copy() for r in racers];radii=[]
 for center,meshes in zip(centers,kart_meshes):
  radius=0
  for ob in meshes:
   for corner in ob.bound_box:
    p=ob.matrix_world@Vector(corner);radius=max(radius,math.hypot(p.x-center.x,p.y-center.y))
  radii.append(radius)
 for i in range(len(racers)):
  for j in range(i+1,len(racers)):
   clearance=math.hypot(centers[i].x-centers[j].x,centers[i].y-centers[j].y)-radii[i]-radii[j]
   minimum_clearance=min(minimum_clearance,clearance)
   assert clearance>.18,('Kart paths overlap',variant,1+sample/4,racers[i][0].name,racers[j][0].name,clearance)
print('PASS swept kart separation: class',variant or 'home','quarter-frame poses',sample+1,'minimum clearance',round(minimum_clearance,3),flush=True)
# Fit the complete athletes/karts at multiple points, rather than cropping a
# leading driver out of the foreground as the camera follows the pass.
for attempt in range(8):
 fits=True
 for sample in ([1,16,32,48,64,80,96] if variant else [1,24,40,66,84,108,132,150,166,180,192]):
  scene.frame_set(sample);bpy.context.view_layer.update()
  t=(sample-1)/fps
  if variant:t={'50':.8,'100':1.1,'150':3.0}[variant]+t*{'50':.58,'100':1.,'150':1.25}[variant]
  subjects=racers if t>=6.6 else racers[:2] if 3.2<=t<5.1 else [racers[0]]
  for root,_,_,_ in subjects:
   for x in [-1.2,1.2]:
    for y in [-1.65,1.65]:
     for z in [0,2.75]:
      p=world_to_camera_view(scene,camera,root.matrix_world@Vector((x,y,z)))
      if not(.05<p.x<.95 and .06<p.y<.94):fits=False
 if fits:break
 camera.data.lens*=.9
assert fits,'All three karts must fit the rendered camera'
print('Framing verified across action points; class',variant or 'home','lens',camera.data.lens,flush=True)
os.makedirs('dist/racing-menu-review',exist_ok=True)
if '--check-only' in sys.argv:
 print('Checked paths and camera without rendering',flush=True)
elif '--still' in sys.argv:
 for frame in ([16,48,80] if variant else [84,100] if '--items' in sys.argv else [16,52,92,142,182]):
  scene.frame_set(frame);scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/racing-menu-review/'+(variant+'-' if variant else '')+str(frame)+'.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.image_settings.file_format='FFMPEG';scene.render.ffmpeg.format='MPEG4';scene.render.ffmpeg.codec='H264';scene.render.ffmpeg.constant_rate_factor='MEDIUM';scene.render.ffmpeg.ffmpeg_preset='GOOD';scene.render.filepath=os.path.abspath('public/menu-previews/kart'+('-'+variant if variant else '')+'.mp4');bpy.ops.render.render(animation=True)
print('Rendered class',variant or 'home','frames',frames,flush=True)
