"""Build 8 high-detail biome-specific course landmark & prop GLBs in Blender 5.3.0:
- Mushroom Village: grandstand.glb
- Sunshine Harbor:  lighthouse.glb, sailboat.glb, beach_umbrella.glb
- Snowbell Village: ski_chalet.glb, snowman.glb, ice_crystal.glb
- Rainbow Metro:    neon_arch.glb
"""
import bpy
import math
import os
from mathutils import Vector

OUT_DIR = "/Users/bryanw121/Projects/couchparty/public/models/courses"
os.makedirs(OUT_DIR, exist_ok=True)


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(h, a=1.0):
    return (
        srgb_to_lin(((h >> 16) & 255) / 255.0),
        srgb_to_lin(((h >> 8) & 255) / 255.0),
        srgb_to_lin((h & 255) / 255.0),
        a,
    )


def mat(name, color_hex, roughness=0.48, metallic=0.0, coat=0.0, emission=0.0):
    if name in bpy.data.materials:
        return bpy.data.materials[name]
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = hex_rgba(color_hex)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metallic
    if coat > 0 and "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emission > 0 and "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = hex_rgba(color_hex)
        bsdf.inputs["Emission Strength"].default_value = emission
    return m


def smooth(o):
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def box(parts, name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.data.materials.append(m)
    parts.append(o)
    return o


def cyl(parts, name, loc, r1, r2, depth, m, rot=(0, 0, 0), segs=20):
    bpy.ops.mesh.primitive_cone_add(vertices=segs, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(m)
    smooth(o)
    parts.append(o)
    return o


def sph(parts, name, loc, scale, m, segs=18, rings=12):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(m)
    smooth(o)
    parts.append(o)
    return o


def export_parts(parts, filename):
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)
    out = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=out,
        export_format="GLB",
        use_selection=True,
        export_materials="EXPORT",
        export_normals=True,
    )
    print(f"EXPORTED {filename} ({os.path.getsize(out)//1024} KB, {len(obj.data.polygons)} polys)", flush=True)


# 1. Mushroom Village: Racing Grandstand Bleachers with striped canopy & cheering spectators
def build_grandstand():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_conc = mat("Concrete", 0xD8DEE8, 0.78)
    m_red = mat("AwningRed", 0xE63038, 0.42, coat=0.2)
    m_white = mat("AwningWhite", 0xFAFCFF, 0.42, coat=0.2)
    m_steel = mat("Steel", 0x4A5568, 0.35, metallic=0.8)
    m_gold = mat("TrimGold", 0xFFCC33, 0.25, metallic=0.75)
    crowd_cols = [0xFF595E, 0x1982C4, 0xFFCA3A, 0x8AC926, 0x6A4C93, 0xFF924C]
    crowd_mats = [mat(f"Crowd_{i}", c, 0.55) for i, c in enumerate(crowd_cols)]
    m_skin = mat("CrowdSkin", 0xFFD4B2, 0.5)

    # 4 tiered concrete bleacher rows
    for row in range(4):
        box(parts, f"Tier_{row}", (0, row * 1.35, 0.45 + row * 0.85), (14.0, 1.4, 0.9 + row * 1.7), m_conc)
        # Cheering spectators along each row
        for col in range(-5, 6):
            if (row + col) % 3 == 0:
                continue
            sx = col * 1.15 + (row % 2) * 0.25
            sy = row * 1.35 - 0.15
            sz = 0.95 + row * 1.7
            cm = crowd_mats[(row * 5 + col + 12) % len(crowd_mats)]
            cyl(parts, f"SpecB_{row}_{col}", (sx, sy, sz + 0.35), 0.26, 0.22, 0.65, cm, segs=10)
            sph(parts, f"SpecH_{row}_{col}", (sx, sy, sz + 0.82), (0.21, 0.21, 0.22), m_skin, 10, 8)
            sph(parts, f"SpecCap_{row}_{col}", (sx, sy, sz + 0.98), (0.23, 0.23, 0.12), cm, 10, 8)

    # Steel support pillars & striped sloped canopy awning
    for px in (-6.6, -2.2, 2.2, 6.6):
        cyl(parts, f"PilB_{px}", (px, 4.6, 4.0), 0.16, 0.16, 8.0, m_steel, segs=10)
        cyl(parts, f"PilF_{px}", (px, -0.5, 4.3), 0.14, 0.14, 8.6, m_steel, segs=10)
    for i in range(10):
        ax = -6.3 + i * 1.4
        box(parts, f"Roof_{i}", (ax, 2.0, 8.35), (1.42, 6.2, 0.18), m_red if i % 2 == 0 else m_white, rot=(-0.12, 0, 0))
    box(parts, "FrontTrim", (0, -1.05, 8.7), (14.4, 0.22, 0.42), m_gold)
    export_parts(parts, "grandstand.glb")


