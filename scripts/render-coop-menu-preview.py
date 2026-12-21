"""
Render dramatic Blender 5.3 Cycles cover art (public/coop-cover.jpg) and a looping
3-second H.264 animated menu preview (public/menu-previews/coop.mp4) for Lumen & Tide.
Run via: blender --background --python-exit-code 1 --python scripts/render-coop-menu-preview.py
"""
import math
import os
import bpy
from mathutils import Euler, Vector

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
GLB_DIR = os.path.join(ROOT, 'public', 'coop-assets')
OUT_COVER = os.path.join(ROOT, 'public', 'coop-cover.jpg')
OUT_VIDEO = os.path.join(ROOT, 'public', 'menu-previews', 'coop.mp4')
os.makedirs(os.path.dirname(OUT_VIDEO), exist_ok=True)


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
    return m


def import_group(glb_name, name, loc, rot_z=0.0, scale=1.0):
    path = os.path.join(GLB_DIR, glb_name)
    before = set(bpy.data.objects)
    bpy.ops.import_scene.gltf(filepath=path)
    parent = bpy.data.objects.new(name, None)
    bpy.context.scene.collection.objects.link(parent)
    parent.location = loc
    parent.rotation_euler = (0, 0, rot_z)
    parent.scale = (scale, scale, scale)
    for o in bpy.data.objects:
        if o is not parent and o not in before and o.parent is None:
            o.parent = parent
    return parent


def build_stage():
    clear_scene()
    scene = bpy.context.scene

    # Deep dramatic twilight sky gradient
    scene.world = bpy.data.worlds.new('LighthouseTwilight')
    scene.world.use_nodes = True
    nt = scene.world.node_tree
    bg = nt.nodes.get('Background')
    bg.inputs['Color'].default_value = (0.025, 0.055, 0.125, 1.0)
    bg.inputs['Strength'].default_value = 0.9

    # Glossy moonlit ocean plane
    sea_mat = make_mat('Ocean', (0.02, 0.12, 0.24), roughness=0.14, metallic=0.35)
    bpy.ops.mesh.primitive_plane_add(size=45.0, location=(0, 4, -0.35))
    bpy.context.active_object.data.materials.append(sea_mat)

    # Stone lighthouse pier & wooden boardwalk planks
    stone = make_mat('PierStone', (0.20, 0.25, 0.34), roughness=0.72)
    plank = make_mat('PierWood', (0.36, 0.23, 0.14), roughness=0.65)
    brass = make_mat('PierBrass', (0.86, 0.66, 0.22), roughness=0.24, metallic=0.88)
    gold_glow = make_mat('BeamGold', (1.0, 0.90, 0.45), roughness=0.12, emission=(1.0, 0.78, 0.18), emission_strength=4.5)
    wave_glow = make_mat('WaveCyan', (0.28, 0.92, 1.0), roughness=0.12, emission=(0.18, 0.85, 1.0), emission_strength=3.8)
    tower_white = make_mat('TowerWhite', (0.86, 0.84, 0.78), roughness=0.58)
    tower_red = make_mat('TowerRed', (0.72, 0.18, 0.18), roughness=0.52)

    bpy.ops.mesh.primitive_cube_add(size=1.0, location=(0, 0.2, -0.18))
    o = bpy.context.active_object; o.scale = (9.5, 4.4, 0.45); o.data.materials.append(stone)
    for i in range(-4, 5):
        bpy.ops.mesh.primitive_cube_add(size=1.0, location=(i * 0.92, -0.7, 0.06))
        p = bpy.context.active_object; p.scale = (0.82, 2.3, 0.08); p.data.materials.append(plank)

    # Background Clockwork Lighthouse tower offset to the right so its glowing lantern crown shines in frame!
    lx, ly = 3.2, 10.5
    bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.95, depth=5.2, location=(lx, ly, 2.2))
    t = bpy.context.active_object; t.data.materials.append(tower_white)
    for z in (1.2, 3.0):
        bpy.ops.mesh.primitive_cylinder_add(vertices=20, radius=0.99, depth=0.72, location=(lx, ly, z))
        b = bpy.context.active_object; b.data.materials.append(tower_red)
    bpy.ops.mesh.primitive_cylinder_add(vertices=18, radius=0.72, depth=0.95, location=(lx, ly, 5.15))
    lglass = bpy.context.active_object; lglass.data.materials.append(gold_glow)
    bpy.ops.mesh.primitive_cone_add(vertices=16, radius1=1.05, radius2=0.08, depth=0.95, location=(lx, ly, 6.05))
    roof = bpy.context.active_object; roof.data.materials.append(brass)

    # Hero characters + glowing floating Sun-Prism & tidal ring
    lumen = import_group('lumen-sprite.glb', 'Lumen', (-1.65, -0.65, 0.10), rot_z=0.38, scale=1.18)
    tide = import_group('tide-sprite.glb', 'Tide', (1.65, -0.65, 0.10), rot_z=-0.38, scale=1.18)
    tempest = import_group('tempest-boss.glb', 'Tempest9', (-0.15, 2.15, 0.95), rot_z=0.0, scale=0.94)
    prism = import_group('prism-prop.glb', 'SunPrism', (-0.65, 0.35, 1.38), rot_z=0.0, scale=1.05)

    # Glowing tidal wave ring around Tide + warm golden aura ring around Lumen
    bpy.ops.mesh.primitive_torus_add(major_radius=0.72, minor_radius=0.04, location=(1.65, -0.65, 0.24))
    wave_ring = bpy.context.active_object; wave_ring.data.materials.append(wave_glow)
    bpy.ops.mesh.primitive_torus_add(major_radius=0.68, minor_radius=0.035, location=(-1.65, -0.65, 0.24))
    beam = bpy.context.active_object; beam.data.materials.append(gold_glow)

    # Dramatic cinematic 3-point + warm golden + cyan rim lighting
    def add_light(ltype, loc, energy, color, size=3.0, rot=(0, 0, 0)):
        bpy.ops.object.light_add(type=ltype, location=loc, rotation=rot)
        l = bpy.context.active_object; l.data.energy = energy; l.data.color = color
        if hasattr(l.data, 'size'): l.data.size = size
        return l

    add_light('AREA', (-4.2, -4.5, 4.4), 780, (1.0, 0.86, 0.58), 3.4, (math.radians(52), 0, math.radians(-38)))
    add_light('AREA', (4.2, -3.8, 3.8), 540, (0.48, 0.88, 1.0), 3.2, (math.radians(55), 0, math.radians(42)))
    add_light('POINT', (lx, ly - 1.5, 5.2), 2600, (1.0, 0.82, 0.36), 1.5)
    add_light('POINT', (0.0, 1.2, 3.0), 480, (0.35, 0.82, 1.0), 1.0)

    # Wide cinematic camera framing Lumen, Tide, Tempest-9, and the glowing Clockwork Lighthouse!
    bpy.ops.object.camera_add(location=(0.0, -6.9, 2.25))
    cam = bpy.context.active_object
    cam.data.lens = 30
    cam.rotation_euler = (Vector((0.15, 1.2, 1.55)) - cam.location).to_track_quat('-Z', 'Y').to_euler()
    scene.camera = cam

    return lumen, tide, tempest, prism, wave_ring, beam


