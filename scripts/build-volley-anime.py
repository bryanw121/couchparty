"""First anime athlete studies, adapted from explicitly CC0 legacy VRoid hair samples.
Creates separate review assets. Does not replace the game's currently selected models.
Run Blender 4.5 --background --python-exit-code 1 --python scripts/build-volley-anime.py
"""
import bpy, bmesh, os, math, json, shutil, tempfile, struct, colorsys
from mathutils import Vector
from mathutils.kdtree import KDTree
ROOT=os.path.abspath('art-source/volley-anime')
OUT=ROOT+'/exports';os.makedirs(OUT,exist_ok=True)
tempfile.tempdir=os.path.abspath('dist/anime-tmp');os.makedirs(tempfile.tempdir,exist_ok=True)
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)

def mat(name,color):
 m=bpy.data.materials.new(name);m.use_nodes=True;m.diffuse_color=(*color,1)
 bs=m.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*color,1);bs.inputs['Roughness'].default_value=.85
 return m
ivory=mat('Ivory performance knit',(.91,.90,.83));ink=mat('Deep navy',(.012,.024,.04))
hair_prototype=None

def smooth(o):
 for p in o.data.polygons:p.use_smooth=True

def binding(o,body,rig,head=False):
 if head:
  vg=o.vertex_groups.new(name='J_Bip_C_Head');vg.add(list(range(len(o.data.vertices))),1,'REPLACE')
 else:
  kd=KDTree(len(body.data.vertices))
  for v in body.data.vertices:kd.insert(v.co,v.index)
  kd.balance()
  for g in body.vertex_groups:o.vertex_groups.new(name=g.name)
  for v in o.data.vertices:
   _,idx,_=kd.find(v.co)
   for w in body.data.vertices[idx].groups:
    if w.weight>.001:o.vertex_groups[w.group].add([v.index],w.weight,'REPLACE')
 o.parent=rig;mod=o.modifiers.new('Humanoid skin','ARMATURE');mod.object=rig

def edges_trim(obj,material,body,rig):
 # Actual sewn edges, not a texture painted onto skin.
 bm=bmesh.new();bm.from_mesh(obj.data);bm.verts.ensure_lookup_table()
 edges={tuple(sorted((e.verts[0].index,e.verts[1].index))) for e in bm.edges if e.is_boundary}
 while edges:
  a,b=edges.pop();ids=[a,b]
  while ids[-1]!=ids[0]:
   edge=next((e for e in edges if ids[-1] in e),None)
   if not edge:break
   edges.remove(edge);ids.append(edge[1] if edge[0]==ids[-1] else edge[0])
  if len(ids)<6:continue
  curve=bpy.data.curves.new('Collar and cuff piping','CURVE');curve.dimensions='3D';curve.bevel_depth=.0022;curve.bevel_resolution=2
  sp=curve.splines.new('POLY');sp.points.add(len(ids)-1)
  for point,idx in zip(sp.points,ids):point.co=(*bm.verts[idx].co,1)
  o=bpy.data.objects.new('Sewn garment edge',curve);bpy.context.collection.objects.link(o);curve.materials.append(material)
  bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');binding(o,body,rig)
 bm.free()

