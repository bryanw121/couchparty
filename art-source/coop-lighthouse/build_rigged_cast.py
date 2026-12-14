# Blender 5.3 headless studio character generator (V2 Multi-Joint Sculpted Cast):
# Builds smooth weight-blended, multi-joint rigged GLBs with clean face-decal separation
# (Body mesh gets ink outlines; FaceNoOutline mesh stays crisp with zero eye-bag outlines/shadows!):
#   1. lumen-rigged.glb   (20 bones, 6 clips: Idle, Run, Jump, Dash, Cast, Stun)
#   2. tide-rigged.glb    (20 bones, 6 clips: Idle, Run, Jump, Dash, Cast, Stun)
#   3. crab-rigged.glb    (11 bones, 3 clips: Idle, Run, Stun — spiraled conch shell & jointed claws!)
#   4. tempest-rigged.glb (12 bones, 3 clips: Sweep, Jammed, Hurt — articulated elbow pincers!)
import bpy
import bmesh
import math
import os
from mathutils import Vector, Euler, Matrix

OUT_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "public", "coop-assets"))
os.makedirs(OUT_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.render.fps = 24


def make_mat(name, hex_col, rough=0.60, metal=0.0, emit_hex=None, emit_str=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get("Principled BSDF")
    h = hex_col.lstrip("#")
    lin = [pow(int(h[i:i+2], 16) / 255.0, 2.2) for i in (0, 2, 4)]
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


def add_rigid_part(group_list, bm_fn, mat, bone_name, name="Part"):
    bm = bmesh.new()
    bm_fn(bm)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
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
    group_list.append(obj)
    return obj


def add_weighted_part(group_list, build_fn, mat, name="WeightedPart"):
    """build_fn(bm) returns list of dict(bone_name -> weight) per vertex index!"""
    bm = bmesh.new()
    weights_per_vert = build_fn(bm)
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
    mesh = bpy.data.meshes.new(name)
    bm.to_mesh(mesh)
    bm.free()
    for poly in mesh.polygons:
        poly.use_smooth = True
    obj = bpy.data.objects.new(name, mesh)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    vgs = {}
    for v_idx, wmap in enumerate(weights_per_vert):
        tot = sum(wmap.values()) or 1.0
        for bname, w in wmap.items():
            if w <= 0.001:
                continue
            if bname not in vgs:
                vgs[bname] = obj.vertex_groups.new(name=bname)
            vgs[bname].add([v_idx], w / tot, 'REPLACE')
    group_list.append(obj)
    return obj


# ---------- Smooth Sculpted Geometry Primitives ----------

def sphere_bm(rx, ry, rz, cx, cy, cz, segs=24, rings=16, rot_euler=(0, 0, 0)):
    def fn(bm):
        bmesh.ops.create_uvsphere(bm, u_segments=segs, v_segments=rings, radius=1.0)
        eul = Euler(rot_euler, 'XYZ')
        for v in bm.verts:
            v.co.x *= rx
            v.co.y *= ry
            v.co.z *= rz
            v.co.rotate(eul)
            v.co += Vector((cx, cy, cz))
    return fn


def cone_bm(r1, r2, depth, cx, cy, cz, rot_euler=(0, 0, 0), segs=18):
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


def torus_bm(major_r, minor_r, cx, cy, cz, rot_euler=(0, 0, 0), maj_seg=24, min_seg=10):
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


def lathe_weighted_fn(profile, segs=28, center=(0, 0, 0), cap_top=False, cap_bot=False):
    """
    profile: list of (radius, z_height, weight_dict) from bottom to top.
    Produces a silky-smooth revolved garment/hat/bell with multi-bone weights!
    """
    def fn(bm):
        cx, cy, cz = center
        weights = []
        rings = []
        for r, z, wdict in profile:
            ring = []
            for s in range(segs):
                a = (s / segs) * math.tau
                v = bm.verts.new((cx + math.cos(a) * r, cy + math.sin(a) * r, cz + z))
                ring.append(v)
                weights.append(dict(wdict))
            rings.append(ring)
        bm.verts.ensure_lookup_table()
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((r0[s], r0[ns], r1[ns], r1[s]))
        if cap_bot and len(rings) > 0:
            c = bm.verts.new((cx, cy, cz + profile[0][1]))
            weights.append(dict(profile[0][2]))
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((c, rings[0][ns], rings[0][s]))
        if cap_top and len(rings) > 0:
            c = bm.verts.new((cx, cy, cz + profile[-1][1]))
            weights.append(dict(profile[-1][2]))
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((c, rings[-1][s], rings[-1][ns]))
        return weights
    return fn


def tube_chain_fn(points_radii_weights, segs=14, cap_start=True, cap_end=True):
    """
    Smoothly skinned multi-joint limb/scarf tube along 3D control points!
    points_radii_weights: list of (Vector(x,y,z), radius_x, radius_y, weight_dict)
    """
    def fn(bm):
        weights = []
        rings = []
        n = len(points_radii_weights)
        prev_up = Vector((0, 1, 0))
        for idx, (pt, rx, ry, wdict) in enumerate(points_radii_weights):
            p = Vector(pt)
            if idx == 0:
                tang = (Vector(points_radii_weights[1][0]) - p).normalized()
            elif idx == n - 1:
                tang = (p - Vector(points_radii_weights[idx - 1][0])).normalized()
            else:
                tang = (Vector(points_radii_weights[idx + 1][0]) - Vector(points_radii_weights[idx - 1][0])).normalized()
            up = prev_up
            if abs(tang.dot(up)) > 0.92:
                up = Vector((1, 0, 0))
            side = tang.cross(up).normalized()
            up = side.cross(tang).normalized()
            prev_up = up
            ring = []
            for s in range(segs):
                a = (s / segs) * math.tau
                off = side * (math.cos(a) * rx) + up * (math.sin(a) * ry)
                v = bm.verts.new(p + off)
                ring.append(v)
                weights.append(dict(wdict))
            rings.append(ring)
        bm.verts.ensure_lookup_table()
        for k in range(len(rings) - 1):
            r0, r1 = rings[k], rings[k + 1]
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((r0[s], r0[ns], r1[ns], r1[s]))
        if cap_start:
            p0, _, _, w0 = points_radii_weights[0]
            c = bm.verts.new(Vector(p0))
            weights.append(dict(w0))
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((c, rings[0][ns], rings[0][s]))
        if cap_end:
            p1, _, _, w1 = points_radii_weights[-1]
            c = bm.verts.new(Vector(p1))
            weights.append(dict(w1))
            for s in range(segs):
                ns = (s + 1) % segs
                bm.faces.new((c, rings[-1][s], rings[-1][ns]))
        return weights
    return fn


def boot_bm(cx, cy, cz, scale=1.0):
    """Cute sculpted adventurer boot with sole, rounded toe-box, and cuff!"""
    def fn(bm):
        # Main foot/toe box protruding forward (-Y is forward in Blender!)
        bmesh.ops.create_uvsphere(bm, u_segments=16, v_segments=12, radius=1.0)
        for v in bm.verts:
            z = max(-0.45, v.co.z)
            fwd_stretch = 1.35 if v.co.y < 0 else 0.9
            v.co.x = v.co.x * 0.125 * scale + cx
            v.co.y = v.co.y * 0.155 * fwd_stretch * scale + cy - 0.045 * scale
            v.co.z = (z + 0.45) * 0.13 * scale + cz
    return fn


def mitten_bm(cx, cy, cz, side_sgn=1, scale=1.0):
    """Cute sculpted mitten hand with thumb!"""
    def fn(bm):
        bmesh.ops.create_uvsphere(bm, u_segments=14, v_segments=10, radius=1.0)
        palm = list(bm.verts)
        for v in palm:
            v.co.x = v.co.x * 0.082 * scale + cx
            v.co.y = v.co.y * 0.092 * scale + cy
            v.co.z = v.co.z * 0.095 * scale + cz
        # Little thumb
        ret = bmesh.ops.create_uvsphere(bm, u_segments=10, v_segments=8, radius=1.0)
        for v in ret["verts"]:
            v.co.x = v.co.x * 0.036 * scale + cx - side_sgn * 0.062 * scale
            v.co.y = v.co.y * 0.052 * scale + cy - 0.045 * scale
            v.co.z = v.co.z * 0.038 * scale + cz + 0.02 * scale
    return fn


def add_face_decals(no_outline_parts, head_z, head_ry, spread_x, cheek_hex, brow_hex, scale=1.0):
    """
    Places crisp anime/storybook eyes, dual specular highlights, rosy cheeks, 3D eyebrows,
    and an expressive mouth cleanly on the front surface of the head (NO outline mesh = zero eye-bags!).
    """
    m_white = make_mat("EyeWhite", "#ffffff", rough=0.15, emit_hex="#ffffff", emit_str=0.35)
    m_iris = make_mat("EyePupil", "#1f1838", rough=0.1)
    m_cheek = make_mat("Cheek", cheek_hex, rough=0.5, emit_hex=cheek_hex, emit_str=0.22)
    m_mouth = make_mat("MouthMat", "#68223a", rough=0.4)
    m_brow = make_mat("BrowMat", brow_hex, rough=0.5)

    for s in (-1, 1):
        ex = s * spread_x
        # Surface Y coordinate on ellipsoid at x = ex so eyes sit flush without floating or sinking!
        x_norm = min(0.85, abs(ex) / (head_ry * 1.02))
        surf_y = -head_ry * math.sqrt(max(0.1, 1.0 - x_norm * x_norm))
        yaw = s * 0.22
        # Crisp oval white sclera + large dark iris + twin anime starlight catchlights
        add_rigid_part(no_outline_parts, sphere_bm(0.082 * scale, 0.028 * scale, 0.108 * scale, ex, surf_y - 0.008, head_z + 0.022 * scale, 16, 12, (0, 0, yaw)), m_white, "Eyes", f"EyeW_{s}")
        add_rigid_part(no_outline_parts, sphere_bm(0.056 * scale, 0.024 * scale, 0.078 * scale, ex * 0.97, surf_y - 0.020, head_z + 0.018 * scale, 14, 10, (0, 0, yaw)), m_iris, "Eyes", f"EyeP_{s}")
        add_rigid_part(no_outline_parts, sphere_bm(0.022 * scale, 0.016 * scale, 0.024 * scale, ex + 0.020 * scale, surf_y - 0.036, head_z + 0.055 * scale, 10, 8), m_white, "Eyes", f"EyeH1_{s}")
        add_rigid_part(no_outline_parts, sphere_bm(0.011 * scale, 0.012 * scale, 0.011 * scale, ex - 0.018 * scale, surf_y - 0.035, head_z - 0.018 * scale, 8, 6), m_white, "Eyes", f"EyeH2_{s}")

        # Expressive 3D arched eyebrow bound to Brows bone!
        add_rigid_part(no_outline_parts, box_bm(0.105 * scale, 0.024 * scale, 0.024 * scale, ex * 1.03, surf_y - 0.014, head_z + 0.165 * scale, (0.12, -s * 0.14, yaw)), m_brow, "Brows", f"Brow_{s}")

        # Soft rosy blush cheek flush on surface (no outline = zero black ring!)
        cx = s * (spread_x + 0.095 * scale)
        cx_norm = min(0.92, abs(cx) / (head_ry * 1.02))
        cy = -head_ry * math.sqrt(max(0.08, 1.0 - cx_norm * cx_norm)) * 0.96
        add_rigid_part(no_outline_parts, sphere_bm(0.055 * scale, 0.016 * scale, 0.036 * scale, cx, cy - 0.008, head_z - 0.082 * scale, 12, 8, (0.18, 0, s * 0.42)), m_cheek, "Head", f"Cheek_{s}")

    # Cute smiling/talking mouth bound to Mouth bone
    add_rigid_part(no_outline_parts, sphere_bm(0.048 * scale, 0.020 * scale, 0.026 * scale, 0, -head_ry - 0.006, head_z - 0.098 * scale, 14, 10, (0.15, 0, 0)), m_mouth, "Mouth", "MouthMesh")


def bind_group_to_armature(parts, arm_obj, joined_name):
    if not parts:
        return None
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
    if hasattr(act, "slots") and hasattr(arm_obj.animation_data, "action_slot"):
        slot = act.slots.new(id_type='OBJECT', name=arm_obj.name) if len(act.slots) == 0 else act.slots[0]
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
    if hasattr(act, "slots") and len(act.slots) > 0 and hasattr(strip, "action_slot"):
        strip.action_slot = act.slots[0]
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
# 1. LUMEN V2 (Sun-Keeper Apprentice: Belted Sun-Tunic, 2-Joint Arms & Legs,
#    3-Bone Flowing Scarf, Flame-Petal Hair Crown & Swinging Brass Sun-Lantern!)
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
    b_hips = eb.new("Hips"); b_hips.head = (0, 0, 0.48); b_hips.tail = (0, 0, 0.68); b_hips.parent = b_root
    b_spine = eb.new("Spine"); b_spine.head = (0, 0, 0.68); b_spine.tail = (0, 0, 0.96); b_spine.parent = b_hips
    b_head = eb.new("Head"); b_head.head = (0, 0, 0.98); b_head.tail = (0, 0, 1.56); b_head.parent = b_spine
    b_eyes = eb.new("Eyes"); b_eyes.head = (0, -0.35, 1.28); b_eyes.tail = (0, -0.35, 1.40); b_eyes.parent = b_head
    b_brows = eb.new("Brows"); b_brows.head = (0, -0.35, 1.42); b_brows.tail = (0, -0.35, 1.52); b_brows.parent = b_head
    b_mouth = eb.new("Mouth"); b_mouth.head = (0, -0.36, 1.16); b_mouth.tail = (0, -0.36, 1.24); b_mouth.parent = b_head
    b_crown = eb.new("Crown"); b_crown.head = (0, 0, 1.56); b_crown.tail = (0, 0, 1.88); b_crown.parent = b_head

    # 2-bone articulated flowing scarf
    b_sc1 = eb.new("Scarf1"); b_sc1.head = (0.08, 0.20, 0.94); b_sc1.tail = (0.16, 0.44, 0.74); b_sc1.parent = b_spine
    b_sc2 = eb.new("Scarf2"); b_sc2.head = (0.16, 0.44, 0.74); b_sc2.tail = (0.24, 0.72, 0.48); b_sc2.parent = b_sc1

    # 2-joint arms + hands + swinging lantern cage!
    b_ual = eb.new("UpperArmL"); b_ual.head = (-0.25, 0, 0.90); b_ual.tail = (-0.42, -0.02, 0.70); b_ual.parent = b_spine
    b_fal = eb.new("ForearmL"); b_fal.head = (-0.42, -0.02, 0.70); b_fal.tail = (-0.52, -0.14, 0.52); b_fal.parent = b_ual
    b_uar = eb.new("UpperArmR"); b_uar.head = (0.25, 0, 0.90); b_uar.tail = (0.42, -0.04, 0.72); b_uar.parent = b_spine
    b_far = eb.new("ForearmR"); b_far.head = (0.42, -0.04, 0.72); b_far.tail = (0.52, -0.22, 0.58); b_far.parent = b_uar
    b_lant = eb.new("Lantern"); b_lant.head = (0.58, -0.36, 1.48); b_lant.tail = (0.58, -0.36, 1.15); b_lant.parent = b_far

    # 2-joint legs + boots!
    b_thl = eb.new("ThighL"); b_thl.head = (-0.15, 0, 0.48); b_thl.tail = (-0.16, -0.02, 0.26); b_thl.parent = b_hips
    b_shl = eb.new("ShinL"); b_shl.head = (-0.16, -0.02, 0.26); b_shl.tail = (-0.16, 0, 0.08); b_shl.parent = b_thl
    b_ftl = eb.new("FootL"); b_ftl.head = (-0.16, 0, 0.08); b_ftl.tail = (-0.16, -0.16, 0.03); b_ftl.parent = b_shl
    b_thr = eb.new("ThighR"); b_thr.head = (0.15, 0, 0.48); b_thr.tail = (0.16, -0.02, 0.26); b_thr.parent = b_hips
    b_shr = eb.new("ShinR"); b_shr.head = (0.16, -0.02, 0.26); b_shr.tail = (0.16, 0, 0.08); b_shr.parent = b_thr
    b_ftr = eb.new("FootR"); b_ftr.head = (0.16, 0, 0.08); b_ftr.tail = (0.16, -0.16, 0.03); b_ftr.parent = b_shr
    bpy.ops.object.mode_set(mode='OBJECT')

    m_tunic = make_mat("LumenTunic", "#f9a828", rough=0.52)
    m_cream = make_mat("LumenCream", "#fff2cf", rough=0.55)
    m_skin = make_mat("LumenSkin", "#ffe4b5", rough=0.48)
    m_hair = make_mat("LumenHair", "#ffc83b", rough=0.45)
    m_ray = make_mat("LumenRay", "#ffd84d", rough=0.30, emit_hex="#ffbb22", emit_str=1.6)
    m_scarf = make_mat("LumenScarf", "#e63e2b", rough=0.62)
    m_leather = make_mat("LumenLeather", "#7a3f1d", rough=0.68)
    m_pants = make_mat("LumenPants", "#5a3d31", rough=0.72)
    m_brass = make_mat("LumenBrass", "#e4b24a", rough=0.28, metal=0.68)
    m_wood = make_mat("StaffWood", "#694326", rough=0.74)
    m_orb = make_mat("LumenOrbMat", "#fff6b0", rough=0.15, emit_hex="#ffe169", emit_str=3.4)

    body_parts = []
    face_parts = []

    # Smooth lathed flared Sun-Tunic (weighted across Hips -> Spine!)
    tunic_prof = [
        (0.36, 0.36, {"Hips": 0.9, "ThighL": 0.05, "ThighR": 0.05}),
        (0.33, 0.46, {"Hips": 0.95, "Spine": 0.05}),
        (0.28, 0.58, {"Hips": 0.55, "Spine": 0.45}),
        (0.29, 0.72, {"Hips": 0.15, "Spine": 0.85}),
        (0.27, 0.86, {"Spine": 1.0}),
        (0.18, 0.97, {"Spine": 1.0}),
    ]
    add_weighted_part(body_parts, lathe_weighted_fn(tunic_prof, 26, (0, 0, 0), cap_top=True, cap_bot=True), m_tunic, "Tunic")
    # Leather adventurer belt + brass sun-buckle + tunic hem trim
    add_rigid_part(body_parts, torus_bm(0.285, 0.036, 0, 0, 0.58, (0, 0, 0), 24, 8), m_leather, "Hips", "Belt")
    add_rigid_part(body_parts, box_bm(0.11, 0.05, 0.10, 0, -0.29, 0.58), m_brass, "Hips", "Buckle")
    add_rigid_part(body_parts, torus_bm(0.355, 0.024, 0, 0, 0.37, (0, 0, 0), 24, 8), m_cream, "Hips", "HemTrim")

    # Smooth 2-joint arms + sculpted mitten hands
    arm_l_pts = [
        ((-0.23, 0, 0.90), 0.095, 0.095, {"Spine": 0.3, "UpperArmL": 0.7}),
        ((-0.34, -0.01, 0.79), 0.090, 0.090, {"UpperArmL": 0.9, "ForearmL": 0.1}),
        ((-0.42, -0.02, 0.70), 0.086, 0.086, {"UpperArmL": 0.5, "ForearmL": 0.5}),
        ((-0.49, -0.10, 0.58), 0.092, 0.092, {"ForearmL": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(arm_l_pts, 14), m_tunic, "SleeveL")
    add_rigid_part(body_parts, mitten_bm(-0.52, -0.14, 0.52, -1, 1.0), m_cream, "ForearmL", "HandLMesh")

    arm_r_pts = [
        ((0.23, 0, 0.90), 0.095, 0.095, {"Spine": 0.3, "UpperArmR": 0.7}),
        ((0.34, -0.02, 0.80), 0.090, 0.090, {"UpperArmR": 0.9, "ForearmR": 0.1}),
        ((0.42, -0.04, 0.72), 0.086, 0.086, {"UpperArmR": 0.5, "ForearmR": 0.5}),
        ((0.49, -0.16, 0.62), 0.092, 0.092, {"ForearmR": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(arm_r_pts, 14), m_tunic, "SleeveR")
    add_rigid_part(body_parts, mitten_bm(0.52, -0.22, 0.58, 1, 1.0), m_cream, "ForearmR", "HandRMesh")

    # Smooth 2-joint legs + sculpted cuffed boots
    for s, th, sh, ft in [(-1, "ThighL", "ShinL", "FootL"), (1, "ThighR", "ShinR", "FootR")]:
        lx = s * 0.155
        leg_pts = [
            ((lx, 0, 0.46), 0.092, 0.092, {th: 1.0}),
            ((lx, -0.02, 0.26), 0.082, 0.082, {th: 0.5, sh: 0.5}),
            ((lx, 0, 0.12), 0.075, 0.075, {sh: 1.0}),
        ]
        add_weighted_part(body_parts, tube_chain_fn(leg_pts, 12), m_pants, f"Leg_{s}")
        add_rigid_part(body_parts, torus_bm(0.092, 0.026, lx, -0.01, 0.13, (0, 0, 0), 16, 6), m_cream, sh, f"BootCuff_{s}")
        add_rigid_part(body_parts, boot_bm(lx, 0.0, 0.01, 1.08), m_leather, ft, f"Boot_{s}")

    # Knit red scarf collar + 2-bone flowing ribbon scarf tail!
    add_rigid_part(body_parts, torus_bm(0.24, 0.072, 0, -0.01, 0.96, (0.08, 0, 0), 22, 10), m_scarf, "Spine", "ScarfCollar")
    scarf_pts = [
        ((0.08, 0.18, 0.94), 0.095, 0.032, {"Spine": 0.4, "Scarf1": 0.6}),
        ((0.13, 0.34, 0.82), 0.105, 0.030, {"Scarf1": 0.9, "Scarf2": 0.1}),
        ((0.18, 0.50, 0.68), 0.112, 0.028, {"Scarf1": 0.35, "Scarf2": 0.65}),
        ((0.23, 0.68, 0.50), 0.085, 0.024, {"Scarf2": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(scarf_pts, 12), m_scarf, "ScarfTail")

    # Expressive Head + Hair Locks + Curved Flame-Petal Sun-Crown
    add_rigid_part(body_parts, sphere_bm(0.39, 0.37, 0.38, 0, 0, 1.26, 28, 20), m_skin, "Head", "HeadMesh")
    # Sculpted golden hair cap on back/top of head + bouncy forelock (forelock in face_parts prevents outline seam on forehead!)
    add_rigid_part(body_parts, sphere_bm(0.405, 0.38, 0.33, 0, 0.045, 1.33, 24, 16), m_hair, "Head", "HairCap")
    add_rigid_part(face_parts, cone_bm(0.075, 0.012, 0.20, -0.05, -0.355, 1.50, (0.48, -0.22, 0), 10), m_hair, "Head", "Forelock")
    for i in range(7):
        a = (i - 3) * 0.32
        rx = math.sin(a) * 0.28
        rz = 1.60 + math.cos(a) * 0.07
        add_rigid_part(body_parts, cone_bm(0.072, 0.008, 0.30, rx, 0.03, rz, (-0.12, a, 0), 10), m_ray, "Crown", f"CrownRay_{i}")

    # Face decals (NO outline -> zero dark rings around eyes/cheeks!)
    add_face_decals(face_parts, 1.26, 0.37, 0.145, "#ff9275", "#b86b18", 1.0)

    # Ornate Shepherd's-Crook Wooden Staff gripped in HandR + Swinging Brass Lighthouse Lantern!
    staff_pts = [
        ((0.50, -0.18, 0.18), 0.030, 0.030, {"ForearmR": 1.0}),
        ((0.52, -0.22, 0.58), 0.034, 0.034, {"ForearmR": 1.0}),
        ((0.55, -0.27, 1.15), 0.036, 0.036, {"ForearmR": 1.0}),
        ((0.56, -0.30, 1.46), 0.032, 0.032, {"ForearmR": 1.0}),
        ((0.58, -0.36, 1.52), 0.026, 0.026, {"ForearmR": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(staff_pts, 10), m_wood, "StaffPole")
    add_rigid_part(body_parts, torus_bm(0.048, 0.014, 0.54, -0.25, 0.96, (0, 0, 0), 14, 6), m_brass, "ForearmR", "StaffBand")
    # Hanging Brass Lantern Cage & Glowing Sun-Orb (bound to gravity-swinging "Lantern" bone!)
    add_rigid_part(body_parts, cone_bm(0.135, 0.028, 0.10, 0.58, -0.36, 1.45, (0, 0, 0), 12), m_brass, "Lantern", "LanternRoof")
    add_rigid_part(body_parts, cone_bm(0.088, 0.115, 0.065, 0.58, -0.36, 1.15, (0, 0, 0), 12), m_brass, "Lantern", "LanternBase")
    add_rigid_part(face_parts, sphere_bm(0.126, 0.126, 0.145, 0.58, -0.36, 1.30, 16, 12), m_orb, "Lantern", "LanternOrb")
    add_rigid_part(face_parts, sphere_bm(0.032, 0.032, 0.036, 0.58, -0.36, 1.51, 10, 8), m_orb, "Lantern", "LanternFinial")

    bind_group_to_armature(body_parts, arm_obj, "LumenBody")
    bind_group_to_armature(face_parts, arm_obj, "LumenFaceNoOutline")

    # ---------- 6 Expressive 12-Principle Animations ----------
    def anim_idle(pb):
        for f, ph in [(1, 0.0), (13, math.pi), (25, math.tau), (37, 3 * math.pi), (49, 2 * math.tau)]:
            s = math.sin(ph)
            c = math.cos(ph * 0.5)
            key_pose(pb["Hips"], f, loc=(0.015 * c, 0, 0.025 * s), rot=(0, 0, 0.03 * c))
            key_pose(pb["Spine"], f, rot=(0.03 * s, 0, -0.03 * c))
            key_pose(pb["Head"], f, rot=(-0.04 * s, 0.05 * c, 0.06 * c))
            key_pose(pb["Brows"], f, loc=(0, 0, 0.01 * s))
            key_pose(pb["Crown"], f, rot=(0, 0.06 * s, 0))
            key_pose(pb["Scarf1"], f, rot=(0.12 * s, 0, 0.10 * c))
            key_pose(pb["Scarf2"], f, rot=(0.18 * c, 0, 0.14 * s))
            key_pose(pb["UpperArmL"], f, rot=(0.08 * s, 0, -0.06))
            key_pose(pb["ForearmL"], f, rot=(0.18 + 0.06 * s, 0, 0))
            key_pose(pb["UpperArmR"], f, rot=(-0.06 * s, 0, 0.05))
            key_pose(pb["ForearmR"], f, rot=(0.15 - 0.05 * s, 0, 0))
            key_pose(pb["Lantern"], f, rot=(0.09 * c, 0.07 * s, 0))

    def anim_run(pb):
        # Energetic 16-frame stride with high knee lift, counter-swinging arms, chest twist & lantern bounce!
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            c = math.cos(ph)
            b = abs(c)
            key_pose(pb["Hips"], f, loc=(0, 0, 0.075 * b - 0.02), rot=(0.14, 0.06 * s, 0.12 * s))
            key_pose(pb["Spine"], f, rot=(0.14 + 0.04 * b, -0.06 * s, -0.22 * s))
            key_pose(pb["Head"], f, rot=(-0.20, 0.04 * s, 0.10 * s))
            key_pose(pb["Scarf1"], f, rot=(-0.38 + 0.18 * b, 0, 0.22 * s))
            key_pose(pb["Scarf2"], f, rot=(-0.28 - 0.24 * c, 0, 0.28 * c))
            # Counter-pumping 2-joint arms + gravity-hanging lantern!
            uar_r = 0.55 * s + 0.15
            far_r = 0.35 + max(0, 0.25 * s)
            key_pose(pb["UpperArmL"], f, rot=(-0.75 * s, 0, -0.12))
            key_pose(pb["ForearmL"], f, rot=(0.55 + max(0, -0.35 * s), 0, 0))
            key_pose(pb["UpperArmR"], f, rot=(uar_r, 0, 0.10))
            key_pose(pb["ForearmR"], f, rot=(far_r, 0, 0))
            key_pose(pb["Lantern"], f, rot=(-(uar_r + far_r) * 0.72 - 0.14 * c, 0.16 * s, 0))
            # True 2-joint leg stride! (+X rot swings knee forward -Y; -X bends shin backward +Y)
            kl = max(0.0, s)
            kr = max(0.0, -s)
            key_pose(pb["ThighL"], f, rot=(0.82 * s, 0, 0))
            key_pose(pb["ShinL"], f, rot=(-0.95 * kl - 0.18, 0, 0))
            key_pose(pb["FootL"], f, rot=(0.25 * s, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-0.82 * s, 0, 0))
            key_pose(pb["ShinR"], f, rot=(-0.95 * kr - 0.18, 0, 0))
            key_pose(pb["FootR"], f, rot=(-0.25 * s, 0, 0))

    def anim_jump(pb):
        for f, k in [(1, 0.0), (5, 1.0), (18, 0.90)]:
            key_pose(pb["Hips"], f, loc=(0, 0, 0.08 * k), rot=(-0.10 * k, 0, 0.08 * k))
            key_pose(pb["Spine"], f, rot=(-0.12 * k, 0, -0.10 * k))
            key_pose(pb["Head"], f, rot=(-0.14 * k, 0, 0.06 * k))
            key_pose(pb["Brows"], f, loc=(0, 0, 0.03 * k))
            key_pose(pb["Scarf1"], f, rot=(0.45 * k, 0, 0))
            key_pose(pb["Scarf2"], f, rot=(0.35 * k, 0, 0.15 * k))
            key_pose(pb["UpperArmL"], f, rot=(0.75 * k, -0.45 * k, -0.35 * k))
            key_pose(pb["ForearmL"], f, rot=(0.45 * k, 0, 0))
            key_pose(pb["UpperArmR"], f, rot=(0.85 * k, 0.30 * k, 0.20 * k))
            key_pose(pb["ForearmR"], f, rot=(0.30 * k, 0, 0))
            key_pose(pb["Lantern"], f, rot=(-0.82 * k, 0, 0))
            # Heroic asymmetric knee-tuck jump!
            key_pose(pb["ThighL"], f, rot=(0.95 * k, 0, 0))
            key_pose(pb["ShinL"], f, rot=(-1.15 * k, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-0.45 * k, 0, 0))
            key_pose(pb["ShinR"], f, rot=(-0.40 * k, 0, 0))

    def anim_dash(pb):
        # 360-degree aerodynamic air-dash spin & superhero forward lunge!
        for i, (f, k, spin) in enumerate([(1, 0.0, 0.0), (4, 1.0, math.pi * 0.8), (9, 1.0, math.pi * 1.7), (13, 0.0, math.tau)]):
            key_pose(pb["Hips"], f, rot=(0.55 * k, 0, spin))
            key_pose(pb["Spine"], f, rot=(0.25 * k, 0, 0))
            key_pose(pb["Head"], f, rot=(-0.45 * k, 0, 0))
            key_pose(pb["UpperArmL"], f, rot=(-0.85 * k, -0.25 * k, 0))
            key_pose(pb["UpperArmR"], f, rot=(0.95 * k, 0, 0))
            key_pose(pb["Scarf1"], f, rot=(-0.55 * k, 0, 0))
            key_pose(pb["Scarf2"], f, rot=(-0.45 * k, 0, 0))
            key_pose(pb["ThighL"], f, rot=(-0.45 * k, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-0.45 * k, 0, 0))

    def anim_cast(pb):
        # Big wind-up -> heroic Sun-Lantern thrust forward (lantern hangs upright so orb blazes forward)!
        poses = [
            (1,  0.0,  0.0,   0.0,   0.15,  0.0, -0.10),
            (4, -0.18, 0.35, -0.45,  0.65,  0.40, 0.15),
            (9,  0.22, -0.34, 1.08,  0.12, -0.55, -0.95),
            (13, 0.16, -0.22, 0.90,  0.15, -0.35, -0.72),
            (17, 0.0,  0.0,   0.0,   0.15,  0.0, -0.10),
        ]
        for f, sp_x, sp_z, uar_x, far_x, ual_x, lant_x in poses:
            key_pose(pb["Spine"], f, rot=(sp_x, 0, sp_z))
            key_pose(pb["Head"], f, rot=(-sp_x * 0.6, 0, -sp_z * 0.7))
            key_pose(pb["Brows"], f, rot=(0, 0.12 if f in (9, 13) else 0, 0))
            key_pose(pb["UpperArmR"], f, rot=(uar_x, 0, -sp_z * 0.4))
            key_pose(pb["ForearmR"], f, rot=(far_x, 0, 0))
            key_pose(pb["UpperArmL"], f, rot=(ual_x, -0.25, -0.2))
            key_pose(pb["Lantern"], f, rot=(lant_x, 0, 0))
            key_pose(pb["Scarf1"], f, rot=(-sp_x * 1.4, 0, -sp_z))
            key_pose(pb["ThighL"], f, rot=(sp_x * 0.8, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-sp_x * 0.9, 0, 0))

    def anim_stun(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Hips"], f, loc=(0.04 * c, 0, -0.06), rot=(0.10 * s, 0.14 * c, 0))
            key_pose(pb["Spine"], f, rot=(0.10, 0.12 * c, 0.12 * s))
            key_pose(pb["Head"], f, rot=(0.10 * c, -0.22 * s, 0.18 * s))
            key_pose(pb["Brows"], f, loc=(0, 0, -0.025))
            key_pose(pb["UpperArmL"], f, rot=(0.15, 0.25, 0.2 * s))
            key_pose(pb["UpperArmR"], f, rot=(0.15, -0.25, -0.2 * s))
            key_pose(pb["ThighL"], f, rot=(0.32, 0, 0.08))
            key_pose(pb["ShinL"], f, rot=(-0.55, 0, 0))
            key_pose(pb["ThighR"], f, rot=(0.32, 0, -0.08))
            key_pose(pb["ShinR"], f, rot=(-0.55, 0, 0))

    push_action_to_nla(arm_obj, "Idle", 49, anim_idle)
    push_action_to_nla(arm_obj, "Run", 17, anim_run)
    push_action_to_nla(arm_obj, "Jump", 18, anim_jump)
    push_action_to_nla(arm_obj, "Dash", 13, anim_dash)
    push_action_to_nla(arm_obj, "Cast", 17, anim_cast)
    push_action_to_nla(arm_obj, "Stun", 25, anim_stun)
    export_glb("lumen-rigged.glb")


# ==============================================================================
# 2. TIDE V2 (Sea-Bell Mariner: Smooth Flared Rain-Cape, Sailor Collar,
#    Clean Brimmed Sea-Bell Hat + Wave Plume, 2-Joint Legs/Boots & Brass Ship Bell!)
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
    b_hips = eb.new("Hips"); b_hips.head = (0, 0, 0.46); b_hips.tail = (0, 0, 0.66); b_hips.parent = b_root
    b_spine = eb.new("Spine"); b_spine.head = (0, 0, 0.66); b_spine.tail = (0, 0, 0.96); b_spine.parent = b_hips
    b_cape = eb.new("CapeHem"); b_cape.head = (0, 0, 0.56); b_cape.tail = (0, 0.12, 0.24); b_cape.parent = b_hips
    b_head = eb.new("Head"); b_head.head = (0, 0, 0.98); b_head.tail = (0, 0, 1.54); b_head.parent = b_spine
    b_eyes = eb.new("Eyes"); b_eyes.head = (0, -0.34, 1.25); b_eyes.tail = (0, -0.34, 1.37); b_eyes.parent = b_head
    b_brows = eb.new("Brows"); b_brows.head = (0, -0.34, 1.39); b_brows.tail = (0, -0.34, 1.49); b_brows.parent = b_head
    b_mouth = eb.new("Mouth"); b_mouth.head = (0, -0.35, 1.14); b_mouth.tail = (0, -0.35, 1.22); b_mouth.parent = b_head
    b_curl = eb.new("Curl"); b_curl.head = (0, 0.04, 1.72); b_curl.tail = (0, 0.18, 2.02); b_curl.parent = b_head

    # 2-joint arms + ringing brass ship's bell in left hand!
    b_ual = eb.new("UpperArmL"); b_ual.head = (-0.24, 0, 0.90); b_ual.tail = (-0.41, -0.04, 0.72); b_ual.parent = b_spine
    b_fal = eb.new("ForearmL"); b_fal.head = (-0.41, -0.04, 0.72); b_fal.tail = (-0.52, -0.22, 0.56); b_fal.parent = b_ual
    b_bell = eb.new("BellSwing"); b_bell.head = (-0.56, -0.28, 0.54); b_bell.tail = (-0.56, -0.28, 0.28); b_bell.parent = b_fal
    b_uar = eb.new("UpperArmR"); b_uar.head = (0.24, 0, 0.90); b_uar.tail = (0.41, -0.02, 0.70); b_uar.parent = b_spine
    b_far = eb.new("ForearmR"); b_far.head = (0.41, -0.02, 0.70); b_far.tail = (0.50, -0.14, 0.52); b_far.parent = b_uar

    # 2-joint legs + cuffed sea-boots visible below the flared knee-length rain-cape!
    b_thl = eb.new("ThighL"); b_thl.head = (-0.15, 0, 0.46); b_thl.tail = (-0.15, -0.02, 0.25); b_thl.parent = b_hips
    b_shl = eb.new("ShinL"); b_shl.head = (-0.15, -0.02, 0.25); b_shl.tail = (-0.15, 0, 0.08); b_shl.parent = b_thl
    b_ftl = eb.new("FootL"); b_ftl.head = (-0.15, 0, 0.08); b_ftl.tail = (-0.15, -0.16, 0.03); b_ftl.parent = b_shl
    b_thr = eb.new("ThighR"); b_thr.head = (0.15, 0, 0.46); b_thr.tail = (0.15, -0.02, 0.25); b_thr.parent = b_hips
    b_shr = eb.new("ShinR"); b_shr.head = (0.15, -0.02, 0.25); b_shr.tail = (0.15, 0, 0.08); b_shr.parent = b_thr
    b_ftr = eb.new("FootR"); b_ftr.head = (0.15, 0, 0.08); b_ftr.tail = (0.15, -0.16, 0.03); b_ftr.parent = b_shr
    bpy.ops.object.mode_set(mode='OBJECT')

    m_cape = make_mat("TideCape", "#24b0d4", rough=0.46)
    m_navy = make_mat("TideNavy", "#166894", rough=0.52)
    m_hat = make_mat("TideHat", "#1b8ab8", rough=0.48)
    m_foam = make_mat("TideFoam", "#eefcff", rough=0.45)
    m_skin = make_mat("TideSkin", "#dcf6ff", rough=0.46)
    m_coral = make_mat("TideCoral", "#ff8da8", rough=0.48)
    m_brass = make_mat("TideBrass", "#e6b448", rough=0.25, metal=0.70)
    m_wood = make_mat("BellWood", "#694326", rough=0.72)

    body_parts = []
    face_parts = []

    # Silky-smooth 32-segment lathed Mariner Rain-Cape (flared knee-length bell silhouette!)
    cape_prof = [
        (0.45, 0.27, {"CapeHem": 0.85, "Hips": 0.15}),
        (0.41, 0.38, {"CapeHem": 0.55, "Hips": 0.45}),
        (0.35, 0.54, {"CapeHem": 0.20, "Hips": 0.55, "Spine": 0.25}),
        (0.30, 0.72, {"Hips": 0.15, "Spine": 0.85}),
        (0.26, 0.88, {"Spine": 1.0}),
        (0.18, 0.97, {"Spine": 1.0}),
    ]
    add_weighted_part(body_parts, lathe_weighted_fn(cape_prof, 32, (0, 0, 0), cap_top=True, cap_bot=True), m_cape, "MarinerCape")
    # Crisp white sea-foam trim ring along cape hem + cute sailor neckerchief collar + coral bow!
    add_rigid_part(body_parts, torus_bm(0.445, 0.036, 0, 0, 0.28, (0, 0, 0), 28, 8), m_foam, "CapeHem", "FoamHem")
    collar_prof = [
        (0.31, 0.82, {"Spine": 1.0}),
        (0.28, 0.90, {"Spine": 1.0}),
        (0.21, 0.97, {"Spine": 1.0}),
    ]
    add_weighted_part(body_parts, lathe_weighted_fn(collar_prof, 26, (0, 0, 0), cap_top=False, cap_bot=False), m_foam, "SailorCollar")
    add_rigid_part(face_parts, sphere_bm(0.072, 0.032, 0.048, -0.065, -0.30, 0.88, 12, 8, (0, 0.32, -0.2)), m_coral, "Spine", "BowL")
    add_rigid_part(face_parts, sphere_bm(0.072, 0.032, 0.048, 0.065, -0.30, 0.88, 12, 8, (0, -0.32, 0.2)), m_coral, "Spine", "BowR")
    add_rigid_part(face_parts, sphere_bm(0.034, 0.030, 0.034, 0.0, -0.31, 0.88, 10, 8), m_coral, "Spine", "BowKnot")

    # Smooth 2-joint arms + mittens
    arm_l_pts = [
        ((-0.22, 0, 0.90), 0.090, 0.090, {"Spine": 0.3, "UpperArmL": 0.7}),
        ((-0.33, -0.02, 0.80), 0.086, 0.086, {"UpperArmL": 0.9, "ForearmL": 0.1}),
        ((-0.41, -0.04, 0.72), 0.082, 0.082, {"UpperArmL": 0.5, "ForearmL": 0.5}),
        ((-0.49, -0.16, 0.60), 0.090, 0.090, {"ForearmL": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(arm_l_pts, 14), m_cape, "SleeveL")
    add_rigid_part(body_parts, mitten_bm(-0.52, -0.22, 0.56, -1, 0.96), m_foam, "ForearmL", "HandLMesh")

    arm_r_pts = [
        ((0.22, 0, 0.90), 0.090, 0.090, {"Spine": 0.3, "UpperArmR": 0.7}),
        ((0.33, -0.01, 0.79), 0.086, 0.086, {"UpperArmR": 0.9, "ForearmR": 0.1}),
        ((0.41, -0.02, 0.70), 0.082, 0.082, {"UpperArmR": 0.5, "ForearmR": 0.5}),
        ((0.48, -0.10, 0.56), 0.090, 0.090, {"ForearmR": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(arm_r_pts, 14), m_cape, "SleeveR")
    add_rigid_part(body_parts, mitten_bm(0.50, -0.14, 0.52, 1, 0.96), m_foam, "ForearmR", "HandRMesh")

    # 2-joint legs + cuffed navy sea-boots peeking cleanly beneath the rain-cape!
    for s, th, sh, ft in [(-1, "ThighL", "ShinL", "FootL"), (1, "ThighR", "ShinR", "FootR")]:
        lx = s * 0.15
        leg_pts = [
            ((lx, 0, 0.44), 0.084, 0.084, {th: 1.0}),
            ((lx, -0.02, 0.25), 0.076, 0.076, {th: 0.5, sh: 0.5}),
            ((lx, 0, 0.11), 0.070, 0.070, {sh: 1.0}),
        ]
        add_weighted_part(body_parts, tube_chain_fn(leg_pts, 12), m_navy, f"Leg_{s}")
        add_rigid_part(body_parts, torus_bm(0.088, 0.024, lx, -0.01, 0.125, (0, 0, 0), 16, 6), m_foam, sh, f"BootCuff_{s}")
        add_rigid_part(body_parts, boot_bm(lx, 0.0, 0.01, 1.04), m_navy, ft, f"Boot_{s}")

    # Expressive Head + Clean Sculpted Brimmed Mariner Bell-Hat (sits cleanly ABOVE forehead — zero clipping!)
    add_rigid_part(body_parts, sphere_bm(0.37, 0.355, 0.365, 0, 0, 1.23, 28, 20), m_skin, "Head", "HeadMesh")
    hat_prof = [
        (0.52, 1.38, {"Head": 1.0}),  # flared upturned sailor/bell brim
        (0.45, 1.41, {"Head": 1.0}),
        (0.38, 1.46, {"Head": 1.0}),  # hatband
        (0.35, 1.58, {"Head": 1.0}),
        (0.24, 1.69, {"Head": 0.7, "Curl": 0.3}),
        (0.09, 1.76, {"Curl": 1.0}),
    ]
    add_weighted_part(body_parts, lathe_weighted_fn(hat_prof, 28, (0, 0.03, 0), cap_top=True, cap_bot=False), m_hat, "BellHat")
    # White foam hatband + sculpted 3-ribbed coral scallop shell brooch + curling wave crest plume!
    add_rigid_part(body_parts, torus_bm(0.382, 0.026, 0, 0.03, 1.45, (0, 0, 0), 26, 8), m_foam, "Head", "HatBand")
    for k in (-1, 0, 1):
        add_rigid_part(face_parts, sphere_bm(0.036, 0.022, 0.072, 0.24 + k * 0.028, -0.305, 1.475, 10, 8, (0.1, k * 0.25, -0.45)), m_coral, "Head", f"ShellRib_{k}")
    curl_pts = [
        ((0, 0.03, 1.73), 0.085, 0.085, {"Curl": 1.0}),
        ((0, 0.06, 1.88), 0.072, 0.072, {"Curl": 1.0}),
        ((0, 0.16, 1.98), 0.055, 0.055, {"Curl": 1.0}),
        ((0, 0.26, 1.92), 0.035, 0.035, {"Curl": 1.0}),
    ]
    add_weighted_part(body_parts, tube_chain_fn(curl_pts, 12), m_foam, "WavePlume")

    # Face decals (NO outline -> zero black rings/shadows!)
    add_face_decals(face_parts, 1.23, 0.355, 0.138, "#ff9db6", "#166894", 0.96)

    # Ornate Golden Brass Ship's Bell gripped in HandL!
    add_rigid_part(body_parts, cone_bm(0.032, 0.038, 0.20, -0.54, -0.25, 0.58, (0.3, 0, 0), 10), m_wood, "ForearmL", "BellHandle")
    bell_prof = [
        (0.21, 0.26, {"BellSwing": 1.0}),
        (0.16, 0.33, {"BellSwing": 1.0}),
        (0.13, 0.43, {"BellSwing": 1.0}),
        (0.07, 0.50, {"BellSwing": 1.0}),
    ]
    add_weighted_part(body_parts, lathe_weighted_fn(bell_prof, 22, (-0.56, -0.28, 0), cap_top=True, cap_bot=False), m_brass, "BrassBell")
    add_rigid_part(body_parts, sphere_bm(0.048, 0.048, 0.048, -0.56, -0.28, 0.25, 10, 8), m_brass, "BellSwing", "BellClapper")

    bind_group_to_armature(body_parts, arm_obj, "TideBody")
    bind_group_to_armature(face_parts, arm_obj, "TideFaceNoOutline")

    # ---------- 6 Expressive 12-Principle Animations ----------
    def anim_idle(pb):
        for f, ph in [(1, 0.0), (13, math.pi), (25, math.tau), (37, 3 * math.pi), (49, 2 * math.tau)]:
            s = math.sin(ph)
            c = math.cos(ph * 0.5)
            key_pose(pb["Hips"], f, loc=(-0.015 * c, 0, 0.025 * s), rot=(0, 0, -0.03 * c))
            key_pose(pb["Spine"], f, rot=(-0.025 * s, 0, 0.03 * c))
            key_pose(pb["CapeHem"], f, rot=(0.04 * s, 0, 0.03 * c))
            key_pose(pb["Head"], f, rot=(0.035 * s, -0.05 * c, -0.05 * c))
            key_pose(pb["Brows"], f, loc=(0, 0, 0.01 * c))
            key_pose(pb["Curl"], f, rot=(0.12 * s, 0, 0.08 * c))
            key_pose(pb["UpperArmL"], f, rot=(0.06 * s, 0, -0.08))
            key_pose(pb["ForearmL"], f, rot=(0.20 + 0.05 * s, 0, 0))
            key_pose(pb["BellSwing"], f, rot=(0.08 * c, 0, 0.08 * s))
            key_pose(pb["UpperArmR"], f, rot=(-0.06 * s, 0, 0.08))
            key_pose(pb["ForearmR"], f, rot=(0.16 - 0.05 * s, 0, 0))

    def anim_run(pb):
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            b = abs(c)
            key_pose(pb["Hips"], f, loc=(0, 0, 0.075 * b - 0.02), rot=(0.13, -0.06 * s, 0.12 * s))
            key_pose(pb["Spine"], f, rot=(0.14 + 0.04 * b, 0.06 * s, -0.22 * s))
            key_pose(pb["CapeHem"], f, rot=(-0.22 - 0.10 * b, 0, 0.10 * s))
            key_pose(pb["Head"], f, rot=(-0.18, -0.04 * s, 0.10 * s))
            key_pose(pb["Curl"], f, rot=(-0.28 + 0.18 * b, 0, 0.16 * s))
            key_pose(pb["UpperArmL"], f, rot=(-0.55 * s + 0.15, 0, -0.12))
            key_pose(pb["ForearmL"], f, rot=(0.35 + max(0, -0.25 * s), 0, 0))
            key_pose(pb["BellSwing"], f, rot=(-0.25 * c, 0, 0.22 * s))
            key_pose(pb["UpperArmR"], f, rot=(0.72 * s, 0, 0.12))
            key_pose(pb["ForearmR"], f, rot=(0.50 + max(0, 0.32 * s), 0, 0))
            kl, kr = max(0.0, s), max(0.0, -s)
            key_pose(pb["ThighL"], f, rot=(0.82 * s, 0, 0))
            key_pose(pb["ShinL"], f, rot=(-0.95 * kl - 0.18, 0, 0))
            key_pose(pb["FootL"], f, rot=(0.25 * s, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-0.82 * s, 0, 0))
            key_pose(pb["ShinR"], f, rot=(-0.95 * kr - 0.18, 0, 0))
            key_pose(pb["FootR"], f, rot=(-0.25 * s, 0, 0))

    def anim_jump(pb):
        for f, k in [(1, 0.0), (5, 1.0), (18, 0.90)]:
            key_pose(pb["Hips"], f, loc=(0, 0, 0.08 * k), rot=(-0.08 * k, 0, -0.08 * k))
            key_pose(pb["Spine"], f, rot=(-0.12 * k, 0, 0.10 * k))
            key_pose(pb["CapeHem"], f, rot=(0.24 * k, 0.08 * k, 0))
            key_pose(pb["Head"], f, rot=(-0.14 * k, 0, -0.06 * k))
            key_pose(pb["Brows"], f, loc=(0, 0, 0.03 * k))
            key_pose(pb["Curl"], f, rot=(0.35 * k, 0, 0))
            key_pose(pb["UpperArmL"], f, rot=(0.85 * k, -0.25 * k, -0.25 * k))
            key_pose(pb["ForearmL"], f, rot=(0.35 * k, 0, 0))
            key_pose(pb["BellSwing"], f, rot=(0.45 * k, 0, -0.25 * k))
            key_pose(pb["UpperArmR"], f, rot=(0.78 * k, 0.40 * k, 0.35 * k))
            key_pose(pb["ForearmR"], f, rot=(0.40 * k, 0, 0))
            key_pose(pb["ThighR"], f, rot=(0.95 * k, 0, 0))
            key_pose(pb["ShinR"], f, rot=(-1.15 * k, 0, 0))
            key_pose(pb["ThighL"], f, rot=(-0.45 * k, 0, 0))
            key_pose(pb["ShinL"], f, rot=(-0.40 * k, 0, 0))

    def anim_dash(pb):
        for f, k, spin in [(1, 0.0, 0.0), (4, 1.0, -math.pi * 0.8), (9, 1.0, -math.pi * 1.7), (13, 0.0, -math.tau)]:
            key_pose(pb["Hips"], f, rot=(0.50 * k, 0, spin))
            key_pose(pb["Spine"], f, rot=(0.22 * k, 0, 0))
            key_pose(pb["CapeHem"], f, rot=(-0.38 * k, 0, 0))
            key_pose(pb["Head"], f, rot=(-0.42 * k, 0, 0))
            key_pose(pb["UpperArmL"], f, rot=(0.92 * k, 0, 0))
            key_pose(pb["UpperArmR"], f, rot=(-0.82 * k, 0.25 * k, 0))
            key_pose(pb["ThighL"], f, rot=(-0.42 * k, 0, 0))
            key_pose(pb["ThighR"], f, rot=(-0.42 * k, 0, 0))

    def anim_cast(pb):
        # Joyful full-body wind-up & overhead Ship's Bell ring!
        poses = [
            (1,  0.0,   0.0,  0.0,  0.2,  0.0),
            (5, -0.18, -0.35, 1.35, 0.45, -0.55),
            (8,  0.20,  0.32, 0.85, 0.15,  0.65),
            (11, 0.12,  0.18, 1.15, 0.35, -0.55),
            (14, 0.06,  0.10, 0.75, 0.20,  0.45),
            (17, 0.0,   0.0,  0.0,  0.2,   0.0),
        ]
        for f, sp_x, sp_z, ual_x, fal_x, bell_z in poses:
            key_pose(pb["Spine"], f, rot=(sp_x, 0, sp_z))
            key_pose(pb["CapeHem"], f, rot=(-sp_x * 0.9, 0, -sp_z * 0.5))
            key_pose(pb["Head"], f, rot=(-sp_x * 0.5, 0, -sp_z * 0.6))
            key_pose(pb["UpperArmL"], f, rot=(ual_x, -0.2, -0.25))
            key_pose(pb["ForearmL"], f, rot=(fal_x, 0, 0))
            key_pose(pb["BellSwing"], f, rot=(0.25, 0, bell_z))
            key_pose(pb["UpperArmR"], f, rot=(-sp_x * 1.2, 0.25, 0.25))
            key_pose(pb["Curl"], f, rot=(sp_x * 1.4, 0, sp_z))

    def anim_stun(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Hips"], f, loc=(0.04 * c, 0, -0.05), rot=(0.14 * s, 0.14 * c, 0))
            key_pose(pb["Spine"], f, rot=(0.16, 0.12 * c, 0.12 * s))
            key_pose(pb["Head"], f, rot=(0.22 * c, -0.22 * s, 0.16 * s))
            key_pose(pb["Brows"], f, loc=(0, 0, -0.025))
            key_pose(pb["UpperArmL"], f, rot=(0.15, 0.2, 0.2 * s))
            key_pose(pb["UpperArmR"], f, rot=(0.15, -0.2, -0.2 * s))
            key_pose(pb["ThighL"], f, rot=(0.30, 0, 0.08))
            key_pose(pb["ShinL"], f, rot=(-0.50, 0, 0))
            key_pose(pb["ThighR"], f, rot=(0.30, 0, -0.08))
            key_pose(pb["ShinR"], f, rot=(-0.50, 0, 0))

    push_action_to_nla(arm_obj, "Idle", 49, anim_idle)
    push_action_to_nla(arm_obj, "Run", 17, anim_run)
    push_action_to_nla(arm_obj, "Jump", 18, anim_jump)
    push_action_to_nla(arm_obj, "Dash", 13, anim_dash)
    push_action_to_nla(arm_obj, "Cast", 17, anim_cast)
    push_action_to_nla(arm_obj, "Stun", 25, anim_stun)
    export_glb("tide-rigged.glb")


# ==============================================================================
# 3. CLOCKWORK HERMIT-CRAB V2 (Spiraled Nautilus Shell, Periscope Eye-Stalks,
#    2-Joint Snapping Pincer Claws, Brass Gear Strap & 6 Jointed Scuttling Legs!)
# ==============================================================================
def build_crab():
    clear_scene()
    arm_data = bpy.data.armatures.new("CrabArm")
    arm_obj = bpy.data.objects.new("CrabRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    # Faces +X natively in glTF so rotation.y = -en.facing works directly!
    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.2)
    b_body = eb.new("Body"); b_body.head = (0, 0, 0.34); b_body.tail = (0, 0, 0.74); b_body.parent = b_root
    b_key = eb.new("WindKey"); b_key.head = (-0.28, 0, 0.82); b_key.tail = (-0.42, 0, 1.08); b_key.parent = b_body
    b_stalk = eb.new("EyeStalks"); b_stalk.head = (0.34, 0, 0.46); b_stalk.tail = (0.42, 0, 0.72); b_stalk.parent = b_body
    b_clawl = eb.new("ClawL"); b_clawl.head = (0.28, -0.34, 0.34); b_clawl.tail = (0.64, -0.52, 0.34); b_clawl.parent = b_body
    b_pincl = eb.new("PincerL"); b_pincl.head = (0.52, -0.46, 0.36); b_pincl.tail = (0.76, -0.44, 0.42); b_pincl.parent = b_clawl
    b_clawr = eb.new("ClawR"); b_clawr.head = (0.28, 0.34, 0.34); b_clawr.tail = (0.64, 0.52, 0.34); b_clawr.parent = b_body
    b_pincr = eb.new("PincerR"); b_pincr.head = (0.52, 0.46, 0.36); b_pincr.tail = (0.76, 0.44, 0.42); b_pincr.parent = b_clawr
    b_legsa = eb.new("LegsA"); b_legsa.head = (0, 0, 0.26); b_legsa.tail = (0, -0.48, 0.04); b_legsa.parent = b_body
    b_legsb = eb.new("LegsB"); b_legsb.head = (0, 0, 0.26); b_legsb.tail = (0, 0.48, 0.04); b_legsb.parent = b_body
    bpy.ops.object.mode_set(mode='OBJECT')

    m_shell = make_mat("CrabShellMat", "#ffffff", rough=0.44)  # tinted gold or teal per instance!
    m_coral = make_mat("CrabCoral", "#f05a38", rough=0.52)
    m_claw = make_mat("CrabClaw", "#ff7847", rough=0.46)
    m_brass = make_mat("CrabBrass", "#e4b24a", rough=0.28, metal=0.68)
    m_leg = make_mat("CrabLeg", "#4c3238", rough=0.62)
    m_white = make_mat("CrabEyeW", "#ffffff", rough=0.15, emit_hex="#ffffff", emit_str=0.35)
    m_pupil = make_mat("CrabEyeP", "#1d1530", rough=0.1)

    body_parts = []
    face_parts = []

    # Sculpted Spiraled Nautilus / Conch Shell tucked snugly onto the crab's back!
    spiral_pts = []
    for k in range(14):
        u = k / 13.0
        ang = u * math.pi * 2.15 - 0.2
        rad_orbit = 0.20 * (1.0 - u * 0.75)
        tube_r = 0.36 * (1.0 - u * 0.80) + 0.038
        px = -0.06 - math.cos(ang) * rad_orbit - u * 0.20
        py = math.sin(ang * 0.7) * 0.04 * u
        pz = 0.44 + math.sin(ang) * rad_orbit + u * 0.16
        spiral_pts.append(((px, py, pz), tube_r, tube_r * 0.94, {"Body": 1.0}))
    add_weighted_part(body_parts, tube_chain_fn(spiral_pts, 18), m_shell, "NautilusShell")
    # Snug flared brass-rimmed shell aperture collar sitting cleanly behind head & above legs!
    add_rigid_part(body_parts, torus_bm(0.32, 0.038, 0.04, 0, 0.43, (0, math.pi / 2 - 0.35, 0), 22, 8), m_brass, "Body", "ShellLip")
    # Armored coral crab cephalothorax peeking out of the shell
    add_rigid_part(body_parts, sphere_bm(0.36, 0.38, 0.25, 0.18, 0, 0.34, 20, 14), m_coral, "Body", "CrabHead")

    # Brass wind-up key protruding from the upper shell!
    add_rigid_part(body_parts, cone_bm(0.04, 0.04, 0.26, -0.34, 0, 0.92, (0, -0.45, 0), 8), m_brass, "WindKey", "KeyStem")
    add_rigid_part(body_parts, torus_bm(0.14, 0.034, -0.42, 0, 1.04, (math.pi / 2, -0.45, 0), 16, 6), m_brass, "WindKey", "KeyBow")

    # Periscope Eye-Stalks + Crisp Cartoon Eyes (eyes in face_parts -> zero black rings!)
    for s in (-1, 1):
        ey = s * 0.16
        add_rigid_part(body_parts, cone_bm(0.038, 0.028, 0.20, 0.36, ey, 0.52, (s * 0.15, 0.22, 0), 8), m_coral, "EyeStalks", f"Stalk_{s}")
        add_rigid_part(face_parts, sphere_bm(0.075, 0.082, 0.095, 0.41, ey * 1.08, 0.63, 14, 10), m_white, "EyeStalks", f"EyeW_{s}")
        add_rigid_part(face_parts, sphere_bm(0.045, 0.055, 0.066, 0.46, ey * 1.08, 0.63, 12, 8), m_pupil, "EyeStalks", f"EyeP_{s}")
        add_rigid_part(face_parts, sphere_bm(0.018, 0.018, 0.020, 0.48, ey * 1.08 + 0.02, 0.66, 8, 6), m_white, "EyeStalks", f"EyeH_{s}")

    # 2-Joint Articulated Snapping Pincer Claws (Upper movable jaw + Lower fixed jaw!)
    for s, cb, pb_name in [(-1, "ClawL", "PincerL"), (1, "ClawR", "PincerR")]:
        arm_pts = [
            ((0.24, s * 0.30, 0.34), 0.07, 0.07, {"Body": 0.3, cb: 0.7}),
            ((0.44, s * 0.46, 0.34), 0.08, 0.08, {cb: 1.0}),
        ]
        add_weighted_part(body_parts, tube_chain_fn(arm_pts, 10), m_coral, f"ClawArm_{s}")
        add_rigid_part(body_parts, sphere_bm(0.075, 0.075, 0.075, 0.45, s * 0.46, 0.34, 10, 8), m_brass, cb, f"ClawJoint_{s}")
        # Lower claw palm + fixed jaw
        add_rigid_part(body_parts, sphere_bm(0.20, 0.13, 0.11, 0.60, s * 0.48, 0.31, 14, 10, (0, 0.15, -s * 0.25)), m_claw, cb, f"ClawLower_{s}")
        # Upper snapping pincer jaw!
        add_rigid_part(body_parts, cone_bm(0.10, 0.015, 0.28, 0.62, s * 0.47, 0.41, (0, math.pi / 2 + 0.15, -s * 0.25), 10), m_claw, pb_name, f"ClawUpper_{s}")

    # 6 Curved Jointed Clockwork Scuttling Legs (alternating tripod groups LegsA & LegsB!)
    for idx in range(3):
        lx = 0.12 - idx * 0.16
        for s in (-1, 1):
            bgrp = "LegsA" if (idx + (0 if s < 0 else 1)) % 2 == 0 else "LegsB"
            leg_pts = [
                ((lx, s * 0.28, 0.26), 0.042, 0.042, {bgrp: 1.0}),
                ((lx, s * 0.48, 0.24), 0.038, 0.038, {bgrp: 1.0}),
                ((lx, s * 0.56, 0.03), 0.024, 0.024, {bgrp: 1.0}),
            ]
            add_weighted_part(body_parts, tube_chain_fn(leg_pts, 8), m_leg, f"Leg_{idx}_{s}")
            add_rigid_part(body_parts, sphere_bm(0.048, 0.048, 0.048, lx, s * 0.48, 0.24, 8, 6), m_brass, bgrp, f"Knee_{idx}_{s}")

    bind_group_to_armature(body_parts, arm_obj, "CrabBody")
    bind_group_to_armature(face_parts, arm_obj, "CrabFaceNoOutline")

    def anim_idle(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s = math.sin(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.03 * s), rot=(0, 0.04 * s, 0))
            key_pose(pb["WindKey"], f, rot=(0, 0, 0.5 * s))
            key_pose(pb["EyeStalks"], f, rot=(0.08 * s, 0, 0.06 * math.cos(ph)))
            key_pose(pb["PincerL"], f, rot=(0, -0.35 * abs(s), 0))
            key_pose(pb["PincerR"], f, rot=(0, -0.35 * abs(math.cos(ph)), 0))

    def anim_run(pb):
        # Snappy tripod scuttle + snapping pincers + spinning brass wind-up key!
        for i in range(5):
            f = 1 + i * 3
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.05 * abs(c)), rot=(0.08 * s, -0.05 * abs(c), 0.06 * c))
            key_pose(pb["WindKey"], f, rot=(0, 0, ph))
            key_pose(pb["EyeStalks"], f, rot=(-0.08 * s, 0, 0.1 * c))
            key_pose(pb["ClawL"], f, rot=(0, -0.15 * abs(s), 0.18 * s))
            key_pose(pb["ClawR"], f, rot=(0, -0.15 * abs(c), -0.18 * s))
            key_pose(pb["PincerL"], f, rot=(0, -0.45 * max(0, s), 0))
            key_pose(pb["PincerR"], f, rot=(0, -0.45 * max(0, -s), 0))
            key_pose(pb["LegsA"], f, rot=(0.34 * s, 0, 0.22 * c))
            key_pose(pb["LegsB"], f, rot=(-0.34 * s, 0, -0.22 * c))

    def anim_stun(pb):
        # Flipped upside-down on its spiral shell, legs & snapping claws flailing in the air!
        for i in range(5):
            f = 1 + i * 4
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Body"], f, loc=(0, 0, 0.34), rot=(math.pi + 0.16 * s, 0.14 * c, 0))
            key_pose(pb["LegsA"], f, rot=(0.50 * s, 0, 0.28 * c))
            key_pose(pb["LegsB"], f, rot=(-0.50 * s, 0, -0.28 * c))
            key_pose(pb["ClawL"], f, rot=(0.35 * s, 0.25, 0))
            key_pose(pb["ClawR"], f, rot=(-0.35 * s, 0.25, 0))
            key_pose(pb["PincerL"], f, rot=(0, -0.5 * abs(s), 0))
            key_pose(pb["PincerR"], f, rot=(0, -0.5 * abs(c), 0))

    push_action_to_nla(arm_obj, "Idle", 25, anim_idle)
    push_action_to_nla(arm_obj, "Run", 13, anim_run)
    push_action_to_nla(arm_obj, "Stun", 17, anim_stun)
    export_glb("crab-rigged.glb")


# ==============================================================================
# 4. TEMPEST-9 BOSS V2 (Colossal Clockwork Storm Automaton with 2-Joint
#    Elbowed Lightning-Claw Arms, Riveted Boiler Furnace, Tesla Coils & Storm Crown)
# ==============================================================================
def build_tempest():
    clear_scene()
    arm_data = bpy.data.armatures.new("TempestArm")
    arm_obj = bpy.data.objects.new("TempestRig", arm_data)
    bpy.context.collection.objects.link(arm_obj)
    bpy.context.view_layer.objects.active = arm_obj
    bpy.ops.object.mode_set(mode='EDIT')

    eb = arm_data.edit_bones
    b_root = eb.new("Root"); b_root.head = (0, 0, 0); b_root.tail = (0, 0, 0.4)
    b_base = eb.new("Base"); b_base.head = (0, 0, 0.1); b_base.tail = (0, 0, 0.7); b_base.parent = b_root
    b_torso = eb.new("Torso"); b_torso.head = (0, 0, 0.72); b_torso.tail = (0, 0, 2.0); b_torso.parent = b_base
    b_gear = eb.new("BackGear"); b_gear.head = (0, 1.08, 1.48); b_gear.tail = (0, 1.45, 1.48); b_gear.parent = b_torso
    b_core = eb.new("Core"); b_core.head = (0, 0, 2.15); b_core.tail = (0, 0, 2.65); b_core.parent = b_torso
    b_cloud = eb.new("CrownCloud"); b_cloud.head = (0, 0, 2.45); b_cloud.tail = (0, 0, 2.95); b_cloud.parent = b_torso
    b_arml = eb.new("ArmL"); b_arml.head = (-1.15, 0, 1.52); b_arml.tail = (-1.62, -0.10, 1.05); b_arml.parent = b_torso
    b_farml = eb.new("ForearmL"); b_farml.head = (-1.62, -0.10, 1.05); b_farml.tail = (-1.82, -0.55, 0.58); b_farml.parent = b_arml
    b_armr = eb.new("ArmR"); b_armr.head = (1.15, 0, 1.52); b_armr.tail = (1.62, -0.10, 1.05); b_armr.parent = b_torso
    b_farmr = eb.new("ForearmR"); b_farmr.head = (1.62, -0.10, 1.05); b_farmr.tail = (1.82, -0.55, 0.58); b_farmr.parent = b_armr
    b_coill = eb.new("CoilL"); b_coill.head = (-0.68, 0.18, 2.05); b_coill.tail = (-0.98, 0.22, 3.08); b_coill.parent = b_torso
    b_coilr = eb.new("CoilR"); b_coilr.head = (0.68, 0.18, 2.05); b_coilr.tail = (0.98, 0.22, 3.08); b_coilr.parent = b_torso
    bpy.ops.object.mode_set(mode='OBJECT')

    m_dark = make_mat("BossBase", "#343e5c", rough=0.52, metal=0.40)
    m_iron = make_mat("BossIron", "#52628c", rough=0.44, metal=0.42)
    m_visor = make_mat("BossVisor", "#1b1f34", rough=0.30)
    m_brass = make_mat("BossBrass", "#e4b24a", rough=0.28, metal=0.68)
    m_core = make_mat("BossCoreMat", "#ff4da6", rough=0.18, emit_hex="#ff3898", emit_str=3.8)
    m_coil = make_mat("BossCoilMat", "#a8f6ff", rough=0.18, emit_hex="#7ceeff", emit_str=3.2)
    m_cloud = make_mat("BossCloud", "#c0cce8", rough=0.72)

    body_parts = []
    glow_parts = []

    add_rigid_part(body_parts, cone_bm(1.48, 1.24, 0.72, 0, 0, 0.36, (0, 0, 0), 22), m_dark, "Base", "BaseCone")
    add_rigid_part(body_parts, torus_bm(1.36, 0.10, 0, 0, 0.68, (0, 0, 0), 24, 8), m_brass, "Base", "BaseRim")
    add_rigid_part(body_parts, sphere_bm(1.18, 1.08, 1.12, 0, 0, 1.40, 26, 20), m_iron, "Torso", "BoilerHull")
    add_rigid_part(body_parts, torus_bm(1.13, 0.12, 0, 0, 1.14, (0, 0, 0), 26, 8), m_brass, "Torso", "BrassBelt")
    add_rigid_part(body_parts, cone_bm(0.76, 0.92, 0.36, 0, 0, 2.08, (0, 0, 0), 20), m_brass, "Torso", "CollarRing")

    # Armored furnace visor + vertical brass furnace grille bars + fierce angled glowing storm-eyes!
    add_rigid_part(body_parts, sphere_bm(0.78, 0.34, 0.42, 0, -0.84, 1.58, 20, 14), m_visor, "Torso", "Visor")
    add_rigid_part(body_parts, torus_bm(0.44, 0.065, 0, -1.02, 1.06, (math.pi / 2, 0, 0), 18, 6), m_brass, "Torso", "IntakeRim")
    for g_idx in (-2, -1, 0, 1, 2):
        add_rigid_part(body_parts, box_bm(0.045, 0.06, 0.24, g_idx * 0.14, -1.04, 1.06), m_brass, "Torso", f"Grille_{g_idx}")

    for s in (-1, 1):
        # Fierce slanted glowing storm eyes (in glow_parts -> crisp HDR glow, no black outline!)
        add_rigid_part(glow_parts, sphere_bm(0.19, 0.07, 0.085, s * 0.30, -1.09, 1.60, 14, 10, (0, s * 0.26, 0)), m_core, "Torso", f"BossEye_{s}")
        uar = "ArmL" if s < 0 else "ArmR"
        far = "ForearmL" if s < 0 else "ForearmR"
        add_rigid_part(body_parts, sphere_bm(0.45, 0.43, 0.38, s * 1.18, 0, 1.54, 16, 12), m_brass, uar, f"Pauldron_{s}")
        arm_pts = [
            ((s * 1.25, -0.02, 1.44), 0.24, 0.24, {uar: 1.0}),
            ((s * 1.58, -0.10, 1.06), 0.22, 0.22, {uar: 0.5, far: 0.5}),
            ((s * 1.76, -0.42, 0.68), 0.28, 0.28, {far: 1.0}),
        ]
        add_weighted_part(body_parts, tube_chain_fn(arm_pts, 14), m_iron, f"BossArm_{s}")
        add_rigid_part(body_parts, sphere_bm(0.36, 0.38, 0.34, s * 1.80, -0.52, 0.60, 16, 12), m_brass, far, f"BossFist_{s}")
        for c_sgn in (-1, 0, 1):
            add_rigid_part(body_parts, cone_bm(0.09, 0.015, 0.34, s * 1.80 + c_sgn * 0.14, -0.82, 0.52 + abs(c_sgn) * 0.04, (math.pi / 2 + 0.15, 0, 0), 8), m_dark, far, f"BossClaw_{s}_{c_sgn}")

        cname = "CoilL" if s < 0 else "CoilR"
        ang = s * 0.32
        add_rigid_part(body_parts, cone_bm(0.08, 0.05, 1.18, s * 0.82, 0.20, 2.55, (0, ang, 0), 10), m_dark, cname, f"CoilRod_{s}")
        for r_idx in range(3):
            rz = 2.28 + r_idx * 0.26
            rx = s * (0.74 + r_idx * 0.08)
            add_rigid_part(body_parts, torus_bm(0.15 - r_idx * 0.02, 0.032, rx, 0.20, rz, (0, ang, 0), 14, 6), m_brass, cname, f"CoilRing_{s}_{r_idx}")
        add_rigid_part(glow_parts, sphere_bm(0.16, 0.16, 0.16, s * 1.00, 0.20, 3.12, 14, 10), m_coil, cname, f"CoilOrb_{s}")

    # Giant rear clockwork escapement gear
    add_rigid_part(body_parts, torus_bm(0.86, 0.13, 0, 1.12, 1.48, (math.pi / 2, 0, 0), 22, 8), m_brass, "BackGear", "GearWheel")
    for i in range(10):
        ga = (i / 10) * math.tau
        add_rigid_part(body_parts, box_bm(0.18, 0.18, 0.22, math.cos(ga) * 0.98, 1.12, 1.48 + math.sin(ga) * 0.98, (0, -ga, 0)), m_brass, "BackGear", f"GearTooth_{i}")

    add_rigid_part(glow_parts, sphere_bm(0.52, 0.52, 0.56, 0, -0.05, 2.52, 18, 14), m_core, "Core", "StormCore")
    for i in range(8):
        ca = (i / 8) * math.tau + 0.39
        rad = 0.32 + (i % 2) * 0.08
        cy = math.sin(ca) * 0.78
        cz = 2.40 if cy < -0.25 else (2.56 + (i % 2) * 0.10)
        add_rigid_part(body_parts, sphere_bm(rad, rad, rad * 0.78, math.cos(ca) * 0.88, cy, cz, 14, 10), m_cloud, "CrownCloud", f"StormPuff_{i}")

    bind_group_to_armature(body_parts, arm_obj, "TempestBody")
    bind_group_to_armature(glow_parts, arm_obj, "TempestGlowNoOutline")

    def anim_sweep(pb):
        for i in range(9):
            f = 1 + i * 4
            ph = (i / 8) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Torso"], f, loc=(0, 0, 0.06 * s), rot=(0.08 + 0.05 * s, 0, 0.08 * c))
            key_pose(pb["BackGear"], f, rot=(0, ph, 0))
            key_pose(pb["CrownCloud"], f, rot=(0, 0, ph))
            key_pose(pb["Core"], f, loc=(0, 0, 0.06 * c))
            key_pose(pb["ArmL"], f, rot=(0.25 + 0.25 * s, 0, -0.15 * c))
            key_pose(pb["ForearmL"], f, rot=(0.35 + 0.25 * max(0, s), 0, 0.12 * s))
            key_pose(pb["ArmR"], f, rot=(0.25 - 0.25 * s, 0, 0.15 * c))
            key_pose(pb["ForearmR"], f, rot=(0.35 + 0.25 * max(0, -s), 0, -0.12 * s))
            key_pose(pb["CoilL"], f, rot=(0.06 * c, 0, 0.06 * s))
            key_pose(pb["CoilR"], f, rot=(-0.06 * c, 0, -0.06 * s))

    def anim_jammed(pb):
        for i in range(5):
            f = 1 + i * 6
            ph = (i / 4) * math.tau
            s, c = math.sin(ph), math.cos(ph)
            key_pose(pb["Torso"], f, loc=(0, 0, -0.16), rot=(0.36 + 0.05 * s, 0.10 * c, 0.10 * s))
            key_pose(pb["ArmL"], f, rot=(0.45, 0, 0.22))
            key_pose(pb["ForearmL"], f, rot=(0.40, 0, 0))
            key_pose(pb["ArmR"], f, rot=(0.45, 0, -0.22))
            key_pose(pb["ForearmR"], f, rot=(0.40, 0, 0))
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
            key_pose(pb["ForearmL"], f, rot=(0.4, 0, 0))
            key_pose(pb["ArmR"], f, rot=ar)
            key_pose(pb["ForearmR"], f, rot=(0.4, 0, 0))

    push_action_to_nla(arm_obj, "Sweep", 33, anim_sweep)
    push_action_to_nla(arm_obj, "Jammed", 25, anim_jammed)
    push_action_to_nla(arm_obj, "Hurt", 17, anim_hurt)
    export_glb("tempest-rigged.glb")


if __name__ == "__main__":
    build_lumen()
    build_tide()
    build_crab()
    build_tempest()
    print("ALL V2 SCULPTED & MULTI-JOINT RIGGED GLBS BUILT SUCCESSFULLY!")
