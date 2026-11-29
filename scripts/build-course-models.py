"""Model Mario Kart 8-grade 3D course assets in Blender 5.3.0 with real glTF-compatible
PBR Image Textures, alpha-cutout leaf cards, track framing props, and layered vista preview:
- tree_oak.glb: Organic branching trunk + 48 angled alpha-cutout painted leaf cards
- tree_palm.glb: Curved ringed palm trunk + arched fronds + coconuts
- start_arch.glb: Mario Kart 8 sweeping Grand Prix arch with double-sided checkered banner & LEDs
- peach_castle.glb: Textured stone masonry castle with tiled roofs & stained glass
- track_barrier.glb: Red & white stacked racing tire barrier + sponsor board
- chevron_sign.glb: Corner chevron warning signpost
Run: /Applications/Blender.app/Contents/MacOS/Blender --background --python-exit-code 1 --python scripts/build-course-models.py
"""
import bpy
import bmesh
import math
import os
import random
from mathutils import Vector, Euler

ROOT = os.getcwd()
OUT_DIR = os.path.join(ROOT, "public", "models", "courses")
TEX_DIR = os.path.join(ROOT, "public", "textures")
PREVIEW_DIR = os.path.join(ROOT, "public", "art-review")
os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(PREVIEW_DIR, exist_ok=True)

def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)

def lin(c): return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4
def rgb(h): return tuple(lin(((h >> s) & 255) / 255.0) for s in (16, 8, 0))

def make_pbr_mat(name, color_hex, roughness=0.55, metalness=0.0, coat=0.0,
                 normal_jpg=None, normal_strength=0.6, uv_scale=2.0,
                 color_jpg=None, alpha_png=None, emissive_hex=None, emissive_strength=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    nt = m.node_tree
    bsdf = nt.nodes.get("Principled BSDF")
    bsdf.inputs["Base Color"].default_value = (*rgb(color_hex), 1.0)
    bsdf.inputs["Roughness"].default_value = roughness
    bsdf.inputs["Metallic"].default_value = metalness
    if "Coat Weight" in bsdf.inputs:
        bsdf.inputs["Coat Weight"].default_value = coat
    if emissive_hex is not None:
        bsdf.inputs["Emission Color"].default_value = (*rgb(emissive_hex), 1.0)
        bsdf.inputs["Emission Strength"].default_value = emissive_strength

    if color_jpg or normal_jpg or alpha_png:
        tc = nt.nodes.new('ShaderNodeTexCoord')
        mp = nt.nodes.new('ShaderNodeMapping')
        mp.inputs['Scale'].default_value = (uv_scale, uv_scale, 1.0)
        nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
        if alpha_png:
            ta = nt.nodes.new('ShaderNodeTexImage')
            ta.image = bpy.data.images.load(os.path.join(TEX_DIR, alpha_png), check_existing=True)
            ta.image.colorspace_settings.name = 'sRGB'
            nt.links.new(mp.outputs['Vector'], ta.inputs['Vector'])
            nt.links.new(ta.outputs['Color'], bsdf.inputs['Base Color'])
            nt.links.new(ta.outputs['Alpha'], bsdf.inputs['Alpha'])
            m.use_backface_culling = False
        elif color_jpg:
            tcol = nt.nodes.new('ShaderNodeTexImage')
            tcol.image = bpy.data.images.load(os.path.join(TEX_DIR, color_jpg), check_existing=True)
            tcol.image.colorspace_settings.name = 'sRGB'
            nt.links.new(mp.outputs['Vector'], tcol.inputs['Vector'])
            nt.links.new(tcol.outputs['Color'], bsdf.inputs['Base Color'])
        if normal_jpg:
            tnorm = nt.nodes.new('ShaderNodeTexImage')
            tnorm.image = bpy.data.images.load(os.path.join(TEX_DIR, normal_jpg), check_existing=True)
            tnorm.image.colorspace_settings.name = 'Non-Color'
            nmap = nt.nodes.new('ShaderNodeNormalMap')
            nmap.inputs['Strength'].default_value = normal_strength
            nt.links.new(mp.outputs['Vector'], tnorm.inputs['Vector'])
            nt.links.new(tnorm.outputs['Color'], nmap.inputs['Color'])
            nt.links.new(nmap.outputs['Normal'], bsdf.inputs['Normal'])
    return m

def auto_uv_all():
    for o in bpy.context.scene.objects:
        if o.type == 'MESH' and not o.data.uv_layers:
            bpy.ops.object.select_all(action='DESELECT')
            o.select_set(True); bpy.context.view_layer.objects.active = o
            bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT')
            bpy.ops.uv.cube_project(cube_size=2.0)
            bpy.ops.object.mode_set(mode='OBJECT')

def export_glb(filename, image_fmt='AUTO'):
    auto_uv_all()
    path = os.path.join(OUT_DIR, filename)
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        use_selection=True,
        export_materials='EXPORT',
        export_image_format=image_fmt,
        export_image_quality=88,
        export_texcoords=True,
        export_normals=True,
    )
    polys = sum(len(o.data.polygons) for o in bpy.context.scene.objects if o.type == 'MESH')
    print(f"EXPORTED {filename} ({os.path.getsize(path)//1024} KB, {polys} polys)", flush=True)
    return path