def garment(body,rig,kind,team):
 if kind=='Short sleeve jersey':return tailored_jersey(body,rig,team)
 mesh=body.data.copy();obj=bpy.data.objects.new(kind,mesh);bpy.context.collection.objects.link(obj)
 # Preserve vertex group index order when copying the mesh.
 for g in body.vertex_groups:obj.vertex_groups.new(name=g.name)
 bm=bmesh.new();bm.from_mesh(mesh)
 skin=[i for i,m in enumerate(mesh.materials) if 'Body' in m.name and 'SKIN' in m.name]
 bmesh.ops.delete(bm,geom=[f for f in bm.faces if f.material_index not in skin],context='FACES')
 bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
 bmesh.ops.remove_doubles(bm,verts=list(bm.verts),dist=.00008)
 low,high=(1.035,1.463) if kind=='Short sleeve jersey' else (.745,1.067)
 for z,no in [(low,(0,0,1)),(high,(0,0,-1))]:
  bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,z),plane_no=no,clear_inner=True)
 if kind=='Short sleeve jersey':
  for sign in [-1,1]:bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(sign*.285,0,0),plane_no=(-sign,0,0),clear_inner=True)
 # Smooth anatomy out of the textile surface while retaining the boundary loops.
 for _ in range(7):bmesh.ops.smooth_vert(bm,verts=[v for v in bm.verts if not v.is_boundary],factor=.28,use_axis_x=True,use_axis_y=True,use_axis_z=True)
 bm.normal_update()
 for v in bm.verts:
  v.co+=v.normal*(.015 if kind=='Short sleeve jersey' else .022)
  v.co.y*=1.08
  if kind=='Short sleeve jersey':
   v.co.x*=1.035
   # Small actual cloth folds gather around the waist, not muscle relief.
   if v.co.z<1.18:v.co.y+=.0025*math.sin(v.co.x*85+v.co.z*22)
 for f in bm.faces:f.material_index=0
 bm.to_mesh(mesh);bm.free();mesh.materials.clear();mesh.materials.append(team);mesh.materials.append(ivory)
 # Central ivory front/back panels with team shoulders and flanks.
 for p in mesh.polygons:
  c=p.center
  if kind=='Short sleeve jersey' and abs(c.x)<.108 and abs(p.normal.y)>.6:p.material_index=1
 smooth(obj);obj.parent=rig;mod=obj.modifiers.new('Original humanoid skin','ARMATURE');mod.object=rig
 sub=obj.modifiers.new('Soft cloth contours','SUBSURF');sub.levels=1
 solid=obj.modifiers.new('Fabric thickness','SOLIDIFY');solid.thickness=.0025
 edges_trim(obj,team if kind=='Short sleeve jersey' else ivory,body,rig)
 return obj

def tailored_jersey(body,rig,team):
 # Purpose-built continuous quad topology: torso, shoulders and sleeve openings.
 # This avoids inheriting the sample avatar's decorative collar topology.
 n=32;rings=[(1.035,.147,.105),(1.09,.146,.109),(1.20,.155,.115),(1.33,.181,.112),(1.425,.183,.092),(1.46,.067,.052)]
 verts=[];faces=[];uv=[]
 for j,(z,rx,ry) in enumerate(rings):
  for k in range(n):
   a=2*math.pi*k/n;fold=.0018*math.sin(k*2.6+j*1.7) if j<3 else 0
   height=z
   if j==5:height-=.058*max(0,math.sin(a))**7
   verts.append((math.cos(a)*(rx+fold),math.sin(a)*(ry+fold),height))
 for j in range(len(rings)-1):
  for k in range(n):
   if j==3 and k in [30,31,0,1,14,15,16,17]:continue
   faces.append((j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k))
 for center,sign in [(0,1),(16,-1)]:
  ks=[(center+i)%n for i in [-2,-1,0,1,2]]
  boundary=[3*n+k for k in ks]+[4*n+k for k in reversed(ks)]
  sleeve=[]
  for idx in boundary:
   p=Vector(verts[idx]);a=math.atan2((p.z-1.377)/.05,p.y/.07)
   sleeve.append(len(verts));verts.append((sign*.31,math.cos(a)*.082,1.377+math.sin(a)*.082))
  for k in range(len(boundary)):
   l=(k+1)%len(boundary);faces.append((boundary[k],boundary[l],sleeve[l],sleeve[k]))
 mesh=bpy.data.meshes.new('Continuous jersey quad topology');mesh.from_pydata(verts,[],faces);mesh.update()
 obj=bpy.data.objects.new('Short sleeve jersey',mesh);bpy.context.collection.objects.link(obj)
 # Texture-defined panel edges stay smooth across topology; no jagged face masks.
 material=team.copy();material.name=team.name+' tailored jersey panels'
 image=bpy.data.images.new(material.name,width=1024,height=1024);pixels=[];col=team.diffuse_color[:3]
 def coverage(distance,width):return max(0,min(1,.5+distance/width))
 for y in range(1024):
  for x in range(1024):
   angle=x/1023*math.pi*2;ac=abs(math.cos(angle));v=y/1023;limit=.56+.18*min(1,v/.75)
   central=coverage(limit-ac,.004)*coverage(.855-v,.002)
   shoulder_trim=coverage(.009-abs(v-(.855+.075*ac)),.002)*coverage(.97-ac,.004)
   mix=max(central,shoulder_trim);weave=1+.008*math.sin(x*math.pi/2)*math.sin(y*math.pi/2)
   c=tuple(col[i]*(1-mix)+(.91,.90,.83)[i]*mix for i in range(3));pixels.extend((*(min(1,value*weave) for value in c),1))
 image.pixels=pixels;image.pack();tex=material.node_tree.nodes.new('ShaderNodeTexImage');tex.image=image;material.node_tree.links.new(tex.outputs['Color'],material.node_tree.nodes.get('Principled BSDF').inputs['Base Color'])
 mesh.materials.append(material)
 layer=mesh.uv_layers.new()
 for p in mesh.polygons:
  coords=[]
  for li in p.loop_indices:
   v=mesh.vertices[mesh.loops[li].vertex_index].co;u=(math.atan2(v.y/.11,v.x/.18)%(2*math.pi))/(2*math.pi);coords.append((li,u,(v.z-1.035)/.425))
  if max(t[1] for t in coords)-min(t[1] for t in coords)>.5:coords=[(li,u+1 if u<.5 else u,v) for li,u,v in coords]
  for li,u,v in coords:layer.data[li].uv=(u,v)
 binding(obj,body,rig);smooth(obj)
 sub=obj.modifiers.new('Soft sewn surface','SUBSURF');sub.levels=2
 solid=obj.modifiers.new('Fabric edge thickness','SOLIDIFY');solid.thickness=.0025
 edges_trim(obj,ivory,body,rig)
 return obj

