"""
Author and export original PBR 3D GLB assets for Lumen & Tide: The Clockwork Lighthouse.
Run via: blender --background --python-exit-code 1 --python scripts/build-coop-assets.py
"""
import math
import os
import bpy
from mathutils import Euler, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT_GLB = os.path.join(ROOT, 'public', 'coop-assets')
ART_DIR = os.path.join(ROOT, 'art-source', 'coop-lighthouse')
RENDER_DIR = os.path.join(ART_DIR, 'renders')
os.makedirs(OUT_GLB, exist_ok=True)
os.makedirs(RENDER_DIR, exist_ok=True)


def clear_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)


def make_mat(name, color, roughness=0.45, metallic=0.0, emission=None, emission_strength=0.0):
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


def add_sphere(name, loc, scale, mat, segs=14, rings=10, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=segs, ring_count=rings, radius=1.0, location=loc)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.rotation_euler = rot
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_cyl(name, loc, r, h, mat, verts=12, rot=(0, 0, 0), scale=(1, 1, 1)):
    bpy.ops.mesh.primitive_cylinder_add(vertices=verts, radius=r, depth=h, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = scale
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_cone(name, loc, r1, r2, h, mat, verts=12, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cone_add(vertices=verts, radius1=r1, radius2=r2, depth=h, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_box(name, loc, size, mat, rot=(0, 0, 0), bevel=0.015):
    bpy.ops.mesh.primitive_cube_add(size=1.0, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    if bevel > 0:
        mod = o.modifiers.new('Bevel', 'BEVEL')
        mod.width = bevel
        mod.segments = 1
        bpy.ops.object.modifier_apply(modifier=mod.name)
    o.data.materials.append(mat)
    smooth(o)
    return o


def add_torus(name, loc, major_r, minor_r, mat, rot=(0, 0, 0), major_seg=14, minor_seg=8):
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


def build_lumen():
    """Lumen: Golden Lantern-Sprite wearing a brass lighthouse keeper's cloak & wielding a Sun-Beam Prism."""
    cloak = make_mat('LumenCloak', (0.94, 0.62, 0.16), roughness=0.62)
    cloak_trim = make_mat('LumenTrim', (0.98, 0.84, 0.42), roughness=0.35, metallic=0.45)
    brass = make_mat('LumenBrass', (0.86, 0.64, 0.20), roughness=0.24, metallic=0.88)
    glow = make_mat('LumenGlow', (1.0, 0.90, 0.48), roughness=0.14, emission=(1.0, 0.78, 0.22), emission_strength=1.8)
    ink = make_mat('LumenInk', (0.10, 0.12, 0.18), roughness=0.18)
    boots = make_mat('LumenBoots', (0.34, 0.20, 0.12), roughness=0.58)
    prism = make_mat('SunPrism', (1.0, 0.94, 0.56), roughness=0.10, emission=(1.0, 0.85, 0.25), emission_strength=2.6)

    # Boots & hooded golden cape body
    for s in (-1, 1):
        add_sphere(f'Boot_{s}', (s * 0.11, -0.02, 0.08), (0.08, 0.11, 0.08), boots)
    add_cone('CloakBody', (0.0, 0.0, 0.38), 0.27, 0.14, 0.52, cloak, verts=20)
    add_torus('CloakHem', (0.0, 0.0, 0.14), 0.26, 0.032, cloak_trim)
    add_torus('Collar', (0.0, 0.0, 0.63), 0.15, 0.04, brass)

    # Glowing lantern-glass head inside a brass lighthouse cap!
    add_sphere('HeadGlow', (0.0, 0.0, 0.85), (0.21, 0.20, 0.21), glow, segs=22, rings=16)
    for s in (-1, 1):
        add_sphere(f'Eye_{s}', (s * 0.08, -0.185, 0.86), (0.034, 0.02, 0.046), ink)
    # Brass lantern roof hat + finial spire
    add_cone('LanternRoof', (0.0, 0.0, 1.08), 0.27, 0.07, 0.20, brass, verts=8)
    add_torus('RoofRim', (0.0, 0.0, 0.99), 0.25, 0.03, brass, major_seg=16)
    add_sphere('Finial', (0.0, 0.0, 1.21), (0.055, 0.055, 0.055), prism)

    # Arms + Sun-Beam Prism Staff
    add_cyl('ArmL', (-0.23, -0.04, 0.48), 0.052, 0.22, cloak, rot=(0.2, 0.45, 0))
    add_cyl('ArmR', (0.23, -0.07, 0.50), 0.052, 0.22, cloak, rot=(-0.35, -0.5, 0))
    add_cyl('Staff', (0.33, -0.18, 0.55), 0.026, 0.64, brass, rot=(0.25, 0, 0))
    add_cone('PrismTop', (0.33, -0.27, 0.92), 0.09, 0.005, 0.16, prism, verts=6, rot=(0.25, 0, 0))
    add_cone('PrismBot', (0.33, -0.23, 0.78), 0.09, 0.005, 0.14, prism, verts=6, rot=(math.pi + 0.25, 0, 0))


def build_tide():
    """Tide: Sea-Glass Wave-Sprite in deep teal mariner poncho & coral crest, carrying a resonant Tidal Bell."""
    sea = make_mat('TideSea', (0.14, 0.74, 0.82), roughness=0.22, metallic=0.12)
    poncho = make_mat('TidePoncho', (0.12, 0.36, 0.58), roughness=0.68)
    foam = make_mat('TideFoam', (0.86, 0.98, 1.0), roughness=0.35, emission=(0.45, 0.90, 1.0), emission_strength=0.6)
    coral = make_mat('TideCoral', (0.96, 0.42, 0.36), roughness=0.45)
    bell_metal = make_mat('TidalBell', (0.48, 0.86, 0.94), roughness=0.18, metallic=0.82, emission=(0.12, 0.58, 0.75), emission_strength=0.6)
    ink = make_mat('TideInk', (0.08, 0.12, 0.20), roughness=0.15)
    white = make_mat('TideWhite', (0.98, 0.99, 1.0), roughness=0.15)

    # Flipper-boots & wave poncho
    for s in (-1, 1):
        add_sphere(f'Foot_{s}', (s * 0.12, -0.04, 0.075), (0.09, 0.13, 0.07), poncho)
    add_sphere('Body', (0.0, 0.0, 0.44), (0.23, 0.20, 0.26), poncho)
    add_torus('FoamCollar', (0.0, 0.0, 0.64), 0.16, 0.052, foam)

    # Translucent sea-glass droplet head + sweeping wave-crest fin + expressive eyes
    add_sphere('Head', (0.0, 0.0, 0.86), (0.22, 0.21, 0.22), sea, segs=22, rings=16)
    add_cone('WaveCrest', (0.0, 0.06, 1.12), 0.14, 0.015, 0.28, foam, verts=12, rot=(-0.45, 0, 0))
    for s in (-1, 1):
        add_sphere(f'CoralEar_{s}', (s * 0.22, 0.0, 0.88), (0.065, 0.055, 0.095), coral, rot=(0, s * 0.35, 0))
        add_sphere(f'EyeW_{s}', (s * 0.084, -0.19, 0.88), (0.046, 0.022, 0.054), white)
        add_sphere(f'EyeP_{s}', (s * 0.084, -0.208, 0.88), (0.026, 0.014, 0.034), ink)

    # Arms + Resonant Tidal Bell held at right side
    add_cyl('ArmL', (-0.25, -0.04, 0.48), 0.055, 0.22, poncho, rot=(0.2, 0.45, 0))
    add_cyl('ArmR', (0.25, -0.09, 0.50), 0.055, 0.22, poncho, rot=(-0.4, -0.5, 0))
    add_cone('BellBody', (0.35, -0.22, 0.64), 0.16, 0.06, 0.26, bell_metal, verts=18, rot=(0.35, 0, 0))
    add_torus('BellRim', (0.35, -0.18, 0.52), 0.16, 0.028, foam, rot=(0.35, 0, 0))
    add_sphere('BellClapper', (0.35, -0.17, 0.48), (0.055, 0.055, 0.055), coral)


def build_tempest_boss():
    """Tempest-9: Hovering brass-and-stormcloud lightning automaton hoarding the Lighthouse's Thunder Core."""
    brass_dark = make_mat('StormBrass', (0.24, 0.28, 0.36), roughness=0.34, metallic=0.82)
    gold = make_mat('StormGold', (0.86, 0.66, 0.24), roughness=0.22, metallic=0.90)
    cloud = make_mat('StormCloud', (0.22, 0.26, 0.34), roughness=0.85)
    bolt = make_mat('StormBolt', (0.32, 0.88, 1.0), roughness=0.14, emission=(0.18, 0.82, 1.0), emission_strength=2.8)
    eye = make_mat('StormEye', (1.0, 0.86, 0.20), roughness=0.12, emission=(1.0, 0.72, 0.12), emission_strength=3.0)
    core = make_mat('ThunderCore', (1.0, 0.22, 0.48), roughness=0.14, emission=(1.0, 0.18, 0.42), emission_strength=2.6)

    # Hovering storm-cloud skirt underneath
    for i in range(8):
        a = i * math.pi * 2 / 8
        add_sphere(f'Cloud_{i}', (math.cos(a) * 0.85, math.sin(a) * 0.85, 0.48), (0.55, 0.55, 0.36), cloud)

    # Central brass astrolabe hull + spinning lightning rings
    add_sphere('Hull', (0.0, 0.0, 1.25), (1.05, 1.05, 0.92), brass_dark, segs=24, rings=16)
    add_torus('EquatorRing', (0.0, 0.0, 1.25), 1.28, 0.085, gold, major_seg=28)
    add_torus('ArcRing', (0.0, 0.0, 1.25), 1.44, 0.05, bolt, rot=(0.45, 0.25, 0), major_seg=28)

    # Glowing cyclops/twin storm-visor eyes + angular brass crown
    for s in (-1, 1):
        add_sphere(f'Eye_{s}', (s * 0.42, -0.96, 1.38), (0.18, 0.12, 0.18), eye)
        add_box(f'Brow_{s}', (s * 0.42, -1.04, 1.56), (0.44, 0.14, 0.09), gold, rot=(0, s * 0.3, 0), bevel=0.02)
        # Side Tesla coil arms
        add_cyl(f'Coil_{s}', (s * 1.32, -0.15, 1.35), 0.14, 0.95, brass_dark, rot=(0.25, s * 0.35, 0))
        add_sphere(f'CoilOrb_{s}', (s * 1.48, -0.28, 1.82), (0.20, 0.20, 0.20), bolt)

    # Top glowing magenta-red Thunder Core (weak point!)
    add_cyl('CoreSocket', (0.0, 0.0, 2.12), 0.42, 0.22, gold, verts=20)
    add_sphere('ThunderCore', (0.0, 0.0, 2.34), (0.34, 0.34, 0.34), core, segs=20, rings=14)


def build_prism_prop():
    """Glowing golden Sun-Prism crystal planted by Lumen."""
    prism = make_mat('PropPrism', (1.0, 0.92, 0.45), roughness=0.12, emission=(1.0, 0.80, 0.18), emission_strength=2.2)
    gold = make_mat('PropGold', (0.88, 0.68, 0.22), roughness=0.22, metallic=0.88)
    add_cone('CrystalTop', (0.0, 0.0, 0.22), 0.22, 0.01, 0.44, prism, verts=6)
    add_cone('CrystalBot', (0.0, 0.0, -0.16), 0.22, 0.01, 0.32, prism, verts=6, rot=(math.pi, 0, 0))
    add_torus('CrystalRing', (0.0, 0.0, 0.02), 0.24, 0.038, gold, major_seg=18)


def render_studio_preview():
    clear_scene()
    for path, x, y, rot_z in [
        (os.path.join(OUT_GLB, 'lumen-sprite.glb'), -1.6, -0.8, 0.35),
        (os.path.join(OUT_GLB, 'tide-sprite.glb'), 1.6, -0.8, -0.35),
        (os.path.join(OUT_GLB, 'tempest-boss.glb'), 0.0, 1.7, 0.0),
    ]:
        before = set(bpy.data.objects)
        bpy.ops.import_scene.gltf(filepath=path)
        for r in [o for o in bpy.data.objects if o not in before and o.parent is None]:
            r.location.x += x
            r.location.y += y
            r.rotation_euler.z += rot_z

    floor_mat = make_mat('PierStone', (0.26, 0.32, 0.40), roughness=0.68)
    bpy.ops.mesh.primitive_plane_add(size=20.0, location=(0, 0, 0))
    bpy.context.active_object.data.materials.append(floor_mat)

    bpy.ops.object.light_add(type='AREA', location=(-4.0, -5.5, 5.5))
    key = bpy.context.active_object
    key.data.energy = 600; key.data.size = 4.0
    key.rotation_euler = Euler((math.radians(48), 0, math.radians(-35)))

    bpy.ops.object.light_add(type='AREA', location=(4.5, -3.5, 4.0))
    fill = bpy.context.active_object
    fill.data.energy = 300; fill.data.color = (0.68, 0.90, 1.0); fill.data.size = 4.0
    fill.rotation_euler = Euler((math.radians(55), 0, math.radians(45)))

    bpy.ops.object.camera_add(location=(0.0, -6.2, 2.45))
    cam = bpy.context.active_object
    cam.rotation_euler = (Vector((0.0, 0.5, 1.15)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.scene.camera = cam

    scene = bpy.context.scene
    scene.world = bpy.data.worlds.new('LighthouseSky')
    scene.world.use_nodes = True
    bg = scene.world.node_tree.nodes.get('Background')
    if bg:
        bg.inputs['Color'].default_value = (0.06, 0.10, 0.18, 1.0)
        bg.inputs['Strength'].default_value = 0.8

    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 24
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 960
    scene.render.resolution_y = 540
    scene.render.filepath = os.path.join(RENDER_DIR, 'lumen-tide-preview.png')

    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(ART_DIR, 'clockwork-lighthouse.blend'))
    bpy.ops.render.render(write_still=True)
    print('Rendered original cast preview to', scene.render.filepath)


def main():
    assets = [
        ('lumen-sprite.glb', build_lumen),
        ('tide-sprite.glb', build_tide),
        ('tempest-boss.glb', build_tempest_boss),
        ('prism-prop.glb', build_prism_prop),
    ]
    for filename, builder in assets:
        clear_scene()
        builder()
        export_glb(os.path.join(OUT_GLB, filename))
    render_studio_preview()


if __name__ == '__main__':
    main()
