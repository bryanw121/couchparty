"""Original offline menu loops using the game's meshes. Not gameplay recordings.
Run Blender -b -t 8 --python this file -- poker (or volley).
Use --still for a native lighting/composition inspection before rendering video.
"""
import bpy, math, os, sys
from mathutils import Vector

args=sys.argv[sys.argv.index('--')+1:] if '--' in sys.argv else ['poker']
game=args[0]; still='--still' in args
if game=='kart':raise ValueError('Use export-menu-karts.mjs and render-racing-menu.py for current textured GLB drivers')
out=os.path.abspath('public/menu-previews'); os.makedirs(out,exist_ok=True)
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
scene=bpy.context.scene

def material(name,color,metal=0,rough=.4):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=rough;bs.inputs['Metallic'].default_value=metal
 return m
def cube(name,pos,size,mat,bevel=.05):
 bpy.ops.mesh.primitive_cube_add(size=1,location=pos);o=bpy.context.object;o.name=name;o.scale=size
 bpy.ops.object.transform_apply(location=False,rotation=False,scale=True);o.data.materials.append(mat)
 if bevel:
  mod=o.modifiers.new('Soft edges','BEVEL');mod.width=bevel;mod.segments=3;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL')
 return o
def sphere(name,pos,r,mat):
 bpy.ops.mesh.primitive_uv_sphere_add(segments=24,ring_count=12,radius=r,location=pos);o=bpy.context.object;o.name=name;o.data.materials.append(mat)
 for p in o.data.polygons:p.use_smooth=True
 return o
def cylinder(name,pos,r,depth,mat):
 bpy.ops.mesh.primitive_cylinder_add(vertices=40,radius=r,depth=depth,location=pos);o=bpy.context.object;o.name=name;o.data.materials.append(mat)
 mod=o.modifiers.new('Rounded rim','BEVEL');mod.width=.018;mod.segments=2;o.modifiers.new('Weighted normals','WEIGHTED_NORMAL');return o
def camera(pos,target,lens=45):
 data=bpy.data.cameras.new('Menu camera');o=bpy.data.objects.new('Menu camera',data);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler();data.lens=lens;scene.camera=o;return o
def light(pos,target,power,size,color):
 data=bpy.data.lights.new('Studio light','AREA');data.energy=power;data.shape='DISK';data.size=size;data.color=color
 o=bpy.data.objects.new('Studio light',data);scene.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
def key(o,frame,**props):
 for prop,value in props.items():setattr(o,prop,value);o.keyframe_insert(data_path=prop,frame=frame)
def smooth(t):return t*t*(3-2*t)

frames=60
if game=='kart':
 # The original cover builder imports actual runtime kart/driver meshes.
 source=open('scripts/render-kart-cover.py',encoding='utf8').read()
 insert_key=key
 exec(source[:source.index("scene.render.engine=")],globals())
 key=insert_key
 groups=[]
 for name in ['Mario','Luigi','Peach']:
  root=bpy.data.objects.new(name+' race motion',None);scene.collection.objects.link(root)
  for o in list(scene.objects):
   if o.type=='MESH' and o.name.split('.')[0]==name:o.parent=root
  groups.append(root)
 marks=[o for o in scene.objects if o.name.startswith(('Striped kerb','Lane marks'))]
 origin={o:o.location.copy() for o in marks}
 for frame in range(1,frames+1):
  t=(frame-1)/frames;wave=2*math.pi*t
  for i,o in enumerate(groups):key(o,frame,location=(.16*math.sin(wave+i),.35*math.sin(wave+i*.8),.025*math.sin(wave*6+i)),rotation_euler=(0,.018*math.sin(wave*2+i),.025*math.sin(wave+i)))
  # Surface movement loops at the lane/kerb repeating distance.
  for o in marks:
   period=2 if o.name.startswith('Lane marks') else 2.4
   key(o,frame,location=origin[o]+Vector((0,-(t*period*3)%period,0)))
  key(scene.camera,frame,location=(5.4+.12*math.sin(wave),-9,3.7+.06*math.cos(wave)))

