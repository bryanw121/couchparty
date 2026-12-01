"""Full racing shot: 60m of travel, steering, rotating wheels, drift and two passes.
Uses original runtime meshes. Offline animation, not a gameplay recording.
node scripts/export-menu-karts.mjs; Blender -b -t 8 --python this file [-- --still]
"""
import bpy,math,os,json,array,base64,sys
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene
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
  pivot=empty(group+' pivot',body if group=='head' else root,convert(pos));pivots[group]=pivot
  if group!='head':rotors[group]=empty('Rolling wheel',pivot)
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
finish_y=52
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
data=bpy.data.cameras.new('Tracking camera');camera=bpy.data.objects.new('Tracking camera',data);scene.collection.objects.link(camera);scene.camera=camera;data.lens=37
scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.24,.5,.78,1);bg.inputs[1].default_value=.6
for pos,power,size in [((-12,20,28),2800,12),((15,65,24),2400,12)]:
 data=bpy.data.lights.new('Soft daylight','AREA');data.energy=power;data.size=size;o=bpy.data.objects.new('Soft daylight',data);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,35,0))-o.location).to_track_quat('-Z','Y').to_euler()
data=bpy.data.lights.new('Sun','SUN');data.energy=2;data.angle=.12;o=bpy.data.objects.new('Sun',data);scene.collection.objects.link(o);o.rotation_euler=(.4,-.5,-.4)
frames=120;fps=24
for frame in range(1,frames+1):
 t=(frame-1)/fps;drift=math.sin(math.pi*max(0,min(1,(t-1.25)/2.0)))
 for i,(root,body,pivots,rotors) in enumerate(racers):
  y=[12*t,4+10*t,9+9.7*t][i];lane=[-1.1+.65*drift,1.1,-.5][i];pos=point(y,lane);heading=math.pi-math.atan(slope(y));slide=.32*drift if i==0 else 0
  key(root,frame,location=pos,rotation_euler=(0,0,heading+slide));key(body,frame,rotation_euler=(.01,-.065*drift if i==0 else 0,0))
  for group,rotor in rotors.items():
   radius=.34 if group.startswith('f') else .38
   key(rotor,frame,rotation_euler=(-y/radius,0,0))
   if group.startswith('f'):key(pivots[group],frame,rotation_euler=(0,0,-slide*.7-.08*math.sin(y*.06)))
  key(pivots['head'],frame,rotation_euler=(0,.09*drift if i==0 else 0,-slide*.35))
 main=point(12*t,-1.1+.65*drift)
 for j,o in enumerate(sparks):
  age=(t*3+j/len(sparks))%1;past=point(12*t-age*3,-1.1+.65*drift+(-.75 if j%2 else .75));past.z=.15+.3*age
  key(o,frame,location=past,scale=(drift*(1-age),)*3)
 group_center=sum((r[0].location for r in racers),Vector((0,0,0)))/3
 target=group_center+Vector((0,0,1));cam=group_center+Vector((8+math.sin(t*.6),16,8));key(camera,frame,location=cam,rotation_euler=(target-cam).to_track_quat('-Z','Y').to_euler())
scene.render.engine='CYCLES';scene.cycles.samples=10;scene.cycles.use_denoising=True;scene.render.resolution_x=512;scene.render.resolution_y=288;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.25
scene.render.fps=fps;scene.frame_start=1;scene.frame_end=frames
# Fit the complete athletes/karts at multiple points, rather than cropping a
# leading driver out of the foreground as the camera follows the pass.
for attempt in range(8):
 fits=True
 for sample in [1,30,60,90,120]:
  scene.frame_set(sample);bpy.context.view_layer.update()
  for root,_,_,_ in racers:
   for ob in root.children_recursive:
    if ob.type!='MESH':continue
    for corner in ob.bound_box:
     p=world_to_camera_view(scene,camera,ob.matrix_world@Vector(corner))
     if not(.06<p.x<.94 and .08<p.y<.92):fits=False
 if fits:break
 camera.data.lens*=.9
assert fits,'All three karts must fit the rendered camera'
print('Framing verified at five action points; lens',camera.data.lens,flush=True)
os.makedirs('dist/racing-menu-review',exist_ok=True)
if '--still' in sys.argv:
 for frame in [1,48,96,120]:
  scene.frame_set(frame);scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/racing-menu-review/'+str(frame)+'.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.image_settings.file_format='FFMPEG';scene.render.ffmpeg.format='MPEG4';scene.render.ffmpeg.codec='H264';scene.render.ffmpeg.constant_rate_factor='MEDIUM';scene.render.ffmpeg.ffmpeg_preset='GOOD';scene.render.filepath=os.path.abspath('public/menu-previews/kart.mp4');bpy.ops.render.render(animation=True)
print('Rendered complete racing action: 60m course travel, wheel roll, countersteer, drift trail, overtaking and tracking camera',flush=True)
