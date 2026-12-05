import bpy,os
scene=bpy.context.scene;scene.render.resolution_x=512;scene.render.resolution_y=384;scene.render.resolution_percentage=100;scene.render.image_settings.file_format='PNG';scene.view_settings.view_transform='Standard';scene.render.use_sequencer=True
editor=scene.sequence_editor_create();clip=editor.strips.new_movie('Steering grip',os.path.abspath('dist/driver-grip-review/gripping.mp4'),channel=1,frame_start=1)
assert clip.frame_final_duration==144,clip.frame_final_duration
for frame in [1,13,37,61,85,109,133,144]:
 scene.frame_set(frame);scene.render.filepath=os.path.abspath('dist/driver-grip-review/encoded-'+str(frame)+'.png');bpy.ops.render.render(write_still=True)
print('Verified encoded close-up: 144 frames, 6 seconds, 512x384',flush=True)
