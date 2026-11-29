"""Render a real rig pose and rear inspection, not an image-generation mockup."""
import bpy, os, math
from mathutils import Vector
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('art-source/volley-anime/anime-athletes.blend'))
scene=bpy.context.scene;camera=scene.camera;scene.render.resolution_x=1100;scene.render.resolution_y=1100
def shot(name,pos,target):
 camera.location=pos;camera.rotation_euler=(Vector(target)-camera.location).to_track_quat('-Z','Y').to_euler();camera.data.lens=75;scene.render.filepath=os.path.abspath('dist/'+name+'.png');bpy.ops.render.render(write_still=True)
shot('anime-athletes-rear',(-2.8,-5,2.15),(0,0,1.0))
rigs=[o for o in scene.objects if o.type=='ARMATURE']
def aim(rig,name,child,target):
 b=rig.pose.bones[name];c=rig.pose.bones[child];bpy.context.view_layer.update();current=c.head-b.head;desired=Vector(target)-b.head
 q=current.rotation_difference(desired);m=b.matrix.copy();loc=m.translation.copy();m=q.to_matrix().to_4x4()@m;m.translation=loc;b.matrix=m;bpy.context.view_layer.update()
for rig in rigs:
 male=rig.name.startswith('Male')
 for side,sign in [('L',-1),('R',1)]:
  elbow=(sign*.25,.04,1.67) if not male or side=='R' else (sign*.27,.12,1.35)
  wrist=(sign*.18,.13,1.94) if not male or side=='R' else (sign*.39,.25,1.43)
  aim(rig,'J_Bip_'+side+'_UpperArm','J_Bip_'+side+'_LowerArm',elbow)
  aim(rig,'J_Bip_'+side+'_LowerArm','J_Bip_'+side+'_Hand',wrist)
 # Inspect deformation with a small athletic knee bend too.
 for side,sign in [('L',-1),('R',1)]:
  aim(rig,'J_Bip_'+side+'_UpperLeg','J_Bip_'+side+'_LowerLeg',(sign*.13,.055,.57))
  aim(rig,'J_Bip_'+side+'_LowerLeg','J_Bip_'+side+'_Foot',(sign*.16,.01,.12))
shot('anime-athletes-action',(2.2,5,2.3),(0,0,1.08))
print('Rendered real model rear and arm/leg deformation studies',flush=True)
