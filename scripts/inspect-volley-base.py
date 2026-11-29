import bpy, os, json
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
root='dist/volley-base-standard/Universal Base Characters[Standard]'
source=root+'/Base Characters/Godot - UE/Superhero_Male_FullBody.gltf'
bpy.ops.import_scene.gltf(filepath=os.path.abspath(source))
data=[]
for o in bpy.context.scene.objects:
 row={'name':o.name,'type':o.type,'location':list(o.location),'scale':list(o.scale),'dimensions':list(o.dimensions)}
 if o.type=='MESH':
  row['vertices']=len(o.data.vertices);row['materials']=[m.name for m in o.data.materials]
  row['bounds']=[list(o.matrix_world@Vector(c)) for c in o.bound_box]
  row['groups']=[g.name for g in o.vertex_groups]
 if o.type=='ARMATURE':row['bones']=[{'name':b.name,'head':list(b.head_local),'tail':list(b.tail_local)} for b in o.data.bones]
 data.append(row)
json.dump(data,open('dist/volley-base-inspection.json','w'),indent=2)
print('Imported base; wrote inspection',flush=True)