def smooth_all():
    for o in bpy.context.scene.objects:
        if o.type == 'MESH':
            for p in o.data.polygons:
                p.use_smooth = True

def build_tree_oak():
    clear_scene()
    bark = make_pbr_mat("Bark", 0x693e22, roughness=0.9, normal_jpg="sand_coastal_normal.jpg", normal_strength=0.9, uv_scale=2.5)
    core_mat = make_pbr_mat("LeafCore", 0x1a682c, roughness=0.78, normal_jpg="grass_lush_normal.jpg", normal_strength=0.6, uv_scale=2.0)
    leaf_card_mat = make_pbr_mat("LeafCards", 0xffffff, roughness=0.62, alpha_png="leaf_cluster.png", uv_scale=1.0)

    # Organic branching trunk & flared roots
    mesh = bpy.data.meshes.new("OakTrunk")
    bm = bmesh.new()
    v_base = bm.verts.new((0, 0, 0))
    v_mid = bm.verts.new((0.12, -0.05, 1.8))
    v_fork = bm.verts.new((0.05, 0.08, 3.3))
    bm.edges.new((v_base, v_mid)); bm.edges.new((v_mid, v_fork))
    for i in range(4):
        a = i * math.pi / 2 + 0.3
        bm.edges.new((v_base, bm.verts.new((math.cos(a)*0.95, math.sin(a)*0.95, -0.05))))
    for tip in [(1.3, 0.7, 4.9), (-1.2, 0.8, 4.8), (0.2, -1.3, 4.7), (0.0, 0.1, 5.4)]:
        bm.edges.new((v_fork, bm.verts.new(tip)))
    bm.to_mesh(mesh); bm.free()
    trunk = bpy.data.objects.new("OakTrunk", mesh); bpy.context.collection.objects.link(trunk)
    bpy.context.view_layer.objects.active = trunk
    skin = trunk.modifiers.new("Skin", 'SKIN'); skin.use_smooth_shade = True
    for idx, v in enumerate(trunk.data.vertices):
        sv = trunk.data.skin_vertices[0].data[idx]
        r = (0.58 if v.co.length < 0.2 else 0.24) if v.co.z < 0.1 else (0.44 if v.co.z < 2.5 else (0.36 if v.co.z < 3.8 else 0.18))
        sv.radius = (r, r)
    sub = trunk.modifiers.new("Subsurf", 'SUBSURF'); sub.levels = 2; sub.render_levels = 2
    bpy.ops.object.modifier_apply(modifier="Skin"); bpy.ops.object.modifier_apply(modifier="Subsurf")
    trunk.data.materials.append(bark)

    # Shaded inner foliage core (prevents hollow gaps)
    for loc, sc in [((0, 0, 5.5), (1.7, 1.7, 1.4)), ((1.1, 0.6, 5.0), (1.1, 1.1, 0.95)), ((-1.0, 0.6, 5.0), (1.1, 1.1, 0.95))]:
        bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2, radius=1.0, location=loc)
        o = bpy.context.object; o.scale = sc; bpy.ops.object.transform_apply(scale=True)
        o.data.materials.append(core_mat)

    # 52 layered angled alpha-cutout painted leaf cards forming a lush Nintendo-style crown!
    rng = random.Random(42)
    bm = bmesh.new()
    uv_layer = bm.loops.layers.uv.new("UVMap")
    crown_center = Vector((0, 0, 5.55))
    for i in range(52):
        # Fibonacci sphere distribution around crown
        phi = math.acos(1 - 2 * (i + 0.5) / 52)
        theta = math.pi * (1 + 5 ** 0.5) * i
        r = 1.65 + rng.uniform(0.15, 0.85)
        pos = Vector((math.sin(phi)*math.cos(theta)*r*1.18, math.sin(phi)*math.sin(theta)*r*1.18, math.cos(phi)*r*0.88)) + crown_center
        if pos.z < 3.7:
            pos.z = 3.7 + rng.uniform(0.0, 0.5)
        # Orient card outward from crown center with gentle random tilt
        normal = (pos - crown_center).normalized()
        rot = normal.to_track_quat('Z', 'Y').to_euler()
        rot.x += rng.uniform(-0.45, 0.45)
        rot.y += rng.uniform(-0.45, 0.45)
        rot.z += rng.uniform(0, math.pi * 2)
        mat_rot = rot.to_matrix()
        s = rng.uniform(1.15, 1.75)
        corners = [Vector((-s, -s, 0)), Vector((s, -s, 0)), Vector((s, s, 0)), Vector((-s, s, 0))]
        uvs = [(0, 0), (1, 0), (1, 1), (0, 1)]
        verts = [bm.verts.new(pos + mat_rot @ c) for c in corners]
        face = bm.faces.new(verts)
        for loop, uv in zip(face.loops, uvs):
            loop[uv_layer].uv = uv
    leaf_mesh = bpy.data.meshes.new("LeafCardsMesh")
    bm.to_mesh(leaf_mesh); bm.free()
    leaf_obj = bpy.data.objects.new("LeafCards", leaf_mesh)
    bpy.context.collection.objects.link(leaf_obj)
    leaf_obj.data.materials.append(leaf_card_mat)

    smooth_all()
    return export_glb("tree_oak.glb", image_fmt='AUTO')

