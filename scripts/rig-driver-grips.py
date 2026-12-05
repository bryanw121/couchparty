"""Add weighted steering-arm joints without changing the existing faces/textures."""
import bpy,os,json,subprocess,math
from mathutils import Vector
SOURCE='51941dd09e5befe6549600deb1987c20f4781937'
SPECS={
 'mario':{'shoulder':(.215,.245,.80),'elbow':(.225,.11,.79),'wrist':(.185,-.005,.785),'grip':(.171,-.132,.782),'wheel':(.171,.005,.782),'radius':(.09,.075,.105)},
 'luigi':{'shoulder':(.18,.255,.87),'elbow':(.195,.125,.87),'wrist':(.175,-.005,.88),'grip':(.170,-.1155,.8803),'wheel':(.170,.01,.8803),'radius':(.07,.06,.09)},
 'peach':{'shoulder':(.165,.25,.94),'elbow':(.22,.12,.79),'wrist':(.145,.05,.85),'grip':(.14,-.04,.85),'wheel':(.14,-.02,.85),'radius':(.075,.045,.06)},
}
def smooth(a,b,v):
 t=max(0,min(1,(v-a)/(b-a)));return t*t*(3-2*t)
def segment_distance(p,a,b):
 d=b-a;t=max(0,min(1,(p-a).dot(d)/d.length_squared));return (p-a-d*t).length
def three(p):return [p[0],p[2],-p[1]]
os.makedirs('dist/driver-grip-sources',exist_ok=True);os.makedirs('art-source/driver-grips',exist_ok=True)
result={}
for who,spec in SPECS.items():
 path='public/models/drivers/'+who+'.glb';original='dist/driver-grip-sources/'+who+'.glb'
 open(original,'wb').write(subprocess.check_output(['git','show',SOURCE+':'+path]))
 bpy.ops.wm.read_factory_settings(use_empty=True);bpy.ops.import_scene.gltf(filepath=os.path.abspath(original))
 meshes=[o for o in bpy.context.scene.objects if o.type=='MESH']
 bpy.ops.object.select_all(action='DESELECT')
 for ob in meshes:ob.select_set(True)
 bpy.context.view_layer.objects.active=meshes[0];bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
 armature=bpy.data.armatures.new(who+' steering skeleton');rig=bpy.data.objects.new('DriverGripRig',armature);bpy.context.collection.objects.link(rig);bpy.context.view_layer.objects.active=rig;rig.select_set(True);bpy.ops.object.mode_set(mode='EDIT')
 root=armature.edit_bones.new('GripRoot');root.head=(0,0,.3);root.tail=(0,0,.5)
 arms={}
 for side,sign in [('L',-1),('R',1)]:
  points={k:Vector((sign*spec[k][0],spec[k][1],spec[k][2])) for k in ['shoulder','elbow','wrist','grip']}
  names=['GripUpper'+side,'GripFore'+side,'GripHand'+side];S,E,W,G=[points[k] for k in ['shoulder','elbow','wrist','grip']]
  previous=root
  for name,a,b in zip(names,[S,E,W],[E,W,W+(G-W).normalized()*.14]):
   bone=armature.edit_bones.new(name);bone.head=a;bone.tail=b;bone.parent=previous;bone.use_connect=previous!=root;previous=bone
  arms[side]={'bones':names,**{k:three(v) for k,v in points.items()}}
 bpy.ops.object.mode_set(mode='OBJECT')
 for ob in meshes:
  groups={name:ob.vertex_groups.new(name=name) for name in ['GripRoot']+[name for a in arms.values() for name in a['bones']]}
  counts={'L':0,'R':0}
  for vertex in ob.data.vertices:
   p=vertex.co;side='L' if p.x<0 else 'R';sign=-1 if side=='L' else 1
   S,E,W,G=[Vector((sign*spec[k][0],spec[k][1],spec[k][2])) for k in ['shoulder','elbow','wrist','grip']]
   radii=spec['radius'];dist=min(segment_distance(p,a,b)/r for a,b,r in zip([S,E,W],[E,W,G+(G-W).normalized()*.035],radii))
   influence=(1-smooth(.95,1.45,dist))*smooth(.055 if who=='peach' else .095,.10 if who=='peach' else .15,abs(p.x))
   # Neck/face and dress/legs remain rooted, including vertices near an arm.
   influence*=1-smooth(max(S.z,W.z)+.065,max(S.z,W.z)+.12,p.z)
   fore=smooth(E.y+.045,E.y-.045,p.y);hand=smooth(W.y+.025,W.y-.035,p.y)
   if p.y<W.y-.02 and abs(p.x)>.055 and segment_distance(p,W,G+(G-W).normalized()*.08)<radii[2]*1.4:
    influence=1;hand=1
   weights=[1-influence,influence*(1-fore)*(1-hand),influence*fore*(1-hand),influence*hand]
   names=['GripRoot']+arms[side]['bones']
   for name,weight in zip(names,weights):
    if weight>.00001:groups[name].add([vertex.index],weight,'REPLACE')
   if influence>.5:counts[side]+=1
  assert min(counts.values())>100,(who,counts)
  mod=ob.modifiers.new('Steering arm skin','ARMATURE');mod.object=rig;ob.parent=rig
  print('Weighted arms',who,counts,flush=True)
 bpy.ops.object.select_all(action='DESELECT');rig.select_set(True)
 for ob in meshes:ob.select_set(True)
 bpy.ops.export_scene.gltf(filepath=os.path.abspath(path),export_format='GLB',use_selection=True,export_animations=False,export_skins=True,export_materials='EXPORT')
 bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath('art-source/driver-grips/'+who+'.blend'),compress=True)
 radius,y,z=spec['wheel'];result[who]={'wheel':{'center':[0,z,-y],'radius':radius,'tilt':-.5,'maxTurn':.65},'arms':arms,'sourceRef':SOURCE}
json.dump(result,open('web/kart/game/driver-grips.json','w'),indent=2)
print('Rigged current Mario, Luigi and Peach with preserved source surfaces',flush=True)
