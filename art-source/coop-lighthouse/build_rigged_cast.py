# Blender 5.3 headless script: builds rigged, weight-skinned GLBs with multi-clip skeletal animations
# for Lumen (lumen-rigged.glb), Tide (tide-rigged.glb), and Clockwork Hermit-Crab (crab-rigged.glb).
import bpy
import bmesh
import math
import os
from mathutils import Vector, Euler

OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "public", "coop-assets"))
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = 24


def make_mat(name, hex_col, rough=0.65, metal=0.0, emit_hex=None, emit_str=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    h = hex_col.lstrip("#")
    rgb = [int(h[i:i+2], 16) / 255.0 for i in (0, 2, 4)]
    # sRGB -> linear approx
    lin = [pow(c, 2.2) for c in rgb]
    bsdf.inputs["Base Color"].default_value = (lin[0], lin[1], lin[2], 1.0)
    bsdf.inputs["Roughness"].default_value = rough
    bsdf.inputs["Metallic"].default_value = metal
    if emit_hex and emit_str > 0:
        eh = emit_hex.lstrip("#")
        ergb = [pow(int(eh[i:i+2], 16) / 255.0, 2.2) for i in (0, 2, 4)]
        if "Emission Color" in bsdf.inputs:
            bsdf.inputs["Emission Color"].default_value = (ergb[0], ergb[1], ergb[2], 1.0)
            bsdf.inputs["Emission Strength"].default_value = emit_str
    return m


def add_part(parts, bm_fn, mat, bone_name, name="Part"):
    bm = bmesh.new()
    bm_fn(bm)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    vg = obj.vertex_groups.new(name=bone_name)
    vg.add(list(range(len(mesh.vertices))), 1.0, 'REPLACE')
    parts.append(obj)
    return obj


def sphere_bm(rx, ry, rz, cx, cy, cz, segs=20, rings=14):
    def fn(bm):
        bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
        for v in bm.verts:
            v.co.x = v.co.x * rx + cx
            v.co.y = v.co.y * ry + cy
            v.co.z = v.co.z * rz + cz
    return fn


def cone_bm(r1, r2, depth, cx, cy, cz, rot_euler=(0, 0, 0), segs=12):
    def fn(bm):
        bmesh.ops.create_cone(bm, cap_ends=True, cap_tris=False, segments=segs, radius1=r1, radius2=r2, depth=depth)
        eul = Euler(rot_euler, 'XYZ')
        for v in bm.verts:
            v.co.rotate(eul)
            v.co += Vector((cx, cy, cz))
    return fn


def box_bm(sx, sy, sz, cx, cy, cz, rot_euler=(0, 0, 0)):
    def fn(bm):
        bmesh.ops.create_cube(bm, size=1.0)
        eul = Euler(rot_euler, 'XYZ')
        for v in bm.verts:
            v.co.x *= sx
            v.co.y *= sy
            v.co.z *= sz
            v.co.rotate(eul)
            v.co += Vector((cx, cy, cz))
    return fn


def torus_bm(major_r, minor_r, cx, cy, cz, rot_euler=(0, 0, 0), maj_seg=20, min_seg=8):
    def fn(bm):
        for i in range(maj_seg):
            a0 = (i / maj_seg) * math.tau
            for j in range(min_seg):
                b0 = (j / min_seg) * math.tau
                r = major_r + math.cos(b0) * minor_r
                x = math.cos(a0) * r
                y = math.sin(a0) * r
                z = math.sin(b0) * minor_r
                bm.verts.new((x, y, z))
        bm.verts.ensure_lookup_table()
        for i in range(maj_seg):
            ni = (i + 1) % maj_seg
            for j in range(min_seg):
                nj = (j + 1) % min_seg
                v00 = bm.verts[i * min_seg + j]
                v10 = bm.verts[ni * min_seg + j]
                v11 = bm.verts[ni * min_seg + nj]
                v01 = bm.verts[i * min_seg + nj]
                bm.faces.new((v00, v10, v11, v01))
        eul = Euler(rot_euler, 'XYZ')
        for v in bm.verts:
            v.co.rotate(eul)
            v.co += Vector((cx, cy, cz))
    return fn


def add_eyes_and_cheeks(parts, head_z, fwd_y, spread_x, cheek_hex, scale=1.0):
    # Blender coords: +Z is up, -Y is forward (glTF +Z forward!)
    # Eyes -> "Eyes" bone (for natural blinking!), Mouth -> "Mouth" bone (for voice lip-sync!)
    m_white = make_mat("EyeWhite", "#ffffff", rough=0.2, emit_hex="#ffffff", emit_str=0.35)
    m_pupil = make_mat("EyePupil", "#1d1530", rough=0.15)
    m_cheek = make_mat("Cheek", cheek_hex, rough=0.6, emit_hex=cheek_hex, emit_str=0.2)
    m_mouth = make_mat("MouthMat", "#5e2038", rough=0.5)
    for s in (-1, 1):
        ex = s * spread_x
        add_part(parts, sphere_bm(0.095 * scale, 0.055 * scale, 0.125 * scale, ex, fwd_y, head_z + 0.03 * scale, 14, 10), m_white, "Eyes", f"EyeW_{s}")
        add_part(parts, sphere_bm(0.062 * scale, 0.042 * scale, 0.085 * scale, ex, fwd_y - 0.032 * scale, head_z + 0.02 * scale, 12, 8), m_pupil, "Eyes", f"EyeP_{s}")
        add_part(parts, sphere_bm(0.024 * scale, 0.02 * scale, 0.026 * scale, ex + 0.024 * scale, fwd_y - 0.06 * scale, head_z + 0.065 * scale, 8, 6), m_white, "Eyes", f"EyeH_{s}")
        add_part(parts, sphere_bm(0.065 * scale, 0.025 * scale, 0.048 * scale, s * (spread_x + 0.11 * scale), fwd_y + 0.02 * scale, head_z - 0.10 * scale, 10, 8), m_cheek, "Head", f"Cheek_{s}")
    add_part(parts, sphere_bm(0.058 * scale, 0.030 * scale, 0.034 * scale, 0, fwd_y + 0.012 * scale, head_z - 0.115 * scale, 12, 8), m_mouth, "Mouth", "MouthMesh")


def bind_parts_to_armature(parts, arm_obj, joined_name):
    bpy.ops.object.select_all(action='DESELECT')
    for p in parts:
        p.select_set(True)
    bpy.context.view_layer.objects.active = parts[0]
    if len(parts) > 1:
        bpy.ops.object.join()
    joined = bpy.context.view_layer.objects.active
    joined.name = joined_name
    joined.parent = arm_obj
    mod = joined.modifiers.new(name="Armature", type='ARMATURE')
    mod.object = arm_obj
    return joined


def push_action_to_nla(arm_obj, action_name, frame_end, key_fn):
    if not arm_obj.animation_data:
        arm_obj.animation_data_create()
    act = bpy.data.actions.new(name=action_name)
    arm_obj.animation_data.action = act
    # Blender 5.x slotted actions: ensure action slot is assigned if supported
    if hasattr(act, "slots") and hasattr(arm_obj.animation_data, "action_slot"):
        if len(act.slots) == 0:
            slot = act.slots.new(id_type='OBJECT', name=arm_obj.name)
        else:
            slot = act.slots[0]
        arm_obj.animation_data.action_slot = slot

    for pb in arm_obj.pose.bones:
        pb.rotation_mode = 'XYZ'
        pb.location = (0, 0, 0)
        pb.rotation_euler = (0, 0, 0)
        pb.scale = (1, 1, 1)

    key_fn(arm_obj.pose.bones)

    track = arm_obj.animation_data.nla_tracks.new()
    track.name = action_name
    strip = track.strips.new(action_name, 1, act)
    strip.action_frame_start = 1
    strip.action_frame_end = frame_end
    arm_obj.animation_data.action = None


def key_pose(pb, frame, loc=None, rot=None):
    if loc is not None:
        pb.location = loc
        pb.keyframe_insert(data_path="location", frame=frame)
    if rot is not None:
        pb.rotation_euler = rot
        pb.keyframe_insert(data_path="rotation_euler", frame=frame)


def export_glb(filename):
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        export_yup=True,
        export_apply=False,
        export_animations=True,
        export_animation_mode='NLA_TRACKS',
        export_nla_strips_merged_animation_name='',
        export_skins=True,
        export_morph=False,
    )
    print(f"Exported {filename}: {os.path.getsize(path)} bytes")


