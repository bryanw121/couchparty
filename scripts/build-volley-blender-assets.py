"""Adapt Quaternius CC0 humanoids into real, skinned volleyball assets.
No meshes from the rejected procedural character are used.
Run from repo root in Blender 4.5; source/provenance in art-source/volley/.
"""
import bpy, bmesh, math, os, json, tempfile, struct
from mathutils import Vector
from mathutils.kdtree import KDTree
from urllib.parse import unquote
ROOT=os.path.abspath('art-source/volley/vendor')
OUT=os.path.abspath('public/volley-assets');os.makedirs(OUT,exist_ok=True)
tempfile.tempdir=os.path.abspath('dist/volley-blender-tmp');os.makedirs(tempfile.tempdir,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
def import_model(path):
 data=json.load(open(path));base=os.path.dirname(path)
 for entry in data.get('images',[])+data.get('buffers',[]):
  uri=entry.get('uri','')
  if not uri or uri.startswith('data:'):continue
  full=os.path.join(base,unquote(uri))
  if not os.path.exists(full):full=full.replace('_png.png','.png')
  if not os.path.exists(full):raise RuntimeError('Missing source resource: '+full)
  entry['uri']=full.replace('\\','/')
 fixed=os.path.abspath('dist/volley-import-'+os.path.basename(path));json.dump(data,open(fixed,'w'))
 bpy.ops.import_scene.gltf(filepath=fixed)

def material(name,color,rough=.65):
 m=bpy.data.materials.new(name);m.diffuse_color=(*color,1);m.use_nodes=True
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=rough
 return m
navy=material('Woven midnight shorts',(.025,.055,.095),.8)
ivory=material('Warm ivory stitching',(.94,.91,.77),.75)
gold=material('Golden team embroidery',(.92,.63,.21),.55)

def smooth(obj):
 for face in obj.data.polygons:face.use_smooth=True

def bind(obj,body,rig):
 # Transfer actual source skin weights so clothing bends with the imported rig.
 kd=KDTree(len(body.data.vertices))
 for v in body.data.vertices:kd.insert(v.co,v.index)
 kd.balance()
 for vg in body.vertex_groups:obj.vertex_groups.new(name=vg.name)
 for v in obj.data.vertices:
  _,index,_=kd.find(v.co)
  for w in body.data.vertices[index].groups:
   if w.weight>.001:obj.vertex_groups[w.group].add([v.index],w.weight,'REPLACE')
 mod=obj.modifiers.new('Source humanoid skin','ARMATURE');mod.object=rig
 obj.parent=rig

def tube(name,points,radius,mat,body,rig):
 data=bpy.data.curves.new(name,'CURVE');data.dimensions='3D';data.bevel_depth=radius;data.bevel_resolution=2
 s=data.splines.new('POLY');s.points.add(len(points)-1)
 for p,co in zip(s.points,points):p.co=(*co,1)
 obj=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(obj);data.materials.append(mat)
 bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj;bpy.ops.object.convert(target='MESH')
 bind(obj,body,rig);return obj

def seam_boundaries(obj,mat,body,rig):
 bm=bmesh.new();bm.from_mesh(obj.data);bm.verts.ensure_lookup_table()
 edges={tuple(sorted([e.verts[0].index,e.verts[1].index])) for e in bm.edges if e.is_boundary}
 while edges:
  a,b=edges.pop();ids=[a,b]
  while ids[-1]!=ids[0]:
   edge=next((e for e in edges if ids[-1] in e),None)
   if edge is None:break
   edges.remove(edge);ids.append(edge[1] if edge[0]==ids[-1] else edge[0])
  if len(ids)>4:tube('Bound stitched hem',[tuple(bm.verts[i].co) for i in ids],.0025,mat,body,rig)
 bm.free()

def extract_shorts(body,rig):
 obj=body.copy();obj.data=body.data.copy();bpy.context.collection.objects.link(obj);obj.name='Tailored volleyball shorts';obj.data.materials.clear();obj.data.materials.append(navy)
 for p in obj.data.polygons:p.material_index=0
 bm=bmesh.new();bm.from_mesh(obj.data)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.0001);bm.normal_update()
 for v in bm.verts:v.co+=v.normal*.018
 bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,.68),plane_no=(0,0,1),clear_inner=True)
 bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,1.035),plane_no=(0,0,1),clear_outer=True)
 bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(obj.data);bm.free();smooth(obj)
 solid=obj.modifiers.new('Sewn fabric thickness','SOLIDIFY');solid.thickness=.005
 seam_boundaries(obj,ivory,body,rig);return obj