def lettering(body,rig,text,size,position,material):
 c=bpy.data.curves.new('Jersey number','FONT');c.body=text;c.align_x='CENTER';c.size=size;c.extrude=.00025;c.bevel_depth=.0001
 o=bpy.data.objects.new('Embroidered '+text,c);bpy.context.collection.objects.link(o);c.materials.append(material);o.location=position;o.rotation_euler=(math.pi/2,0,math.pi)
 bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');bpy.ops.object.transform_apply(location=True,rotation=True,scale=True);binding(o,body,rig)

def hair_lock(name,points,width,material,body,rig):
 # Swept, tapered mesh locks with a deliberate angular ridge, not cylinders.
 pts=[Vector(p) for p in points];verts=[];faces=[];sides=6
 for j,p in enumerate(pts):
  tangent=(pts[min(j+1,len(pts)-1)]-pts[max(0,j-1)]).normalized()
  across=tangent.cross(Vector((0,1,0)))
  if across.length<.01:across=tangent.cross(Vector((1,0,0)))
  across.normalize();other=tangent.cross(across).normalized();r=width*([.7,1,.8,.45,.01][j])
  for k in range(sides):a=2*math.pi*k/sides;verts.append(p+across*math.cos(a)*r+other*math.sin(a)*r*.72)
 for j in range(len(pts)-1):
  for k in range(sides):faces.append((j*sides+k,j*sides+(k+1)%sides,(j+1)*sides+(k+1)%sides,(j+1)*sides+k))
 mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new(name,mesh);bpy.context.collection.objects.link(o);mesh.materials.append(material);smooth(o);binding(o,body,rig,head=True)

