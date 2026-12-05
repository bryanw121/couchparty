import bpy,json
from mathutils import Vector
def validate_grips(racers,frames):
 fits=json.load(open('web/kart/game/driver-grips.json'));maximum=0
 for frame in range(1,frames+1):
  bpy.context.scene.frame_set(frame);bpy.context.view_layer.update()
  for root,body,pivots,_ in racers:
   fit=fits[root.name.lower()];rig=next(o for o in root.children_recursive if o.type=='ARMATURE')
   for side,arm in fit['arms'].items():
    p=arm['grip'];original=Vector((p[0],-p[2],p[1]));original=rig.matrix_world.inverted()@(body.matrix_world@original)
    bone=rig.data.bones[arm['bones'][2]];pose=rig.pose.bones[bone.name]
    actual=rig.matrix_world@(pose.matrix@(bone.matrix_local.inverted()@original))
    target=pivots['steering'].matrix_world@Vector(((-1 if side=='L' else 1)*fit['wheel']['radius'],0,0))
    error=(actual-target).length;maximum=max(maximum,error)
    assert error<.003,('Rendered glove loses wheel',root.name,frame,side,error)
 print('PASS native rendered glove/rim contact across',frames,'frames; maximum error',maximum,flush=True)