def build_tree_palm():
    clear_scene()
    trunk_mat = make_pbr_mat("PalmBark", 0x8a5732, roughness=0.88, normal_jpg="sand_coastal_normal.jpg", normal_strength=0.8, uv_scale=3.0)
    frond_mat = make_pbr_mat("PalmLeaf", 0x229958, roughness=0.52, normal_jpg="grass_lush_normal.jpg", normal_strength=0.5, uv_scale=2.0)
    frond_lit = make_pbr_mat("PalmLeafLit", 0x4cc764, roughness=0.48, normal_jpg="grass_lush_normal.jpg", normal_strength=0.5, uv_scale=2.0)
    coco_mat = make_pbr_mat("Coconut", 0x543018, roughness=0.75)

    bm = bmesh.new(); segs = 14; sides = 10; rings = []
    for i in range(segs + 1):
        t = i / segs; z = t * 8.2; x = math.sin(t * 1.15) * 1.45
        r = 0.52 * (1.0 - t * 0.56) * (1.08 if i % 2 == 0 else 0.94)
        rings.append([bm.verts.new((x + math.cos(j*2*math.pi/sides)*r, math.sin(j*2*math.pi/sides)*r, z)) for j in range(sides)])
    for i in range(segs):
        for j in range(sides):
            jn = (j + 1) % sides
            bm.faces.new((rings[i][j], rings[i][jn], rings[i+1][jn], rings[i+1][j]))
    mesh = bpy.data.meshes.new("PalmTrunk"); bm.to_mesh(mesh); bm.free()
    trunk = bpy.data.objects.new("PalmTrunk", mesh); bpy.context.collection.objects.link(trunk)
    trunk.data.materials.append(trunk_mat)

    top_x, top_z = math.sin(1.15) * 1.45, 8.2
    for f in range(9):
        ang = f * 2 * math.pi / 9 + (0.2 if f % 2 else 0); lift = 0.35 if f % 2 else 0.05
        bm = bmesh.new(); steps = 10; prev_row = None
        for k in range(steps + 1):
            t = k / steps; dist = t * 4.4
            z = top_z + math.sin(t * math.pi * 0.72) * (1.35 + lift) - t * t * 1.85
            w = math.sin(max(0.05, t) * math.pi) * 0.68
            dx, dy = math.cos(ang), math.sin(ang); px, py = -dy, dx
            cx, cy = top_x + dx * dist, dy * dist
            row = (bm.verts.new((cx + px*w, cy + py*w, z - w*0.32)), bm.verts.new((cx, cy, z + 0.06)), bm.verts.new((cx - px*w, cy - py*w, z - w*0.32)))
            if prev_row:
                bm.faces.new((prev_row[0], prev_row[1], row[1], row[0]))
                bm.faces.new((prev_row[1], prev_row[2], row[2], row[1]))
            prev_row = row
        fm = bpy.data.meshes.new(f"Frond_{f}"); bm.to_mesh(fm); bm.free()
        fo = bpy.data.objects.new(f"Frond_{f}", fm); bpy.context.collection.objects.link(fo)
        sol = fo.modifiers.new("Solid", 'SOLIDIFY'); sol.thickness = 0.04
        bpy.context.view_layer.objects.active = fo; bpy.ops.object.modifier_apply(modifier="Solid")
        fo.data.materials.append(frond_lit if f % 2 == 0 else frond_mat)

    for c in range(3):
        a = c * 2 * math.pi / 3
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.34, location=(top_x + math.cos(a)*0.4, math.sin(a)*0.4, top_z - 0.35))
        bpy.context.object.data.materials.append(coco_mat)

    smooth_all()
    return export_glb("tree_palm.glb", image_fmt='JPEG')