def sports_shoes(rig,team):
 def attach(o,bone):
  g=o.vertex_groups.new(name=bone);g.add(list(range(len(o.data.vertices))),1,'REPLACE');o.parent=rig;m=o.modifiers.new('Foot skin','ARMATURE');m.object=rig
 def cord(name,pts,r,material,bone):
  c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=2
  s=c.splines.new('POLY');s.points.add(len(pts)-1)
  for p,co in zip(s.points,pts):p.co=(*co,1)
  o=bpy.data.objects.new(name,c);bpy.context.collection.objects.link(o);c.materials.append(material)
  bpy.ops.object.select_all(action='DESELECT');o.select_set(True);bpy.context.view_layer.objects.active=o;bpy.ops.object.convert(target='MESH');attach(o,bone)
 for side in ['L','R']:
  bone='J_Bip_'+side+'_Foot';foot=rig.data.bones[bone].head_local;cx,cy=foot.x,foot.y
  n=48;verts=[];faces=[]
  # Sculpted outsole, toe box, upper, and open ankle collar.
  profiles=[(.010,.049,.121,.050),(.027,.053,.126,.050),(.042,.052,.125,.050),(.072,.050,.119,.045),(.099,.045,.105,.035),(.150,.036,.041,0)]
  for j,(z,rx,ry,off) in enumerate(profiles):
   for k in range(n):
    a=k/n*2*math.pi;front=max(0,math.sin(a));height=z-(.022*front if j in [3,4] else 0)
    verts.append((cx+math.cos(a)*rx,cy+off+math.sin(a)*ry,height))
  for j in range(len(profiles)-1):
   for k in range(n):faces.append((j*n+k,j*n+(k+1)%n,(j+1)*n+(k+1)%n,(j+1)*n+k))
  faces.append(tuple(reversed(range(n))))
  mesh=bpy.data.meshes.new('Court trainer geometry');mesh.from_pydata(verts,[],faces);mesh.update();o=bpy.data.objects.new('Volleyball court trainer '+side,mesh);bpy.context.collection.objects.link(o)
  mesh.materials.append(ivory);mesh.materials.append(team);mesh.materials.append(ink)
  for p in mesh.polygons:
   j=p.index//n;k=p.index%n
   p.material_index=2 if j==0 else (1 if j==2 and abs(math.cos(k/n*2*math.pi))>.7 else 0)
  smooth(o);attach(o,bone)
  # A separate tongue and five actual criss-cross laces above the vamp.
  pts=[(cx-.022,cy+.0,.126),(cx,cy+.025,.124),(cx+.022,cy+.0,.126)]
  cord('Padded trainer tongue',pts,.012,team,bone)
  for j in range(5):
   y=cy+.022+j*.014;z=.123-j*.0065;w=.023+j*.001
   cord('Crossed athletic lace',[(cx-w,y,z),(cx+w,y+.012,z-.003)],.0015,ivory,bone)
   cord('Crossed athletic lace',[(cx+w,y,z+.001),(cx-w,y+.012,z-.002)],.0015,ivory,bone)
  cord('Heel pull loop',[(cx-.014,cy-.045,.128),(cx-.014,cy-.054,.164),(cx+.014,cy-.054,.164),(cx+.014,cy-.045,.128)],.002,team,bone)

