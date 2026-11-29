import bpy,os
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'))
bpy.context.scene.render.filepath=os.path.abspath('dist/volley-blender-athletes.png')
bpy.ops.render.render(write_still=True)
print('Rendered finalized player pair with runtime-equivalent material cutoffs',flush=True)