# ==============================================================================
# 1. LUMEN (Sun-Sprite with Crown Rays, Red Scarf, Lantern Staff & Glowing Orb)
# ==============================================================================
def build_lumen():
    clear_scene()
    arm_data = bpy.data.armatures.new("LumenArm")
    arm_obj = bpy.data.objects.new("LumenRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.25)
    b_hips = eb.new("Hips"); b_hips.head = (0, 0, 0.22); b_hips.tail = (0, 0, 0.85); b_hips.parent = b_root
    b_head = eb.new("Head"); b_head.head = (0, 0, 0.90); b_head.tail = (0, 0, 1.55); b_head.parent = b_hips
    b_eyes = eb.new("Eyes"); b_eyes.head = (0, -0.38, 1.25); b_eyes.tail = (0, -0.38, 1.38); b_eyes.parent = b_head
    b_mouth = eb.new("Mouth"); b_mouth.head = (0, -0.368, 1.105); b_mouth.tail = (0, -0.368, 1.205); b_mouth.parent = b_head
    b_crown = eb.new("Crown"); b_crown.head = (0, 0, 1.55); b_crown.tail = (0, 0, 1.85); b_crown.parent = b_head
    b_scarf = eb.new("Scarf"); b_scarf.head = (0.12, 0.26, 0.86); b_scarf.tail = (0.22, 0.56, 0.52); b_scarf.parent = b_hips
    b_arml = eb.new("ArmL"); b_arml.head = (-0.34, 0, 0.74); b_arml.tail = (-0.56, -0.05, 0.45); b_arml.parent = b_hips
    b_armr = eb.new("ArmR"); b_armr.head = (0.34, 0, 0.74); b_armr.tail = (0.58, -0.15, 0.52); b_armr.parent = b_hips
    b_footl = eb.new("FootL"); b_footl.head = (-0.18, 0, 0.20); b_footl.tail = (-0.18, -0.18, 0.04); b_footl.parent = b_root
    b_footr = eb.new("FootR"); b_footr.head = (0.18, 0, 0.20); b_footr.tail = (0.18, -0.18, 0.04); b_footr.parent = b_root
    bpy.ops.object.mode_set(mode='OBJECT')

    m_gold = make_mat("LumenGold", "#ffb83a", rough=0.55)
    m_belly = make_mat("LumenBelly", "#fff0c8", rough=0.6)
    m_face = make_mat("LumenFace", "#ffe7b0", rough=0.55)
    m_ray = make_mat("LumenRay", "#ffcf3a", rough=0.35, emit_hex="#ffbb22", emit_str=1.6)
    m_red = make_mat("LumenScarf", "#e8442f", rough=0.65)
    m_wood = make_mat("StaffWood", "#6b4a2e", rough=0.75)
    m_orb = make_mat("LumenOrbMat", "#fff3a8", rough=0.2, emit_hex="#ffe066", emit_str=3.2)
    m_boot = make_mat("LumenBoot", "#8a4a24", rough=0.7)

    parts = []
    # Note: Blender -Y becomes glTF +Z (forward)!
    add_part(parts, sphere_bm(0.42, 0.40, 0.44, 0, 0, 0.55, 22, 16), m_gold, "Hips", "Torso")
    add_part(parts, sphere_bm(0.30, 0.16, 0.30, 0, -0.26, 0.50, 16, 12), m_belly, "Hips", "Belly")
    add_part(parts, sphere_bm(0.44, 0.42, 0.43, 0, 0, 1.22, 24, 18), m_face, "Head", "HeadMesh")
    add_eyes_and_cheeks(parts, 1.22, -0.38, 0.15, "#ff9a7a", 1.0)

    # Crown of 7 golden sun-rays
    for i in range(7):
        a = (i - 3) * 0.33
        rx = math.sin(a) * 0.30
        rz = 1.60 + math.cos(a) * 0.08
        add_part(parts, cone_bm(0.075, 0.005, 0.32, rx, 0.04, rz, (0, a, 0), 8), m_ray, "Crown", f"Ray_{i}")

    # Red scarf collar + articulated trailing tail
    add_part(parts, torus_bm(0.33, 0.085, 0, 0, 0.87, (0, 0, 0), 20, 8), m_red, "Hips", "ScarfRing")
    add_part(parts, box_bm(0.17, 0.07, 0.44, 0.17, 0.36, 0.68, (-0.52, 0, 0.25)), m_red, "Scarf", "ScarfTail")

    # Arms + Lantern Staff
    add_part(parts, sphere_bm(0.11, 0.11, 0.23, -0.46, -0.04, 0.60, 12, 10), m_gold, "ArmL", "ArmLMesh")
    add_part(parts, sphere_bm(0.11, 0.11, 0.23, 0.46, -0.08, 0.60, 12, 10), m_gold, "ArmR", "ArmRMesh")
    add_part(parts, cone_bm(0.04, 0.032, 1.12, 0.58, -0.20, 0.78, (0.15, 0.22, 0), 8), m_wood, "ArmR", "Staff")
    add_part(parts, sphere_bm(0.18, 0.18, 0.18, 0.70, -0.28, 1.34, 14, 10), m_orb, "ArmR", "Orb")

    # Boots
    add_part(parts, sphere_bm(0.15, 0.20, 0.10, -0.18, -0.06, 0.09, 12, 8), m_boot, "FootL", "FootLMesh")
    add_part(parts, sphere_bm(0.15, 0.20, 0.10, 0.18, -0.06, 0.09, 12, 8), m_boot, "FootR", "FootRMesh")

    bind_parts_to_armature(parts, arm_obj, "LumenMesh")

    # Animations
    def anim_idle(pb):
        for f, ph in [(1, 0.0), (13, math.pi), (25, math.tau), (37, 3 * math.pi), (49, 2 * math.tau)]:
            s = math.sin(ph)
            c = math.cos(ph * 0.5)
            key_pose(pb["Hips"], f, loc=(0, 0, 0.03 * s), rot=(0.03 * s, 0, 0.03 * c))
            key_pose(pb["Head"], f, rot=(-0.04 * s, 0.06 * c, 0.05 * c))
            key_pose(pb["Crown"], f, rot=(0, 0.08 * s, 0))
            key_pose(pb["Scarf"], f, rot=(0.14 * s, 0, 0.12 * c))
            key_pose(pb["ArmL"], f, rot=(0.08 * s, 0, -0.06 * s))
            key_pose(pb["ArmR"], f, rot=(-0.08 * s, 0, 0.05 * s))
            key_pose(pb["FootL"], f, loc=(0, 0, 0), rot=(0, 0, 0))
            key_pose(pb["FootR"], f, loc=(0, 0, 0), rot=(0, 0, 0))

    def anim_run(pb):
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            b = abs(math.cos(ph))
            key_pose(pb["Hips"], f, loc=(0, 0, 0.08 * b), rot=(0.16, 0.08 * s, -0.10 * s))
            key_pose(pb["Head"], f, rot=(-0.10, -0.06 * s, 0.06 * s))
            key_pose(pb["Scarf"], f, rot=(-0.45 + 0.22 * b, 0, 0.24 * s))
            key_pose(pb["ArmL"], f, rot=(-0.65 * s, 0, 0.15))
            key_pose(pb["ArmR"], f, rot=(0.55 * s + 0.2, 0, -0.1))
            key_pose(pb["FootL"], f, loc=(0, -0.18 * s, max(0, 0.14 * s)), rot=(0.45 * s, 0, 0))
            key_pose(pb["FootR"], f, loc=(0, 0.18 * s, max(0, -0.14 * s)), rot=(-0.45 * s, 0, 0))

    def anim_jump(pb):
        for f, k in [(1, 0.0), (6, 1.0), (18, 0.85)]:
            key_pose(pb["Hips"], f, loc=(0, 0, 0.06 * k), rot=(-0.12 * k, 0, 0))
            key_pose(pb["Head"], f, rot=(-0.15 * k, 0, 0))
            key_pose(pb["Scarf"], f, rot=(0.45 * k, 0, 0))
            key_pose(pb["ArmL"], f, rot=(-0.85 * k, -0.35 * k, 0))
            key_pose(pb["ArmR"], f, rot=(-0.75 * k, 0.25 * k, 0))
            key_pose(pb["FootL"], f, loc=(0, 0.06 * k, -0.05 * k), rot=(0.45 * k, 0, 0))
            key_pose(pb["FootR"], f, loc=(0, -0.04 * k, 0.04 * k), rot=(-0.25 * k, 0, 0))

    def anim_cast(pb):
        poses = [
            (1,  (0, 0, 0),    (0, 0, 0),       (0, 0, 0)),
            (5,  (-0.1, 0, 0.25), (-0.75, 0.3, -0.3), (0.5, 0, 0)),
            (10, (0.22, 0, -0.2), (0.85, -0.15, 0.2), (-0.4, 0, 0)),
            (17, (0, 0, 0),    (0, 0, 0),       (0, 0, 0)),
        ]
        for f, hrot, armr, sc in poses:
            key_pose(pb["Hips"], f, rot=hrot)
            key_pose(pb["ArmR"], f, rot=armr)
            key_pose(pb["ArmL"], f, rot=(-hrot[0] * 1.5, 0, 0))
            key_pose(pb["Crown"], f, rot=(hrot[0], 0, 0))
            key_pose(pb["Scarf"], f, rot=sc)

    def anim_stun(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            key_pose(pb["Hips"], f, rot=(0.18 * math.sin(ph), 0.18 * math.cos(ph), 0))
            key_pose(pb["Head"], f, rot=(0.22 * math.cos(ph), -0.22 * math.sin(ph), 0.15 * math.sin(ph)))
            key_pose(pb["ArmL"], f, rot=(0.3, 0.2, 0.2 * math.sin(ph)))
            key_pose(pb["ArmR"], f, rot=(0.3, -0.2, -0.2 * math.sin(ph)))

    push_action_to_nla(arm_obj, "Idle", 49, anim_idle)
    push_action_to_nla(arm_obj, "Run", 17, anim_run)
    push_action_to_nla(arm_obj, "Jump", 18, anim_jump)
    push_action_to_nla(arm_obj, "Cast", 17, anim_cast)
    push_action_to_nla(arm_obj, "Stun", 25, anim_stun)
    export_glb("lumen-rigged.glb")


# ==============================================================================
# 2. TIDE (Sea-Sprite in Bell Cloak, Wave-Curl Hood & Golden Brass Tidal Bell)
# ==============================================================================
def build_tide():
    clear_scene()
    arm_data = bpy.data.armatures.new("TideArm")
    arm_obj = bpy.data.objects.new("TideRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.25)
    b_hips = eb.new("Hips"); b_hips.head = (0, 0, 0.18); b_hips.tail = (0, 0, 0.88); b_hips.parent = b_root
    b_head = eb.new("Head"); b_head.head = (0, 0, 0.92); b_head.tail = (0, 0, 1.55); b_head.parent = b_hips
    b_eyes = eb.new("Eyes"); b_eyes.head = (0, -0.35, 1.209); b_eyes.tail = (0, -0.35, 1.339); b_eyes.parent = b_head
    b_mouth = eb.new("Mouth"); b_mouth.head = (0, -0.338, 1.070); b_mouth.tail = (0, -0.338, 1.170); b_mouth.parent = b_head
    b_curl = eb.new("Curl"); b_curl.head = (0, 0.08, 1.58); b_curl.tail = (0, 0.18, 1.92); b_curl.parent = b_head
    b_arml = eb.new("ArmL"); b_arml.head = (-0.34, 0, 0.72); b_arml.tail = (-0.60, -0.16, 0.46); b_arml.parent = b_hips
    b_armr = eb.new("ArmR"); b_armr.head = (0.34, 0, 0.72); b_armr.tail = (0.56, -0.06, 0.46); b_armr.parent = b_hips
    b_footl = eb.new("FootL"); b_footl.head = (-0.16, 0, 0.16); b_footl.tail = (-0.16, -0.15, 0.03); b_footl.parent = b_root
    b_footr = eb.new("FootR"); b_footr.head = (0.16, 0, 0.16); b_footr.tail = (0.16, -0.15, 0.03); b_footr.parent = b_root
    bpy.ops.object.mode_set(mode='OBJECT')

    m_cloak = make_mat("TideCloak", "#2fb6d6", rough=0.5)
    m_hood = make_mat("TideHood", "#1f93c0", rough=0.52)
    m_foam = make_mat("TideFoam", "#e6fbff", rough=0.45)
    m_face = make_mat("TideFace", "#d8f6ff", rough=0.48)
    m_shell = make_mat("TideShell", "#ff9fb4", rough=0.5)
    m_bell = make_mat("TideBell", "#ffd25a", rough=0.3, metal=0.45, emit_hex="#5fe6ff", emit_str=0.45)
    m_boot = make_mat("TideBoot", "#176d91", rough=0.6)

    parts = []
    add_part(parts, cone_bm(0.50, 0.24, 0.96, 0, 0, 0.56, (0, 0, 0), 22), m_cloak, "Hips", "Cloak")
    add_part(parts, torus_bm(0.49, 0.06, 0, 0, 0.12, (0, 0, 0), 22, 8), m_foam, "Hips", "CloakHem")
    add_part(parts, sphere_bm(0.40, 0.39, 0.40, 0, 0, 1.18, 22, 16), m_face, "Head", "HeadMesh")
    add_eyes_and_cheeks(parts, 1.18, -0.35, 0.14, "#ff9fb4", 0.96)

    # Hood cap + pink sea-shell ornament + wave-crest curl
    add_part(parts, sphere_bm(0.46, 0.45, 0.36, 0, 0.06, 1.32, 22, 14), m_hood, "Head", "Hood")
    add_part(parts, cone_bm(0.10, 0.01, 0.22, 0.22, -0.28, 1.44, (-0.3, 0.5, 0), 8), m_shell, "Head", "ShellPin")
    add_part(parts, torus_bm(0.17, 0.068, 0, 0.10, 1.72, (0, math.pi / 2, 0), 16, 8), m_foam, "Curl", "WaveCurl")

    # Arms + Brass Tidal Bell in left hand
    add_part(parts, sphere_bm(0.10, 0.10, 0.22, -0.45, -0.08, 0.60, 12, 10), m_cloak, "ArmL", "ArmLMesh")
    add_part(parts, sphere_bm(0.10, 0.10, 0.22, 0.45, -0.04, 0.60, 12, 10), m_cloak, "ArmR", "ArmRMesh")
    add_part(parts, cone_bm(0.21, 0.08, 0.28, -0.62, -0.20, 0.48, (0.2, 0, 0.2), 14), m_bell, "ArmL", "HandBell")
    add_part(parts, sphere_bm(0.055, 0.055, 0.055, -0.64, -0.22, 0.33, 8, 6), m_foam, "ArmL", "Clapper")

    # Little sea-boots peeking under cloak
    add_part(parts, sphere_bm(0.13, 0.17, 0.08, -0.16, -0.05, 0.07, 10, 8), m_boot, "FootL", "FootLMesh")
    add_part(parts, sphere_bm(0.13, 0.17, 0.08, 0.16, -0.05, 0.07, 10, 8), m_boot, "FootR", "FootRMesh")

    bind_parts_to_armature(parts, arm_obj, "TideMesh")

    def anim_idle(pb):
        for f, ph in [(1, 0.0), (13, math.pi), (25, math.tau), (37, 3 * math.pi), (49, 2 * math.tau)]:
            s = math.sin(ph)
            c = math.cos(ph * 0.5)
            key_pose(pb["Hips"], f, loc=(0, 0, 0.035 * s), rot=(-0.025 * s, 0, -0.03 * c))
            key_pose(pb["Head"], f, rot=(0.04 * s, -0.06 * c, -0.04 * c))
            key_pose(pb["Curl"], f, rot=(0.14 * s, 0, 0.08 * c))
            key_pose(pb["ArmL"], f, rot=(0.10 * s, 0, 0.12 * c))
            key_pose(pb["ArmR"], f, rot=(-0.08 * s, 0, 0.05 * s))

    def anim_run(pb):
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            b = abs(math.cos(ph))
            key_pose(pb["Hips"], f, loc=(0, 0, 0.08 * b), rot=(0.15, -0.07 * s, 0.09 * s))
            key_pose(pb["Head"], f, rot=(-0.08, 0.06 * s, -0.05 * s))
            key_pose(pb["Curl"], f, rot=(-0.22 + 0.18 * b, 0, 0.15 * s))
            key_pose(pb["ArmL"], f, rot=(0.55 * s + 0.15, 0, 0.12))
            key_pose(pb["ArmR"], f, rot=(-0.60 * s, 0, -0.12))
            key_pose(pb["FootL"], f, loc=(0, -0.16 * s, max(0, 0.12 * s)), rot=(0.40 * s, 0, 0))
            key_pose(pb["FootR"], f, loc=(0, 0.16 * s, max(0, -0.12 * s)), rot=(-0.40 * s, 0, 0))

    def anim_jump(pb):
        for f, k in [(1, 0.0), (6, 1.0), (18, 0.85)]:
            key_pose(pb["Hips"], f, loc=(0, 0, 0.06 * k), rot=(-0.10 * k, 0, 0))
            key_pose(pb["Curl"], f, rot=(0.35 * k, 0, 0))
            key_pose(pb["ArmL"], f, rot=(-0.80 * k, -0.3 * k, 0))
            key_pose(pb["ArmR"], f, rot=(-0.80 * k, 0.3 * k, 0))
            key_pose(pb["FootL"], f, loc=(0, 0.05 * k, -0.04 * k), rot=(0.4 * k, 0, 0))
            key_pose(pb["FootR"], f, loc=(0, -0.04 * k, 0.04 * k), rot=(-0.25 * k, 0, 0))

    def anim_cast(pb):
        # Energetic overhead & side-to-side ringing of the Brass Tidal Bell!
        poses = [
            (1,  (0, 0, 0),       (0, 0, 0)),
            (4,  (-0.12, 0, -0.2), (-0.95, -0.45, 0.45)),
            (8,  (0.15, 0, 0.22),  (0.65, 0.35, -0.55)),
            (12, (-0.08, 0, -0.15), (-0.75, -0.35, 0.40)),
            (17, (0, 0, 0),       (0, 0, 0)),
        ]
        for f, hrot, arml in poses:
            key_pose(pb["Hips"], f, rot=hrot)
            key_pose(pb["ArmL"], f, rot=arml)
            key_pose(pb["ArmR"], f, rot=(-hrot[0] * 1.4, 0.2, 0))
            key_pose(pb["Curl"], f, rot=(hrot[0] * 1.8, 0, hrot[2]))

    def anim_stun(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            key_pose(pb["Hips"], f, rot=(0.18 * math.sin(ph), 0.18 * math.cos(ph), 0))
            key_pose(pb["Head"], f, rot=(0.20 * math.cos(ph), -0.20 * math.sin(ph), 0.14 * math.sin(ph)))
            key_pose(pb["ArmL"], f, rot=(0.25, 0.2, 0.25 * math.sin(ph)))

    push_action_to_nla(arm_obj, "Idle", 49, anim_idle)
    push_action_to_nla(arm_obj, "Run", 17, anim_run)
    push_action_to_nla(arm_obj, "Jump", 18, anim_jump)
    push_action_to_nla(arm_obj, "Cast", 17, anim_cast)
    push_action_to_nla(arm_obj, "Stun", 25, anim_stun)
    export_glb("tide-rigged.glb")


# ==============================================================================
# 3. CLOCKWORK HERMIT-CRAB (Rigged Claws, Scuttling Legs, Wind-Up Key & Flip Stun)
# ==============================================================================
def build_crab():
    clear_scene()
    arm_data = bpy.data.armatures.new("CrabArm")
    arm_obj = bpy.data.objects.new("CrabRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    # Note: In sim, crab faces +X; in buildEnemy, inner.rotation.y = Math.PI/2 mapped +Z to +X.
    # Here we build crab facing +X directly in glTF (+X in Blender = +X in glTF!) so rotation.y = -en.facing works directly!
    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.2)
    b_body = eb.new("Body"); b_body.head = (0, 0, 0.35); b_body.tail = (0, 0, 0.75); b_body.parent = b_root
    b_key = eb.new("WindKey"); b_key.head = (-0.12, 0, 0.75); b_key.tail = (-0.12, 0, 1.05); b_key.parent = b_body
    b_clawl = eb.new("ClawL"); b_clawl.head = (0.32, -0.38, 0.35); b_clawl.tail = (0.62, -0.58, 0.35); b_clawl.parent = b_body
    b_clawr = eb.new("ClawR"); b_clawr.head = (0.32, 0.38, 0.35); b_clawr.tail = (0.62, 0.58, 0.35); b_clawr.parent = b_body
    b_legsa = eb.new("LegsA"); b_legsa.head = (0, 0, 0.25); b_legsa.tail = (0, -0.45, 0.05); b_legsa.parent = b_body
    b_legsb = eb.new("LegsB"); b_legsb.head = (0, 0, 0.25); b_legsb.tail = (0, 0.45, 0.05); b_legsb.parent = b_body
    bpy.ops.object.mode_set(mode='OBJECT')

    # Keep shell white so Three.js can tint per-instance (Gold for Lumen-shield, Teal for Tide-shield!)
    m_shell = make_mat("CrabShellMat", "#ffffff", rough=0.48)
    m_belly = make_mat("CrabBelly", "#e8603a", rough=0.6)
    m_claw = make_mat("CrabClaw", "#ff7a4a", rough=0.5)
    m_brass = make_mat("CrabBrass", "#e2b04a", rough=0.32, metal=0.55)
    m_leg = make_mat("CrabLeg", "#5a3a3a", rough=0.7)
    m_white = make_mat("CrabEyeW", "#ffffff", rough=0.2, emit_hex="#ffffff", emit_str=0.3)
    m_pupil = make_mat("CrabEyeP", "#1d1530", rough=0.15)

    parts = []
    # Separate shell object or named material slot "CrabShellMat" so Three.js easily clones & tints it!
    add_part(parts, sphere_bm(0.56, 0.56, 0.44, -0.04, 0, 0.46, 18, 12), m_shell, "Body", "ShellDome")
    add_part(parts, cone_bm(0.50, 0.44, 0.22, 0, 0, 0.30, (0, 0, 0), 16), m_belly, "Body", "Belly")

    # Wind-up key on top
    add_part(parts, cone_bm(0.045, 0.045, 0.25, -0.12, 0, 0.82, (0, 0, 0), 8), m_brass, "WindKey", "KeyStem")
    add_part(parts, torus_bm(0.16, 0.042, -0.12, 0, 0.98, (math.pi / 2, 0, 0), 14, 6), m_brass, "WindKey", "KeyBow")

    # Eyes facing +X
    for sy in (-0.17, 0.17):
        add_part(parts, sphere_bm(0.065, 0.095, 0.12, 0.44, sy, 0.62, 12, 8), m_white, "Body", f"CEyeW_{sy}")
        add_part(parts, sphere_bm(0.045, 0.065, 0.08, 0.48, sy, 0.61, 10, 8), m_pupil, "Body", f"CEyeP_{sy}")

    # Articulated Claws
    add_part(parts, sphere_bm(0.27, 0.19, 0.16, 0.46, -0.54, 0.36, 12, 10), m_claw, "ClawL", "ClawLMesh")
    add_part(parts, sphere_bm(0.27, 0.19, 0.16, 0.46, 0.54, 0.36, 12, 10), m_claw, "ClawR", "ClawRMesh")

    # 6 Scuttling Legs grouped into alternating tripod sets LegsA & LegsB!
    for idx, xoff in enumerate((-0.22, 0.0, 0.22)):
        grpL = "LegsA" if idx % 2 == 0 else "LegsB"
        grpR = "LegsB" if idx % 2 == 0 else "LegsA"
        add_part(parts, cone_bm(0.035, 0.022, 0.44, xoff, -0.46, 0.16, (0.75, 0, 0), 6), m_leg, grpL, f"LegL_{idx}")
        add_part(parts, cone_bm(0.035, 0.022, 0.44, xoff, 0.46, 0.16, (-0.75, 0, 0), 6), m_leg, grpR, f"LegR_{idx}")

    bind_parts_to_armature(parts, arm_obj, "CrabMesh")

    def anim_run(pb):
        for i in range(5):
            f = 1 + i * 3
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.06 * abs(math.cos(ph))), rot=(0.08 * s, 0.05 * abs(s), 0))
            key_pose(pb["WindKey"], f, rot=(0, 0, (i / 4) * math.tau))
            key_pose(pb["ClawL"], f, rot=(0, -0.25 * abs(s), 0.30 * s))
            key_pose(pb["ClawR"], f, rot=(0, -0.25 * abs(s), -0.30 * s))
            key_pose(pb["LegsA"], f, rot=(0.28 * s, 0, 0.18 * s))
            key_pose(pb["LegsB"], f, rot=(-0.28 * s, 0, -0.18 * s))

    def anim_idle(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.03 * s), rot=(0, 0, 0))
            key_pose(pb["WindKey"], f, rot=(0, 0, 0.4 * s))
            key_pose(pb["ClawL"], f, rot=(0, -0.15 * abs(s), 0.12 * s))
            key_pose(pb["ClawR"], f, rot=(0, -0.15 * abs(s), -0.12 * s))

    def anim_stun(pb):
        # Flipped upside-down on its shell, legs flailing in the air!
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.22), rot=(math.pi + 0.14 * s, 0.12 * math.cos(ph), 0))
            key_pose(pb["LegsA"], f, rot=(0.45 * s, 0, 0.25 * s))
            key_pose(pb["LegsB"], f, rot=(-0.45 * s, 0, -0.25 * s))
            key_pose(pb["ClawL"], f, rot=(0.3 * s, 0.2, 0))
            key_pose(pb["ClawR"], f, rot=(-0.3 * s, 0.2, 0))

    push_action_to_nla(arm_obj, "Idle", 25, anim_idle)
    push_action_to_nla(arm_obj, "Run", 13, anim_run)
    push_action_to_nla(arm_obj, "Stun", 17, anim_stun)
    export_glb("crab-rigged.glb")