# 2. Sunshine Harbor: Classic Red & White Striped Coastal Lighthouse
def build_lighthouse():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_stone = mat("LHStone", 0x94A0B0, 0.85)
    m_red = mat("LHRed", 0xDF2E38, 0.45, coat=0.15)
    m_white = mat("LHWhite", 0xF8F9FA, 0.48)
    m_dark = mat("LHDark", 0x1E293B, 0.35, metallic=0.6)
    m_glow = mat("LHGlow", 0xFFF3A8, 0.1, emission=4.5)

    cyl(parts, "Base", (0, 0, 1.2), 4.2, 3.6, 2.4, m_stone, segs=16)
    # 5 alternating red/white tapered tower bands
    for i in range(5):
        r1 = 3.2 - i * 0.28
        r2 = 3.2 - (i + 1) * 0.28
        cyl(parts, f"Band_{i}", (0, 0, 3.8 + i * 2.8), r1, r2, 2.82, m_white if i % 2 == 0 else m_red, segs=24)
    # Gallery deck + railing + glowing lantern room + red cupola dome
    cyl(parts, "Deck", (0, 0, 16.6), 2.5, 2.5, 0.45, m_dark, segs=24)
    cyl(parts, "Lantern", (0, 0, 18.0), 1.45, 1.45, 2.4, m_glow, segs=20)
    for k in range(6):
        a = k * math.pi / 3
        cyl(parts, f"Bar_{k}", (math.cos(a) * 1.5, math.sin(a) * 1.5, 18.0), 0.09, 0.09, 2.5, m_dark, segs=8)
    cyl(parts, "Roof", (0, 0, 20.0), 1.85, 0.15, 2.2, m_red, segs=20)
    sph(parts, "Finial", (0, 0, 21.25), (0.28, 0.28, 0.28), m_dark, 12, 8)
    export_parts(parts, "lighthouse.glb")


# 3. Sunshine Harbor: Coastal Sailboat
def build_sailboat():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_hull = mat("BoatHull", 0xF7FAFC, 0.28, coat=0.5)
    m_stripe = mat("BoatBlue", 0x1D70D8, 0.32, coat=0.4)
    m_wood = mat("BoatWood", 0x9C6234, 0.65)
    m_sail = mat("BoatSail", 0xFFFDF5, 0.62)
    m_accent = mat("BoatRed", 0xE83B3B, 0.5)

    sph(parts, "Hull", (0, 0, 0.8), (1.7, 4.4, 1.05), m_hull, 20, 12)
    box(parts, "Deck", (0, 0, 1.35), (2.6, 6.8, 0.28), m_wood)
    box(parts, "Stripe", (0, 0, 1.15), (2.95, 7.2, 0.22), m_stripe)
    cyl(parts, "Mast", (0, 0.2, 5.4), 0.12, 0.08, 8.2, m_wood, segs=10)
    box(parts, "Boom", (0, 1.9, 2.4), (0.14, 3.6, 0.14), m_wood)
    # Billowing mainsail & jib
    box(parts, "MainSail", (0.15, 1.7, 5.6), (0.12, 3.2, 5.8), m_sail, rot=(0, 0.08, 0.06))
    box(parts, "JibSail", (-0.12, -1.5, 5.0), (0.10, 2.3, 4.6), m_accent, rot=(-0.22, -0.06, -0.05))
    export_parts(parts, "sailboat.glb")


