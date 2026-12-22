# video.sh <outdir> : packs sitting (top) and cheering (bottom) frames into one looping clip
rm -rf fr; mkdir fr; /home/claude/bl/bin/python - <<'P'
import glob,numpy as np
from PIL import Image
from tone import load,aces
for i in range(36):
    a=[(aces(load(f'out/{m}{i:03d}.exr'),.8)*255+.5).astype(np.uint8) for m in('sit','cheer')];h=a[0].shape[0]//2*2;Image.fromarray(np.concatenate([x[:h] for x in a])).save(f'fr/{i:03d}.png',compress_level=1)
P
V="-vf scale=out_color_matrix=bt709:out_range=tv,format=yuv420p -color_primaries bt709 -color_trc bt709 -colorspace bt709 -an"
ffmpeg -v error -y -framerate 12 -i fr/%03d.png $V -c:v libx264 -preset slow -crf 21 -profile:v high -g 12 -movflags +faststart $1/crowd.mp4 &
ffmpeg -v error -y -framerate 12 -i fr/%03d.png $V -c:v libvpx-vp9 -crf 30 -b:v 0 -g 12 -row-mt 1 -cpu-used 2 $1/crowd.webm & wait; ls -la $1/crowd.*
