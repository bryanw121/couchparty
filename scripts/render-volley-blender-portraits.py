"""Large native Blender close-ups of the exact exported character assets."""
import bpy, os
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'))
scene=bpy.context.scene;camera=scene.camera
rigs=[o for o in scene.objects if o.type=='ARMATURE']
for rig in rigs:
 gender='male' if rig.location.x<0 else 'female'
 originals=[]
 for other in rigs:
  if other==rig:continue
  for o in [other]+list(other.children_recursive):originals.append((o,o.hide_render));o.hide_render=True
 x=rig.location.x;camera.location=(x+.6,-2.45,1.7);camera.rotation_euler=(Vector((x,0,1.43))-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.lens=94
 scene.render.resolution_x=900;scene.render.resolution_y=1050;scene.render.filepath=os.path.abspath('dist/volley-blender-'+gender+'-portrait.png');bpy.ops.render.render(write_still=True)
 for o,hidden in originals:o.hide_render=hidden
print('Rendered large Blender portraits',flush=True)