def initial_tank_study(body,rig,team):
 # Deliberate ring topology, with ease around the torso rather than painted skin.
 shoulder=rig.data.bones['upperarm_l'].head_local;clavicle=rig.data.bones['clavicle_l'].head_local
 top=clavicle.z-.07;zs=[1.025+i*(top-1.025)/12 for i in range(13)];n=64;verts=[];faces=[]
 arm_groups={g.index for g in body.vertex_groups if g.name.startswith('upperarm') or g.name.startswith('lowerarm')}
 for z in zs:
  candidates=[v.co for v in body.data.vertices if abs(v.co.z-z)<.035 and abs(v.co.x)<shoulder.x+.03 and not any(w.group in arm_groups and w.weight>.15 for w in v.groups)]
  for k in range(n):
   angle=2*math.pi*k/n;direction=Vector((math.cos(angle),math.sin(angle)))
   near=[Vector((v.x,v.y)) for v in candidates if abs(math.atan2(math.sin(math.atan2(v.y,v.x)-angle),math.cos(math.atan2(v.y,v.x)-angle)))<.2]
   radius=max([v.length for v in near]+[.14])+.016
   verts.append((direction.x*radius,direction.y*radius,z))
 for j in range(len(zs)-1):
  for k in range(n):a=j*n+k;b=j*n+(k+1)%n;faces.append((a,b,b+n,a+n))
 mesh=bpy.data.meshes.new('Athletic jersey topology');mesh.from_pydata(verts,[],faces);mesh.update();obj=bpy.data.objects.new('Sculpted sleeveless jersey',mesh);bpy.context.collection.objects.link(obj);mesh.materials.append(team)
 # Smooth the garment's radial sampling without collapsing it onto the skin.
 mod=obj.modifiers.new('Relax cloth surface','SMOOTH');mod.factor=.4;mod.iterations=4
 bpy.context.view_layer.objects.active=obj;bpy.ops.object.modifier_apply(modifier=mod.name)
 layer=mesh.uv_layers.new()
 for poly in mesh.polygons:
  for li in poly.loop_indices:
   idx=mesh.loops[li].vertex_index;layer.data[li].uv=((idx%n)/n*4,(idx//n)/(len(zs)-1)*3)
 smooth(obj);bind(obj,body,rig);solid=obj.modifiers.new('Jersey thickness','SOLIDIFY');solid.thickness=.004
 seam_boundaries(obj,ivory,body,rig)
 # Wide shoulder straps, with a real neckline and arm holes.
 for sign in [-1,1]:
  x=shoulder.x*.72;width=.027 if shoulder.x>.18 else .024
  border=[v.co for v in obj.data.vertices if v.co.z>top-.01 and abs(v.co.x-sign*x)<.035]
  front=min([v.y for v in border]+[-.09]);back=max([v.y for v in border]+[.08])
  points=[(sign*x,front,top-.035),(sign*x,front*.72,clavicle.z-.025),(sign*x,clavicle.y,clavicle.z+.004),(sign*x,back*.75,clavicle.z-.025),(sign*x,back,top-.035)]
  vs=[]
  for p in points:vs.extend([(p[0]-width,p[1],p[2]),(p[0]+width,p[1],p[2])])
  geo=bpy.data.meshes.new('Tank shoulder panel');geo.from_pydata(vs,[],[(i*2,i*2+1,i*2+3,i*2+2) for i in range(4)]);geo.update()
  strap=bpy.data.objects.new('Sewn shoulder strap',geo);bpy.context.collection.objects.link(strap);geo.materials.append(team);smooth(strap);bind(strap,body,rig);sub=strap.modifiers.new('Soft fabric over shoulder','SUBSURF');sub.levels=2;s=strap.modifiers.new('Strap thickness','SOLIDIFY');s.thickness=.004
  for off in [-width,width]:tube('Shoulder piping',[(x+off,y,z) for x,y,z in points],.0018,ivory,body,rig)
 return obj

def cut_mesh_jersey_study(body,rig,team):
 # A continuous sleeveless performance jersey follows the actual humanoid
 # surface and original skin weights. Neck, armholes and hem are mesh openings.
 obj=body.copy();obj.data=body.data.copy();bpy.context.collection.objects.link(obj);obj.name='Tailored performance jersey'
 obj.data.materials.clear();obj.data.materials.append(team)
 for p in obj.data.polygons:p.material_index=0
 bm=bmesh.new();bm.from_mesh(obj.data)
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.0001);bm.normal_update()
 for v in bm.verts:v.co+=v.normal*.027
 shoulder=rig.data.bones['upperarm_l'].head_local.x;limit=shoulder+.01
 bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,1.025),plane_no=(0,0,-1),clear_outer=True)
 for sign in [-1,1]:bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(sign*limit,0,0),plane_no=(sign,0,0))
 clavicle=rig.data.bones['clavicle_l'].head_local.z;armhole=clavicle-.15
 bmesh.ops.delete(bm,geom=[f for f in bm.faces if abs(f.calc_center_median().x)>limit and f.calc_center_median().z>armhole],context='FACES')
 remove=[v for v in bm.verts if v.co.z>clavicle+.06 or (v.co.z>clavicle-.01 and (v.co.x/.105)**2+((v.co.y-.03)/.10)**2<1)]
 bmesh.ops.delete(bm,geom=remove,context='VERTS')
 bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
 # Remove the anatomical muscle relief from the garment, then add cloth ease.
 # The skin hidden under this surface is masked below, so it cannot poke through.
 for _ in range(16):bmesh.ops.smooth_vert(bm,verts=list(bm.verts),factor=.38,use_axis_x=True,use_axis_y=True,use_axis_z=True)
 boundary=[v for v in bm.verts if any(e.is_boundary for e in v.link_edges)]
 for _ in range(4):
  updates={v:sum((e.other_vert(v).co for e in v.link_edges if e.is_boundary),Vector())/max(1,sum(e.is_boundary for e in v.link_edges)) for v in boundary}
  for v,co in updates.items():v.co=v.co.lerp(co,.45)
 for v in bm.verts:v.co.x*=1.045;v.co.y*=1.08
 bm.normal_update();bm.to_mesh(obj.data);bm.free()
 smooth(obj);seam_boundaries(obj,ivory,body,rig)
 solid=obj.modifiers.new('Performance fabric thickness','SOLIDIFY');solid.thickness=.004
 return obj

