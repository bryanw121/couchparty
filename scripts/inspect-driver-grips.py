import bpy,os,json,math
from mathutils import Vector
out='dist/driver-grip-review';os.makedirs(out,exist_ok=True);stats={}
for who in ['mario','luigi','peach']:
 bpy.ops.wm.read_factory_settings(use_empty=True)
 bpy.ops.import_scene.gltf(filepath=os.path.abspath('public/models/drivers/'+who+'.glb'))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
 points=[o.matrix_world@v.co for o in meshes for v in o.data.vertices]
 stats[who]={'bounds':[[min(p[i] for p in points),max(p[i] for p in points)] for i in range(3)],'materials':[[m.name for m in o.data.materials] for o in meshes],'vertices':len(points)}
 scene=bpy.context.scene;world=bpy.data.worlds.new('World');scene.world=world;world.use_nodes=True;world.node_tree.nodes['Background'].inputs[0].default_value=(.2,.25,.35,1);world.node_tree.nodes['Background'].inputs[1].default_value=.6
 for location,power in [((3,-4,5),350),((-3,-2,3),220)]:
  data=bpy.data.lights.new('Light','AREA');data.energy=power;data.size=3;light=bpy.data.objects.new('Light',data);scene.collection.objects.link(light);light.location=location;light.rotation_euler=(Vector((0,0,.8))-light.location).to_track_quat('-Z','Y').to_euler()
 # Existing kart wheel, converted from Three.js into Blender coordinates.
 bpy.ops.mesh.primitive_torus_add(major_radius=.155,minor_radius=.026,major_segments=40,minor_segments=12,location=(0,-.27,.64),rotation=(math.pi/2-.5,0,0));wheel=bpy.context.object
 mat=bpy.data.materials.new('Wheel cyan');mat.diffuse_color=(0,.8,1,1);wheel.data.materials.append(mat)
 camera_data=bpy.data.cameras.new('Camera');camera=bpy.data.objects.new('Camera',camera_data);scene.collection.objects.link(camera);scene.camera=camera;camera_data.type='ORTHO';camera_data.ortho_scale=1.65
 scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=True;scene.render.resolution_x=640;scene.render.resolution_y=640;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.view_settings.view_transform='AgX'
 for view,pos in [('front',(0,-4,.8)),('side',(4,0,.8))]:
  camera.location=pos;camera.rotation_euler=(Vector((0,-.05,.8))-camera.location).to_track_quat('-Z','Y').to_euler();scene.render.filepath=os.path.abspath(out+'/'+who+'-'+view+'.png');bpy.ops.render.render(write_still=True)
json.dump(stats,open(out+'/stats.json','w'),indent=2)
print(json.dumps(stats),flush=True)
