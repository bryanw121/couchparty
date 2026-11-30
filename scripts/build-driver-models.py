"""Build high-detail sculpted 3D driver GLBs + Cycles studio portraits in Blender 5.3.0
for Luigi, Peach, Daisy, Yoshi, Toad, Bowser, and Donkey Kong (Mario already uses TRELLIS.2 GLB).
Coordinate convention: Blender Z-up, -Y forward -> glTF Y-up, +Z forward in Three.js.
"""
import bpy
import bmesh
import math
import os
from mathutils import Vector, Euler

ROOT = "/Users/bryanw121/Projects/couchparty"
OUT_GLB_DIR = os.path.join(ROOT, "public/models/drivers")
OUT_PORTRAIT_DIR = os.path.join(ROOT, "public/kart-portraits")
PREVIEW_PATH = "/Users/bryanw121/.gemini/antigravity/brain/276c1a96-6464-498b-b4f9-5b2ab8ae1a91/all_drivers_blender_preview.png"
os.makedirs(OUT_GLB_DIR, exist_ok=True)
os.makedirs(OUT_PORTRAIT_DIR, exist_ok=True)


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def hex_rgba(h, a=1.0):
    return (
        srgb_to_lin(((h >> 16) & 255) / 255.0),
        srgb_to_lin(((h >> 8) & 255) / 255.0),
        srgb_to_lin((h & 255) / 255.0),
        a,
    )


def make_mat(name, color_hex, roughness=0.45, metallic=0.0, coat=0.0):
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
        bsdf.inputs["Coat Roughness"].default_value = 0.12
    return m


def smooth(obj, subsurf=0):
    if subsurf > 0:
        mod = obj.modifiers.new("Subsurf", "SUBSURF")
        mod.levels = subsurf
        mod.render_levels = subsurf
        bpy.context.view_layer.objects.active = obj
        bpy.ops.object.modifier_apply(modifier=mod.name)
    for p in obj.data.polygons:
        p.use_smooth = True
    return obj