def jersey(body,rig,team):
 # A continuous skinned compression shell with a UV-baked coverage atlas.
 # Keeping the source surface intact avoids unstable cut edges at shoulders.
 obj=body.copy();obj.data=body.data.copy();bpy.context.collection.objects.link(obj);obj.name='Performance jersey shell';obj.data.materials.clear();obj.data.materials.append(team)
 for f in obj.data.polygons:f.material_index=0
 for v in obj.data.vertices:v.co+=v.normal*.004
 mesh=obj.data;attribute=mesh.color_attributes.new(name='JerseyCoverage',type='FLOAT_COLOR',domain='CORNER')
 clav=rig.data.bones['clavicle_l'].head_local.z;shoulder=rig.data.bones['upperarm_l'].head_local.x
 def smoothstep(a,b,x):
  u=max(0,min(1,(x-a)/(b-a)));return u*u*(3-2*u)
 for loop in mesh.loops:
  v=mesh.vertices[loop.vertex_index].co;x,y,z=v
  mask=smoothstep(1.02,1.04,z)*(1-smoothstep(clav+.015,clav+.055,z))
  if z>clav-.14:mask*=1-smoothstep(shoulder+.035,shoulder+.07,abs(x))
  radius=math.sqrt((x/.085)**2+((y-.025)/.09)**2)
  mask*=1-smoothstep(clav-.025,clav+.015,z)*(1-smoothstep(.94,1.1,radius))
  attribute.data[loop.index].color=(mask,mask,mask,1)
 nodes=team.node_tree.nodes;links=team.node_tree.links;bs=nodes.get('Principled BSDF');output=nodes.get('Material Output')
 color=nodes.new('ShaderNodeVertexColor');color.layer_name='JerseyCoverage';emission=nodes.new('ShaderNodeEmission');links.new(color.outputs['Color'],emission.inputs['Color']);links.new(emission.outputs[0],output.inputs['Surface'])
 mask_image=bpy.data.images.new('Coverage bake '+body.name,width=1024,height=1024,alpha=True);bake=nodes.new('ShaderNodeTexImage');bake.image=mask_image;nodes.active=bake
 bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj;bpy.context.scene.render.engine='CYCLES';bpy.context.scene.cycles.samples=1
 bpy.ops.object.bake(type='EMIT',margin=2,use_clear=True)
 values=list(mask_image.pixels);pixels=[];base=team.diffuse_color[:3]
 for i in range(0,len(values),4):
  alpha=max(0,min(1,values[i]));pixels.extend((*base,alpha))
 atlas=bpy.data.images.new('Performance atlas '+body.name,width=1024,height=1024,alpha=True);atlas.pixels=pixels;atlas.filepath_raw=OUT+'/jersey-'+body.name+'.png';atlas.file_format='PNG';atlas.save()
 links.new(bs.outputs['BSDF'],output.inputs['Surface']);nodes.remove(color);nodes.remove(emission);nodes.remove(bake)
 image=nodes.new('ShaderNodeTexImage');image.image=atlas;links.new(image.outputs['Color'],bs.inputs['Base Color']);links.new(image.outputs['Alpha'],bs.inputs['Alpha']);team.surface_render_method='DITHERED'
 bpy.data.images.remove(mask_image);smooth(obj);return obj

