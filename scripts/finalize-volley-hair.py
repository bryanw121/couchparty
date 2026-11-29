"""Keep native and runtime hair factors identical; preserve the strand normals."""
import bpy,os,json,struct
bpy.ops.wm.open_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'))
for m in bpy.data.materials:
 if m.name.startswith('Performance ') and m.use_nodes:
  bs=m.node_tree.nodes.get('Principled BSDF');links=list(bs.inputs['Alpha'].links)
  if links and not (links[0].from_node.type=='MATH' and links[0].from_node.operation=='GREATER_THAN'):
   source=links[0].from_socket;m.node_tree.links.remove(links[0]);cut=m.node_tree.nodes.new('ShaderNodeMath');cut.operation='GREATER_THAN';cut.inputs[1].default_value=.5;m.node_tree.links.new(source,cut.inputs[0]);m.node_tree.links.new(cut.outputs[0],bs.inputs['Alpha'])
 if 'Hair' not in m.name or not m.use_nodes:continue
 bs=m.node_tree.nodes.get('Principled BSDF')
 if not bs:continue
 for link in list(bs.inputs['Base Color'].links):m.node_tree.links.remove(link)
 bs.inputs['Base Color'].default_value=(.03,.018,.01,1);bs.inputs['Roughness'].default_value=.43
for gender in ['male','female']:
 path='public/volley-assets/athlete-'+gender+'.glb';data=open(path,'rb').read();n=struct.unpack_from('<I',data,12)[0];doc=json.loads(data[20:20+n]);binary=data[20+n:]
 for m in doc['materials']:
  if 'Hair' not in m.get('name',''):continue
  p=m.setdefault('pbrMetallicRoughness',{});p.pop('baseColorTexture',None);p['baseColorFactor']=[.03,.018,.01,1];p['roughnessFactor']=.43
 encoded=json.dumps(doc,separators=(',',':')).encode();encoded+=b' '*((-len(encoded))%4);open(path,'wb').write(struct.pack('<III',0x46546c67,2,20+len(encoded)+len(binary))+struct.pack('<II',len(encoded),0x4e4f534a)+encoded+binary)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art-source/volley/beach-athletes.blend'),compress=True)
print('Native and runtime hair factors synchronized',flush=True)