# 4. Sunshine Harbor: Striped Beach Umbrella
def build_beach_umbrella():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_pole = mat("UmbPole", 0xE2E8F0, 0.3, metallic=0.7)
    m_c1 = mat("UmbRed", 0xFF4D5A, 0.55)
    m_c2 = mat("UmbWhite", 0xFFFDF7, 0.55)
    m_c3 = mat("UmbTeal", 0x1CC6B6, 0.55)

    cyl(parts, "Pole", (0, 0, 1.7), 0.09, 0.09, 3.4, m_pole, segs=10)
    for i in range(8):
        a = (i / 8.0) * math.pi * 2
        m = m_c1 if i % 3 == 0 else (m_c2 if i % 3 == 1 else m_c3)
        box(parts, f"Panel_{i}", (math.cos(a) * 0.95, math.sin(a) * 0.95, 3.25), (2.05, 0.85, 0.08), m, rot=(0, 0.28, a))
    sph(parts, "Tip", (0, 0, 3.62), (0.14, 0.14, 0.16), m_pole, 10, 8)
    export_parts(parts, "beach_umbrella.glb")


# 5. Snowbell Village: Cozy Lit Timber Ski Chalet
def build_ski_chalet():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_log = mat("ChaletLog", 0x7A4928, 0.72)
    m_trim = mat("ChaletTrim", 0x4A2B15, 0.75)
    m_snow = mat("ChaletSnow", 0xF5F9FF, 0.65, coat=0.15)
    m_win = mat("ChaletGlow", 0xFFD972, 0.15, emission=3.2)
    m_stone = mat("ChaletStone", 0x768394, 0.85)

    box(parts, "Walls", (0, 0, 2.2), (7.6, 6.2, 4.4), m_log)
    # Steep pitched snowy A-frame roof
    box(parts, "RoofL", (-2.2, 0, 5.6), (5.4, 7.2, 0.55), m_snow, rot=(0, math.radians(-38), 0))
    box(parts, "RoofR", (2.2, 0, 5.6), (5.4, 7.2, 0.55), m_snow, rot=(0, math.radians(38), 0))
    box(parts, "GableF", (0, -3.05, 5.1), (4.6, 0.3, 2.8), m_log)
    box(parts, "GableB", (0, 3.05, 5.1), (4.6, 0.3, 2.8), m_log)
    # Stone chimney + snow cap
    box(parts, "Chimney", (2.5, 1.4, 6.2), (1.1, 1.1, 3.4), m_stone)
    box(parts, "ChimSnow", (2.5, 1.4, 7.95), (1.28, 1.28, 0.28), m_snow)
    # Warm glowing windows + timber door
    for wx in (-2.0, 2.0):
        box(parts, f"WinF_{wx}", (wx, -3.14, 2.2), (1.35, 0.15, 1.35), m_win)
        box(parts, f"WinB_{wx}", (wx, 3.14, 2.2), (1.35, 0.15, 1.35), m_win)
    box(parts, "WinTop", (0, -3.22, 4.9), (1.5, 0.15, 1.2), m_win)
    box(parts, "Door", (0, -3.14, 1.35), (1.3, 0.18, 2.6), m_trim)
    export_parts(parts, "ski_chalet.glb")