def enforce_alpha_cutoff(path):
 data=open(path,'rb').read();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);binary=data[20+n:]
 for m in doc.get('materials',[]):
  if m.get('name','').startswith('Performance '):m['alphaMode']='MASK';m['alphaCutoff']=.5;m['doubleSided']=True
 encoded=json.dumps(doc,separators=(',',':')).encode();encoded+=b' '*((-len(encoded))%4)
 final=struct.pack('<III',0x46546c67,2,20+len(encoded)+len(binary))+struct.pack('<II',len(encoded),0x4e4f534a)+encoded+binary;open(path,'wb').write(final)

def mask_under_jersey(body,rig):
 bm=bmesh.new();bm.from_mesh(body.data);deform=bm.verts.layers.deform.active
 neck={g.index for g in body.vertex_groups if g.name in ['Head','neck_01']};limit=rig.data.bones['upperarm_l'].head_local.x
 faces=[]
 for f in bm.faces:
  c=f.calc_center_median();weight=sum(sum(w for i,w in v[deform].items() if i in neck) for v in f.verts)/len(f.verts)
  collar=c.z>rig.data.bones['clavicle_l'].head_local.z-.04 and abs(c.x)<.10
  covered=abs(c.x)<limit or c.z<rig.data.bones['clavicle_l'].head_local.z-.15
  if 1.035<c.z and covered and weight<.2 and not collar:faces.append(f)
 bmesh.ops.delete(bm,geom=faces,context='FACES');bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS');bm.to_mesh(body.data);bm.free()

def text_patch(text,size,position,mat,body,rig):
 curve=bpy.data.curves.new('Embroidered '+text,'FONT');curve.body=text;curve.size=size;curve.align_x='CENTER';curve.extrude=.0008;curve.bevel_depth=.0002
 path='C:/Windows/Fonts/arialbd.ttf'
 if os.path.exists(path):curve.font=bpy.data.fonts.load(path)
 obj=bpy.data.objects.new('Jersey '+text,curve);bpy.context.collection.objects.link(obj);obj.location=position;obj.rotation_euler=(math.pi/2,0,0);curve.materials.append(mat)
 bpy.ops.object.select_all(action='DESELECT');obj.select_set(True);bpy.context.view_layer.objects.active=obj;bpy.ops.object.convert(target='MESH');bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);bind(obj,body,rig)