def add_sphere(parts, name, loc, scale, mat, segs=24, rings=16, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(mat)
    smooth(o)
    parts.append(o)
    return o


def add_capsule(parts, name, p0, p1, r0, r1, mat, segs=18):
    v0, v1 = Vector(p0), Vector(p1)
    dv = v1 - v0
    length = max(dv.length, 0.001)
    mid = (v0 + v1) * 0.5
    q = Vector((0, 0, 1)).rotation_difference(dv.normalized())
    bpy.ops.mesh.primitive_cone_add(vertices=segs, radius1=r0, radius2=r1, depth=length, location=mid)
    o = bpy.context.active_object
    o.name = name
    o.rotation_euler = q.to_euler()
    o.data.materials.append(mat)
    smooth(o)
    parts.append(o)
    add_sphere(parts, name + "_c0", p0, (r0, r0, r0), mat, 14, 10)
    add_sphere(parts, name + "_c1", p1, (r1, r1, r1), mat, 14, 10)
    return o


def add_cyl(parts, name, loc, r1, r2, depth, mat, rot=(0, 0, 0), segs=24):
    bpy.ops.mesh.primitive_cone_add(vertices=segs, radius1=r1, radius2=r2, depth=depth, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    smooth(o)
    parts.append(o)
    return o


def add_torus(parts, name, loc, maj_r, min_r, mat, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_torus_add(major_segments=28, minor_segments=12, major_radius=maj_r, minor_radius=min_r, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(mat)
    smooth(o)
    parts.append(o)
    return o


def add_eyes(parts, y_front, z_eye, sep, iris_hex, scale=1.0, angry=0.0):
    m_sclera = make_mat("EyeWhite", 0xFFFFFF, roughness=0.14, coat=0.7)
    m_iris = make_mat(f"Iris_{iris_hex:06x}", iris_hex, roughness=0.12, coat=0.8)
    m_pupil = make_mat("EyePupil", 0x0B0E18, roughness=0.08, coat=0.9)
    m_catch = make_mat("EyeCatch", 0xFFFFFF, roughness=0.05, coat=1.0)
    for s in (-1, 1):
        add_sphere(parts, f"EyeW_{s}", (s * sep, y_front, z_eye), (0.044 * scale, 0.028 * scale, 0.062 * scale), m_sclera, 18, 12)
        add_sphere(parts, f"EyeI_{s}", (s * sep, y_front - 0.020 * scale, z_eye - 0.002 * scale), (0.030 * scale, 0.015 * scale, 0.044 * scale), m_iris, 16, 10)
        add_sphere(parts, f"EyeP_{s}", (s * sep, y_front - 0.028 * scale, z_eye - 0.002 * scale), (0.018 * scale, 0.010 * scale, 0.028 * scale), m_pupil, 14, 8)
        add_sphere(parts, f"EyeC_{s}", (s * sep + 0.011 * scale, y_front - 0.033 * scale, z_eye + 0.016 * scale), (0.009 * scale, 0.006 * scale, 0.011 * scale), m_catch, 10, 8)


def add_seated_arms(parts, shoulder_x, shoulder_z, sleeve_mat, glove_mat, r_arm=0.062, reach_y=-0.34, hand_x=0.16, hand_z=0.58):
    for s in (-1, 1):
        p_sh = (s * shoulder_x, 0.02, shoulder_z)
        p_el = (s * (shoulder_x + 0.07), -0.14, shoulder_z - 0.09)
        p_wr = (s * hand_x, reach_y, hand_z)
        add_capsule(parts, f"UArm_{s}", p_sh, p_el, r_arm, r_arm * 0.9, sleeve_mat)
        add_capsule(parts, f"FArm_{s}", p_el, p_wr, r_arm * 0.88, r_arm * 0.78, sleeve_mat)
        # Wrist cuff + sculpted racing glove gripping forward
        add_torus(parts, f"Cuff_{s}", p_wr, r_arm * 0.82, r_arm * 0.24, glove_mat, rot=(math.radians(70), 0, s * 0.3))
        add_sphere(parts, f"Glove_{s}", (s * hand_x, reach_y - 0.04, hand_z), (r_arm * 1.15, r_arm * 1.25, r_arm * 1.05), glove_mat, 16, 12)


def build_luigi():
    parts = []
    m_skin = make_mat("LuigiSkin", 0xFFCEA8, roughness=0.48)
    m_green = make_mat("LuigiGreen", 0x1FA643, roughness=0.52, coat=0.15)
    m_denim = make_mat("LuigiDenim", 0x20479E, roughness=0.72)
    m_hair = make_mat("LuigiHair", 0x3D2314, roughness=0.58)
    m_white = make_mat("GloveWhite", 0xF7F9FC, roughness=0.35, coat=0.2)
    m_gold = make_mat("ButtonGold", 0xFFCC33, roughness=0.22, metallic=0.85)
    m_shoe = make_mat("LuigiShoe", 0x5A3018, roughness=0.45)

    # Seated hips, thighs, boots & overalls torso (taller/slimmer than Mario)
    add_sphere(parts, "Hips", (0, 0.06, 0.40), (0.21, 0.20, 0.14), m_denim)
    for s in (-1, 1):
        add_capsule(parts, f"Thigh_{s}", (s * 0.11, 0.02, 0.39), (s * 0.13, -0.22, 0.37), 0.085, 0.072, m_denim)
        add_sphere(parts, f"Boot_{s}", (s * 0.13, -0.31, 0.36), (0.075, 0.11, 0.068), m_shoe)
    add_cyl(parts, "Torso", (0, 0.05, 0.62), 0.19, 0.17, 0.36, m_green)
    add_sphere(parts, "Belly", (0, -0.02, 0.54), (0.19, 0.17, 0.18), m_denim)
    for s in (-1, 1):
        add_capsule(parts, f"Strap_{s}", (s * 0.10, -0.09, 0.56), (s * 0.11, -0.02, 0.77), 0.036, 0.036, m_denim)
        add_sphere(parts, f"Btn_{s}", (s * 0.10, -0.14, 0.60), (0.028, 0.015, 0.028), m_gold)
    add_seated_arms(parts, 0.21, 0.72, m_green, m_white, r_arm=0.058, reach_y=-0.34, hand_x=0.15, hand_z=0.60)

    # Elongated friendly head + big oval nose + curved mustache + ears + hair
    add_cyl(parts, "Neck", (0, 0.04, 0.80), 0.07, 0.075, 0.09, m_skin)
    add_sphere(parts, "Head", (0, 0.02, 0.99), (0.19, 0.20, 0.22), m_skin, 28, 18)
    add_sphere(parts, "Nose", (0, -0.19, 0.96), (0.068, 0.082, 0.058), m_skin, 20, 14)
    for s in (-1, 1):
        add_sphere(parts, f"Ear_{s}", (s * 0.19, 0.03, 0.98), (0.042, 0.052, 0.062), m_skin)
        add_sphere(parts, f"Sideburn_{s}", (s * 0.17, -0.02, 1.03), (0.035, 0.055, 0.072), m_hair)
        # Signature upward-swept Luigi mustache wings
        add_sphere(parts, f"Stache_{s}", (s * 0.068, -0.175, 0.905), (0.078, 0.042, 0.034), m_hair, 18, 12, rot=(0, 0, s * -0.25))
        add_sphere(parts, f"Brow_{s}", (s * 0.065, -0.165, 1.095), (0.048, 0.022, 0.018), m_hair, 14, 10, rot=(0, s * 0.12, 0))
    add_sphere(parts, "BackHair", (0, 0.12, 0.98), (0.18, 0.13, 0.16), m_hair)
    add_eyes(parts, -0.155, 1.03, 0.062, 0x2574E8, scale=0.98)

    # Green racing cap with visor & white emblem badge + green L
    add_sphere(parts, "CapDome", (0, 0.04, 1.15), (0.22, 0.23, 0.16), m_green, 28, 16)
    add_sphere(parts, "CapBrim", (0, -0.16, 1.11), (0.19, 0.14, 0.032), m_green, 24, 12, rot=(0.15, 0, 0))
    add_cyl(parts, "Badge", (0, -0.175, 1.19), 0.058, 0.058, 0.025, m_white, rot=(math.radians(78), 0, 0))
    # Crisp green 'L' on badge
    add_cyl(parts, "L_v", (-0.014, -0.190, 1.195), 0.009, 0.009, 0.055, m_green, rot=(0.15, 0, 0))
    add_cyl(parts, "L_h", (0.006, -0.192, 1.170), 0.009, 0.009, 0.040, m_green, rot=(0, math.radians(90), 0))
    return parts


def build_princess(who):
    parts = []
    is_peach = (who == "peach")
    m_skin = make_mat(f"{who}_Skin", 0xFFD9C0, roughness=0.44)
    m_dress = make_mat(f"{who}_Dress", 0xF57BB8 if is_peach else 0xFFAE1F, roughness=0.42, coat=0.25)
    m_trim = make_mat(f"{who}_Trim", 0xFFC2E2 if is_peach else 0xFFE680, roughness=0.35, coat=0.3)
    m_hair = make_mat(f"{who}_Hair", 0xF5C842 if is_peach else 0x9C4E1B, roughness=0.45, coat=0.2)
    m_gold = make_mat(f"{who}_Gold", 0xFFD23F, roughness=0.18, metallic=0.92)
    m_gem1 = make_mat(f"{who}_Gem1", 0x2B95FF if is_peach else 0x1FB875, roughness=0.1, coat=0.9)
    m_gem2 = make_mat(f"{who}_Gem2", 0xFF3366 if is_peach else 0xFF7B24, roughness=0.1, coat=0.9)
    m_white = make_mat(f"{who}_Glove", 0xFFFFFF, roughness=0.32, coat=0.25)

    # Seated gown skirt + sleek racing bodice + puffed shoulders + brooch
    add_cyl(parts, "Skirt", (0, 0.04, 0.43), 0.25, 0.16, 0.26, m_dress)
    add_torus(parts, "SkirtHem", (0, 0.04, 0.34), 0.23, 0.038, m_trim)
    add_cyl(parts, "Bodice", (0, 0.04, 0.64), 0.15, 0.13, 0.28, m_dress)
    add_sphere(parts, "Brooch", (0, -0.10, 0.69), (0.036, 0.022, 0.044), m_gem1)
    add_torus(parts, "BroochRim", (0, -0.095, 0.69), 0.040, 0.010, m_gold, rot=(math.radians(90), 0, 0))
    for s in (-1, 1):
        add_sphere(parts, f"Puff_{s}", (s * 0.18, 0.03, 0.72), (0.088, 0.085, 0.082), m_trim)
    add_seated_arms(parts, 0.18, 0.71, m_white, m_white, r_arm=0.046, reach_y=-0.33, hand_x=0.14, hand_z=0.58)

    # Sculpted head, nose, rosy cheeks, earrings, lush hair & golden crown
    add_cyl(parts, "Neck", (0, 0.04, 0.80), 0.052, 0.055, 0.10, m_skin)
    add_sphere(parts, "Head", (0, 0.02, 0.97), (0.175, 0.185, 0.195), m_skin, 28, 18)
    add_sphere(parts, "Nose", (0, -0.165, 0.945), (0.026, 0.032, 0.024), m_skin)
    # Rosy smile & eyelashes
    m_lip = make_mat(f"{who}_Lip", 0xE65A7B if is_peach else 0xE06B58, roughness=0.25, coat=0.4)
    add_torus(parts, "Smile", (0, -0.155, 0.895), 0.034, 0.008, m_lip, rot=(math.radians(78), 0, 0), scale=(1.1, 0.7, 0.55))
    add_eyes(parts, -0.142, 0.995, 0.058, 0x2288F0 if is_peach else 0x1EA885, scale=0.95)
    for s in (-1, 1):
        add_sphere(parts, f"Earring_{s}", (s * 0.17, 0.01, 0.90), (0.028, 0.028, 0.028), m_gem1)
        # Side hair sweeps
        add_sphere(parts, f"HairSide_{s}", (s * 0.16, 0.05, 0.95), (0.085, 0.12, 0.16), m_hair)
        add_sphere(parts, f"Bang_{s}", (s * 0.085, -0.11, 1.09), (0.085, 0.065, 0.065), m_hair, rot=(0, 0, s * 0.35))
    add_sphere(parts, "HairTop", (0, 0.04, 1.08), (0.195, 0.20, 0.14), m_hair)
    if is_peach:
        # Flowing blonde ponytail / waves down the back
        add_sphere(parts, "HairBack1", (0, 0.19, 0.92), (0.17, 0.12, 0.22), m_hair)
        add_sphere(parts, "HairBack2", (0, 0.22, 0.72), (0.19, 0.11, 0.18), m_hair)
    else:
        # Daisy's flipped chestnut bob
        for s in (-1, 1):
            add_sphere(parts, f"Flip_{s}", (s * 0.20, 0.08, 0.84), (0.095, 0.095, 0.075), m_hair)
        add_sphere(parts, "HairBackBob", (0, 0.18, 0.90), (0.18, 0.12, 0.15), m_hair)

    # Golden royal crown with 4 points + jewels
    add_cyl(parts, "CrownBase", (0, 0.02, 1.21), 0.095, 0.115, 0.075, m_gold)
    for i in range(4):
        a = i * math.pi * 0.5
        px, py = math.sin(a) * 0.095, 0.02 - math.cos(a) * 0.095
        add_cyl(parts, f"CrownPt_{i}", (px, py, 1.275), 0.032, 0.005, 0.065, m_gold)
        add_sphere(parts, f"CrownOrb_{i}", (px, py, 1.31), (0.015, 0.015, 0.015), m_gold)
    add_sphere(parts, "CrownGemF", (0, -0.09, 1.22), (0.024, 0.016, 0.030), m_gem1)
    for s in (-1, 1):
        add_sphere(parts, f"CrownGemS_{s}", (s * 0.088, 0.02, 1.22), (0.018, 0.022, 0.024), m_gem2)
    return parts


def build_yoshi():
    parts = []
    m_green = make_mat("YoshiGreen", 0x2CC94B, roughness=0.38, coat=0.25)
    m_belly = make_mat("YoshiBelly", 0xF8FAF5, roughness=0.45)
    m_red = make_mat("YoshiRed", 0xE63329, roughness=0.32, coat=0.4)
    m_orange = make_mat("YoshiOrange", 0xFF7B1C, roughness=0.35, coat=0.3)

    # Seated body + white chest + red saddle shell + tail
    add_sphere(parts, "Body", (0, 0.06, 0.53), (0.20, 0.21, 0.24), m_green, 24, 16)
    add_sphere(parts, "Belly", (0, -0.04, 0.53), (0.16, 0.15, 0.20), m_belly, 20, 14)
    add_sphere(parts, "Shell", (0, 0.24, 0.56), (0.14, 0.11, 0.15), m_red, 20, 14)
    add_torus(parts, "ShellRim", (0, 0.20, 0.56), 0.145, 0.026, m_belly, rot=(math.radians(90), 0, 0))
    add_capsule(parts, "Tail", (0, 0.22, 0.42), (0, 0.40, 0.45), 0.085, 0.025, m_green)
    for s in (-1, 1):
        add_capsule(parts, f"Leg_{s}", (s * 0.12, 0.02, 0.39), (s * 0.14, -0.22, 0.36), 0.078, 0.065, m_green)
        add_sphere(parts, f"Boot_{s}", (s * 0.14, -0.30, 0.36), (0.085, 0.12, 0.075), m_orange)
    add_seated_arms(parts, 0.19, 0.66, m_green, m_green, r_arm=0.052, reach_y=-0.34, hand_x=0.15, hand_z=0.56)

    # Iconic Yoshi head: big bulbous green snout, white cheeks, tall eye domes, 3 orange crest spines
    add_cyl(parts, "Neck", (0, 0.04, 0.76), 0.085, 0.075, 0.14, m_green)
    add_sphere(parts, "Cranium", (0, 0.05, 0.94), (0.165, 0.17, 0.17), m_green, 24, 16)
    add_sphere(parts, "Snout", (0, -0.17, 0.90), (0.175, 0.185, 0.15), m_green, 28, 18)
    for s in (-1, 1):
        add_sphere(parts, f"Cheek_{s}", (s * 0.145, -0.04, 0.87), (0.095, 0.11, 0.095), m_belly, 18, 12)
        add_sphere(parts, f"EyeDome_{s}", (s * 0.065, -0.02, 1.07), (0.078, 0.082, 0.105), m_green, 20, 14)
    add_eyes(parts, -0.085, 1.08, 0.064, 0x1D6CE0, scale=0.92)
    # 3 orange crest spines down the back of the head
    for i, (py, pz, sc) in enumerate([(0.17, 1.08, 1.0), (0.22, 0.98, 0.92), (0.23, 0.87, 0.82)]):
        add_sphere(parts, f"Crest_{i}", (0, py, pz), (0.048 * sc, 0.075 * sc, 0.058 * sc), m_orange)
    return parts


def build_toad():
    parts = []
    m_skin = make_mat("ToadSkin", 0xFFDBBA, roughness=0.48)
    m_blue = make_mat("ToadVest", 0x2665D9, roughness=0.55)
    m_gold = make_mat("ToadTrim", 0xFFD038, roughness=0.3, metallic=0.6)
    m_white = make_mat("ToadCap", 0xFAFBFD, roughness=0.28, coat=0.35)
    m_red = make_mat("ToadSpot", 0xE52B2B, roughness=0.26, coat=0.4)
    m_shoe = make_mat("ToadShoe", 0x6B3A1E, roughness=0.45)

    # Compact energetic body, royal blue vest with gold trim, white diaper/pants, brown boots
    add_sphere(parts, "Pants", (0, 0.04, 0.40), (0.19, 0.18, 0.14), m_white)
    for s in (-1, 1):
        add_sphere(parts, f"Boot_{s}", (s * 0.12, -0.18, 0.36), (0.078, 0.105, 0.070), m_shoe)
    add_cyl(parts, "Torso", (0, 0.04, 0.56), 0.16, 0.15, 0.24, m_skin)
    for s in (-1, 1):
        add_sphere(parts, f"VestSide_{s}", (s * 0.10, 0.04, 0.56), (0.11, 0.15, 0.14), m_blue)
        add_capsule(parts, f"VestTrim_{s}", (s * 0.05, -0.10, 0.45), (s * 0.06, -0.09, 0.66), 0.016, 0.016, m_gold)
    add_seated_arms(parts, 0.17, 0.62, m_skin, m_skin, r_arm=0.048, reach_y=-0.30, hand_x=0.14, hand_z=0.54)

    # Cute round face + iconic huge spotted mushroom cap
    add_sphere(parts, "Head", (0, 0.02, 0.78), (0.17, 0.17, 0.16), m_skin, 26, 16)
    m_mouth = make_mat("ToadMouth", 0xC94141, roughness=0.35)
    add_sphere(parts, "Smile", (0, -0.148, 0.725), (0.036, 0.015, 0.024), m_mouth, 14, 10)
    add_eyes(parts, -0.145, 0.80, 0.052, 0x111522, scale=0.88)
    # Huge white mushroom dome
    add_sphere(parts, "MushCap", (0, 0.03, 1.04), (0.31, 0.30, 0.25), m_white, 32, 20)
    # 5 bold red spots around the mushroom cap (front, left, right, back, top)
    spots = [
        (0, -0.245, 1.05, (0.105, 0.055, 0.105)),
        (-0.265, 0.02, 1.05, (0.060, 0.11, 0.11)),
        (0.265, 0.02, 1.05, (0.060, 0.11, 0.11)),
        (0, 0.295, 1.05, (0.11, 0.060, 0.11)),
        (0, 0.03, 1.265, (0.11, 0.11, 0.055)),
    ]
    for i, (sx, sy, sz, sc) in enumerate(spots):
        add_sphere(parts, f"Spot_{i}", (sx, sy, sz), sc, m_red, 20, 14)
    return parts


def build_bowser():
    parts = []
    m_skin = make_mat("BowserSkin", 0xF2B830, roughness=0.48)
    m_belly = make_mat("BowserBelly", 0xFBE49E, roughness=0.55)
    m_shell = make_mat("BowserShell", 0x1E873B, roughness=0.35, coat=0.3)
    m_rim = make_mat("BowserRim", 0xF5F3E8, roughness=0.42)
    m_red = make_mat("BowserHair", 0xD92B24, roughness=0.5)
    m_dark = make_mat("BowserBand", 0x1B1D24, roughness=0.4, metallic=0.3)
    m_spike = make_mat("BowserSpike", 0xF8F5E6, roughness=0.25, coat=0.4)
    m_snout = make_mat("BowserSnout", 0x4EA832, roughness=0.45)

    # Massive boss body, plated cream belly, huge spiked green turtle shell, spiked collar & armbands
    add_sphere(parts, "Torso", (0, 0.06, 0.62), (0.30, 0.28, 0.30), m_skin, 26, 16)
    add_sphere(parts, "Belly", (0, -0.08, 0.58), (0.24, 0.19, 0.26), m_belly, 22, 14)
    add_sphere(parts, "Shell", (0, 0.28, 0.68), (0.31, 0.22, 0.32), m_shell, 26, 16)
    add_torus(parts, "ShellRim", (0, 0.20, 0.68), 0.31, 0.048, m_rim, rot=(math.radians(90), 0, 0))
    # Shell spikes (classic 7-spike layout)
    spike_locs = [
        (0, 0.48, 0.72, (math.radians(90), 0, 0)),
        (0, 0.42, 0.90, (math.radians(60), 0, 0)),
        (0, 0.42, 0.54, (math.radians(118), 0, 0)),
        (-0.18, 0.40, 0.78, (math.radians(80), 0, math.radians(-30))),
        (0.18, 0.40, 0.78, (math.radians(80), 0, math.radians(30))),
        (-0.17, 0.39, 0.58, (math.radians(105), 0, math.radians(-30))),
        (0.17, 0.39, 0.58, (math.radians(105), 0, math.radians(30))),
    ]
    for i, (sx, sy, sz, sr) in enumerate(spike_locs):
        add_cyl(parts, f"Spike_{i}", (sx, sy, sz), 0.048, 0.005, 0.12, m_spike, rot=sr)
    # Spiked black neck collar
    add_torus(parts, "Collar", (0, 0.02, 0.87), 0.18, 0.038, m_dark)
    add_seated_arms(parts, 0.30, 0.76, m_skin, m_skin, r_arm=0.088, reach_y=-0.36, hand_x=0.20, hand_z=0.62)
    for s in (-1, 1):
        add_torus(parts, f"ArmBand_{s}", (s * 0.23, -0.26, 0.65), 0.082, 0.025, m_dark, rot=(math.radians(70), 0, s * 0.3))

    # Fierce dragon head, green muzzle, curved ivory horns, fiery red mane & eyebrows
    add_sphere(parts, "Head", (0, 0.02, 1.04), (0.21, 0.21, 0.20), m_snout, 26, 16)
    add_sphere(parts, "Jaw", (0, -0.15, 0.96), (0.18, 0.16, 0.11), m_skin, 22, 14)
    add_sphere(parts, "SnoutTop", (0, -0.17, 1.03), (0.13, 0.13, 0.09), m_snout, 20, 12)
    add_eyes(parts, -0.168, 1.095, 0.074, 0xE63222, scale=1.02)
    for s in (-1, 1):
        # Curved horns
        add_capsule(parts, f"Horn_{s}", (s * 0.14, 0.02, 1.18), (s * 0.24, -0.05, 1.30), 0.045, 0.012, m_spike)
        # Bushy fiery red eyebrows lifted clearly above fierce eyes
        add_sphere(parts, f"Brow_{s}", (s * 0.088, -0.172, 1.182), (0.075, 0.045, 0.036), m_red, rot=(0, s * -0.25, 0))
    add_sphere(parts, "HairTuft", (0, 0.06, 1.24), (0.11, 0.14, 0.11), m_red)
    return parts


def build_donkeykong():
    parts = []
    m_fur = make_mat("DKFur", 0x6A3316, roughness=0.68)
    m_skin = make_mat("DKSkin", 0xE8B488, roughness=0.5)
    m_tie = make_mat("DKTie", 0xE62828, roughness=0.38, coat=0.15)
    m_gold = make_mat("DKTieGold", 0xFFD23F, roughness=0.25)

    # Broad muscular gorilla shoulders & chest + iconic bright red necktie
    add_sphere(parts, "Torso", (0, 0.06, 0.62), (0.31, 0.26, 0.30), m_fur, 26, 16)
    add_sphere(parts, "Chest", (0, -0.09, 0.64), (0.24, 0.15, 0.22), m_skin, 22, 14)
    # Red necktie hanging down chest
    add_sphere(parts, "TieKnot", (0, -0.22, 0.77), (0.055, 0.042, 0.048), m_tie)
    add_cyl(parts, "TieBlade", (0, -0.23, 0.59), 0.072, 0.032, 0.26, m_tie, rot=(0.12, 0, 0))
    add_sphere(parts, "TieMark", (0, -0.268, 0.58), (0.032, 0.015, 0.032), m_gold)
    add_seated_arms(parts, 0.32, 0.76, m_fur, m_skin, r_arm=0.094, reach_y=-0.36, hand_x=0.20, hand_z=0.60)

    # Iconic DK head: big tan muzzle, heavy brow ridge, swirled fur tuft on top, rounded ears
    add_sphere(parts, "Head", (0, 0.03, 1.02), (0.21, 0.21, 0.21), m_fur, 26, 16)
    add_sphere(parts, "FaceMask", (0, -0.10, 1.03), (0.165, 0.12, 0.13), m_skin, 22, 14)
    add_sphere(parts, "Muzzle", (0, -0.18, 0.94), (0.175, 0.155, 0.115), m_skin, 24, 14)
    add_sphere(parts, "BrowRidge", (0, -0.145, 1.135), (0.19, 0.095, 0.052), m_fur, 20, 12)
    add_capsule(parts, "HairSwirl", (0, 0.02, 1.20), (0, -0.03, 1.34), 0.088, 0.025, m_fur)
    for s in (-1, 1):
        add_sphere(parts, f"Ear_{s}", (s * 0.21, 0.03, 1.02), (0.048, 0.062, 0.072), m_skin)
        add_sphere(parts, f"Nostril_{s}", (s * 0.035, -0.32, 0.975), (0.014, 0.012, 0.016), m_fur, 10, 8)
    add_eyes(parts, -0.195, 1.055, 0.064, 0x3A2010, scale=1.0)
    return parts


DRIVERS = [
    ("luigi",      "tabby",  0x20A747, 1.18, build_luigi),
    ("peach",      "lulu",   0xF27BB4, 1.16, lambda: build_princess("peach")),
    ("daisy",      "bunbun", 0xFFBB21, 1.14, lambda: build_princess("daisy")),
    ("yoshi",      "rex",    0x26B950, 1.12, build_yoshi),
    ("toad",       "zippy",  0x3478D8, 1.06, build_toad),
    ("bowser",     "duke",   0xE9A52D, 1.32, build_bowser),
    ("donkeykong", "grizz",  0x74391C, 1.28, build_donkeykong),
]

for who, roster_id, accent_hex, target_h, builder in DRIVERS:
    bpy.ops.wm.read_factory_settings(use_empty=True)
    parts = builder()

    # Join all parts into one clean multi-material mesh
    bpy.ops.object.select_all(action="DESELECT")
    for o in parts:
        o.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    bpy.ops.object.join()
    obj = bpy.context.view_layer.objects.active
    obj.name = f"{who}_driver"
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Normalize to exact target height and cockpit seating matching mario.glb
    verts = [obj.matrix_world @ v.co for v in obj.data.vertices]
    min_x = min(v.x for v in verts); max_x = max(v.x for v in verts)
    min_y = min(v.y for v in verts); max_y = max(v.y for v in verts)
    min_z = min(v.z for v in verts); max_z = max(v.z for v in verts)
    cx = (min_x + max_x) * 0.5
    cy = (min_y + max_y) * 0.5
    height = max(max_z - min_z, 0.01)
    s = target_h / height
    obj.scale = (s, s, s)
    obj.location = (-cx * s, -cy * s + 0.06, -min_z * s + 0.30)
    bpy.ops.object.transform_apply(location=True, rotation=True, scale=True)

    # Export clean compact GLB
    out_glb = os.path.join(OUT_GLB_DIR, f"{who}.glb")
    bpy.ops.object.select_all(action="DESELECT")
    obj.select_set(True)
    bpy.ops.export_scene.gltf(
        filepath=out_glb,
        export_format="GLB",
        use_selection=True,
        export_materials="EXPORT",
        export_normals=True,
    )
    print(f"EXPORTED {who} -> {out_glb} ({os.path.getsize(out_glb)//1024} KB, {len(obj.data.polygons)} polys)", flush=True)

    # Render crisp 256x256 Cycles studio portrait matching Mario's portrait rig
    world = bpy.data.worlds.new("PortraitWorld")
    bpy.context.scene.world = world
    world.use_nodes = True
    bg = world.node_tree.nodes.get("Background")
    ar, ag, ab, _ = hex_rgba(accent_hex)
    bg.inputs["Color"].default_value = (0.04 + ar * 0.14, 0.055 + ag * 0.14, 0.11 + ab * 0.14, 1.0)
    bg.inputs["Strength"].default_value = 0.85

    def add_light(name, loc, rot, energy, size_val, color):
        ld = bpy.data.lights.new(name, type="AREA")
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

    top_z = 0.30 + target_h
    focus_z = top_z - target_h * 0.34
    dist = target_h * 1.62
    az = math.radians(-16)
    cam.location = Vector((math.sin(az) * dist, -math.cos(az) * dist, focus_z + 0.12))
    cam.rotation_euler = (Vector((0, 0.04, focus_z)) - cam.location).to_track_quat("-Z", "Y").to_euler()

    scene = bpy.context.scene
    scene.render.engine = "CYCLES"
    scene.cycles.device = "CPU"
    scene.cycles.samples = 24
    scene.cycles.use_denoising = True
    scene.render.resolution_x = 256
    scene.render.resolution_y = 256
    scene.render.image_settings.file_format = "PNG"
    scene.view_settings.view_transform = "AgX"
    scene.render.filepath = os.path.join(OUT_PORTRAIT_DIR, f"{roster_id}.png")
    bpy.ops.render.render(write_still=True)
    print(f"PORTRAIT {who} ({roster_id}) saved", flush=True)

print("ALL 7 DRIVERS BUILT AND RENDERED!")