# ==============================================================================
# 4. TEMPEST-9 BOSS (Colossal Clockwork Storm Automaton with Boiler Gear,
#    Articulated Claw-Arms, Lightning Tesla Coils, Storm Crown & Exposed Core)
# ==============================================================================
def build_tempest():
    clear_scene()
    arm_data = bpy.data.armatures.new("TempestArm")
    arm_obj = bpy.data.objects.new("TempestRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    # Note: Blender -Y becomes glTF +Z (forward, matching suctionCone at +Z!)
    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.4)
    b_base = eb.new("Base"); b_base.head = (0, 0, 0.1); b_base.tail = (0, 0, 0.7); b_base.parent = b_root
    b_torso = eb.new("Torso"); b_torso.head = (0, 0, 0.72); b_torso.tail = (0, 0, 2.0); b_torso.parent = b_base
    b_gear = eb.new("BackGear"); b_gear.head = (0, 1.08, 1.48); b_gear.tail = (0, 1.45, 1.48); b_gear.parent = b_torso
    b_core = eb.new("Core"); b_core.head = (0, 0, 2.15); b_core.tail = (0, 0, 2.65); b_core.parent = b_torso
    b_cloud = eb.new("CrownCloud"); b_cloud.head = (0, 0, 2.45); b_cloud.tail = (0, 0, 2.95); b_cloud.parent = b_torso
    b_arml = eb.new("ArmL"); b_arml.head = (-1.15, 0, 1.45); b_arml.tail = (-1.75, -0.35, 0.65); b_arml.parent = b_torso
    b_armr = eb.new("ArmR"); b_armr.head = (1.15, 0, 1.45); b_armr.tail = (1.75, -0.35, 0.65); b_armr.parent = b_torso
    b_coill = eb.new("CoilL"); b_coill.head = (-0.68, 0.18, 2.05); b_coill.tail = (-0.98, 0.22, 3.08); b_coill.parent = b_torso
    b_coilr = eb.new("CoilR"); b_coilr.head = (0.68, 0.18, 2.05); b_coilr.tail = (0.98, 0.22, 3.08); b_coilr.parent = b_torso
    bpy.ops.object.mode_set(mode='OBJECT')

    m_dark = make_mat("BossBase", "#343e5c", rough=0.55, metal=0.35)
    m_iron = make_mat("BossIron", "#52628c", rough=0.48, metal=0.35)
    m_visor = make_mat("BossVisor", "#1e2238", rough=0.35)
    m_brass = make_mat("BossBrass", "#e2b04a", rough=0.30, metal=0.65)
    m_core = make_mat("BossCoreMat", "#ff4da6", rough=0.2, emit_hex="#ff3898", emit_str=3.8)
    m_coil = make_mat("BossCoilMat", "#a8f6ff", rough=0.2, emit_hex="#7ceeff", emit_str=3.2)
    m_cloud = make_mat("BossCloud", "#b8c4e0", rough=0.75)

    parts = []
    # Pedestal & armored boiler hull
    add_part(parts, cone_bm(1.48, 1.24, 0.72, 0, 0, 0.36, (0, 0, 0), 20), m_dark, "Base", "BaseCone")
    add_part(parts, torus_bm(1.36, 0.10, 0, 0, 0.68, (0, 0, 0), 22, 8), m_brass, "Base", "BaseRim")
    add_part(parts, sphere_bm(1.18, 1.08, 1.12, 0, 0, 1.40, 24, 18), m_iron, "Torso", "BoilerHull")
    add_part(parts, torus_bm(1.12, 0.13, 0, 0, 1.14, (0, 0, 0), 24, 8), m_brass, "Torso", "BrassBelt")
    add_part(parts, cone_bm(0.76, 0.92, 0.36, 0, 0, 2.08, (0, 0, 0), 18), m_brass, "Torso", "CollarRing")

    # Armored furnace visor + glowing magenta storm eyes +intake grille (-Y is forward!)
    add_part(parts, sphere_bm(0.76, 0.34, 0.44, 0, -0.84, 1.56, 18, 12), m_visor, "Torso", "Visor")
    add_part(parts, torus_bm(0.46, 0.07, 0, -1.02, 1.08, (math.pi / 2, 0, 0), 16, 6), m_brass, "Torso", "IntakeMouth")
    for s in (-1, 1):
        add_part(parts, sphere_bm(0.18, 0.08, 0.10, s * 0.30, -1.08, 1.60, 12, 8), m_core, "Torso", f"BossEye_{s}")
        # Shoulder pauldrons
        bname = "ArmL" if s < 0 else "ArmR"
        add_part(parts, sphere_bm(0.44, 0.42, 0.36, s * 1.18, 0, 1.52, 14, 10), m_brass, bname, f"Pauldron_{s}")
        add_part(parts, sphere_bm(0.28, 0.28, 0.56, s * 1.48, -0.14, 1.08, 12, 10), m_iron, bname, f"Forearm_{s}")
        add_part(parts, sphere_bm(0.38, 0.40, 0.36, s * 1.72, -0.34, 0.62, 14, 10), m_brass, bname, f"Fist_{s}")
        for c_sgn in (-1, 1):
            add_part(parts, cone_bm(0.10, 0.02, 0.32, s * 1.72 + c_sgn * 0.16, -0.62, 0.54, (math.pi / 2, 0, 0), 6), m_dark, bname, f"Pincer_{s}_{c_sgn}")

        # Twin Tesla coils with brass rings & glowing cyan plasma tips
        cname = "CoilL" if s < 0 else "CoilR"
        ang = s * 0.32
        add_part(parts, cone_bm(0.08, 0.05, 1.18, s * 0.82, 0.20, 2.55, (0, ang, 0), 8), m_dark, cname, f"CoilRod_{s}")
        for r_idx in range(3):
            rz = 2.28 + r_idx * 0.26
            rx = s * (0.74 + r_idx * 0.08)
            add_part(parts, torus_bm(0.15 - r_idx * 0.02, 0.032, rx, 0.20, rz, (0, ang, 0), 12, 6), m_brass, cname, f"CoilRing_{s}_{r_idx}")
        add_part(parts, sphere_bm(0.16, 0.16, 0.16, s * 1.00, 0.20, 3.12, 12, 10), m_coil, cname, f"CoilOrb_{s}")

    # Giant rear clockwork escapement gear (+Y is back!)
    add_part(parts, torus_bm(0.86, 0.13, 0, 1.12, 1.48, (math.pi / 2, 0, 0), 20, 8), m_brass, "BackGear", "GearWheel")
    for i in range(10):
        ga = (i / 10) * math.tau
        gx = math.cos(ga) * 0.98
        gz = 1.48 + math.sin(ga) * 0.98
        add_part(parts, box_bm(0.18, 0.18, 0.22, gx, 1.12, gz, (0, -ga, 0)), m_brass, "BackGear", f"GearTooth_{i}")

    # Glowing pink Storm-Core + swirling Storm-Cloud Crown
    add_part(parts, sphere_bm(0.46, 0.46, 0.48, 0, 0, 2.34, 18, 14), m_core, "Core", "StormCore")
    for i in range(8):
        ca = (i / 8) * math.tau
        rad = 0.36 + (i % 2) * 0.10
        add_part(parts, sphere_bm(rad, rad, rad * 0.82, math.cos(ca) * 0.78, math.sin(ca) * 0.66, 2.62 + (i % 2) * 0.10, 12, 10), m_cloud, "CrownCloud", f"StormPuff_{i}")

    bind_parts_to_armature(parts, arm_obj, "TempestMesh")

    def anim_sweep(pb):
        for i in range(9):
            f = 1 + i * 4
            ph = (i / 8) * math.tau
            s = math.sin(ph)
            c = math.cos(ph)
            key_pose(pb["Torso"], f, loc=(0, 0, 0.06 * s), rot=(0.08 + 0.05 * s, 0, 0.06 * c))
            key_pose(pb["BackGear"], f, rot=(0, ph, 0))
            key_pose(pb["CrownCloud"], f, rot=(0, 0, ph))
            key_pose(pb["Core"], f, loc=(0, 0, 0.06 * c))
            key_pose(pb["ArmL"], f, rot=(0.25 + 0.18 * s, 0, -0.15 * c))
            key_pose(pb["ArmR"], f, rot=(0.25 - 0.18 * s, 0, 0.15 * c))
            key_pose(pb["CoilL"], f, rot=(0.06 * c, 0, 0.06 * s))
            key_pose(pb["CoilR"], f, rot=(-0.06 * c, 0, -0.06 * s))

    def anim_jammed(pb):
        # Slumped forward & dazed so Tide can bounce up and smash the exposed Storm-Core!
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            key_pose(pb["Torso"], f, loc=(0, 0, -0.16), rot=(0.34 + 0.05 * s, 0.10 * math.cos(ph), 0.10 * s))
            key_pose(pb["ArmL"], f, rot=(0.55, 0, 0.22))
            key_pose(pb["ArmR"], f, rot=(0.55, 0, -0.22))
            key_pose(pb["Core"], f, loc=(0, -0.10, 0.14 + 0.05 * abs(s)))
            key_pose(pb["CrownCloud"], f, rot=(0.12 * s, 0, 0.3 * s))

    def anim_hurt(pb):
        poses = [
            (1,  (-0.38, 0, 0), (-0.65, -0.3, -0.45), (-0.65, 0.3, 0.45)),
            (6,  (0.22, 0, 0.15), (0.35, 0.2, 0.2), (0.35, -0.2, -0.2)),
            (11, (-0.18, 0, -0.12), (-0.3, 0, -0.25), (-0.3, 0, 0.25)),
            (17, (0, 0, 0), (0, 0, 0), (0, 0, 0)),
        ]
        for f, trot, al, ar in poses:
            key_pose(pb["Torso"], f, rot=trot)
            key_pose(pb["ArmL"], f, rot=al)
            key_pose(pb["ArmR"], f, rot=ar)

    push_action_to_nla(arm_obj, "Sweep", 33, anim_sweep)
    push_action_to_nla(arm_obj, "Jammed", 25, anim_jammed)
    push_action_to_nla(arm_obj, "Hurt", 17, anim_hurt)
    export_glb("tempest-rigged.glb")


if __name__ == "__main__":
    build_lumen()
    build_tide()
    build_crab()
    build_tempest()
    print("ALL RIGGED GLBS BUILT SUCCESSFULLY!")
