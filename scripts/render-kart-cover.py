"""Lobby cover using actual game meshes. Offline artwork, not a gameplay capture.
Run export-menu-karts.mjs, then Blender --background --python this file.
"""
import bpy, json, array, base64, math, os, hashlib
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
materials={}
def mat(name,color,rough=.6):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 p=m.node_tree.nodes.get('Principled BSDF');p.inputs['Base Color'].default_value=(*color,1);p.inputs['Roughness'].default_value=rough
 return m
def decode(s,t):
 a=array.array(t);a.frombytes(base64.b64decode(s));return a
models=json.load(open('dist/menu-karts.json'))
locations={'Mario':(0,-1,0),'Luigi':(-2.0,2.3,0),'Peach':(2.1,4.2,0)}
for model in models:
 for part in model['meshes']:
  p=decode(part['position'],'f');n=decode(part['normal'],'f');idx=decode(part['index'],'I');offset=Vector(locations[model['name']])
  vertices=[tuple(Vector((p[k],-p[k+2],p[k+1]))+offset) for k in range(0,len(p),3)]
  mesh=bpy.data.meshes.new(model['name']);mesh.from_pydata(vertices,[],[idx[k:k+3] for k in range(0,len(idx),3)]);mesh.update()
  for face in mesh.polygons:face.use_smooth=True
  mesh.normals_split_custom_set_from_vertices([(n[k],-n[k+2],n[k+1]) for k in range(0,len(n),3)])
  if part.get('uv'):
   uv=decode(part['uv'],'f');layer=mesh.uv_layers.new(name='UVMap')
   for loop in mesh.loops:layer.data[loop.index].uv=(uv[loop.vertex_index*2],uv[loop.vertex_index*2+1])
  key=tuple(part['color'])+(part['roughness'],part['metalness'],part.get('atlas'))
  if key not in materials:
   m=mat('Game surface',part['color'],part['roughness']);bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Metallic'].default_value=part['metalness'];bs.inputs['Coat Weight'].default_value=.25
   if part.get('atlas'):
    for channel,socket in [('color','Base Color'),('roughness','Roughness')]:
     img=bpy.data.images.load(os.path.abspath('public/hero-assets/'+part['atlas']+'-'+channel+'.png'),check_existing=True);img.colorspace_settings.name='sRGB' if channel=='color' else 'Non-Color';tex=m.node_tree.nodes.new('ShaderNodeTexImage');tex.image=img;m.node_tree.links.new(tex.outputs['Color'],bs.inputs[socket])
   materials[key]=m
  o=bpy.data.objects.new(model['name'],mesh);bpy.context.collection.objects.link(o);mesh.materials.append(materials[key])
 driver=model.get('driverGlb');assert driver,'Refusing fallback-only cover export'
 assert hashlib.sha256(open(driver['path'],'rb').read()).hexdigest()==driver['sha256'],'Driver changed: export again'
 animation=model.get('driverAnimations',{}).get('review');assert animation and animation['sourceSha256']==driver['sha256'],'Bake current grip poses first'
 before=set(bpy.context.scene.objects);bpy.ops.import_scene.gltf(filepath=os.path.abspath(animation['path']))
 imported=set(bpy.context.scene.objects)-before
 for o in imported:
  if o.parent not in imported:o.location+=Vector(locations[model['name']])
grass=mat('Fresh meadow',(.18,.49,.12));road=mat('Blue asphalt',(.105,.16,.22));cream=mat('Ivory',(.95,.92,.77));red=mat('Coral kerbs',(.8,.12,.12));leaf=mat('Leaves',(.07,.34,.16));bark=mat('Bark',(.26,.13,.08));gold=mat('Gold',(.95,.52,.08),.3)
bpy.context.scene.frame_set(1)
def cube(name,loc,scale,material,bevel=0):
 bpy.ops.mesh.primitive_cube_add(size=1,location=loc);o=bpy.context.object;o.name=name;o.scale=scale;bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(material)
 if bevel:mod=o.modifiers.new('Soft edges','BEVEL');mod.width=bevel;mod.segments=3;o.modifiers.new('Normals','WEIGHTED_NORMAL')
 return o
cube('Meadow',(0,0,-.2),(200,200,.2),grass)
cube('Track',(0,5,-.08),(8,80,.08),road)
for side in [-1,1]:
 for j in range(-12,25):cube('Striped kerb',(side*4,j*1.2,-.02),(.4,1.2,.09),red if j%2 else cream,.02)
for j in range(-8,18):cube('Lane marks',(0,j*2,.005),(.075,.8,.015),cream)
for j in range(12):
 x=(-1 if j%2 else 1)*(6+j%3);y=3+j*2.8
 cube('Tree trunk',(x,y,.5),(.2,.2,1.2),bark,.05)
 bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=3,radius=1,location=(x,y,1.5));o=bpy.context.object;o.scale=(.9,.9,1.25);o.data.materials.append(leaf)
 for f in o.data.polygons:f.use_smooth=True
for i in range(5):
 x=-7-i%2*1.4;y=12+i*3
 house=mat('Town stucco '+str(i),[(.89,.66,.29),(.7,.32,.29),(.42,.65,.67),(.8,.66,.46),(.66,.48,.68)][i])
 cube('Town house',(x,y,1),(2.2,2.0,2),house,.12)
 bpy.ops.mesh.primitive_cone_add(vertices=4,radius1=1.9,radius2=0,depth=1.1,location=(x,y,2.5),rotation=(0,0,math.pi/4));bpy.context.object.data.materials.append(red)
 cube('Window',(x+.65,y-1.02,1.1),(.45,.06,.6),cream,.04)
for x in [-4.4,4.4]:cube('Finish arch post',(x,10,2.3),(.3,.3,4.6),cream,.08)
cube('Finish banner',(0,10,4.35),(9.1,.25,.8),cream,.07)
for i in range(18):
 for row in range(2):
  if (i+row)%2: cube('Checks',(-4.25+i*.5,9.86,4.15+row*.38),(.5,.02,.38),road)
for i in range(3):
 cube('Boost pad',(1.6+i*.35,-3+i*.25,.02),(.18,.8,.025),gold,.02).rotation_euler.z=-.3
scene=bpy.context.scene;scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.23,.52,.8,1);bg.inputs[1].default_value=.55
def area(loc,power,size):
 data=bpy.data.lights.new('Soft sun','AREA');data.energy=power;data.shape='DISK';data.size=size;o=bpy.data.objects.new('Soft sun',data);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,1,0))-o.location).to_track_quat('-Z','Y').to_euler()
area((-4,-5,12),1800,7);area((5,8,10),1300,6)
data=bpy.data.cameras.new('Cover camera');camera=bpy.data.objects.new('Cover camera',data);bpy.context.collection.objects.link(camera);camera.location=(5.4,-9,3.7);target=Vector((0,2,.85));camera.rotation_euler=(target-camera.location).to_track_quat('-Z','Y').to_euler();data.type='PERSP';data.lens=38;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=True;scene.render.resolution_x=960;scene.render.resolution_y=540;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.4
scene.render.image_settings.file_format='JPEG';scene.render.image_settings.quality=88;scene.render.filepath=os.path.abspath('public/kart-cover.jpg');bpy.ops.render.render(write_still=True)
print('RENDERED actual kart models:',[m['name'] for m in models],flush=True)