def build_start_arch():
    clear_scene()
    steel = make_pbr_mat("ArchSteel", 0xd2deea, roughness=0.22, metalness=0.82)
    red = make_pbr_mat("ArchRed", 0xe0222c, roughness=0.2, metalness=0.18, coat=0.95)
    white = make_pbr_mat("ArchWhite", 0xf7f9fc, roughness=0.24, metalness=0.05, coat=0.75)
    dark = make_pbr_mat("ArchDark", 0x182030, roughness=0.38, metalness=0.5)
    gold = make_pbr_mat("ArchGold", 0xffca38, roughness=0.2, metalness=0.85)
    led = make_pbr_mat("ArchLED", 0xfff0a0, roughness=0.15, emissive_hex=0xffdd66, emissive_strength=2.5)

    half_span = 11.6; pts = 28
    for name, rad, h_top, span, m in [("MainArch", 0.56, 10.7, half_span, red), ("InnerArch", 0.25, 9.85, half_span - 0.85, steel)]:
        curve = bpy.data.curves.new(name, 'CURVE'); curve.dimensions = '3D'; curve.bevel_depth = rad; curve.bevel_resolution = 5
        sp = curve.splines.new('POLY'); sp.points.add(pts)
        for i in range(pts + 1):
            u = (i / pts - 0.5) * 2.0
            sp.points[i].co = (u * span, 0, (1.0 - u * u) * h_top + 0.6, 1.0)
        obj = bpy.data.objects.new(name, curve); bpy.context.collection.objects.link(obj)
        bpy.ops.object.select_all(action='DESELECT'); obj.select_set(True); bpy.context.view_layer.objects.active = obj
        bpy.ops.object.convert(target='MESH'); bpy.context.object.data.materials.append(m)

    for s in (-1, 1):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(s * half_span, 0, 1.6))
        p = bpy.context.object; p.scale = (2.2, 2.6, 3.2); bpy.ops.object.transform_apply(scale=True)
        bev = p.modifiers.new("Bev", 'BEVEL'); bev.width = 0.22; bev.segments = 3; bpy.ops.object.modifier_apply(modifier="Bev")
        p.data.materials.append(white)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(s * half_span, 0, 0.35))
        b = bpy.context.object; b.scale = (2.7, 3.1, 0.7); bpy.ops.object.transform_apply(scale=True)
        b.data.materials.append(dark)

    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, 9.6))
    board = bpy.context.object; board.scale = (14.6, 0.85, 2.15); bpy.ops.object.transform_apply(scale=True)
    bev = board.modifiers.new("Bev", 'BEVEL'); bev.width = 0.14; bev.segments = 2; bpy.ops.object.modifier_apply(modifier="Bev")
    board.data.materials.append(dark)
    for face_y in (-0.46, 0.46):
        for i in range(10):
            for r in range(2):
                bpy.ops.mesh.primitive_cube_add(size=1, location=(-6.3 + i * 1.4, face_y, 9.08 + r * 0.96))
                c = bpy.context.object; c.scale = (1.35, 0.08, 0.9); bpy.ops.object.transform_apply(scale=True)
                c.data.materials.append(white if (i + r) % 2 == 0 else red)
    for z_trim in (8.45, 10.72):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, z_trim))
        tr = bpy.context.object; tr.scale = (15.0, 0.98, 0.22); bpy.ops.object.transform_apply(scale=True)
        tr.data.materials.append(gold)
    for lx in (-4.2, -1.4, 1.4, 4.2):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=12, ring_count=8, radius=0.26, location=(lx, 0, 8.2))
        bpy.context.object.data.materials.append(led)

    smooth_all()
    return export_glb("start_arch.glb", image_fmt='JPEG')

def build_peach_castle():
    clear_scene()
    stone = make_pbr_mat("CastleStone", 0xf2e3c6, roughness=0.78, color_jpg="cobble_village_color.jpg", normal_jpg="cobble_village_normal.jpg", normal_strength=0.75, uv_scale=0.65)
    roof = make_pbr_mat("CastleRoof", 0xd62e3e, roughness=0.42, coat=0.35, normal_jpg="cobble_village_normal.jpg", normal_strength=0.5, uv_scale=1.6)
    roof_blue = make_pbr_mat("CastleBlue", 0x265ec0, roughness=0.38, coat=0.4, normal_jpg="cobble_village_normal.jpg", normal_strength=0.5, uv_scale=1.6)
    gold = make_pbr_mat("CastleGold", 0xffca3a, roughness=0.2, metalness=0.82)
    win = make_pbr_mat("CastleWindow", 0xffe49c, roughness=0.15, emissive_hex=0xffc855, emissive_strength=1.2)
    dark = make_pbr_mat("CastleDoor", 0x472a18, roughness=0.78, normal_jpg="sand_coastal_normal.jpg", normal_strength=0.6, uv_scale=1.5)

    def add_box(loc, sc, m, bev=0.15):
        bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
        o = bpy.context.object; o.scale = sc; bpy.ops.object.transform_apply(scale=True)
        if bev > 0:
            b = o.modifiers.new("B", 'BEVEL'); b.width = min(bev, min(sc)*0.3); b.segments = 2
            bpy.ops.object.modifier_apply(modifier="B")
        o.data.materials.append(m); return o

    def add_tower(x, y, r, h, roof_mat=roof):
        bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=r, depth=h, location=(x, y, h/2))
        bpy.context.object.data.materials.append(stone)
        bpy.ops.mesh.primitive_torus_add(major_radius=r*1.04, minor_radius=0.28, location=(x, y, h - 0.3))
        bpy.context.object.data.materials.append(gold)
        bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=r*1.32, depth=r*2.35, location=(x, y, h + r*1.12))
        bpy.context.object.data.materials.append(roof_mat)
        bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.14, depth=3.2, location=(x, y, h + r*2.25 + 1.4))
        bpy.context.object.data.materials.append(gold)
        for a in (0, math.pi/2, math.pi, -math.pi/2):
            add_box((x + math.sin(a)*(r+0.06), y - math.cos(a)*(r+0.06), h*0.65), (0.95, 0.28, 1.9), win, 0.04)

    add_box((0, 0, 5.5), (24, 15, 11), stone, 0.25)
    add_box((0, 0, 12.5), (14, 11, 5), stone, 0.2)
    add_box((0, 0, 11.2), (24.8, 15.8, 0.75), roof, 0.08)
    for sx in (-11.5, 11.5):
        for sy in (-7, 7):
            add_tower(sx, sy, 3.2, 15 if sy > 0 else 13, roof)
    add_tower(0, 1.0, 4.4, 21, roof_blue)

    add_box((0, -7.65, 3.2), (5.8, 0.9, 6.8), gold, 0.12)
    add_box((0, -7.8, 3.0), (4.8, 0.7, 6.0), dark, 0.08)
    bpy.ops.mesh.primitive_cylinder_add(vertices=24, radius=2.3, depth=0.35, location=(0, -7.7, 10.6), rotation=(math.pi/2, 0, 0))
    bpy.context.object.data.materials.append(win)
    bpy.ops.mesh.primitive_torus_add(major_radius=2.35, minor_radius=0.25, location=(0, -7.85, 10.6), rotation=(math.pi/2, 0, 0))
    bpy.context.object.data.materials.append(gold)

    smooth_all()
    return export_glb("peach_castle.glb", image_fmt='JPEG')

