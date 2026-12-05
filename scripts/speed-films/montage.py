# Join shot frame folders into one H.264 menu film. Hard cuts by default: crossfades
# made scenery look see-through over the karts, so pass a fade length only on purpose.
import bpy,sys,os,re
a=sys.argv[sys.argv.index('--')+1:];fdir,out=a[0],a[1];fade=int(a[2]) if len(a)>2 else 0
sc=bpy.context.scene;sc.sequence_editor_create();ed=sc.sequence_editor
sc.render.fps=30;sc.render.resolution_x=480;sc.render.resolution_y=270;sc.view_settings.view_transform='Standard';sc.view_settings.look='None';sc.render.resolution_percentage=100
files=sorted(os.listdir(fdir));shots={}
for f in files:
  m=re.match(r's(\d+)_(\d+)\.jpg',f)
  if m:shots.setdefault(int(m.group(1)),[]).append(f)
start=1;prev=None;ch=1
for i in sorted(shots):
  fl=shots[i];s=ed.strips.new_image('shot%d'%i,os.path.join(fdir,fl[0]),2+(i%2),start)
  for f in fl[1:]:s.elements.append(f)
  s.frame_final_duration=len(fl)
  if prev is not None and fade>0:
    x=ed.strips.new_effect('fade%d'%i,'CROSS',4,frame_start=start,frame_end=start+fade,input1=prev,input2=s)
  prev=s;start=start+len(fl)-fade
sc.frame_start=1;sc.frame_end=prev.frame_final_end-1
r=sc.render;r.image_settings.file_format='FFMPEG';r.ffmpeg.format='MPEG4';r.ffmpeg.codec='H264';r.ffmpeg.constant_rate_factor='VERYLOW';r.ffmpeg.ffmpeg_preset='GOOD';r.ffmpeg.gopsize=30;r.ffmpeg.audio_codec='NONE';r.filepath=out
bpy.ops.render.render(animation=True)
print('DONE',sc.frame_end)
