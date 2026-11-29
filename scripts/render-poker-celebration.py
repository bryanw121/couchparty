"""Inspect the actual animated Three meshes in native Blender; lighting differs."""
import bpy, json, array, base64, math, os
from mathutils import Vector
bpy.ops.object.select_all(action='SELECT');bpy.ops.object.delete(use_global=False)
source=json.load(open('dist/poker-celebration-scene.json'))
def decode(s,t):
 a=array.array(t);a.frombytes(base64.b64decode(s));return a
for i,p in enumerate(source['meshes']):
 v=decode(p['position'],'f');idx=decode(p['index'],'I')
 geo=bpy.data.meshes.new('Runtime geometry');geo.from_pydata([(v[k],-v[k+2],v[k+1]) for k in range(0,len(v),3)],[],[idx[k:k+3] for k in range(0,len(idx),3)]);geo.update()
 n=decode(p['normal'],'f');geo.normals_split_custom_set_from_vertices([(n[k],-n[k+2],n[k+1]) for k in range(0,len(n),3)])
 if p['uv']:
  uv=decode(p['uv'],'f');layer=geo.uv_layers.new()
  for loop in geo.loops:layer.data[loop.index].uv=(uv[loop.vertex_index*2],uv[loop.vertex_index*2+1])
 mat=bpy.data.materials.new('Runtime surface');mat.use_nodes=True;bs=mat.node_tree.nodes.get('Principled BSDF');bs.inputs['Base Color'].default_value=(*p['color'],1);bs.inputs['Roughness'].default_value=p['roughness'];bs.inputs['Metallic'].default_value=p['metalness']
 if p['texture']:
  path=os.path.abspath('dist/poker-tex-'+str(i)+'.png');open(path,'wb').write(base64.b64decode(p['texture']));tex=mat.node_tree.nodes.new('ShaderNodeTexImage');tex.image=bpy.data.images.load(path);mat.node_tree.links.new(tex.outputs['Color'],bs.inputs['Base Color'])
 ob=bpy.data.objects.new('Actual runtime mesh',geo);bpy.context.collection.objects.link(ob);geo.materials.append(mat)
scene=bpy.context.scene;scene.world.use_nodes=True;bg=scene.world.node_tree.nodes.get('Background');bg.inputs[0].default_value=(.025,.02,.065,1);bg.inputs[1].default_value=.6
for name,pos,color,power,size in [('Warm key',(-4,-6,7),(1,.82,.64),1600,6),('Cool fill',(5,-3,4),(.55,.65,1),1100,5),('Rim',(0,4,6),(.7,.5,1),1700,4)]:
 data=bpy.data.lights.new(name,'AREA');data.energy=power;data.color=color;data.shape='DISK';data.size=size;ob=bpy.data.objects.new(name,data);bpy.context.collection.objects.link(ob);ob.location=pos;ob.rotation_euler=(Vector((0,0,1))-ob.location).to_track_quat('-Z','Y').to_euler()
data=bpy.data.cameras.new('Runtime camera');cam=bpy.data.objects.new('Runtime camera',data);bpy.context.collection.objects.link(cam);p=source['camera']['position'];target=source['camera']['target'];cam.location=(p[0],-p[2],p[1]);cam.rotation_euler=(Vector((target[0],-target[2],target[1]))-cam.location).to_track_quat('-Z','Y').to_euler();data.lens=36/(2*math.tan(math.radians(source['camera']['fov'])/2)*16/9);scene.camera=cam
scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=True;scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100;scene.view_settings.view_transform='AgX';scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/poker-'+source['kind']+'.png');bpy.ops.render.render(write_still=True)
print('Native inspection of actual animation geometry:',source['kind'],flush=True)