def build_track_barrier():
    clear_scene()
    tire_red = make_pbr_mat("TireRed", 0xdc2630, roughness=0.78)
    tire_wht = make_pbr_mat("TireWht", 0xf2f5f9, roughness=0.78)
    steel = make_pbr_mat("BarrierSteel", 0x9aa8ba, roughness=0.35, metalness=0.75)
    sponsor = make_pbr_mat("SponsorBoard", 0xffffff, roughness=0.32, coat=0.5, color_jpg="sign_sponsor.jpg", uv_scale=1.0)
    # 6 stacked red/white racing tires + sponsor ad board behind them
    for i in range(6):
        m = tire_red if i % 2 == 0 else tire_wht
        for row in (0, 1):
            bpy.ops.mesh.primitive_torus_add(major_radius=0.42, minor_radius=0.22, major_segments=16, minor_segments=10, location=(-2.5 + i * 1.0, 0, 0.22 + row * 0.44))
            bpy.context.object.data.materials.append(m)
    # Sponsor board behind tires (UV mapped cleanly facing -Y toward the track)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0.52, 1.05), rotation=(math.pi/2, 0, 0))
    board = bpy.context.object; board.scale = (-6.2, 1.55, 1); bpy.ops.object.transform_apply(scale=True)
    board.data.materials.append(sponsor)
    for sx in (-2.4, 2.4):
        bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=0.08, depth=1.8, location=(sx, 0.58, 0.9))
        bpy.context.object.data.materials.append(steel)
    smooth_all()
    return export_glb("track_barrier.glb", image_fmt='JPEG')

def build_chevron_sign():
    clear_scene()
    steel = make_pbr_mat("SignPost", 0xa8b5c4, roughness=0.3, metalness=0.78)
    face = make_pbr_mat("ChevronFace", 0xffffff, roughness=0.25, coat=0.6, color_jpg="sign_chevron.png", uv_scale=1.0)
    bpy.ops.mesh.primitive_cylinder_add(vertices=10, radius=0.1, depth=3.2, location=(0, 0.08, 1.6))
    bpy.context.object.data.materials.append(steel)
    bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 0, 2.5), rotation=(math.pi/2, 0, 0))
    sign = bpy.context.object; sign.scale = (2.1, 2.1, 1); bpy.ops.object.transform_apply(scale=True)
    sign.data.materials.append(face)
    smooth_all()
    return export_glb("chevron_sign.glb", image_fmt='JPEG')

def build_hot_air_balloon():
    clear_scene()
    red = make_pbr_mat("BalloonRed", 0xe82e3c, roughness=0.42, coat=0.25)
    gold = make_pbr_mat("BalloonGold", 0xffcb36, roughness=0.42, coat=0.25)
    cyan = make_pbr_mat("BalloonCyan", 0x26b4e8, roughness=0.42, coat=0.25)
    wicker = make_pbr_mat("Wicker", 0x8f5d32, roughness=0.85, normal_jpg="cobble_village_normal.jpg", normal_strength=0.6, uv_scale=3.0)
    rope = make_pbr_mat("Rope", 0x4a3b2c, roughness=0.85)
    # Teardrop envelope made of 12 vertical colored gores
    mats = [red, gold, cyan]
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=3.6, location=(0, 0, 5.2))
    env = bpy.context.object
    for v in env.data.vertices:
        if v.co.z < 0:
            t = min(1.0, -v.co.z / 3.6)
            v.co.x *= (1.0 - t * 0.62)
            v.co.y *= (1.0 - t * 0.62)
            v.co.z *= 1.32
    env.data.update()
    for m in mats:
        env.data.materials.append(m)
    for p in env.data.polygons:
        ang = math.atan2(p.center.y, p.center.x) + math.pi
        gore = int(ang / (2 * math.pi) * 12) % 3
        p.material_index = gore
    # Basket & ropes
    bpy.ops.mesh.primitive_cube_add(size=1, location=(0, 0, -0.8))
    b = bpy.context.object; b.scale = (1.6, 1.6, 1.3); bpy.ops.object.transform_apply(scale=True)
    bev = b.modifiers.new("B", 'BEVEL'); bev.width = 0.14; bev.segments = 2; bpy.ops.object.modifier_apply(modifier="B")
    b.data.materials.append(wicker)
    for sx in (-0.65, 0.65):
        for sy in (-0.65, 0.65):
            bpy.ops.mesh.primitive_cylinder_add(vertices=6, radius=0.04, depth=1.8, location=(sx, sy, 0.55))
            bpy.context.object.data.materials.append(rope)
    smooth_all()
    return export_glb("hot_air_balloon.glb", image_fmt='JPEG')