def athlete(gender,color,number,hair_name):
 previous=set(bpy.context.scene.objects);import_model(ROOT+'/body/Superhero_'+gender+'_FullBody.gltf')
 imported=set(bpy.context.scene.objects)-previous;rig=next(o for o in imported if o.type=='ARMATURE');body=max([o for o in imported if o.type=='MESH' and o.data.materials],key=lambda o:len(o.data.vertices))
 for o in list(imported):
  if o.type=='MESH' and not o.data.materials:imported.remove(o);bpy.data.objects.remove(o,do_unlink=True)
 for o in imported:
  if o.name not in bpy.context.scene.objects:continue
  if o.type=='MESH':smooth(o)
 team=material('Performance '+gender,color,.72)
 # A restrained woven normal map, retained in the exported GLB.
 image=bpy.data.images.new('Weave '+gender,width=64,height=64);pixels=[]
 for y in range(64):
  for x in range(64):pixels.extend((.5+.08*math.sin(x*math.pi/2),.5+.08*math.sin(y*math.pi/2),1,1))
 image.pixels=pixels;image.filepath_raw=OUT+'/weave-'+gender.lower()+'.png';image.file_format='PNG';image.save();image.colorspace_settings.name='Non-Color'
 nodes=team.node_tree.nodes;texture=nodes.new('ShaderNodeTexImage');texture.image=image;normal=nodes.new('ShaderNodeNormalMap');normal.inputs['Strength'].default_value=.2;team.node_tree.links.new(texture.outputs['Color'],normal.inputs['Color']);team.node_tree.links.new(normal.outputs['Normal'],nodes.get('Principled BSDF').inputs['Normal'])
 shirt=jersey(body,rig,team);extract_shorts(body,rig)
 def front(z):return min([v.co.y for v in shirt.data.vertices if abs(v.co.x)<.07 and abs(v.co.z-z)<.04])+ -.004
 text_patch('RALLY',.035,(0,front(1.335),1.335),gold,body,rig);text_patch(str(number),.13,(0,front(1.16),1.16),ivory,body,rig)
 old=set(bpy.context.scene.objects);import_model(ROOT+'/hair/'+hair_name+'.gltf')
 for hair in set(bpy.context.scene.objects)-old:
  if hair.type!='MESH':continue
  bpy.context.view_layer.objects.active=hair;hair.select_set(True);bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
  smooth(hair);hair.name='Styled '+hair_name;hair.parent=rig
  vg=hair.vertex_groups.new(name='Head');vg.add(list(range(len(hair.data.vertices))),1,'REPLACE');mod=hair.modifiers.new('Hair follows head','ARMATURE');mod.object=rig
 # Keep source facial anatomy and textures. These are assets, not synthetic faces.
 for o in rig.children:
  if o.type!='MESH':continue
  for material_slot in o.material_slots:
   m=material_slot.material
   if m and m.use_nodes:
    bs=m.node_tree.nodes.get('Principled BSDF')
    if bs:
     bs.inputs['Subsurface Weight'].default_value=.045 if 'Superhero' in m.name else 0
     if 'Hair' in m.name:
      for link in list(bs.inputs['Base Color'].links):m.node_tree.links.remove(link)
      bs.inputs['Base Color'].default_value=(.04,.02,.01,1) if gender=='Male' else (.018,.012,.009,1);bs.inputs['Roughness'].default_value=.43
 return rig,body

models=[]
for gender,color,number,hair in [('Male',(.015,.36,.33),7,'Hair_SimpleParted'),('Female',(.86,.19,.10),12,'Hair_Buns')]:
 before=set(bpy.context.scene.objects);rig,body=athlete(gender,color,number,hair);objects=set(bpy.context.scene.objects)-before
 # Export true skinned rest-pose assets for the game. No display lighting baked in.
 bpy.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 bpy.context.view_layer.objects.active=rig
 replacements={}
 for img in list(bpy.data.images):
  if img.type=='RENDER_RESULT':continue
  if not img.has_data:img.reload()
  if not img.has_data:continue
  if img.name.startswith('T_Hair') and 'BaseColor' in img.name and not img.get('volley_tinted'):
   tint=(.11,.055,.025) if gender=='Male' else (.045,.024,.018);pixels=list(img.pixels)
   for i in range(0,len(pixels),4):
    for c in range(3):pixels[i+c]*=tint[c]
   img.pixels=pixels;img['volley_tinted']=True
  limit=512 if 'Normal' in img.name or 'Roughness' in img.name or 'Hair' in img.name else 1024
  if img.size[0]>limit:img.scale(limit,limit)
  # Persist resized/recolored pixels before packing the .blend. Packing the
  # original source file directly would otherwise restore the untinted hair.
  derived=os.path.abspath('art-source/volley/derived-textures');os.makedirs(derived,exist_ok=True)
  safe=''.join(c if c.isalnum() or c in '-_.' else '_' for c in img.name)
  img.filepath_raw=derived+'/'+safe+'.png';img.file_format='PNG';img.save()
  # Fresh image datablocks remove the importer-provided packed originals. Both
  # the exporter and a reopened .blend now read the same recolored PNG bytes.
  fresh=bpy.data.images.load(img.filepath_raw,check_existing=False);fresh.colorspace_settings.name=img.colorspace_settings.name;fresh.name=img.name+'_runtime';fresh['volley_tinted']=img.get('volley_tinted',False);replacements[img]=fresh
 for m in bpy.data.materials:
  if m.use_nodes:
   for node in m.node_tree.nodes:
    if node.type=='TEX_IMAGE' and node.image in replacements:node.image=replacements[node.image]
 for image in list(bpy.data.images):
  if image.users==0 and image.type!='RENDER_RESULT':bpy.data.images.remove(image)
 bpy.ops.export_scene.gltf(filepath=OUT+'/athlete-'+gender.lower()+'.glb',export_format='GLB',use_selection=True,export_animations=False,export_apply=False)
 enforce_alpha_cutoff(OUT+'/athlete-'+gender.lower()+'.glb')
 models.append((rig,body,objects,gender))

