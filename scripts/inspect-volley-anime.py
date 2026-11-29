import bpy, os, json, shutil
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
path=os.path.abspath('art-source/volley-anime/vendor/male/HairSample_Male.vrm')
shutil.copyfile(path,'dist/anime-import.glb')
bpy.ops.import_scene.gltf(filepath=os.path.abspath('dist/anime-import.glb'))
rows=[]
for o in bpy.context.scene.objects:
 r={'name':o.name,'type':o.type,'matrix':[list(x) for x in o.matrix_world]}
 if o.type=='MESH':
  r['materials']=[m.name for m in o.data.materials];r['vertices']=len(o.data.vertices)
  r['bounds']=[list(o.matrix_world@Vector(c)) for c in o.bound_box]
  r['parts']=[{'material':m.name,'bounds':[[min((o.matrix_world@o.data.vertices[i].co)[axis] for p in o.data.polygons if p.material_index==j for i in p.vertices) for axis in range(3)],[max((o.matrix_world@o.data.vertices[i].co)[axis] for p in o.data.polygons if p.material_index==j for i in p.vertices) for axis in range(3)]]} for j,m in enumerate(o.data.materials)]
 if o.type=='ARMATURE':r['bones']=[{'name':b.name,'head':list(b.head_local),'tail':list(b.tail_local)} for b in o.data.bones]
 rows.append(r)
json.dump(rows,open('dist/anime-inspection.json','w'),indent=2)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('dist/anime-inspection.blend'))