elif game=='poker':
 felt=material('Emerald velvet',(.025,.19,.14),0,.92);rail=material('Midnight leather',(.025,.04,.07),0,.4);gold=material('Champagne metal',(.85,.57,.22),.65,.25);ivory=material('Ivory card',(.95,.92,.83),0,.3);red=material('Crimson ink',(.62,.025,.065));mint=material('Mint chips',(.12,.65,.47),.2,.32)
 cube('Studio ground',(0,0,-.4),(200,200,.1),rail)
 table=cylinder('Leather rail',(0,0,-.12),4,.28,rail);table.scale.y=.7
 table=cylinder('Gold piping',(0,0,.035),3.8,.045,gold);table.scale.y=.7
 table=cylinder('Poker felt',(0,0,.07),3.74,.055,felt);table.scale.y=.7
 font=None
 path='C:/Windows/Fonts/seguisb.ttf'
 if os.path.exists(path):font=bpy.data.fonts.load(path)
 def text(value,pos,size,mat,parent):
  curve=bpy.data.curves.new('Card face','FONT');curve.body=value;curve.size=size;curve.align_x='CENTER';curve.extrude=.0005
  if font:curve.font=font
  ob=bpy.data.objects.new('Card face',curve);scene.collection.objects.link(ob);ob.parent=parent;ob.location=pos;ob.data.materials.append(mat)
 cards=[]
 for i,value in enumerate(['10','J','Q','K','A']):
  root=bpy.data.objects.new('Dealt '+value,None);scene.collection.objects.link(root)
  card=cube('Ivory playing card',(0,0,0),(.95,1.42,.026),ivory,.065);card.parent=root
  text(value,(-.29,.43,.021),.19,red,root);text('♥',(0,-.17,.021),.64,red,root);cards.append(root)
 for x,y,mat in [(-2.1,.7,gold),(-1.8,1.1,mint),(2.15,.6,mint),(2.45,1.1,gold)]:
  for j in range(6):
   ob=cylinder('Stacked chip',(x,y,.13+j*.07),.3,.065,mat)
   for k in range(6):
    a=k*math.pi/3;stripe=cube('Ivory chip edge',(x+.26*math.sin(a),y+.26*math.cos(a),.167+j*.07),(.07,.1,.008),ivory,.008);stripe.rotation_euler.z=-a
 moving=[]
 for i in range(3):moving.append(cylinder('Pot chip',(0,0,.16+i*.075),.29,.065,gold if i%2 else mint))
 for frame in range(1,frames+1):
  t=(frame-1)/frames
  for i,o in enumerate(cards):
   deal=max(0,min(1,(t-.035*i)/.25));exit=max(0,min(1,(t-.84)/.16));a=smooth(deal)*(1-smooth(exit));angle=(i-2)*-.13
   key(o,frame,location=((i-2)*.61*a,-2.8*(1-a)-.35*a,.19+i*.012+.35*math.sin(deal*math.pi)*(1-exit)),rotation_euler=(0,(1-a)*math.pi,angle*a))
  for i,o in enumerate(moving):
   a=smooth(max(0,min(1,(t-.32-i*.025)/.22)));b=smooth(max(0,min(1,(t-.82)/.18)))
   key(o,frame,location=(-2.6+(2.85*a)*(1-b),-.8+.95*a*(1-b),.15+i*.075+.08*math.sin(a*math.pi)),rotation_euler=(0,0,t*math.pi*2))
 camera((.5,-6.4,6.2),(0,0,.05),45)
 scene.world.color=(.055,.055,.055)
 light((-3,-4,7),(0,0,0),700,5,(1,.8,.59));light((4,1,5),(0,0,0),650,4,(.5,1,.86))

