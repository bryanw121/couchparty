"""Native inspection of actual runtime geometry; not a browser screenshot."""
import bpy, json, array, base64, math, os
from mathutils import Vector, Quaternion
bpy.ops.object.select_all(action='SELECT'); bpy.ops.object.delete(use_global=False)
source=json.load(open('dist/volley-scene.json'))
def decode(s,t):
 a=array.array(t); a.frombytes(base64.b64decode(s)); return a
for i,part in enumerate(source['meshes']):
 p=decode(part['position'],'f'); idx=decode(part['index'],'I')
 vertices=[(p[k],-p[k+2],p[k+1]) for k in range(0,len(p),3)]
 geo=bpy.data.meshes.new('Runtime mesh');geo.from_pydata(vertices,[],[idx[k:k+3] for k in range(0,len(idx),3)]);geo.update()
 if part['normal']:
  n=decode(part['normal'],'f');geo.normals_split_custom_set_from_vertices([(n[k],-n[k+2],n[k+1]) for k in range(0,len(n),3)])
 if part['uv']:
  uv=decode(part['uv'],'f');layer=geo.uv_layers.new()
  for loop in geo.loops:
   v=uv[loop.vertex_index*2+1];layer.data[loop.index].uv=(uv[loop.vertex_index*2],v if part.get('flipY',True) else 1-v)
 mat=bpy.data.materials.new('Runtime surface');mat.diffuse_color=(*part['color'],part['opacity']);mat.use_nodes=True
 bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*part['color'],1);bs.inputs['Roughness'].default_value=part['roughness'];bs.inputs['Alpha'].default_value=part['opacity']
 if part['texture']:
  path=os.path.abspath('dist/volley-tex-'+str(i)+'.png');open(path,'wb').write(base64.b64decode(part['texture']))
  img=bpy.data.images.load(path);tex=mat.node_tree.nodes.new('ShaderNodeTexImage');tex.image=img;mat.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
  if part.get('alphaTest',0):
   cut=mat.node_tree.nodes.new('ShaderNodeMath');cut.operation='GREATER_THAN';cut.inputs[1].default_value=part['alphaTest'];mat.node_tree.links.new(tex.outputs['Alpha'],cut.inputs[0]);mat.node_tree.links.new(cut.outputs[0],bs.inputs['Alpha'])
  else:mat.node_tree.links.new(tex.outputs['Alpha'],bs.inputs['Alpha'])
 ob=bpy.data.objects.new('Runtime mesh '+str(i),geo);bpy.context.collection.objects.link(ob);geo.materials.append(mat)
for group in source['lines']:
 mat=bpy.data.materials.new('Net cord');mat.diffuse_color=(*group['color'],1)
 for j in range(0,len(group['verts']),2):
  a,b=group['verts'][j:j+2];a=Vector((a[0],-a[2],a[1]));b=Vector((b[0],-b[2],b[1]));d=b-a
  bpy.ops.mesh.primitive_cylinder_add(vertices=6,radius=.009,depth=d.length,location=(a+b)/2);ob=bpy.context.object;ob.rotation_euler=d.to_track_quat('Z','Y').to_euler();ob.data.materials.append(mat)
scene=bpy.context.scene;scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.42,.7,.7,1);bg.inputs[1].default_value=.65
data=bpy.data.lights.new('Sun','SUN');data.energy=2;data.angle=.14;ob=bpy.data.objects.new('Sun',data);bpy.context.collection.objects.link(ob);ob.location=(-12,-8,22);ob.rotation_euler=(Vector((0,0,0))-ob.location).to_track_quat('-Z','Y').to_euler()
data=bpy.data.cameras.new('Runtime camera');cam=bpy.data.objects.new('Runtime camera',data);bpy.context.collection.objects.link(cam)
p=source['camera']['position'];target=source['camera'].get('target',[0,.3,0]);cam.location=(p[0],-p[2],p[1]);cam.rotation_euler=(Vector((target[0],-target[2],target[1]))-cam.location).to_track_quat('-Z','Y').to_euler();data.lens=36/(2*math.tan(math.radians(source['camera']['fov'])/2)*source['camera']['aspect']);scene.camera=cam
scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True;scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
if source['camera']['aspect']==1:scene.render.resolution_x=720
scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/volley-runtime-review.png');bpy.ops.render.render(write_still=True)
print('Rendered actual Beach Rally meshes for native inspection',flush=True)
