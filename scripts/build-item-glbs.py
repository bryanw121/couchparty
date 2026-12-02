"""Build 10 high-detail sculpted PBR item GLBs in Blender 5.3.0:
box, boost, golden, green, red, blue, banana, star, bomb, ride.
"""
import bpy
import math
import os

OUT_DIR = "/Users/bryanw121/Projects/couchparty/public/models/items"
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


def mat(name, color_hex, roughness=0.35, metallic=0.0, coat=0.35, emission=0.0):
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
        bsdf.inputs["Coat Roughness"].default_value = 0.08
    if emission > 0 and "Emission Strength" in bsdf.inputs:
        bsdf.inputs["Emission Color"].default_value = hex_rgba(color_hex)
        bsdf.inputs["Emission Strength"].default_value = emission
    return m


def smooth(o):
    for p in o.data.polygons:
        p.use_smooth = True
    return o


def sph(parts, name, loc, scale, m, segs=22, rings=14, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(m)
    smooth(o)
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


def tor(parts, name, loc, maj, minr, m, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_segments=26, minor_segments=12, major_radius=maj, minor_radius=minr, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(m)
    smooth(o)
    parts.append(o)
    return o


def box(parts, name, loc, size, m, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    o.data.materials.append(m)
    parts.append(o)
    return o


def export_item(parts, filename):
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


def add_cute_eyes(parts, y_front, z_pos, sep=0.11, scale=1.0):
    m_dark = mat("ItemEyeDark", 0x0D111C, 0.1, coat=0.9)
    m_w = mat("ItemEyeWhite", 0xFFFFFF, 0.05, coat=1.0)
    for s in (-1, 1):
        sph(parts, f"Eye_{s}", (s * sep, y_front, z_pos), (0.045 * scale, 0.03 * scale, 0.085 * scale), m_dark, 14, 10)
        sph(parts, f"Catch_{s}", (s * sep + 0.012 * scale, y_front - 0.025 * scale, z_pos + 0.028 * scale), (0.016 * scale, 0.012 * scale, 0.022 * scale), m_w, 10, 8)


# 1. Iridescent Mystery Item Box with glowing golden ?
def build_box():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_glass = mat("BoxGlass", 0x62E2FF, 0.12, metallic=0.25, coat=1.0, emission=0.45)
    m_pink = mat("BoxPink", 0xFF47C2, 0.15, metallic=0.4, coat=0.9, emission=0.85)
    m_cyan = mat("BoxCyan", 0x26F0FF, 0.15, metallic=0.4, coat=0.9, emission=0.85)
    m_gold = mat("BoxGold", 0xFFE047, 0.12, metallic=0.6, coat=1.0, emission=1.6)

    # Tilted crystal core + rainbow corner struts
    box(parts, "Core", (0, 0, 0), (1.05, 1.05, 1.05), m_glass)
    s = 0.56
    for i, a in enumerate([-s, s]):
        for j, b in enumerate([-s, s]):
            m = m_pink if (i + j) % 2 == 0 else m_cyan
            box(parts, f"EX_{i}_{j}", (0, a, b), (1.18, 0.10, 0.10), m)
            box(parts, f"EY_{i}_{j}", (a, 0, b), (0.10, 1.18, 0.10), m)
            box(parts, f"EZ_{i}_{j}", (a, b, 0), (0.10, 0.10, 1.18), m)
            for k, c in enumerate([-s, s]):
                sph(parts, f"C_{i}_{j}_{k}", (a, b, c), (0.09, 0.09, 0.09), m_gold, 10, 8)
    # Bold 3D Question Mark on front & back
    for face_y in (-0.57, 0.57):
        tor(parts, f"QTop_{face_y}", (0, face_y, 0.14), 0.16, 0.055, m_gold, rot=(math.radians(90), 0, 0))
        box(parts, f"QStem_{face_y}", (0, face_y, -0.05), (0.11, 0.09, 0.18), m_gold)
        sph(parts, f"QDot_{face_y}", (0, face_y, -0.24), (0.07, 0.06, 0.07), m_gold, 12, 8)
    export_item(parts, "box.glb")


# 2 & 3. Mushroom (boost) and Golden Crown Mushroom (golden)
def build_mushroom(golden=False):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_cap = mat("MushCapG" if golden else "MushCapR", 0xFFD029 if golden else 0xEA2B2B, 0.22, metallic=0.55 if golden else 0.0, coat=0.85, emission=0.25 if golden else 0.0)
    m_spot = mat("MushSpot", 0xFFFDF8, 0.28, coat=0.5)
    m_stem = mat("MushStem", 0xFCE0B8, 0.45, coat=0.15)
    m_gold = mat("CrownGold", 0xFFD63B, 0.18, metallic=0.92, coat=0.6)
    m_gem = mat("CrownRuby", 0xFF2855, 0.1, coat=1.0, emission=0.4)

    sph(parts, "Stem", (0, 0, -0.18), (0.36, 0.34, 0.32), m_stem)
    sph(parts, "Cap", (0, 0, 0.22), (0.58, 0.56, 0.42), m_cap, 28, 18)
    # 5 bold white spots
    spots = [(0, -0.45, 0.24, (0.20, 0.12, 0.19)), (0, 0.45, 0.24, (0.20, 0.12, 0.19)), (-0.47, 0, 0.24, (0.12, 0.20, 0.19)), (0.47, 0, 0.24, (0.12, 0.20, 0.19)), (0, 0, 0.58, (0.21, 0.21, 0.10))]
    for i, (x, y, z, sc) in enumerate(spots):
        sph(parts, f"Spot_{i}", (x, y, z), sc, m_spot, 18, 12)
    add_cute_eyes(parts, -0.33, -0.15, 0.10, 0.95)
    if golden:
        cyl(parts, "CrownB", (0, 0, 0.68), 0.20, 0.24, 0.16, m_gold, segs=16)
        for i in range(4):
            a = i * math.pi * 0.5
            cyl(parts, f"CP_{i}", (math.sin(a) * 0.20, -math.cos(a) * 0.20, 0.80), 0.065, 0.01, 0.14, m_gold, segs=10)
        sph(parts, "Gem", (0, -0.21, 0.70), (0.055, 0.04, 0.065), m_gem, 12, 8)
    export_item(parts, "golden.glb" if golden else "boost.glb")


# 4, 5, 6. Green, Red, and Blue Spiny Shells
def build_shell(kind):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    col = 0x1FB844 if kind == "green" else (0xE62B2B if kind == "red" else 0x1F78F2)
    m_shell = mat(f"Shell_{kind}", col, 0.22, coat=0.85)
    m_rim = mat("ShellRim", 0xF8F9FA, 0.35, coat=0.35)
    m_belly = mat("ShellBelly", 0xF4E2B5, 0.52)
    m_spike = mat("ShellSpike", 0xFFFDF5, 0.22, coat=0.6)

    # Plump dome + beveled scute plates + thick white rim + cream belly
    sph(parts, "Dome", (0, 0, 0.05), (0.56, 0.62, 0.44), m_shell, 28, 18)
    tor(parts, "Rim", (0, 0, -0.02), 0.55, 0.11, m_rim, scale=(1.0, 1.1, 0.85))
    sph(parts, "Belly", (0, 0, -0.10), (0.48, 0.54, 0.16), m_belly, 20, 12)
    # Sculpted ridge crest across dome
    for i in range(6):
        a = (i / 6.0) * math.pi * 2
        tor(parts, f"Ridge_{i}", (math.cos(a) * 0.26, math.sin(a) * 0.28, 0.26), 0.14, 0.022, m_rim, rot=(0.45 * math.sin(a), -0.45 * math.cos(a), 0))
    if kind == "blue":
        # 7 white spikes + twin white angel wings
        sp_locs = [(0, 0, 0.54, (0, 0, 0)), (0, -0.34, 0.40, (0.7, 0, 0)), (0, 0.34, 0.40, (-0.7, 0, 0)), (-0.32, -0.16, 0.38, (0.3, -0.7, 0)), (0.32, -0.16, 0.38, (0.3, 0.7, 0)), (-0.32, 0.16, 0.38, (-0.3, -0.7, 0)), (0.32, 0.16, 0.38, (-0.3, 0.7, 0))]
        for i, (x, y, z, r) in enumerate(sp_locs):
            cyl(parts, f"Spk_{i}", (x, y, z), 0.085, 0.01, 0.24, m_spike, rot=r, segs=12)
        for s in (-1, 1):
            box(parts, f"Wing_{s}", (s * 0.68, 0.05, 0.28), (0.48, 0.10, 0.28), m_rim, rot=(0.15, s * -0.45, s * 0.2))
            box(parts, f"WingTip_{s}", (s * 0.92, 0.12, 0.42), (0.32, 0.08, 0.18), m_rim, rot=(0.15, s * -0.7, s * 0.25))
    export_item(parts, f"{kind}.glb")


# 7. Curved 4-Petal Banana Peel
def build_banana():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_yel = mat("BanYel", 0xFFDC28, 0.28, coat=0.5)
    m_in = mat("BanIn", 0xFFF4B8, 0.55)
    m_tip = mat("BanTip", 0x5A3618, 0.75)

    cyl(parts, "Core", (0, 0, 0.22), 0.14, 0.08, 0.52, m_yel, segs=14)
    cyl(parts, "Stem", (0, 0, 0.52), 0.06, 0.04, 0.14, m_tip, segs=10)
    # 4 splayed curved petals
    for i in range(4):
        a = i * math.pi * 0.5 + 0.4
        px, py = math.cos(a) * 0.24, math.sin(a) * 0.24
        sph(parts, f"Petal_{i}", (px, py, -0.02), (0.28, 0.13, 0.12), m_yel, 16, 10, rot=(0, 0.55, a))
        sph(parts, f"PetIn_{i}", (px * 0.85, py * 0.85, 0.02), (0.20, 0.09, 0.08), m_in, 12, 8, rot=(0, 0.55, a))
        sph(parts, f"Tip_{i}", (math.cos(a) * 0.46, math.sin(a) * 0.46, -0.14), (0.05, 0.05, 0.05), m_tip, 10, 8)
    add_cute_eyes(parts, -0.13, 0.24, 0.055, 0.65)
    export_item(parts, "banana.glb")


# 8. Plump Beveled Metallic Super Star
def build_star():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_star = mat("StarGold", 0xFFD92B, 0.16, metallic=0.65, coat=1.0, emission=0.7)

    sph(parts, "Center", (0, 0, 0), (0.34, 0.22, 0.34), m_star, 20, 14)
    for i in range(5):
        a = i * (2 * math.pi / 5) + math.pi * 0.5
        rx, rz = math.cos(a) * 0.34, math.sin(a) * 0.34
        cyl(parts, f"Arm_{i}", (rx, 0, rz), 0.22, 0.03, 0.48, m_star, rot=(0, -(a - math.pi * 0.5), 0), segs=14)
    add_cute_eyes(parts, -0.22, 0.04, 0.095, 0.9)
    export_item(parts, "star.glb")


# 9. Metallic Bob-omb with wind-up key & lit fuse spark
def build_bomb():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_body = mat("BombBody", 0x1A2238, 0.2, metallic=0.75, coat=0.7)
    m_gold = mat("BombGold", 0xFFCC29, 0.22, metallic=0.85)
    m_fuse = mat("BombFuse", 0xE2D3B8, 0.8)
    m_spark = mat("BombSpark", 0xFF8C1A, 0.1, emission=5.0)
    m_w = mat("BombEye", 0xFFFFFF, 0.1, coat=1.0)

    sph(parts, "Body", (0, 0, 0.05), (0.44, 0.44, 0.44), m_body, 26, 16)
    cyl(parts, "Cap", (0, 0, 0.48), 0.15, 0.14, 0.12, m_body, segs=16)
    cyl(parts, "Fuse", (0, 0.06, 0.64), 0.035, 0.03, 0.26, m_fuse, rot=(-0.35, 0, 0), segs=10)
    sph(parts, "Spark", (0, 0.12, 0.78), (0.095, 0.095, 0.095), m_spark, 12, 8)
    # Wind-up key on back (+Y)
    cyl(parts, "KeyStem", (0, 0.48, 0.06), 0.04, 0.04, 0.18, m_gold, rot=(math.radians(90), 0, 0), segs=10)
    for sz in (-0.10, 0.10):
        tor(parts, f"KeyLoop_{sz}", (0, 0.62, 0.06 + sz), 0.10, 0.03, m_gold, rot=(0, math.radians(90), 0))
    # Yellow feet + crisp vertical white eyes
    for s in (-1, 1):
        sph(parts, f"Foot_{s}", (s * 0.20, -0.06, -0.38), (0.14, 0.20, 0.09), m_gold, 14, 10)
        sph(parts, f"Eye_{s}", (s * 0.13, -0.42, 0.12), (0.055, 0.03, 0.12), m_w, 14, 10)
    export_item(parts, "bomb.glb")


# 10. Sleek Metallic Bullet Bill Torpedo
def build_ride():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = []
    m_gun = mat("BillMetal", 0x1E2534, 0.22, metallic=0.85, coat=0.7)
    m_chrome = mat("BillChrome", 0xCBD5E1, 0.18, metallic=0.92)
    m_white = mat("BillWhite", 0xFFFFFF, 0.2, coat=0.6)
    m_red = mat("BillRed", 0xE62828, 0.15, coat=0.9)

    # Torpedo fuselage along Y (-Y forward -> +Z in Three.js)
    cyl(parts, "Body", (0, 0.05, 0), 0.42, 0.42, 0.95, m_gun, rot=(math.radians(90), 0, 0), segs=24)
    sph(parts, "Nose", (0, -0.42, 0), (0.42, 0.48, 0.42), m_gun, 24, 16)
    cyl(parts, "TailRing", (0, 0.56, 0), 0.46, 0.46, 0.14, m_chrome, rot=(math.radians(90), 0, 0), segs=24)
    # Fierce slanted eyes + white gloved fists
    for s in (-1, 1):
        sph(parts, f"EyeW_{s}", (s * 0.26, -0.36, 0.14), (0.14, 0.12, 0.16), m_white, 16, 10)
        sph(parts, f"EyeP_{s}", (s * 0.29, -0.44, 0.13), (0.065, 0.055, 0.085), m_red, 12, 8)
        cyl(parts, f"Arm_{s}", (s * 0.50, -0.05, -0.05), 0.08, 0.08, 0.28, m_white, rot=(0.4, s * 0.6, 0), segs=12)
        sph(parts, f"Fist_{s}", (s * 0.56, -0.22, -0.06), (0.14, 0.16, 0.14), m_white, 14, 10)
    export_item(parts, "ride.glb")


build_box()
build_mushroom(golden=False)
build_mushroom(golden=True)
build_shell("green")
build_shell("red")
build_shell("blue")
build_banana()
build_star()
build_bomb()
build_ride()
print("ALL 10 ITEM GLBS BUILT!")
