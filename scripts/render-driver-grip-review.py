"""Close-up native rendering of the live runtime IK, using its baked bone tracks."""
import bpy,os,sys,math
from mathutils import Vector,Quaternion
if '--grip-review' not in sys.argv:sys.argv.append('--grip-review')
source=open('scripts/render-racing-menu.py',encoding='utf8').read();exec(source[:source.index("grass=mat(")],globals())
for i,(root,_,_,_) in enumerate(racers):root.location.x=i*3
# Repeat the 49-keyframe bake over each 48-frame section of the close-up film.
for action in bpy.data.actions:
 for curve in action.fcurves:
  for point in list(curve.keyframe_points):
   if point.co.x<.5:curve.keyframe_points.remove(point,fast=True)
  curve.update();curve.modifiers.new('CYCLES')
floor=mat('Studio floor',(.06,.09,.14),.7);cube('Floor',(3,0,-.24),(15,12,.4),floor,.1)
scene.world.use_nodes=True;scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.1,.15,.23,1);scene.world.node_tree.nodes['Background'].inputs[1].default_value=.6
for position,power,size in [((0,-3,5),700,5),((5,1,4),800,4)]:
 data=bpy.data.lights.new('Studio softbox','AREA');data.energy=power;data.size=size;ob=bpy.data.objects.new('Studio softbox',data);scene.collection.objects.link(ob);ob.location=position;ob.rotation_euler=(Vector((3,0,.7))-ob.location).to_track_quat('-Z','Y').to_euler()
data=bpy.data.cameras.new('Grip close-up');camera=bpy.data.objects.new('Grip close-up',data);scene.collection.objects.link(camera);scene.camera=camera;data.lens=53
for frame in range(1,145):
 i=min(2,(frame-1)//48);origin=Vector((i*3,0,0));target=origin+Vector((0,-.12,.95));position=origin+Vector((-1.12,-1.75,1.82))
 key(camera,frame,location=position,rotation_euler=(target-position).to_track_quat('-Z','Y').to_euler())
 for root,_,pivots,_ in racers:key(pivots['steering'],frame,rotation_quaternion=Quaternion(convert(root['steering_axis']),root['steering_angles'][(frame-1)%48]))
scene.render.engine='CYCLES';scene.cycles.samples=12;scene.cycles.use_denoising=True;scene.render.resolution_x=512;scene.render.resolution_y=384;scene.render.resolution_percentage=100;scene.render.fps=24;scene.frame_start=1;scene.frame_end=144;scene.view_settings.view_transform='AgX';scene.view_settings.look='AgX - Medium High Contrast'
sys.path.insert(0,os.path.abspath('scripts'))
from driver_grip_validation import validate_grips
validate_grips(racers,144)
os.makedirs('dist/driver-grip-review',exist_ok=True)
if '--still' in sys.argv:
 for frame in [1,13,37,61,85,109,133]:
  scene.frame_set(frame);scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/driver-grip-review/gripping-'+str(frame)+'.png');bpy.ops.render.render(write_still=True)
else:
 scene.render.image_settings.file_format='FFMPEG';scene.render.ffmpeg.format='MPEG4';scene.render.ffmpeg.codec='H264';scene.render.ffmpeg.constant_rate_factor='MEDIUM';scene.render.ffmpeg.ffmpeg_preset='GOOD';scene.render.filepath=os.path.abspath('dist/driver-grip-review/gripping.mp4');bpy.ops.render.render(animation=True)
print('Rendered actual rigged drivers and wheel contact',flush=True)