def build_windmill():
    clear_scene()
    stone = make_pbr_mat("MillStone", 0xf2e4ca, roughness=0.78, color_jpg="cobble_village_color.jpg", normal_jpg="cobble_village_normal.jpg", normal_strength=0.7, uv_scale=0.8)
    roof = make_pbr_mat("MillRoof", 0xd6323c, roughness=0.45, coat=0.3)
    wood = make_pbr_mat("MillWood", 0x6b3e1f, roughness=0.8)
    sail = make_pbr_mat("MillSail", 0xfff4d8, roughness=0.65)
    # Tapered stone mill tower
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=3.2, radius2=2.2, depth=10.5, location=(0, 0, 5.25))
    bpy.context.object.data.materials.append(stone)
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=2.7, radius2=0.1, depth=3.6, location=(0, 0, 12.1))
    bpy.context.object.data.materials.append(roof)
    # Hub & 4 wooden lattice windmill sails facing -Y
    bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=0.55, depth=1.2, location=(0, -2.5, 9.2), rotation=(math.pi/2, 0, 0))
    bpy.context.object.data.materials.append(wood)
    for i in range(4):
        ang = i * math.pi / 2 + math.pi / 6
        dx, dz = math.cos(ang), math.sin(ang)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(dx * 3.1, -2.85, 9.2 + dz * 3.1), rotation=(0, -ang, 0))
        arm = bpy.context.object; arm.scale = (6.0, 0.16, 0.24); bpy.ops.object.transform_apply(scale=True)
        arm.data.materials.append(wood)
        bpy.ops.mesh.primitive_cube_add(size=1, location=(dx * 3.4 - dz * 0.55, -2.92, 9.2 + dz * 3.4 + dx * 0.55), rotation=(0, -ang, 0))
        sl = bpy.context.object; sl.scale = (4.6, 0.06, 1.15); bpy.ops.object.transform_apply(scale=True)
        sl.data.materials.append(sail)
    smooth_all()
    return export_glb("windmill.glb", image_fmt='JPEG')

oak = build_tree_oak()
palm = build_tree_palm()
arch = build_start_arch()
castle = build_peach_castle()
barrier = build_track_barrier()
chevron = build_chevron_sign()
balloon = build_hot_air_balloon()
windmill = build_windmill()

# Render the FULL MARIO KART 8 HERO SCENE Cycles preview with ALL 6 layers!
clear_scene()
def place(path, loc, sc=1.0, rot_z=0.0):
    before = set(bpy.context.scene.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    added = [o for o in bpy.context.scene.objects if o not in before]
    root = bpy.data.objects.new("Inst", None); bpy.context.collection.objects.link(root)
    for o in added:
        if o.parent is None: o.parent = root
    root.location = loc; root.scale = (sc, sc, sc); root.rotation_euler = (0, 0, rot_z)

place(arch, (0, 3, 0), 0.78)
place(castle, (16, 36, 0.0), 0.65, math.radians(-18))
for loc, sc, rz in [
    ((-14, 7, 0), 1.35, 0.4), ((14, 9, 0), 1.3, 1.9), ((-16, 22, 0.6), 1.5, 2.5),
    ((22, 20, 0.8), 1.45, 0.9), ((-22, 36, 2.2), 1.8, 1.2), ((6, 46, 3.0), 1.7, 3.1),
]:
    place(oak, loc, sc, rz)
place(palm, (-14.5, 14, 0), 1.15, 0.8)

# Trackside framing: red/white tire barriers & sponsor boards along both straights + chevron turn sign
for y in (-2, 10, 18, 26):
    place(barrier, (-10.6, y, 0), 1.0, math.radians(-90))
    place(barrier, (10.6, y, 0), 1.0, math.radians(90))
place(chevron, (-9.8, 34, 0), 1.15, math.radians(-28))
place(chevron, (-7.2, 38, 0), 1.15, math.radians(-38))

# 3D PBR asphalt road + painted starting grid slots + cobblestone runoff aprons
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 18, 0.02))
road = bpy.context.object; road.scale = (16, 62, 1); bpy.ops.object.transform_apply(scale=True)
rmat = bpy.data.materials.new("RoadPBR"); rmat.use_nodes = True
nt = rmat.node_tree; bsdf = nt.nodes.get("Principled BSDF")
tc = nt.nodes.new('ShaderNodeTexCoord'); mp = nt.nodes.new('ShaderNodeMapping'); mp.inputs['Scale'].default_value = (1, 3.8, 1)
nt.links.new(tc.outputs['UV'], mp.inputs['Vector'])
for ch, fn, cs in [('Base Color', 'asphalt_realistic_color.jpg', 'sRGB'), ('Roughness', 'asphalt_realistic_rough.jpg', 'Non-Color')]:
    tn = nt.nodes.new('ShaderNodeTexImage'); tn.image = bpy.data.images.load(os.path.join(TEX_DIR, fn)); tn.image.colorspace_settings.name = cs
    nt.links.new(mp.outputs['Vector'], tn.inputs['Vector']); nt.links.new(tn.outputs['Color'], bsdf.inputs[ch])
