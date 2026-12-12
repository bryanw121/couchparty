"""
Author and export PBR 3D GLB assets for Stitch & Patch (CouchParty Co-op Adventure).
Run via: blender --background --python-exit-code 1 --python scripts/build-coop-assets.py
"""
import math
import os
import bpy
from mathutils import Euler, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT_GLB = os.path.join(ROOT, 'public', 'coop-assets')
ART_DIR = os.path.join(ROOT, 'art-source', 'coop-workshop')
RENDER_DIR = os.path.join(ART_DIR, 'renders')
os.makedirs(OUT_GLB, exist_ok=True)
os.makedirs(RENDER_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, roughness=0.5, metallic=0.0, emission=None, emission_strength=0.0):
    m = bpy.data.materials.new(name=name)
    m.use_nodes = True
    bsdf = m.node_tree.nodes.get('Principled BSDF')
    bsdf.inputs['Base Color'].default_value = (*color, 1.0)
    bsdf.inputs['Roughness'].default_value = roughness
    bsdf.inputs['Metallic'].default_value = metallic
    if emission is not None and emission_strength > 0:
        if 'Emission Color' in bsdf.inputs:
            bsdf.inputs['Emission Color'].default_value = (*emission, 1.0)
            bsdf.inputs['Emission Strength'].default_value = emission_strength
        elif 'Emission' in bsdf.inputs:
            bsdf.inputs['Emission'].default_value = (*emission, 1.0)
    return m


def smooth(obj):
    if obj.type == 'MESH' and obj.data.polygons:
        obj.data.polygons.foreach_set('use_smooth', [True] * len(obj.data.polygons))