def main():
    lumen, tide, tempest, prism, wave_ring, beam = build_stage()
    scene = bpy.context.scene

    # 1. Render crisp high-res Cycles cover art (960x540 JPEG)
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 36
    scene.cycles.use_denoising = False
    scene.render.resolution_x = 960
    scene.render.resolution_y = 540
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 88
    scene.render.filepath = OUT_COVER
    bpy.ops.render.render(write_still=True)
    print(f'Rendered cover art: {OUT_COVER} ({os.path.getsize(OUT_COVER) // 1024} KB)')

    # 2. Animate a 3-second seamless looping preview (60 frames @ 20 FPS, 480x270 H.264 MP4)
    scene.frame_start = 1
    scene.frame_end = 60
    scene.render.fps = 20
    for f in range(1, 61):
        t = (f - 1) / 60.0 * math.pi * 2.0
        lumen.location.z = 0.10 + math.sin(t * 2) * 0.10
        lumen.rotation_euler.z = 0.38 + math.sin(t) * 0.14
        lumen.keyframe_insert('location', frame=f)
        lumen.keyframe_insert('rotation_euler', frame=f)

        tide.location.z = 0.10 + math.sin(t * 2 + math.pi) * 0.10
        tide.rotation_euler.z = -0.38 - math.sin(t) * 0.14
        tide.keyframe_insert('location', frame=f)
        tide.keyframe_insert('rotation_euler', frame=f)

        tempest.location.z = 0.95 + math.sin(t) * 0.24
        tempest.rotation_euler.z = math.sin(t) * 0.28
        tempest.keyframe_insert('location', frame=f)
        tempest.keyframe_insert('rotation_euler', frame=f)

        prism.location.z = 1.45 + math.sin(t * 2) * 0.14
        prism.rotation_euler.z = t * 2
        prism.keyframe_insert('location', frame=f)
        prism.keyframe_insert('rotation_euler', frame=f)

        s = 0.82 + 0.36 * ((math.sin(t * 2) + 1) * 0.5)
        wave_ring.scale = (s, s, 1.0)
        wave_ring.keyframe_insert('scale', frame=f)

    # Render fast Cycles low-res animation directly to H.264 MP4 (Blender 5.3 media_type='VIDEO')
    scene.cycles.samples = 10
    scene.render.resolution_x = 480
    scene.render.resolution_y = 270
    scene.render.image_settings.media_type = 'VIDEO'
    scene.render.ffmpeg.format = 'MPEG4'
    scene.render.ffmpeg.codec = 'H264'
    scene.render.ffmpeg.constant_rate_factor = 'MEDIUM'
    scene.render.ffmpeg.ffmpeg_preset = 'GOOD'
    scene.render.filepath = OUT_VIDEO
    bpy.ops.render.render(animation=True)
    print(f'Rendered menu preview video: {OUT_VIDEO} ({os.path.getsize(OUT_VIDEO) // 1024} KB)')


if __name__ == '__main__':
    main()