tn_n = nt.nodes.new('ShaderNodeTexImage'); tn_n.image = bpy.data.images.load(os.path.join(TEX_DIR, 'asphalt_realistic_normal.jpg')); tn_n.image.colorspace_settings.name = 'Non-Color'
nmap = nt.nodes.new('ShaderNodeNormalMap'); nmap.inputs['Strength'].default_value = 1.0
nt.links.new(mp.outputs['Vector'], tn_n.inputs['Vector']); nt.links.new(tn_n.outputs['Color'], nmap.inputs['Color']); nt.links.new(nmap.outputs['Normal'], bsdf.inputs['Normal'])
road.data.materials.append(rmat)

# Starting grid white bracket slots behind start arch
grid_mat = make_pbr_mat("GridWhite", 0xf8fafc, roughness=0.45)
for row in range(3):
    for side in (-1, 1):
        gx = side * 3.4; gy = -2.2 - row * 4.2 + (side * 0.9)
        bpy.ops.mesh.primitive_plane_add(size=1, location=(gx, gy, 0.04))
        b = bpy.context.object; b.scale = (2.6, 0.25, 1); bpy.ops.object.transform_apply(scale=True); b.data.materials.append(grid_mat)

# Cobblestone runoff aprons between curbs and grass
cobble_mat = make_pbr_mat("CobbleApron", 0xffffff, roughness=0.82, color_jpg="cobble_village_color.jpg", normal_jpg="cobble_village_normal.jpg", normal_strength=0.8, uv_scale=4.0)
for side in (-1, 1):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(side * 10.6, 18, 0.01))
    ap = bpy.context.object; ap.scale = (3.8, 62, 1); bpy.ops.object.transform_apply(scale=True); ap.data.materials.append(cobble_mat)

# 3D beveled red & white curbs
curb_red = make_pbr_mat("CurbRed", 0xdc242e, roughness=0.42, normal_jpg="asphalt_realistic_normal.jpg", normal_strength=0.35, uv_scale=1.5)
curb_wht = make_pbr_mat("CurbWht", 0xf2f5fa, roughness=0.42, normal_jpg="asphalt_realistic_normal.jpg", normal_strength=0.35, uv_scale=1.5)
for side in (-1, 1):
    for k in range(28):
        bpy.ops.mesh.primitive_cube_add(size=1, location=(side * 8.65, -12 + k * 2.2, 0.14))
        cb = bpy.context.object; cb.scale = (1.3, 2.18, 0.28); bpy.ops.object.transform_apply(scale=True)
        bev = cb.modifiers.new("B", 'BEVEL'); bev.width = 0.06; bev.segments = 2; bpy.ops.object.modifier_apply(modifier="B")
        cb.data.materials.append(curb_red if k % 2 == 0 else curb_wht)

# Rolling lush grass terrain + richly textured hills + background landmarks + snow-capped mountains!
gmat = make_pbr_mat("GrassPBR", 0xffffff, roughness=0.85, color_jpg="grass_lush_color.jpg", normal_jpg="grass_lush_normal.jpg", normal_strength=0.85, uv_scale=24.0)
bpy.ops.mesh.primitive_plane_add(size=220, location=(0, 35, -0.02))
bpy.context.object.data.materials.append(gmat)

# Mid-ground rolling green hills using the rich blade/wildflower grass texture!
hill_mat = make_pbr_mat("MidHill", 0xffffff, roughness=0.84, color_jpg="grass_lush_color.jpg", normal_jpg="grass_lush_normal.jpg", normal_strength=0.7, uv_scale=7.0)
for hx, hy, sx, sy, sz in [(-30, 56, 30, 22, 13), (24, 62, 34, 24, 15), (-4, 72, 34, 22, 11.5), (56, 52, 26, 20, 14)]:
    bpy.ops.mesh.primitive_uv_sphere_add(segments=24, ring_count=16, radius=1.0, location=(hx, hy, -2))
    h = bpy.context.object; h.scale = (sx, sy, sz); bpy.ops.object.transform_apply(scale=True); h.data.materials.append(hill_mat)