elif game=='volley':
 sand=material('Golden sand',(.65,.43,.19),0,.95);teal=material('Ocean',(.025,.35,.4),.15,.26);white=material('Court tape',(.94,.88,.7));navy=material('Net cord',(.025,.05,.09));yellow=material('Ball gold',(.95,.65,.05));blue=material('Ball blue',(.025,.22,.65))
 cube('Ocean',(0,0,-.18),(100,100,.15),teal)
 cube('Beach',(0,0,-.06),(13,12,.13),sand,.3)
 for x in [-3,3]:cube('Sideline',(x,0,.015),(.035,7,.015),white,.005)
 for y in [-3.5,3.5]:cube('Baseline',(0,y,.015),(6,.035,.015),white,.005)
 for y in [-3.9,3.9]:cylinder('Net post',(0,y,1.25),.065,2.5,teal)
 for z in [1.1+i*.14 for i in range(8)]:cube('Net horizontal',(0,0,z),(.018,7.8,.012),navy,.002)
 for y in [-3.85+i*.22 for i in range(36)]:cube('Net vertical',(0,y,1.59),(.018,.012,1.05),navy,.002)
 cube('Net tape',(0,0,2.16),(.05,7.9,.08),white,.008)
 rigs=[]
 for i,gender in enumerate(['male','female']):
  before=set(scene.objects);bpy.ops.import_scene.gltf(filepath=os.path.abspath('public/volley-assets/anime-athlete-'+gender+'.glb'))
  imported=set(scene.objects)-before;root=bpy.data.objects.new('Athlete motion '+str(i),None);scene.collection.objects.link(root)
  for o in imported:
   if o.parent not in imported:o.parent=root
  root.location=(1.25 if i==0 else -1.5,-.25 if i==0 else .4,0)
  root.rotation_euler.z=math.pi/2 if i==0 else -math.pi/2
  arm=next((o for o in imported if o.type=='ARMATURE'),None)
  rigs.append((root,arm))
 def aim(arm,name,child,target):
  bone=arm.pose.bones.get(name);end=arm.pose.bones.get(child)
  if not bone or not end:return
  bpy.context.view_layer.update();direction=end.head-bone.head;desired=Vector(target)-bone.head
  rot=direction.rotation_difference(desired);matrix=bone.matrix.copy();pos=matrix.translation.copy();matrix=rot.to_matrix().to_4x4()@matrix;matrix.translation=pos;bone.matrix=matrix
  bone.rotation_mode='QUATERNION';bone.keyframe_insert(data_path='rotation_quaternion',frame=frame)
  bpy.context.view_layer.update()
 ballroot=bpy.data.objects.new('Volley flight',None);scene.collection.objects.link(ballroot)
 ball=sphere('Volleyball',(0,0,0),.22,white);ball.parent=ballroot
 # Raised colored panels make the rotating ball readable even in small cards.
 for i in range(6):
  bpy.ops.mesh.primitive_torus_add(major_radius=.218,minor_radius=.012,major_segments=32,minor_segments=6)
  ring=bpy.context.object;ring.parent=ballroot;ring.rotation_euler=(math.pi/2 if i%2 else 0,i*math.pi/3,0);ring.data.materials.append(blue if i%2 else yellow)
 for frame in range(1,frames+1):
  t=(frame-1)/frames
  jump=math.sin(math.pi*max(0,min(1,(t-.15)/.5)))**2
  key(rigs[0][0],frame,location=(1.25,-.25,.65*jump))
  key(rigs[1][0],frame,location=(-1.5,.4,.08*math.sin(t*math.pi*2)**2))
  for i,(root,arm) in enumerate(rigs):
   if arm:
    for bone in arm.pose.bones:bone.matrix_basis.identity()
    bpy.context.view_layer.update()
    for side,sign in [('L',-1),('R',1)]:
     reach=jump if i==0 and side=='R' else jump*.3 if i==0 else 0
     elbow=(sign*.3,.10,1.25+.45*reach);wrist=(sign*.22,.30,1.15+.88*reach)
     aim(arm,'J_Bip_'+side+'_UpperArm','J_Bip_'+side+'_LowerArm',elbow)
     aim(arm,'J_Bip_'+side+'_LowerArm','J_Bip_'+side+'_Hand',wrist)
  # Set -> contact at jump apex -> cross-net spike -> bounce -> return to set.
  points=[(0,(1.4,-.2,1.1)),(.4,(1.1,-.2,2.8)),(.68,(-2.1,.2,.24)),(.82,(-2.5,.2,1.0)),(1,(1.4,-.2,1.1))]
  for j in range(len(points)-1):
   a,p=points[j];b,q=points[j+1]
   if a<=t<=b:
    f=(t-a)/(b-a);pos=Vector(p).lerp(Vector(q),f)
    if j==0:pos.z+=.4*math.sin(f*math.pi)
    key(ballroot,frame,location=pos,rotation_euler=(t*math.pi*6,t*math.pi*4,0));break
 camera((6,-8,4.2),(0,0,1.1),44)
 scene.world.color=(.4,.5,.55)
 light((-3,-4,8),(0,0,0),1300,6,(1,.87,.67));light((3,5,6),(0,0,1),1000,5,(.5,.86,1))
else:raise ValueError(game)

scene.render.engine='CYCLES';scene.cycles.samples=8;scene.cycles.use_denoising=True
scene.render.resolution_x=480;scene.render.resolution_y=270;scene.render.resolution_percentage=100
scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.view_settings.exposure=.35
scene.render.fps=20;scene.frame_start=1;scene.frame_end=frames
if still:
 scene.frame_set(27);scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.join(out,game+'-review.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.image_settings.file_format='FFMPEG';scene.render.ffmpeg.format='MPEG4';scene.render.ffmpeg.codec='H264';scene.render.ffmpeg.constant_rate_factor='MEDIUM';scene.render.ffmpeg.ffmpeg_preset='GOOD';scene.render.filepath=os.path.join(out,game+'.mp4');bpy.ops.render.render(animation=True)
print('Rendered original menu preview:',game,flush=True)