# Ready pose for close inspection: articulated source skeleton, relaxed hands.
for rig,body,objects,gender in models:
 for side,sign in [('l',1),('r',-1)]:
  # Aim the upper/lower chains using Blender's real IK, preserving skin weights.
  for name,loc in [('wrist',(sign*.24,-.24,1.13)),('pole',(sign*.45,-.50,1.33))]:
   obj=bpy.data.objects.new(gender+' '+name+side,None);bpy.context.collection.objects.link(obj);obj.location=loc;obj.parent=rig
   if name=='wrist':target=obj
   else:pole=obj
  ik=rig.pose.bones['lowerarm_'+side].constraints.new('IK');ik.target=target;ik.pole_target=pole;ik.chain_count=2;ik.pole_angle=math.pi/2 if side=='l' else -math.pi/2
 for side in ['l','r']:
  for finger in ['index','middle','ring','pinky']:
   for joint in ['01','02','03']:
    bone=rig.pose.bones.get(finger+'_'+joint+'_'+side)
    if bone:bone.rotation_mode='XYZ';bone.rotation_euler.z=.12
 rig.location.x=-.62 if gender=='Male' else .62
 rig.rotation_euler.z=-.10 if gender=='Male' else .14

floor=material('Studio deep blue',(.035,.065,.085),.82)
profile=[(-50,0),(3,0),(3.8,.15),(4.5,.65),(4.9,1.4),(5,2.4),(5,12)]
vertices=[(x,y,z) for y,z in profile for x in [-50,50]];faces=[(2*i,2*i+1,2*i+3,2*i+2) for i in range(len(profile)-1)]
geo=bpy.data.meshes.new('Seamless cyclorama');geo.from_pydata(vertices,[],faces);geo.materials.append(floor);obj=bpy.data.objects.new('Seamless studio backdrop',geo);bpy.context.collection.objects.link(obj);smooth(obj)
scene=bpy.context.scene;scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.13,.2,.26,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.45
def area(name,pos,power,size,color):
 light=bpy.data.lights.new(name,'AREA');light.energy=power;light.shape='DISK';light.size=size;light.color=color;o=bpy.data.objects.new(name,light);bpy.context.collection.objects.link(o);o.location=pos;o.rotation_euler=(Vector((0,0,1))-o.location).to_track_quat('-Z','Y').to_euler()
area('Warm large key',(-3,-4,5),650,4,(1,.86,.71));area('Cool soft fill',(4,-2,3),400,3,(.62,.85,1));area('Hair and shoulder rim',(0,3,4),850,3,(.72,.9,1))
camdata=bpy.data.cameras.new('Asset review camera');camera=bpy.data.objects.new('Asset review camera',camdata);bpy.context.collection.objects.link(camera);camera.location=(1.9,-4.8,2.25);camera.rotation_euler=(Vector((0,0,.98))-camera.location).to_track_quat('-Z','Y').to_euler();camdata.lens=60;scene.camera=camera
scene.render.engine='CYCLES';scene.cycles.samples=32;scene.cycles.use_denoising=True;scene.render.resolution_x=1200;scene.render.resolution_y=1000;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast';scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/volley-blender-athletes.png')
bpy.ops.file.pack_all()
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'),compress=True)
bpy.ops.render.render(write_still=True)
json.dump({'source':'Quaternius Universal Base Characters Standard','license':'CC0-1.0','characters':[{'name':g,'vertices':len(body.data.vertices),'bones':len(rig.data.bones)} for rig,body,objects,g in models]},open(OUT+'/manifest.json','w'),indent=2)
print('Built Blender source, two skinned GLBs and asset review render',flush=True)