def add_sphere(name, loc, scale, mat, segs=18, rings=12, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.rotation_euler = rot
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_cyl(name, loc, r, h, mat, verts=16, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_cone(name, loc, r1, r2, h, mat, verts=16, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=h, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_box(name, loc, size, mat, rot=(0, 0, 0), bevel=0.02):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel > 0:
        mod = o.modifiers.new('Bevel', 'BEVEL')
        mod.width = bevel
        mod.segments = 2
        bpy.ops.object.modifier_apply(modifier=mod.name)
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_torus(name, loc, major_r, minor_r, mat, rot=(0, 0, 0), major_seg=20, minor_seg=10):
    bpy.ops.mesh.primitive_torus_add(
        major_radius=major_r, minor_radius=minor_r,
        major_segments=major_seg, minor_segments=minor_seg,
        location=loc, rotation=rot
    )
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    smooth(o)
    return o


def export_glb(path):
    bpy.ops.object.select_all(action='SELECT')
    bpy.ops.export_scene.gltf(
        filepath=path,
        export_format='GLB',
        use_selection=True,
        export_yup=True,
        export_apply=True,
        export_materials='EXPORT',
    )
    print(f'Exported {os.path.basename(path)} ({os.path.getsize(path) // 1024} KB)')


def build_stitch():
    """Cloth & button-eyed doll in teal patchwork, red knitted scarf, holding giant Iron Nail."""
    # Blender Z-up -> glTF Y-up (+Y in Blender becomes -Z, -Y becomes +Z forward!)
    # We build facing -Y in Blender so after export_yup=True it faces +Z in Three.js!
    linen = make_mat('StitchLinen', (0.93, 0.85, 0.74), roughness=0.78)
    teal = make_mat('StitchTeal', (0.14, 0.62, 0.64), roughness=0.76)
    teal_patch = make_mat('StitchPatch', (0.28, 0.78, 0.72), roughness=0.72)
    scarf = make_mat('StitchScarf', (0.86, 0.22, 0.24), roughness=0.82)
    denim = make_mat('StitchDenim', (0.20, 0.30, 0.52), roughness=0.80)
    boots = make_mat('StitchBoots', (0.26, 0.16, 0.12), roughness=0.65)
    yarn = make_mat('StitchYarn', (0.52, 0.18, 0.14), roughness=0.86)
    button = make_mat('StitchButton', (0.12, 0.16, 0.24), roughness=0.22, metallic=0.1)
    thread = make_mat('StitchThread', (0.98, 0.94, 0.84), roughness=0.6)
    iron = make_mat('NailIron', (0.64, 0.70, 0.78), roughness=0.30, metallic=0.85)
    iron_dark = make_mat('NailIronDark', (0.36, 0.40, 0.46), roughness=0.40, metallic=0.82)

    # Legs & boots
    for s in (-1, 1):
        add_cyl(f'Leg_{s}', (s * 0.11, 0.0, 0.20), 0.068, 0.24, denim)
        add_sphere(f'Boot_{s}', (s * 0.11, -0.04, 0.075), (0.085, 0.12, 0.075), boots)

    # Torso + stitched patch pocket
    add_sphere('Torso', (0.0, 0.0, 0.47), (0.21, 0.17, 0.23), teal)
    add_box('Pocket', (-0.08, -0.15, 0.43), (0.11, 0.04, 0.10), teal_patch, bevel=0.01)
    for i in (-1, 0, 1):
        add_box(f'StitchMark_{i}', (0.08, -0.16, 0.44 + i * 0.04), (0.06, 0.015, 0.012), thread, bevel=0.002)

    # Knitted red scarf + trailing tail
    add_torus('ScarfRing', (0.0, 0.0, 0.65), 0.145, 0.052, scarf)
    add_box('ScarfTail', (0.11, -0.13, 0.54), (0.08, 0.04, 0.20), scarf, rot=(0.18, 0.0, -0.25), bevel=0.015)

    # Head (plush cloth sphere)
    add_sphere('Head', (0.0, 0.0, 0.86), (0.22, 0.21, 0.22), linen, segs=22, rings=16)

    # Oversized button eyes + cross-stitch thread
    for s in (-1, 1):
        add_cyl(f'EyeButton_{s}', (s * 0.088, -0.195, 0.88), 0.055, 0.025, button, rot=(math.pi / 2, 0, s * 0.18))
        add_box(f'EyeCrossA_{s}', (s * 0.088, -0.212, 0.88), (0.042, 0.012, 0.010), thread, rot=(0, 0.78, 0), bevel=0.002)
        add_box(f'EyeCrossB_{s}', (s * 0.088, -0.212, 0.88), (0.042, 0.012, 0.010), thread, rot=(0, -0.78, 0), bevel=0.002)

    # Stitched yarn hair tufts on top & sides
    for i, (x, y, z, rx, ry) in enumerate([
        (0.0, 0.02, 1.07, 0.2, 0.0),
        (-0.11, 0.03, 1.04, 0.15, -0.45),
        (0.11, 0.03, 1.04, 0.15, 0.45),
        (-0.17, 0.06, 0.94, 0.25, -0.85),
        (0.17, 0.06, 0.94, 0.25, 0.85),
        (0.0, 0.14, 0.99, 0.65, 0.0),
    ]):
        add_sphere(f'Yarn_{i}', (x, y, z), (0.095, 0.085, 0.075), yarn, rot=(rx, ry, 0))

    # Arms
    add_cyl('ArmLeft', (-0.24, -0.04, 0.50), 0.055, 0.24, teal, rot=(0.25, 0.45, 0.0))
    add_sphere('HandLeft', (-0.30, -0.09, 0.40), (0.062, 0.062, 0.062), linen)
    add_cyl('ArmRight', (0.24, -0.07, 0.51), 0.055, 0.24, teal, rot=(-0.35, -0.55, 0.0))
    add_sphere('HandRight', (0.31, -0.15, 0.46), (0.062, 0.062, 0.062), linen)

    # Giant Iron Nail held in right hand (pointing forward -Y)
    add_cyl('NailShaft', (0.34, -0.24, 0.49), 0.028, 0.52, iron, rot=(math.pi / 2 + 0.12, 0, 0))
    add_cone('NailTip', (0.34, -0.55, 0.45), 0.028, 0.002, 0.14, iron, rot=(-math.pi / 2 + 0.12, 0, 0))
    add_cyl('NailHead', (0.34, 0.03, 0.52), 0.078, 0.038, iron_dark, rot=(math.pi / 2 + 0.12, 0, 0))


def build_patch():
    """Carved wooden doll in amber overalls & knit beanie, wielding chunky Brass Hammer."""
    wood = make_mat('PatchWood', (0.82, 0.62, 0.42), roughness=0.48)
    wood_dark = make_mat('PatchWoodDark', (0.56, 0.38, 0.22), roughness=0.55)
    overalls = make_mat('PatchOveralls', (0.90, 0.58, 0.16), roughness=0.72)
    shirt = make_mat('PatchShirt', (0.95, 0.90, 0.78), roughness=0.76)
    beanie = make_mat('PatchBeanie', (0.82, 0.34, 0.14), roughness=0.84)
    brass = make_mat('HammerBrass', (0.92, 0.72, 0.24), roughness=0.22, metallic=0.88)
    brass_dark = make_mat('HammerBrassDark', (0.64, 0.46, 0.14), roughness=0.34, metallic=0.82)
    ink = make_mat('PatchInk', (0.10, 0.12, 0.16), roughness=0.2)
    white = make_mat('PatchWhite', (0.98, 0.98, 0.98), roughness=0.18)

    # Sturdy legs & boots
    for s in (-1, 1):
        add_cyl(f'Leg_{s}', (s * 0.12, 0.0, 0.21), 0.075, 0.26, overalls)
        add_box(f'Boot_{s}', (s * 0.12, -0.04, 0.075), (0.15, 0.21, 0.14), wood_dark, bevel=0.03)

    # Torso: cream shirt + amber overalls + brass buttons
    add_box('Torso', (0.0, 0.0, 0.49), (0.38, 0.28, 0.38), overalls, bevel=0.07)
    add_box('ShirtUpper', (0.0, 0.0, 0.61), (0.36, 0.27, 0.14), shirt, bevel=0.05)
    for s in (-1, 1):
        add_cyl(f'Button_{s}', (s * 0.10, -0.145, 0.55), 0.028, 0.02, brass, rot=(math.pi / 2, 0, 0))

    # Carved wooden head + wooden nose + painted eyes
    add_sphere('Head', (0.0, 0.0, 0.89), (0.22, 0.20, 0.22), wood, segs=22, rings=16)
    add_sphere('Nose', (0.0, -0.21, 0.87), (0.045, 0.055, 0.042), wood_dark)
    for s in (-1, 1):
        add_sphere(f'EyeW_{s}', (s * 0.082, -0.188, 0.91), (0.042, 0.022, 0.048), white)
        add_sphere(f'EyeP_{s}', (s * 0.082, -0.205, 0.91), (0.024, 0.015, 0.030), ink)

    # Knit beanie + pom-pom
    add_sphere('BeanieDome', (0.0, 0.02, 1.00), (0.23, 0.22, 0.16), beanie)
    add_torus('BeanieCuff', (0.0, 0.01, 0.98), 0.205, 0.042, beanie)
    add_sphere('BeaniePom', (0.0, 0.05, 1.17), (0.068, 0.068, 0.068), shirt)

    # Arms
    add_cyl('ArmLeft', (-0.25, -0.04, 0.52), 0.060, 0.25, shirt, rot=(0.2, 0.42, 0.0))
    add_sphere('HandLeft', (-0.31, -0.08, 0.41), (0.065, 0.065, 0.065), wood)
    add_cyl('ArmRight', (0.25, -0.08, 0.54), 0.060, 0.25, shirt, rot=(-0.4, -0.52, 0.0))
    add_sphere('HandRight', (0.33, -0.17, 0.48), (0.065, 0.065, 0.065), wood)

    # Chunky Brass & Oak Hammer held upright/forward in right hand
    add_cyl('HammerHandle', (0.36, -0.22, 0.58), 0.030, 0.54, wood_dark, rot=(0.35, 0.0, 0.0))
    add_box('HammerHead', (0.36, -0.32, 0.84), (0.18, 0.34, 0.17), brass, rot=(0.35, 0.0, 0.0), bevel=0.025)
    add_cyl('HammerCapF', (0.36, -0.49, 0.78), 0.088, 0.04, brass_dark, rot=(math.pi / 2 + 0.35, 0, 0))
    add_cyl('HammerCapB', (0.36, -0.15, 0.90), 0.088, 0.04, brass_dark, rot=(math.pi / 2 + 0.35, 0, 0))


def build_vacuum_boss():
    """Grumpy retro canister Vacuum Boss (Suck-O-Matic 3000) with glowing eyes, chrome snout & red power core."""
    body_red = make_mat('VacRed', (0.78, 0.14, 0.16), roughness=0.28, metallic=0.35)
    chrome = make_mat('VacChrome', (0.82, 0.86, 0.92), roughness=0.16, metallic=0.92)
    dark_metal = make_mat('VacDark', (0.16, 0.18, 0.22), roughness=0.45, metallic=0.65)
    rubber = make_mat('VacRubber', (0.10, 0.11, 0.13), roughness=0.85, metallic=0.05)
    eye_glow = make_mat('VacEyeGlow', (1.0, 0.85, 0.25), roughness=0.12, emission=(1.0, 0.55, 0.08), emission_strength=2.8)
    core_red = make_mat('VacCoreRed', (1.0, 0.16, 0.14), roughness=0.18, emission=(1.0, 0.12, 0.08), emission_strength=2.2)
    vortex = make_mat('VacVortex', (0.25, 0.85, 1.0), roughness=0.2, emission=(0.18, 0.78, 1.0), emission_strength=1.8)

    # Main canister body
    add_cyl('Canister', (0.0, 0.0, 1.05), 1.05, 1.65, body_red, verts=28, rot=(math.pi / 2, 0, 0))
    add_sphere('FrontDome', (0.0, -0.82, 1.05), (1.04, 0.55, 1.04), body_red, segs=24, rings=16)
    add_sphere('RearDome', (0.0, 0.82, 1.05), (1.04, 0.45, 1.04), dark_metal, segs=24, rings=16)
    # Chrome ribs
    for y in (-0.65, 0.0, 0.65):
        add_torus(f'Rib_{y}', (0.0, y, 1.05), 1.06, 0.065, chrome, rot=(math.pi / 2, 0, 0), major_seg=28)

    # Oversized rubber side wheels + chrome hubcaps
    for s in (-1, 1):
        add_cyl(f'Wheel_{s}', (s * 1.22, 0.12, 0.62), 0.62, 0.28, rubber, verts=24, rot=(0, math.pi / 2, 0))
        add_cyl(f'Hub_{s}', (s * 1.35, 0.12, 0.62), 0.30, 0.08, chrome, verts=18, rot=(0, math.pi / 2, 0))

    # Front chrome intake snout / nozzle + glowing suction vortex ring
    add_cone('Snout', (0.0, -1.48, 0.88), 0.44, 0.28, 0.72, chrome, verts=22, rot=(-math.pi / 2, 0, 0))
    add_torus('SnoutRim', (0.0, -1.84, 0.88), 0.44, 0.075, dark_metal, rot=(math.pi / 2, 0, 0))
    add_torus('VortexRing', (0.0, -1.86, 0.88), 0.33, 0.045, vortex, rot=(math.pi / 2, 0, 0))

    # Angry glowing headlight eyes + slanted furrowed chrome eyebrows
    for s in (-1, 1):
        add_sphere(f'Eye_{s}', (s * 0.46, -1.16, 1.48), (0.20, 0.14, 0.20), eye_glow)
        add_torus(f'EyeRim_{s}', (s * 0.46, -1.18, 1.48), 0.21, 0.045, chrome, rot=(math.pi / 2, 0, s * 0.2))
        add_box(f'Brow_{s}', (s * 0.45, -1.24, 1.68), (0.48, 0.16, 0.11), dark_metal, rot=(0.0, s * 0.34, 0.0), bevel=0.02)

    # Top glowing red Power Core weak-point button + chrome collar
    add_cyl('CoreBase', (0.0, -0.05, 2.08), 0.42, 0.22, chrome, verts=22)
    add_sphere('PowerCore', (0.0, -0.05, 2.24), (0.34, 0.34, 0.22), core_red, segs=20, rings=12)

    # Rear chrome exhaust stacks
    for s in (-1, 1):
        add_cyl(f'Exhaust_{s}', (s * 0.55, 0.92, 1.82), 0.14, 0.75, chrome, verts=14, rot=(0.35, s * 0.15, 0))


def build_nail_prop():
    """Standalone giant forged Iron Nail for Stitch's thrown pegs."""
    iron = make_mat('PropIron', (0.72, 0.78, 0.86), roughness=0.26, metallic=0.88)
    head_mat = make_mat('PropIronHead', (0.95, 0.78, 0.28), roughness=0.24, metallic=0.85)
    add_cyl('Shaft', (0.0, 0.0, 0.0), 0.055, 0.90, iron, rot=(math.pi / 2, 0, 0))
    add_cone('Tip', (0.0, -0.55, 0.0), 0.055, 0.004, 0.22, iron, rot=(-math.pi / 2, 0, 0))
    add_cyl('Head', (0.0, 0.46, 0.0), 0.15, 0.075, head_mat, rot=(math.pi / 2, 0, 0))


def build_toolbox_prop():
    """Giant red enamel workshop toolbox landmark."""
    red = make_mat('BoxRed', (0.76, 0.16, 0.14), roughness=0.30, metallic=0.35)
    brass = make_mat('BoxBrass', (0.88, 0.68, 0.22), roughness=0.24, metallic=0.85)
    dark = make_mat('BoxDark', (0.20, 0.22, 0.26), roughness=0.45, metallic=0.6)
    add_box('LowerBox', (0.0, 0.0, 0.65), (2.8, 1.5, 1.3), red, bevel=0.06)
    add_box('Lid', (0.0, 0.0, 1.48), (2.84, 1.54, 0.36), red, bevel=0.06)
    add_box('Rim', (0.0, 0.0, 1.30), (2.90, 1.60, 0.08), dark, bevel=0.02)
    for s in (-1, 1):
        add_box(f'Latch_{s}', (s * 0.85, -0.78, 1.28), (0.24, 0.08, 0.30), brass, bevel=0.015)
    add_cyl('HandleBar', (0.0, 0.0, 1.88), 0.07, 1.1, dark, rot=(0, math.pi / 2, 0))
    for s in (-1, 1):
        add_box(f'HandlePost_{s}', (s * 0.52, 0.0, 1.76), (0.10, 0.12, 0.26), brass, bevel=0.015)


def render_studio_preview():
    """Assemble Stitch, Patch, and Suck-O-Matic 3000 in one .blend & render a studio preview PNG."""
    clear_scene()
    # Import the three hero GLBs into a studio stage for visual inspection & .blend archival.
    for path, x, y, rot_z in [
        (os.path.join(OUT_GLB, 'stitch-doll.glb'), -1.55, -0.8, 0.35),
        (os.path.join(OUT_GLB, 'patch-doll.glb'), 1.55, -0.8, -0.35),
        (os.path.join(OUT_GLB, 'vacuum-boss.glb'), 0.0, 1.6, 0.0),
    ]:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        roots = [o for o in bpy.data.objects if o not in before and o.parent is None]
        for r in roots:
            r.location.x += x
            r.location.y += y
            r.rotation_euler.z += rot_z

    # Workbench wooden floor plane
    floor_mat = make_mat('BenchFloor', (0.58, 0.40, 0.24), roughness=0.62)
    bpy.ops.mesh.primitive_plane_add(size=18.0, location=(0, 0, 0))
    bpy.context.active_object.data.materials.append(floor_mat)

    # Studio lighting
    bpy.ops.object.light_add(type='AREA', location=(-4.0, -5.0, 5.5))
    key = bpy.context.active_object
    key.data.energy = 650
    key.data.size = 4.0
    key.rotation_euler = Euler((math.radians(48), 0, math.radians(-35)))

    bpy.ops.object.light_add(type='AREA', location=(4.5, -3.5, 4.0))
    fill = bpy.context.active_object
    fill.data.energy = 320
    fill.data.color = (0.78, 0.90, 1.0)
    fill.data.size = 4.0
    fill.rotation_euler = Euler((math.radians(55), 0, math.radians(45)))

    # Camera framing all 3 characters
    bpy.ops.object.camera_add(location=(0.0, -5.8, 2.35))
    cam = bpy.context.active_object
    direction = Vector((0.0, 0.4, 1.05)) - cam.location
    cam.rotation_euler = direction.to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = cam

    scene = bpy.context.scene
    scene.world = bpy.data.worlds.new('WorkshopWorld')
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get('Background')
    if bg:
        bg.inputs['Color'].default_value = (0.09, 0.13, 0.20, 1.0)
        bg.inputs['Strength'].default_value = 0.7

    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 960
    scene.render.resolution_y = 540
    scene.render.filepath = os.path.join(RENDER_DIR, 'coop-cast-preview.png')

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ART_DIR, 'coop-workshop.blend'))
    bpy.ops.render.render(write_still=True)
    print('Rendered studio preview to', scene.render.filepath)


def main():
    assets = [
        ('stitch-doll.glb', build_stitch),
        ('patch-doll.glb', build_patch),
        ('vacuum-boss.glb', build_vacuum_boss),
        ('nail-prop.glb', build_nail_prop),
        ('toolbox-prop.glb', build_toolbox_prop),
    ]
    for filename, builder in assets:
        clear_scene()
        builder()
        export_glb(os.path.join(OUT_GLB, filename))
    render_studio_preview()


if __name__ == '__main__':
    main()
