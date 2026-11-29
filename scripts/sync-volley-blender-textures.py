"""Round-trip verification: use the exact embedded game textures in the .blend."""
import bpy,json,struct,os
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'))
out=os.path.abspath('art-source/volley/derived-textures');os.makedirs(out,exist_ok=True)
images={}
for gender in ['male','female']:
 data=open('public/volley-assets/athlete-'+gender+'.glb','rb').read();size=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+size]);binary=28+size
 for image in doc['images']:
  view=doc['bufferViews'][image['bufferView']];start=binary+view.get('byteOffset',0);name=image['name'];path=out+'/'+gender+'-'+name+'.png';open(path,'wb').write(data[start:start+view['byteLength']]);images[name]=path
count=0
for mat in bpy.data.materials:
 if not mat.use_nodes:continue
 for node in mat.node_tree.nodes:
  if node.type!='TEX_IMAGE' or not node.image:continue
  name=node.image.name;key=name if name in images else name.rsplit('.',1)[0]
  if key not in images:continue
  colorspace=node.image.colorspace_settings.name;node.image=bpy.data.images.load(images[key],check_existing=True);node.image.colorspace_settings.name=colorspace;count+=1
for image in list(bpy.data.images):
 if image.users==0:bpy.data.images.remove(image)
bpy.ops.file.pack_all();bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'),compress=True)
print('Synchronized',count,'material image nodes with exact embedded runtime textures',flush=True)
