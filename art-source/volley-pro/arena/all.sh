P="nice -n 5 /home/claude/bl/bin/python arena.py"
$P plate --w 4096 --spp 48
$P shade --w 2048 --spp 32
$P env --w 2048 --spp 48
$P pano --w 4096 --spp 24
C="--w 2560 --spp 12 --n 36 --crop 0,1,.16,.56"
$P crowd --mode cheer --frames 0:36 $C
$P crowd --mode sit --frames 0:36 $C
