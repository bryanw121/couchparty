"""Decode every class film, export review frames and small inline-preview copies."""
import bpy, os
scene=bpy.context.scene
scene.render.use_sequencer=True
scene.view_settings.view_transform='Standard'
scene.render.resolution_percentage=100
scene.render.resolution_x=512;scene.render.resolution_y=288
scene.render.fps=24;scene.frame_start=1;scene.frame_end=96
editor=scene.sequence_editor_create()
os.makedirs('dist/speed-review',exist_ok=True)
for cc in ['50','100','150']:
 for strip in list(editor.strips):editor.strips.remove(strip)
 clip=editor.strips.new_movie(cc,os.path.abspath('public/menu-previews/kart-'+cc+'.mp4'),channel=1,frame_start=1)
 assert clip.frame_final_duration==96,(cc,clip.frame_final_duration)
 scene.render.resolution_x=512;scene.render.resolution_y=288
 for frame in [1,24,48,72,96]:
  scene.frame_set(frame);scene.render.image_settings.file_format='PNG';scene.render.filepath=os.path.abspath('dist/speed-review/'+cc+'-'+str(frame)+'.png');bpy.ops.render.render(write_still=True)
 scene.render.resolution_x=320;scene.render.resolution_y=180
 scene.render.image_settings.file_format='FFMPEG';scene.render.ffmpeg.format='MPEG4';scene.render.ffmpeg.codec='H264';scene.render.ffmpeg.constant_rate_factor='MEDIUM';scene.render.ffmpeg.ffmpeg_preset='GOOD';scene.render.filepath=os.path.abspath('dist/speed-review/'+cc+'.mp4');bpy.ops.render.render(animation=True)
 print('Verified and transcoded',cc,'96 frames',flush=True)
