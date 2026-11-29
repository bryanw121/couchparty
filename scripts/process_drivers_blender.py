"""Optimize raw TRELLIS.2 driver GLBs in Blender 5.3.0:
- Decimate to ~15k tris (UV-preserving) for 60 FPS WebGL
- Normalize scale & cockpit seat alignment (+Z forward in Three.js)
- Export compact WebGL-ready GLB to public/models/drivers/<who>.glb
- Render crisp 256x256 Cycles studio portrait to public/kart-portraits/<id>.png
"""
import bpy
import math
import os
import sys
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:]
RAW_DIR = argv[0]
OUT_GLB_DIR = argv[1]
OUT_PORTRAIT_DIR = argv[2]
os.makedirs(OUT_GLB_DIR, exist_ok=True)
os.makedirs(OUT_PORTRAIT_DIR, exist_ok=True)

# Map internal character name -> (roster id, hex accent color, target height in Three.js units)
DRIVERS = {
    "mario":      ("ace",    0xE22C30, 1.12),
    "luigi":      ("tabby",  0x20A747, 1.18),
    "peach":      ("lulu",   0xF27BB4, 1.16),
    "daisy":      ("bunbun", 0xFFBB21, 1.14),
    "yoshi":      ("rex",    0x26B950, 1.12),
    "toad":       ("zippy",  0x3478D8, 1.06),
    "bowser":     ("duke",   0xE9A52D, 1.32),
    "donkeykong": ("grizz",  0x74391C, 1.28),
}

def hex_to_linear_rgb(h):
    def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
    return tuple(lin(((h >> s) & 255) / 255.0) for s in (16, 8, 0))

for who, (roster_id, accent_hex, target_h) in DRIVERS.items():
    raw_path = os.path.join(RAW_DIR, f"{who}.glb")
    if not os.path.exists(raw_path):
        print(f"SKIP {who}: {raw_path} not found", flush=True)
        continue

    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=raw_path)

    meshes = [o for o in bpy.context.scene.objects if o.type == 'MESH']
    if not meshes:
        print(f"WARN {who}: no meshes in GLB", flush=True)
        continue

    # Join if multiple meshes
    bpy.ops.object.select_all(action='DESELECT')
    for o in meshes:
        o.select_set(True)
    bpy.context.view_layer.objects.active = meshes[0]
    if len(meshes) > 1:
        bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = f"{who}_driver"

    # Apply existing transforms so bounding box & decimate work in clean space
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Decimate to ~28,000 faces while preserving smooth silhouettes and UVs
    poly_count = len(obj.data.polygons)
    if poly_count > 30000:
        ratio = max(0.08, min(1.0, 28000.0 / poly_count))
        mod = obj.modifiers.new("Decimate", 'DECIMATE')
        mod.decimate_type = 'COLLAPSE'
        mod.ratio = ratio
        bpy.ops.object.modifier_apply(modifier=mod.name)

    for poly in obj.data.polygons:
        poly.use_smooth = True

    # Compute tight world bounding box
    verts = [obj.matrix_world @ v.co for v in obj.data.vertices]
    min_x = min(v.x for v in verts); max_x = max(v.x for v in verts)
    min_y = min(v.y for v in verts); max_y = max(v.y for v in verts)
    min_z = min(v.z for v in verts); max_z = max(v.z for v in verts)
    cx = (min_x + max_x) * 0.5
    cy = (min_y + max_y) * 0.5
    height = max(max_z - min_z, 0.01)

    # Scale to target height and seat inside kart cockpit:
    # In Blender Z-up -> glTF Y-up: (x, y, z) -> (x, z, -y)
    # Seat bottom at Z = 0.30, slightly back at Y = +0.06 (Three.js Z = -0.06)
    s = target_h / height
    obj.scale = (s, s, s)
    obj.location = (-cx * s, -cy * s + 0.06, -min_z * s + 0.30)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Export clean compact GLB for Three.js GLTFLoader
    out_glb = os.path.join(OUT_GLB_DIR, f"{who}.glb")
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out_glb,
        export_format='GLB',
        use_selection=True,
        export_image_format='WEBP',
        export_image_quality=88,
        export_materials='EXPORT',
        export_texcoords=True,
        export_normals=True,
    )
    print(f"EXPORTED {who} -> {out_glb} ({os.path.getsize(out_glb)//1024} KB, {len(obj.data.polygons)} polys)", flush=True)

    # Render crisp 256x256 Cycles portrait framing head & upper torso
    world = bpy.data.worlds.new("PortraitWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    ar, ag, ab = hex_to_linear_rgb(accent_hex)
    bg.inputs["Color"].default_value = (0.04 + ar * 0.14, 0.055 + ag * 0.14, 0.11 + ab * 0.14, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    def add_light(name, loc, rot, energy, size_val, color):
        ld = bpy.data.lights.new(name, type='AREA')
        ld.energy = energy; ld.color = color; ld.size = size_val
        lo = bpy.data.objects.new(name, ld)
        lo.location = loc; lo.rotation_euler = rot
        bpy.context.collection.objects.link(lo)

    add_light("Key", (2.2, -2.8, 2.8), (math.radians(52), 0, math.radians(36)), 180, 2.2, (1.0, 0.98, 0.95))
    add_light("Fill", (-2.6, -1.8, 1.8), (math.radians(65), 0, math.radians(-52)), 75, 2.8, (0.85, 0.92, 1.0))
    add_light("Rim", (0.2, 2.6, 2.4), (math.radians(125), 0, 0), 110, 2.0, (1.0, 0.95, 0.9))

    cam_data = bpy.data.cameras.new("Cam")
    cam_data.lens = 58
    cam = bpy.data.objects.new("Cam", cam_data)
    bpy.context.collection.objects.link(cam)
    bpy.context.scene.camera = cam

    # Frame upper 65% of driver (chest + head) for crisp character-select portrait
    top_z = 0.30 + target_h
    focus_z = top_z - target_h * 0.35
    dist = target_h * 1.65
    az = math.radians(-16)
    cam.location = Vector((math.sin(az) * dist, -math.cos(az) * dist, focus_z + 0.12))
    cam.rotation_euler = (Vector((0, 0.04, focus_z)) - cam.location).to_track_quat('-Z', 'Y').to_euler()

    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 28
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 256
    scene.render.resolution_y = 256
    scene.render.image_settings.file_format = 'PNG'
    scene.view_settings.view_transform = 'AgX'
    scene.render.filepath = os.path.join(OUT_PORTRAIT_DIR, f"{roster_id}.png")
    bpy.ops.render.render(write_still=True)
    print(f"PORTRAIT {who} ({roster_id}) saved", flush=True)
