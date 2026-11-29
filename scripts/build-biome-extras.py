"""Model dedicated Blender 5.3.0 GLBs for Snowbell Village (frosty) and Rainbow Metro (neon):
- tree_pine_snow.glb: Layered irregular snow-laden alpine conifer with bark trunk
- neon_arch_tower.glb: Sleek cyber-arcade glass skyscraper with glowing cyan/magenta/gold trim
Run: /Applications/Blender.app/Contents/MacOS/Blender --background --python-exit-code 1 --python scripts/build-biome-extras.py
"""
import bpy
import math
import os

ROOT = os.getcwd()
OUT_DIR = os.path.join(ROOT, "public", "models", "courses")
TEX_DIR = os.path.join(ROOT, "public", "textures")
os.makedirs(OUT_DIR, exist_ok=True)

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def rgb(h): return tuple(lin(((h >> s) & 255) / 255.0) for s in (16, 8, 0))

def make_mat(name, col, rough=0.55, metal=0.0, coat=0.0, norm_jpg=None, norm_str=0.5, uv_scale=2.0, emis=None, emis_str=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    nt = m.node_tree; bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb(col), 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if "Coat Weight" in bsdf.inputs: bsdf.inputs["Coat Weight"].default_value = coat
    if emis is not None:
        bsdf.inputs["Emission Color"].default_value = (*rgb(emis), 1.0)
        bsdf.inputs["Emission Strength"].default_value = emis_str
    if norm_jpg:
        tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (uv_scale, uv_scale, 1.0)
        nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
        tn = nt.nodes.new('ShaderNodeTexImage')
        tn.image = bpy.data.images.load(os.path.join(TEX_DIR, norm_jpg), check_existing=True)
        tn.image.colorspace_settings.name = 'Non-Color'
        nm = nt.nodes.new('ShaderNodeNormalMap'); nm.inputs['Strength'].default_value = norm_str
        nt.links.new(mp.outputs['Vector'], tn.inputs['Vector'])
        nt.links.new(tn.outputs['Color'], nm.inputs['Color'])
        nt.links.new(nm.outputs['Normal'], bsdf.inputs['Normal'])
    return m

def export_glb(filename):
    for o in bpy.context.scene.objects:
        if o.type == 'MESH':
            for p in o.data.polygons: p.use_smooth = True
            if not o.data.uv_layers:
                bpy.ops.object.select_all(action='DESELECT'); o.select_set(True)
                bpy.context.view_layer.objects.active = o
                bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
                bpy.ops.uv.cube_project(cube_size=2.0); bpy.ops.object.mode_set(mode='OBJECT')
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(filepath=path, export_format='GLB', use_selection=True,
                              export_materials='EXPORT', export_image_format='JPEG', export_image_quality=85,
                              export_texcoords=True, export_normals=True)
    polys = sum(len(o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH')
    print(f"EXPORTED {filename} ({os.path.getsize(path)//1024} KB, {polys} polys)", flush=True)

# 1. Snowbell Village snow-laden layered conifer (tree_pine_snow.glb)
clear_scene()
bark = make_mat("PineBark", 0x5c3c28, rough=0.9, norm_jpg="sand_coastal_normal.jpg", norm_str=0.8)
pine = make_mat("PineNeedle", 0x266e5e, rough=0.72, norm_jpg="grass_lush_normal.jpg", norm_str=0.75, uv_scale=3.0)
snow = make_mat("PineSnow", 0xf2f9ff, rough=0.42, coat=0.35, norm_jpg="sand_coastal_normal.jpg", norm_str=0.3)

bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=0.62, radius2=0.22, depth=3.4, location=(0, 0, 1.7))
bpy.context.object.data.materials.append(bark)

tex = bpy.data.textures.new("PineDisp", type='CLOUDS'); tex.noise_scale = 0.85
for tier in range(5):
    r = 3.1 - tier * 0.48
    z = 3.2 + tier * 1.45
    h = 3.2 - tier * 0.25
    bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=r, radius2=0.15, depth=h, location=(0, 0, z))
    o = bpy.context.object
    disp = o.modifiers.new("D", 'DISPLACE'); disp.texture = tex; disp.strength = 0.22
    bpy.ops.object.modifier_apply(modifier="D")
    o.data.materials.append(pine)
    # Thick sculpted snow blanket cap on each tier
    bpy.ops.mesh.primitive_cone_add(vertices=14, radius1=r * 0.92, radius2=0.12, depth=h * 0.58, location=(0, 0, z + h * 0.24))
    so = bpy.context.object
    disp2 = so.modifiers.new("D2", 'DISPLACE'); disp2.texture = tex; disp2.strength = 0.14
    bpy.ops.object.modifier_apply(modifier="D2")
    so.data.materials.append(snow)
export_glb("tree_pine_snow.glb")

# 2. Rainbow Metro sleek glowing cyber-tower (neon_skyscraper.glb)
clear_scene()
glass = make_mat("CyberGlass", 0x162244, rough=0.14, metal=0.65, coat=0.9)
cyan = make_mat("NeonCyan", 0x38e8ff, rough=0.2, emis=0x28e4ff, emis_str=2.2)
pink = make_mat("NeonPink", 0xff52d8, rough=0.2, emis=0xff38cc, emis_str=2.2)
gold = make_mat("NeonGold", 0xffdc48, rough=0.2, emis=0xffcc28, emis_str=2.0)

def box(loc, sc, m):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    o = bpy.context.object; o.scale = sc; bpy.ops.object.transform_apply(scale=True)
    o.data.materials.append(m); return o

box((0, 0, 14), (10, 10, 28), glass)
box((0, 0, 28.4), (10.6, 10.6, 0.8), pink)
for sx in (-5.1, 5.1):
    for sy in (-5.1, 5.1):
        box((sx, sy, 14), (0.35, 0.35, 28), cyan)
for floor in range(4, 27, 3):
    m = cyan if floor % 6 == 4 else gold
    for face_y in (-5.06, 5.06):
        box((0, face_y, floor), (7.8, 0.14, 0.9), m)
    for face_x in (-5.06, 5.06):
        box((face_x, 0, floor), (0.14, 7.8, 0.9), m)
bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=1.6, depth=6.5, location=(0, 0, 32.0))
bpy.context.object.data.materials.append(cyan)
export_glb("neon_skyscraper.glb")