# 6. Snowbell Village: Cheerful Giant Snowman
def build_snowman():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_snow = mat("SnowWhite", 0xF4F8FF, 0.62, coat=0.15)
    m_red = mat("ScarfRed", 0xE52B36, 0.65)
    m_hat = mat("HatBlack", 0x1A202C, 0.45)
    m_carrot = mat("Carrot", 0xFF7B1C, 0.48)
    m_wood = mat("StickArm", 0x5C3A21, 0.8)

    sph(parts, "Bot", (0, 0, 1.05), (1.15, 1.15, 1.05), m_snow)
    sph(parts, "Mid", (0, 0, 2.45), (0.85, 0.85, 0.82), m_snow)
    sph(parts, "Head", (0, 0, 3.55), (0.58, 0.58, 0.56), m_snow)
    cyl(parts, "Scarf", (0, 0, 3.05), 0.58, 0.58, 0.24, m_red, segs=18)
    box(parts, "ScarfTail", (0.48, -0.32, 2.65), (0.24, 0.16, 0.85), m_red, rot=(0.2, 0.25, 0))
    cyl(parts, "Nose", (0, -0.78, 3.55), 0.11, 0.01, 0.55, m_carrot, rot=(math.radians(90), 0, 0), segs=10)
    for sx in (-0.20, 0.20):
        sph(parts, f"Eye_{sx}", (sx, -0.52, 3.70), (0.075, 0.075, 0.075), m_hat, 10, 8)
    for bz in (2.15, 2.50, 2.82):
        sph(parts, f"Btn_{bz}", (0, -0.82, bz), (0.08, 0.08, 0.08), m_hat, 10, 8)
    cyl(parts, "HatBrim", (0, 0, 4.08), 0.65, 0.65, 0.10, m_hat, segs=18)
    cyl(parts, "HatTop", (0, 0, 4.52), 0.42, 0.46, 0.82, m_hat, segs=18)
    for s in (-1, 1):
        cyl(parts, f"Arm_{s}", (s * 1.15, 0, 2.65), 0.06, 0.04, 1.25, m_wood, rot=(0, s * math.radians(65), 0), segs=8)
    export_parts(parts, "snowman.glb")


# 7. Snowbell Village: Faceted Glowing Ice Crystal Cluster
def build_ice_crystal():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_ice1 = mat("IceCyan", 0x7CE8FF, 0.12, coat=0.9, emission=0.65)
    m_ice2 = mat("IceBlue", 0x3BA6FF, 0.15, coat=0.85, emission=0.45)

    specs = [
        (0, 0, 2.6, 0.95, 0.05, 5.2, (0, 0, 0), m_ice1),
        (-1.1, 0.3, 1.7, 0.68, 0.04, 3.5, (0.12, -0.28, 0.2), m_ice2),
        (1.05, -0.35, 1.9, 0.72, 0.04, 3.9, (-0.15, 0.26, -0.3), m_ice1),
        (0.25, 0.95, 1.35, 0.55, 0.04, 2.8, (-0.28, 0.1, 0.4), m_ice2),
    ]
    for i, (x, y, z, r1, r2, h, rot, m) in enumerate(specs):
        bpy.ops.mesh.primitive_cone_add(vertices=6, radius1=r1, radius2=r2, depth=h, location=(x, y, z), rotation=rot)
        o = bpy.context.active_object
        o.name = f"Shard_{i}"
        o.data.materials.append(m)
        parts.append(o)
    export_parts(parts, "ice_crystal.glb")


# 8. Rainbow Metro: Glowing Holographic Highway Light-Arch
def build_neon_arch():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_frame = mat("MetroFrame", 0x1B2338, 0.3, metallic=0.85)
    m_cyan = mat("MetroCyan", 0x00F0FF, 0.1, emission=4.2)
    m_pink = mat("MetroPink", 0xFF2BD6, 0.1, emission=4.2)

    span = 22.0
    h = 11.5
    for s in (-1, 1):
        box(parts, f"Pillar_{s}", (s * span * 0.5, 0, h * 0.5), (1.1, 1.4, h), m_frame)
        box(parts, f"StripP_{s}", (s * (span * 0.5 - 0.6), 0, h * 0.5), (0.22, 0.55, h - 0.8), m_cyan)
    box(parts, "TopBeam", (0, 0, h), (span + 1.4, 1.5, 1.15), m_frame)
    box(parts, "TopGlow1", (0, -0.78, h), (span - 0.8, 0.18, 0.38), m_pink)
    box(parts, "TopGlow2", (0, 0.78, h), (span - 0.8, 0.18, 0.38), m_cyan)
    box(parts, "UnderGlow", (0, 0, h - 0.62), (span - 1.2, 0.55, 0.16), m_cyan)
    export_parts(parts, "neon_arch.glb")


build_grandstand()
build_lighthouse()
build_sailboat()
build_beach_umbrella()
build_ski_chalet()
build_snowman()
build_ice_crystal()
build_neon_arch()
print("ALL 8 COURSE LANDMARK GLBS BUILT!")