# Background hilltop windmill, floating Mario Kart hot-air balloons, emerald warp pipe & extra background trees!
place(windmill, (-22, 48, 5.2), 1.05, math.radians(18))
place(balloon, (-26, 78, 22), 1.45, 0.3)
place(balloon, (4, 92, 26), 1.35, 1.4)
place(balloon, (32, 72, 20), 1.25, 2.5)
for loc, sc, rz in [((-10, 48, 3.2), 1.5, 0.8), ((-28, 42, 3.8), 1.65, 2.1), ((32, 44, 2.2), 1.6, 1.5)]:
    place(oak, loc, sc, rz)

# Iconic glossy emerald Mario Warp Pipe + 3D roadside grass & wildflower tufts
pipe_mat = make_pbr_mat("WarpPipe", 0x1ec24c, roughness=0.22, metalness=0.12, coat=0.9)
bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=1.5, depth=3.6, location=(-13.2, 29, 1.8))
bpy.context.object.data.materials.append(pipe_mat)
bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=1.82, depth=0.95, location=(-13.2, 3.7, 3.6))
bpy.context.object.location = (-13.2, 29, 3.6); bpy.context.object.data.materials.append(pipe_mat)

tuft_mat = make_pbr_mat("GrassTuft", 0x52c444, roughness=0.7)
flw_y = make_pbr_mat("FlowerYellow", 0xffdf42, roughness=0.45)
flw_p = make_pbr_mat("FlowerPink", 0xff82b4, roughness=0.45)
rng_f = random.Random(99)
for k in range(36):
    side = -1 if k % 2 == 0 else 1
    fx = side * rng_f.uniform(11.8, 17.5); fy = rng_f.uniform(-4, 34)
    bpy.ops.mesh.primitive_cone_add(vertices=5, radius1=0.45, radius2=0.05, depth=0.65, location=(fx, fy, 0.3))
    bpy.context.object.data.materials.append(tuft_mat)
    if k % 2 == 0:
        bpy.ops.mesh.primitive_uv_sphere_add(segments=8, ring_count=6, radius=0.18, location=(fx + 0.15, fy, 0.55))
        bpy.context.object.data.materials.append(flw_y if k % 4 == 0 else flw_p)

# Snow-capped distant blue-hazed mountain silhouettes + puffy 3D clouds
mtn_mat = make_pbr_mat("DistantMtn", 0x6ea4d8, roughness=0.92)
snow_cap = make_pbr_mat("SnowCap", 0xf2f8ff, roughness=0.85)
for mx, my, r, mh in [(-65, 115, 36, 48), (-22, 128, 42, 58), (28, 122, 46, 64), (76, 110, 38, 50)]:
    bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=r, depth=mh, location=(mx, my, mh*0.42))
    bpy.context.object.data.materials.append(mtn_mat)
    bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=r*0.36, depth=mh*0.36, location=(mx, my, mh*0.74))
    bpy.context.object.data.materials.append(snow_cap)

# Painted cumulus-cloud equirectangular skybox + warm directional sunlight + cool sky fill!
world = bpy.data.worlds.new("MK8Sky"); bpy.context.scene.world = world; world.use_nodes = True
wnt = world.node_tree; wnt.nodes.clear()
wout = wnt.nodes.new('ShaderNodeOutputWorld')
wbg = wnt.nodes.new('ShaderNodeBackground'); wbg.inputs['Strength'].default_value = 1.15
env = wnt.nodes.new('ShaderNodeTexEnvironment')
env.image = bpy.data.images.load(os.path.join(TEX_DIR, "sky_meadow.jpg"))
wnt.links.new(env.outputs['Color'], wbg.inputs['Color'])
wnt.links.new(wbg.outputs['Background'], wout.inputs['Surface'])

sun_d = bpy.data.lights.new("WarmSun", type='SUN'); sun_d.energy = 4.2; sun_d.color = (1.0, 0.94, 0.82); sun_d.angle = math.radians(1.8)
sun_o = bpy.data.objects.new("WarmSun", sun_d); sun_o.rotation_euler = (math.radians(52), math.radians(12), math.radians(-38))
bpy.context.collection.objects.link(sun_o)

cam_d = bpy.data.cameras.new("Cam"); cam_d.lens = 28
cam = bpy.data.objects.new("Cam", cam_d); bpy.context.collection.objects.link(cam)
bpy.context.scene.camera = cam
cam.location = Vector((0, -12.5, 4.2))
cam.rotation_euler = (Vector((0, 14, 4.0)) - cam.location).to_track_quat('-Z', 'Y').to_euler()

scene = bpy.context.scene
scene.render.engine = 'CYCLES'; scene.cycles.device = 'CPU'; scene.cycles.samples = 40; scene.cycles.use_denoising = True
scene.render.resolution_x = 960; scene.render.resolution_y = 540
scene.render.image_settings.file_format = 'PNG'
scene.view_settings.view_transform = 'AgX'
scene.view_settings.look = 'AgX - Medium High Contrast'
scene.view_settings.exposure = -0.15

out_preview = os.path.join(PREVIEW_DIR, "blender-course-kit-preview.png")
scene.render.filepath = out_preview
bpy.ops.render.render(write_still=True)
print("MK8 HERO PREVIEW RENDERED:", out_preview, flush=True)