def imported(gender):
 global hair_prototype
 before=set(bpy.context.scene.objects)
 path=ROOT+'/vendor/'+gender.lower()+'/HairSample_'+gender+'.vrm';temp=os.path.abspath('dist/anime-'+gender+'.glb');shutil.copyfile(path,temp)
 raw=open(path,'rb').read();doc=json.loads(raw[20:20+struct.unpack_from('<I',raw,12)[0]])
 if doc['extensions']['VRM']['meta']['licenseName']!='CC0':raise RuntimeError('Only audited CC0 legacy samples allowed')
 bpy.ops.import_scene.gltf(filepath=temp)
 objs=set(bpy.context.scene.objects)-before;rig=next(o for o in objs if o.type=='ARMATURE');rig.name=gender+' anime athlete rig'
 body=next(o for o in objs if o.type=='MESH' and o.name.startswith('Body'))
 scale=1.456/rig.data.bones['J_Bip_C_Neck'].head_local.z
 # Source proportions are delicate. Broaden athletic shoulders in both mesh and rig.
 def warp(v):
  x,y,z=Vector(v)*scale;shoulder=max(0,1-abs(z-1.39)/.26);return Vector((x*(1+.12*shoulder),y,z))
 for o in objs:
  if o.type=='MESH':
   if o.data.shape_keys:
    for k in o.data.shape_keys.key_blocks:
     for v in k.data:v.co=warp(v.co)
    for v,base in zip(o.data.vertices,o.data.shape_keys.key_blocks[0].data):v.co=base.co
   else:
    for v in o.data.vertices:v.co=warp(v.co)
   o.data.update()
 bpy.context.view_layer.objects.active=rig;bpy.ops.object.mode_set(mode='EDIT')
 for b in rig.data.edit_bones:b.head=warp(b.head);b.tail=warp(b.tail)
 bpy.ops.object.mode_set(mode='OBJECT')
 face=next(o for o in objs if o.type=='MESH' and o.name.startswith('Face'))
 if face.data.shape_keys:
  for group in doc['extensions']['VRM'].get('blendShapeMaster',{}).get('blendShapeGroups',[]):
   preset=group.get('presetName','unknown')
   for entry in group.get('binds',[]):
    if entry.get('mesh')==0 and preset!='unknown':face.data.shape_keys.key_blocks[entry['index']+1].name='cp_'+preset
 iris_ids={i for p in face.data.polygons if 'EyeIris' in face.data.materials[p.material_index].name for i in p.vertices}
 eye_z=sum(face.data.vertices[i].co.z for i in iris_ids)/len(iris_ids)
 def face_shape(v):
  p=v.copy();band=math.exp(-((p.z-eye_z)/.044)**4)
  p.z=eye_z+(p.z-eye_z)*(1-.18*band)
  if .012<abs(p.x)<.095:p.x=math.copysign(.043+(abs(p.x)-.043)*(1-.06*band),p.x)
  low=max(0,min(1,(eye_z-.028-p.z)/.085));p.x*=1-.085*low;p.z-=.012*low
  return p
 if face.data.shape_keys:
  for key in face.data.shape_keys.key_blocks:
   for v in key.data:v.co=face_shape(v.co)
  for v,base in zip(face.data.vertices,face.data.shape_keys.key_blocks[0].data):v.co=base.co
 else:
  for v in face.data.vertices:v.co=face_shape(v.co)
 face.data.update()
 hair=next(o for o in objs if o.type=='MESH' and o.name.startswith('Hair'))
 if gender=='Male':hair_prototype=hair.data.copy()
 else:
  # Use the audited short fringe as the base for a new tied-back sports style.
  # Replace the entire twin-tail/cat-ear sample, not just its inner-ear material.
  tailmesh=hair.data.copy();bm=bmesh.new();bm.from_mesh(tailmesh);seen=set();keep=set()
  for v in bm.verts:
   if v in seen:continue
   todo=[v];group=[];seen.add(v)
   while todo:
    cur=todo.pop();group.append(cur)
    for e in cur.link_edges:
     other=e.other_vert(cur)
     if other not in seen:seen.add(other);todo.append(other)
   if len(group)>80 and min(v.co.x for v in group)>.065*scale and min(v.co.z for v in group)<1.4*scale:keep.update(group)
  if not keep:raise RuntimeError('Audited tied-hair source components not found')
  bmesh.ops.delete(bm,geom=[v for v in bm.verts if v not in keep],context='VERTS')
  for v in bm.verts:v.co.x=(v.co.x-.13*scale)*.7;v.co.y-=.15*scale;v.co.z+=.025
  bm.to_mesh(tailmesh);bm.free()
  tail=bpy.data.objects.new('Textured tied-back ponytail',tailmesh);bpy.context.collection.objects.link(tail);binding(tail,body,rig,head=True);objs.add(tail)
  objs.remove(hair);bpy.data.objects.remove(hair,do_unlink=True)
  hair=bpy.data.objects.new('Hair sports fringe',hair_prototype.copy());bpy.context.collection.objects.link(hair);binding(hair,body,rig,head=True);objs.add(hair)
 # Make all imported texture datablocks independently editable between athletes.
 for o in objs:
  if o.type!='MESH':continue
  for slot in o.material_slots:
   if not slot.material:continue
   slot.material=slot.material.copy();m=slot.material;m.name=gender+' '+m.name
   bs=m.node_tree.nodes.get('Principled BSDF')
   if not bs:
    # The legacy VRM importer creates unlit emission networks. Convert the
    # actual color/alpha textures to PBR before recoloring and GLB export.
    nodes=m.node_tree.nodes;links=m.node_tree.links;em=next((n for n in nodes if n.type=='EMISSION'),None)
    source=em.inputs['Color'].links[0].from_socket if em and em.inputs['Color'].is_linked else None
    tex=next((n for n in nodes if n.type=='TEX_IMAGE'),None)
    bs=nodes.new('ShaderNodeBsdfPrincipled');bs.inputs['Roughness'].default_value=.85
    if source:links.new(source,bs.inputs['Base Color'])
    if tex:links.new(tex.outputs['Alpha'],bs.inputs['Alpha'])
    links.new(bs.outputs[0],nodes.get('Material Output').inputs['Surface'])
   if bs:bs.inputs['Roughness'].default_value=.85
   if 'HAIR' in m.name:
    tex=next((n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'),None)
    if tex:
     img=tex.image.copy();img.name=gender+' tinted hair texture';tex.image=img
     if img.size[0]>1024:img.scale(1024,1024)
     values=list(img.pixels);tint=(.16,.21,.36) if gender=='Male' else (.64,.16,.065)
     for i in range(0,len(values),4):
      lum=max(values[i:i+3])
      for j in range(3):values[i+j]=min(1,lum*tint[j]*2)
     img.pixels=values;img.pack()
   if 'EyeIris' in m.name and gender=='Male':
    tex=next((n for n in m.node_tree.nodes if n.type=='TEX_IMAGE'),None)
    if tex:
     image=tex.image.copy();image.name='Amber athlete iris';tex.image=image
     if image.size[0]>512:image.scale(512,512)
     values=list(image.pixels)
     for i in range(0,len(values),4):
      r,g,b=values[i:i+3];h,s,val=colorsys.rgb_to_hsv(r,g,b)
      if s>.18:values[i:i+3]=colorsys.hsv_to_rgb(.105,min(.88,s),val)
     image.pixels=values;image.pack()
   if 'Shoes' in m.name:
    if bs:
     for link in list(bs.inputs['Base Color'].links):m.node_tree.links.remove(link)
     bs.inputs['Base Color'].default_value=(.91,.90,.83,1)
   if 'FaceBrow' in m.name or 'FaceEyeline' in m.name:
    if bs:bs.inputs['Base Color'].default_value=(.025,.018,.022,1)
  smooth(o)
 # Derive separate, open-neck shirt and shorts from the source body surface.
 team=mat(gender+' team textile',(.015,.27,.28) if gender=='Male' else (.65,.10,.064))
 shirt=garment(body,rig,'Short sleeve jersey',team);shorts=garment(body,rig,'Volleyball shorts',team)
 locks=mat(gender+' sculpted hair locks',(.026,.037,.069) if gender=='Male' else (.18,.043,.016))
 # Bind text against the intact torso so the lettering follows the chest.
 front=.119
 lettering(body,rig,'7' if gender=='Male' else '12',.105,(0,front+.006,1.19),team)
 lettering(body,rig,'RALLY',.026,(0,front+.005,1.335),team)
 # Delete source hoodie/dress/trousers. Retain skin, detailed hands, and shoes.
 # Shirt/shorts fully cover the removed torso/thigh skin; visible limb skin stays.
 if body.data.shape_keys:body.shape_key_clear()
 # Exact hidden cut planes prevent the triangle-shaped shoulder remnants that
 # face-center deletion left sticking out above the clothing.
 source=body.data.copy();parts=[]
 for planes in [[((.25,0,0),(1,0,0))],[((-.25,0,0),(-1,0,0))],[((0,0,1.52),(0,0,1))],[((0,0,.775),(0,0,-1))]]:
  bm=bmesh.new();bm.from_mesh(source)
  bmesh.ops.delete(bm,geom=[f for f in bm.faces if 'CLOTH' in source.materials[f.material_index].name],context='FACES')
  bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=(0,0,.14),plane_no=(0,0,1),clear_inner=True)
  for co,no in planes:bmesh.ops.bisect_plane(bm,geom=list(bm.verts)+list(bm.edges)+list(bm.faces),plane_co=co,plane_no=no,clear_inner=True)
  bmesh.ops.delete(bm,geom=[v for v in bm.verts if not v.link_faces],context='VERTS')
  mesh=source.copy();bm.to_mesh(mesh);bm.free()
  o=body.copy();o.data=mesh;bpy.context.collection.objects.link(o);parts.append(o)
 body.data=parts[0].data
 bpy.data.objects.remove(parts[0],do_unlink=True)
 bpy.ops.object.select_all(action='DESELECT');body.select_set(True)
 for o in parts[1:]:o.select_set(True)
 bpy.context.view_layer.objects.active=body;bpy.ops.object.join()
 if ivory not in body.data.materials[:]:body.data.materials.append(ivory)
 for f in body.data.polygons:
  if f.center.z<.25:f.material_index=list(body.data.materials).index(ivory)
 # A smooth hidden neck extension closes the front collar to the source head.
 neckmat=mat(gender+' neck skin',(.94,.72,.53));vs=[];fs=[]
 for z,r in [(1.41,.054),(1.445,.044),(1.49,.040),(1.535,.044)]:
  for i in range(32):a=i/32*2*math.pi;vs.append((math.cos(a)*r,math.sin(a)*r+.009,z))
 for j in range(3):
  for i in range(32):fs.append((j*32+i,j*32+(i+1)%32,(j+1)*32+(i+1)%32,(j+1)*32+i))
 mesh=bpy.data.meshes.new('Smooth collar neck');mesh.from_pydata(vs,[],fs);mesh.update();o=bpy.data.objects.new('Neck at open collar',mesh);bpy.context.collection.objects.link(o);mesh.materials.append(neckmat);binding(o,body,rig);smooth(o)
 if gender=='Female':
  # Recolor the fitted source scalp itself under the alpha strands. An extra
  # ellipsoid changes the silhouette and cannot match the actual skull surface.
  for scalp in [body]+[obj for obj in objs if obj.type=='MESH' and obj.name.startswith('Face')]:
   scalp.data.materials.append(locks);index=len(scalp.data.materials)-1
   for f in scalp.data.polygons:
    if 'SKIN' in scalp.data.materials[f.material_index].name and f.center.z>1.505 and f.center.y<.035 and abs(f.center.x)<.115:f.material_index=index
 sports_shoes(rig,team)
 # Remove importer helper marker, not the rig / expression controls.
 for o in list(set(bpy.context.scene.objects)-before):
  if o.type=='MESH' and len(o.data.materials)==0:bpy.data.objects.remove(o,do_unlink=True)
 objects=set(bpy.context.scene.objects)-before
 # Bake only clothing surface modifiers, keeping the armature live and facial
 # shape keys intact. Source renders and GLBs then use the same garment mesh.
 for o in objects:
  if o.type!='MESH' or o.data.shape_keys:continue
  bpy.context.view_layer.objects.active=o
  for mod in list(o.modifiers):
   if mod.type!='ARMATURE':bpy.ops.object.modifier_apply(modifier=mod.name)
  if o.name.startswith('Short sleeve jersey'):
   for v in o.data.vertices:
    z=v.co.z;weight=max(0,1-abs(z-1.14)/.15)*max(0,1-abs(v.co.x)/.17)
    if abs(v.co.y)>.04:v.co.y+=math.copysign(weight*(.0023*math.sin(v.co.x*73+z*38)+.0014*math.sin(v.co.x*113-z*31)),v.co.y)
   o.data.update()
 # Batch non-facial surfaces into one weighted object. Export still splits by
 # material, but laces, hems and shoe details no longer each cost a draw call.
 merged=[o for o in objects if o.type=='MESH' and not o.name.startswith('Face')]
 for o in merged:
  if o.data.shape_keys:o.shape_key_clear()
 bpy.ops.object.select_all(action='DESELECT')
 for o in merged:o.select_set(True)
 bpy.context.view_layer.objects.active=body;bpy.ops.object.join();body.name=gender+' athlete body and uniform'
 objects=set(bpy.context.scene.objects)-before
 bpy.ops.object.select_all(action='DESELECT')
 for o in objects:o.select_set(True)
 bpy.context.view_layer.objects.active=rig
 # Game-compatible skinned GLB, with facial morph targets, exported before pose.
 bpy.ops.export_scene.gltf(filepath=OUT+'/anime-athlete-'+gender.lower()+'.glb',export_format='GLB',use_selection=True,export_animations=False,export_morph=True,export_apply=False)
 shutil.copyfile(OUT+'/anime-athlete-'+gender.lower()+'.glb',os.path.abspath('public/volley-assets/anime-athlete-'+gender.lower()+'.glb'))
 return rig,objects

models=[(g,*imported(g)) for g in ['Male','Female']]
# Preview cel lighting on the actual model meshes. GLBs retain PBR material data;
# engine toon shader conversion is intentionally a later integration task.
for m in list(bpy.data.materials):
 if not m.use_nodes:continue
 nodes=m.node_tree.nodes;links=m.node_tree.links;bs=nodes.get('Principled BSDF')
 if not bs:continue
 out=nodes.get('Material Output');base=bs.inputs['Base Color'];alpha=bs.inputs['Alpha']
 color_source=base.links[0].from_socket if base.is_linked else None
 alpha_source=alpha.links[0].from_socket if alpha.is_linked else None
 diffuse=nodes.new('ShaderNodeBsdfDiffuse');diffuse.inputs['Color'].default_value=(1,1,1,1)
 rgb=nodes.new('ShaderNodeShaderToRGB');links.new(diffuse.outputs[0],rgb.inputs[0])
 ramp=nodes.new('ShaderNodeValToRGB');ramp.color_ramp.interpolation='CONSTANT'
 ramp.color_ramp.elements[0].position=.28;ramp.color_ramp.elements[0].color=(.46,.40,.42,1)
 ramp.color_ramp.elements[1].position=.62;ramp.color_ramp.elements[1].color=(1,1,1,1)
 e=ramp.color_ramp.elements.new(.43);e.color=(.79,.75,.74,1)
 links.new(rgb.outputs[0],ramp.inputs[0])
 mult=nodes.new('ShaderNodeMixRGB');mult.blend_type='MULTIPLY';mult.inputs[0].default_value=1
 if color_source:links.new(color_source,mult.inputs[1])
 else:mult.inputs[1].default_value=base.default_value
 links.new(ramp.outputs[0],mult.inputs[2]);emit=nodes.new('ShaderNodeEmission');links.new(mult.outputs[0],emit.inputs[0])
 if alpha_source:
  transparent=nodes.new('ShaderNodeBsdfTransparent');mix=nodes.new('ShaderNodeMixShader');links.new(alpha_source,mix.inputs[0]);links.new(transparent.outputs[0],mix.inputs[1]);links.new(emit.outputs[0],mix.inputs[2]);links.new(mix.outputs[0],out.inputs[0]);m.surface_render_method='DITHERED'
 else:links.new(emit.outputs[0],out.inputs[0])

# Native pose: first lower T-pose arms using world-space bone direction changes.
def aim(rig,name,child,target):
 b=rig.pose.bones[name];c=rig.pose.bones[child];bpy.context.view_layer.update()
 current=c.head-b.head;desired=Vector(target)-b.head
 q=current.rotation_difference(desired);matrix=b.matrix.copy();loc=matrix.translation.copy();matrix=q.to_matrix().to_4x4()@matrix;matrix.translation=loc;b.matrix=matrix;bpy.context.view_layer.update()

for gender,rig,objects in models:
 for side,sign in [('L',-1),('R',1)]:
  aim(rig,'J_Bip_'+side+'_UpperArm','J_Bip_'+side+'_LowerArm',(sign*.23,.015,1.13))
  aim(rig,'J_Bip_'+side+'_LowerArm','J_Bip_'+side+'_Hand',(sign*.29,.12,.91))
 rig.location.x=-.47 if gender=='Male' else .47
 rig.rotation_euler.z=.09 if gender=='Male' else -.09

floor=mat('Studio warm neutral',(.36,.39,.39));bpy.ops.mesh.primitive_plane_add(size=200);bpy.context.object.data.materials.append(floor)
scene=bpy.context.scene
# EEVEE is required by the preview's Shader-to-RGB cel material.
scene.render.engine='BLENDER_EEVEE_NEXT'
scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.65,.69,.73,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.4
def area(name,loc,power,size):
 d=bpy.data.lights.new(name,'AREA');d.energy=power;d.shape='DISK';d.size=size;o=bpy.data.objects.new(name,d);bpy.context.collection.objects.link(o);o.location=loc;o.rotation_euler=(Vector((0,0,1.1))-o.location).to_track_quat('-Z','Y').to_euler()
area('Large key',(-3,4,5),650,4);area('Soft fill',(3,1,3),200,3)
cam=bpy.data.cameras.new('Model inspection camera');camera=bpy.data.objects.new('Model inspection camera',cam);bpy.context.collection.objects.link(camera);scene.camera=camera
scene.render.image_settings.file_format='PNG';scene.render.resolution_percentage=100;scene.render.film_transparent=False;scene.view_settings.view_transform='Standard'
def shot(name,pos,target,lens,w,h):
 camera.location=pos;camera.rotation_euler=(Vector(target)-camera.location).to_track_quat('-Z','Y').to_euler();cam.lens=lens;scene.render.resolution_x=w;scene.render.resolution_y=h;scene.render.filepath=os.path.abspath('dist/'+name+'.png');bpy.ops.render.render(write_still=True)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=ROOT+'/anime-athletes.blend',compress=True)
shot('anime-athletes-pair',(2.6,6,2.5),(0,0,.96),79,1200,1100)
for gender,rig,objects in models:
 hidden=[]
 for g,r,obs in models:
  if g!=gender:
   for o in obs:hidden.append((o,o.hide_render));o.hide_render=True
 x=rig.location.x
 shot('anime-'+gender.lower()+'-portrait',(x+.34,2.7,1.71),(x,.02,1.53),100,900,1050)
 for o,h in hidden:o.hide_render=h
json.dump({'status':'model studies; separate opt-in local preview; not deployed','source':'Legacy VRoid HairSample_Male and HairSample_Female, CC0','models':[{'gender':g,'bones':len(r.data.bones),'meshes':sum(o.type=='MESH' for o in objects)} for g,r,objects in models]},open(OUT+'/manifest.json','w'),indent=2)
print('Completed actual Blender meshes, rigged GLB exports, packed source and native review renders.',flush=True)
