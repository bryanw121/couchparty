import bpy,bmesh,json,os,shutil
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
shutil.copyfile('art-source/volley-anime/vendor/female/HairSample_Female.vrm','dist/anime-hair-source.glb')
bpy.ops.import_scene.gltf(filepath=os.path.abspath('dist/anime-hair-source.glb'))
hair=next(o for o in bpy.context.scene.objects if o.type=='MESH' and o.name.startswith('Hair'))
bm=bmesh.new();bm.from_mesh(hair.data);seen=set();parts=[]
for v in bm.verts:
 if v in seen:continue
 todo=[v];group=[];seen.add(v)
 while todo:
  cur=todo.pop();group.append(cur)
  for e in cur.link_edges:
   other=e.other_vert(cur)
   if other not in seen:seen.add(other);todo.append(other)
 parts.append({'verts':len(group),'min':[min(v.co[a] for v in group) for a in range(3)],'max':[max(v.co[a] for v in group) for a in range(3)],'mat':list({f.material_index for v in group for f in v.link_faces})})
json.dump(parts,open('dist/anime-hair-parts.json','w'),indent=2)
for o in bpy.context.scene.objects:
 if o.type=='ARMATURE':print('HEAD',o.data.bones['J_Bip_C_Head'].head_local[:],'NECK',o.data.bones['J_Bip_C_Neck'].head_local[:])
 if o.type=='MESH' and o.name.startswith('Face'):print('FACE',[[min(v.co[a] for v in o.data.vertices) for a in range(3)],[max(v.co[a] for v in o.data.vertices) for a in range(3)]])
print('HAIR_COMPONENTS',len(parts))
