"""Decode rendered MP4s natively to inspect actual encoded frames."""
import bpy, os
scene=bpy.context.scene;scene.render.resolution_x=480;scene.render.resolution_y=270;scene.render.resolution_percentage=100
scene.render.image_settings.file_format='PNG';scene.view_settings.view_transform='Standard'
scene.render.use_sequencer=True;editor=scene.sequence_editor_create()
os.makedirs('dist/menu-decoded',exist_ok=True)
for game in ['poker','kart','kart-50','kart-100','kart-150','volley']:
 for strip in list(editor.strips):editor.strips.remove(strip)
 clip=editor.strips.new_movie(game,os.path.abspath('public/menu-previews/'+game+'.mp4'),channel=1,frame_start=1)
 expected=192 if game=='kart' else 96 if game.startswith('kart-') else 60
 assert clip.frame_final_duration==expected,(game,clip.frame_final_duration)
 for frame in ([1,16,52,84,100,142,182,192] if game=='kart' else [1,24,48,72,96] if game.startswith('kart-') else [1,20,40,60]):
  scene.frame_set(frame);scene.render.filepath=os.path.abspath('dist/menu-decoded/'+game+'-'+str(frame)+'.png');bpy.ops.render.render(write_still=True)
 print('Verified encoded frames:',game,clip.frame_final_duration,flush=True)
