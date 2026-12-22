# Realistic look: sources

- Athletes and crowd: MakeHuman base mesh, shape and expression targets, rig weights, skins, hair, clothes and teeth by the MakeHuman team, CC0 1.0. MakeHuman's LICENSE.md (section C, github.com/makehumancommunity/makehuman) releases all bundled assets, including textures and clothes, as CC0. The files were read from the older mirror github.com/makehuman-js/makehuman-data, whose metadata still shows the earlier AGPL label; every item used is one MakeHuman itself bundles (listed in its asset downloader).
- Motion: CMU Graphics Lab Motion Capture Database (mocap.cs.cmu.edu), BVH conversion by Bruce Hahne. Free to use, including in products.
- Arena sky: "Kloofendal 48d Partly Cloudy (Pure Sky)" by Greg Zaal and Jarod Guest; sand surface: "Dense Sand". Both Poly Haven, CC0, read from the github.com/zuujis-cc0 copies.
- Arena, palms, sea, stands, ball, uniforms and boards: modelled and rendered for CouchParty (`art-source/volley-pro/`).

`arena/arena.py` builds the beach arena in Blender (`pip install bpy`) and path-traces every backdrop; `arena/all.sh` runs the full set, `arena/video.sh` packs the crowd loop and `arena/pack.py` writes the game files. The camera constants there must match `PLATE` in `web/volley-pro-venue.js`.
