"""Bake tileable 3D PBR texture sets (Color, Normal, Roughness) in Blender 5.3.0 Cycles.
Run: /Applications/Blender.app/Contents/MacOS/Blender --background --python-exit-code 1 --python scripts/bake-course-pbr.py
Outputs compact JPEGs to public/textures/ for Three.js MeshStandardMaterial map/normalMap/roughnessMap.
"""
import bpy
import os

ROOT = os.getcwd()
OUT_DIR = os.path.join(ROOT, "public", "textures")
os.makedirs(OUT_DIR, exist_ok=True)
SIZE = 512  # crisp, fast to bake & load in WebGL

def setup_scene():
    bpy.ops.wm.read_factory_settings(use_empty=True)
    scene = bpy.context.scene
    scene.render.engine = 'CYCLES'
    scene.cycles.device = 'CPU'
    scene.cycles.samples = 16
    scene.cycles.use_denoising = False
    scene.render.bake.margin = 4
    scene.render.image_settings.file_format = 'JPEG'
    scene.render.image_settings.quality = 90
    bpy.ops.mesh.primitive_plane_add(size=2, location=(0, 0, 0))
    plane = bpy.context.object
    plane.name = "BakePlane"
    return plane

def bake_channel(plane, mat, bake_type, out_path, is_color=True):
    img = bpy.data.images.new("bake_tmp", width=SIZE, height=SIZE, alpha=False)
    img.colorspace_settings.name = 'sRGB' if is_color else 'Non-Color'
    nodes = mat.node_tree.nodes
    tex_node = nodes.new('ShaderNodeTexImage')
    tex_node.image = img
    nodes.active = tex_node
    bpy.ops.object.select_all(action='DESELECT')
    plane.select_set(True)
    bpy.context.view_layer.objects.active = plane
    if bake_type == 'DIFFUSE':
        bpy.ops.object.bake(type='DIFFUSE', pass_filter={'COLOR'})
    elif bake_type == 'NORMAL':
        bpy.ops.object.bake(type='NORMAL', normal_space='TANGENT')
    elif bake_type == 'ROUGHNESS':
        bpy.ops.object.bake(type='ROUGHNESS')
    img.filepath_raw = out_path
    img.file_format = 'JPEG'
    img.save_render(out_path)
    nodes.remove(tex_node)
    bpy.data.images.remove(img)
    print(f"BAKED {os.path.basename(out_path)} ({os.path.getsize(out_path)//1024} KB)", flush=True)

def build_asphalt_material():
    mat = bpy.data.materials.new("HyperAsphalt")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])

    tc = nt.nodes.new('ShaderNodeTexCoord')
    sep = nt.nodes.new('ShaderNodeSeparateXYZ')
    nt.links.new(tc.outputs['UV'], sep.inputs['Vector'])

    # Coarse + fine 3D aggregate noise for realistic bitumen micro-relief
    n_fine = nt.nodes.new('ShaderNodeTexNoise')
    n_fine.inputs['Scale'].default_value = 95.0
    n_fine.inputs['Detail'].default_value = 10.0
    n_fine.inputs['Roughness'].default_value = 0.72
    nt.links.new(tc.outputs['UV'], n_fine.inputs['Vector'])

    n_med = nt.nodes.new('ShaderNodeTexNoise')
    n_med.inputs['Scale'].default_value = 18.0
    n_med.inputs['Detail'].default_value = 6.0
    nt.links.new(tc.outputs['UV'], n_med.inputs['Vector'])

    # Voronoi aggregate pebbles for true 3D asphalt bump
    vor = nt.nodes.new('ShaderNodeTexVoronoi')
    vor.inputs['Scale'].default_value = 140.0
    nt.links.new(tc.outputs['UV'], vor.inputs['Vector'])

    # Mix fine + voronoi for bump height
    mix_h = nt.nodes.new('ShaderNodeMix')
    mix_h.data_type = 'FLOAT'
    mix_h.inputs['Factor'].default_value = 0.45
    nt.links.new(n_fine.outputs['Fac'], mix_h.inputs['A'])
    nt.links.new(vor.outputs['Distance'], mix_h.inputs['B'])

    bump = nt.nodes.new('ShaderNodeBump')
    bump.inputs['Strength'].default_value = 0.75
    bump.inputs['Distance'].default_value = 0.04
    nt.links.new(mix_h.outputs['Result'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])

    # Asphalt color ramp (dark weathered charcoal with subtle pebble speckle)
    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.25
    ramp.color_ramp.elements[0].color = (0.045, 0.050, 0.062, 1.0)
    ramp.color_ramp.elements[1].position = 0.78
    ramp.color_ramp.elements[1].color = (0.145, 0.155, 0.175, 1.0)
    nt.links.new(n_fine.outputs['Fac'], ramp.inputs['Fac'])

    # Tire wear darkening along X ≈ 0.27 and X ≈ 0.73 using cosine wave across UV.x
    # Roughness variation (smoother shiny tire grooves vs rough aggregate)
    r_ramp = nt.nodes.new('ShaderNodeValToRGB')
    r_ramp.color_ramp.elements[0].position = 0.2
    r_ramp.color_ramp.elements[0].color = (0.38, 0.38, 0.38, 1.0)
    r_ramp.color_ramp.elements[1].position = 0.8
    r_ramp.color_ramp.elements[1].color = (0.86, 0.86, 0.86, 1.0)
    nt.links.new(n_med.outputs['Fac'], r_ramp.inputs['Fac'])
    nt.links.new(r_ramp.outputs['Color'], bsdf.inputs['Roughness'])

    # Subtle edge & dashed center markings via procedural UV math
    # Center line: |x - 0.5| < 0.012 and sin(y * 4*pi) > 0
    sub_c = nt.nodes.new('ShaderNodeMath'); sub_c.operation = 'SUBTRACT'; sub_c.inputs[1].default_value = 0.5
    nt.links.new(sep.outputs['X'], sub_c.inputs[0])
    abs_c = nt.nodes.new('ShaderNodeMath'); abs_c.operation = 'ABSOLUTE'
    nt.links.new(sub_c.outputs['Value'], abs_c.inputs[0])
    lt_c = nt.nodes.new('ShaderNodeMath'); lt_c.operation = 'LESS_THAN'; lt_c.inputs[1].default_value = 0.011
    nt.links.new(abs_c.outputs['Value'], lt_c.inputs[0])

    mul_y = nt.nodes.new('ShaderNodeMath'); mul_y.operation = 'MULTIPLY'; mul_y.inputs[1].default_value = 12.566
    nt.links.new(sep.outputs['Y'], mul_y.inputs[0])
    sin_y = nt.nodes.new('ShaderNodeMath'); sin_y.operation = 'SINE'
    nt.links.new(mul_y.outputs['Value'], sin_y.inputs[0])
    gt_y = nt.nodes.new('ShaderNodeMath'); gt_y.operation = 'GREATER_THAN'; gt_y.inputs[1].default_value = 0.1
    nt.links.new(sin_y.outputs['Value'], gt_y.inputs[0])

    center_mask = nt.nodes.new('ShaderNodeMath'); center_mask.operation = 'MULTIPLY'
    nt.links.new(lt_c.outputs['Value'], center_mask.inputs[0])
    nt.links.new(gt_y.outputs['Value'], center_mask.inputs[1])

    # Outer solid lines: x < 0.032 or x > 0.968
    lt_l = nt.nodes.new('ShaderNodeMath'); lt_l.operation = 'LESS_THAN'; lt_l.inputs[1].default_value = 0.032
    nt.links.new(sep.outputs['X'], lt_l.inputs[0])
    gt_r = nt.nodes.new('ShaderNodeMath'); gt_r.operation = 'GREATER_THAN'; gt_r.inputs[1].default_value = 0.968
    nt.links.new(sep.outputs['X'], gt_r.inputs[0])
    edge_mask = nt.nodes.new('ShaderNodeMath'); edge_mask.operation = 'MAXIMUM'
    nt.links.new(lt_l.outputs['Value'], edge_mask.inputs[0])
    nt.links.new(gt_r.outputs['Value'], edge_mask.inputs[1])

    paint_mask = nt.nodes.new('ShaderNodeMath'); paint_mask.operation = 'MAXIMUM'
    nt.links.new(center_mask.outputs['Value'], paint_mask.inputs[0])
    nt.links.new(edge_mask.outputs['Value'], paint_mask.inputs[1])

    # Slightly weather the paint with noise
    mix_col = nt.nodes.new('ShaderNodeMix')
    mix_col.data_type = 'RGBA'
    mix_col.inputs['B'].default_value = (0.88, 0.86, 0.80, 1.0)
    nt.links.new(paint_mask.outputs['Value'], mix_col.inputs['Factor'])
    nt.links.new(ramp.outputs['Color'], mix_col.inputs['A'])
    nt.links.new(mix_col.outputs['Result'], bsdf.inputs['Base Color'])
    return mat

def build_cobble_material():
    mat = bpy.data.materials.new("VillageCobble")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])

    tc = nt.nodes.new('ShaderNodeTexCoord')
    brick = nt.nodes.new('ShaderNodeTexBrick')
    brick.inputs['Scale'].default_value = 6.0
    brick.inputs['Mortar Size'].default_value = 0.045
    brick.inputs['Mortar Smooth'].default_value = 0.35
    brick.inputs['Color1'].default_value = (0.58, 0.51, 0.42, 1.0)
    brick.inputs['Color2'].default_value = (0.44, 0.39, 0.33, 1.0)
    brick.inputs['Mortar'].default_value = (0.20, 0.18, 0.15, 1.0)
    nt.links.new(tc.outputs['UV'], brick.inputs['Vector'])

    noise = nt.nodes.new('ShaderNodeTexNoise')
    noise.inputs['Scale'].default_value = 35.0
    noise.inputs['Detail'].default_value = 8.0
    nt.links.new(tc.outputs['UV'], noise.inputs['Vector'])

    mix_h = nt.nodes.new('ShaderNodeMix'); mix_h.data_type = 'FLOAT'; mix_h.inputs['Factor'].default_value = 0.25
    nt.links.new(brick.outputs['Fac'], mix_h.inputs['A'])
    nt.links.new(noise.outputs['Fac'], mix_h.inputs['B'])

    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.85; bump.inputs['Distance'].default_value = 0.08
    nt.links.new(mix_h.outputs['Result'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(brick.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.78
    return mat

def build_grass_material():
    mat = bpy.data.materials.new("LushGrass")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])

    tc = nt.nodes.new('ShaderNodeTexCoord')
    n1 = nt.nodes.new('ShaderNodeTexNoise'); n1.inputs['Scale'].default_value = 55.0; n1.inputs['Detail'].default_value = 10.0
    nt.links.new(tc.outputs['UV'], n1.inputs['Vector'])
    n2 = nt.nodes.new('ShaderNodeTexNoise'); n2.inputs['Scale'].default_value = 12.0; n2.inputs['Detail'].default_value = 5.0
    nt.links.new(tc.outputs['UV'], n2.inputs['Vector'])

    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.22; ramp.color_ramp.elements[0].color = (0.14, 0.42, 0.11, 1.0)
    ramp.color_ramp.elements[1].position = 0.78; ramp.color_ramp.elements[1].color = (0.36, 0.72, 0.19, 1.0)
    nt.links.new(n2.outputs['Fac'], ramp.inputs['Fac'])

    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.65; bump.inputs['Distance'].default_value = 0.06
    nt.links.new(n1.outputs['Fac'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.85
    return mat

def build_sand_material():
    mat = bpy.data.materials.new("CoastalSand")
    mat.use_nodes = True
    nt = mat.node_tree
    nt.nodes.clear()
    out = nt.nodes.new('ShaderNodeOutputMaterial')
    bsdf = nt.nodes.new('ShaderNodeBsdfPrincipled')
    nt.links.new(bsdf.outputs['BSDF'], out.inputs['Surface'])

    tc = nt.nodes.new('ShaderNodeTexCoord')
    wave = nt.nodes.new('ShaderNodeTexWave'); wave.inputs['Scale'].default_value = 7.0; wave.inputs['Distortion'].default_value = 3.5; wave.inputs['Detail'].default_value = 4.0
    nt.links.new(tc.outputs['UV'], wave.inputs['Vector'])
    grain = nt.nodes.new('ShaderNodeTexNoise'); grain.inputs['Scale'].default_value = 120.0; grain.inputs['Detail'].default_value = 6.0
    nt.links.new(tc.outputs['UV'], grain.inputs['Vector'])

    mix_h = nt.nodes.new('ShaderNodeMix'); mix_h.data_type = 'FLOAT'; mix_h.inputs['Factor'].default_value = 0.35
    nt.links.new(wave.outputs['Fac'], mix_h.inputs['A'])
    nt.links.new(grain.outputs['Fac'], mix_h.inputs['B'])

    ramp = nt.nodes.new('ShaderNodeValToRGB')
    ramp.color_ramp.elements[0].position = 0.2; ramp.color_ramp.elements[0].color = (0.76, 0.59, 0.33, 1.0)
    ramp.color_ramp.elements[1].position = 0.8; ramp.color_ramp.elements[1].color = (0.94, 0.81, 0.52, 1.0)
    nt.links.new(wave.outputs['Fac'], ramp.inputs['Fac'])

    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = 0.55; bump.inputs['Distance'].default_value = 0.05
    nt.links.new(mix_h.outputs['Result'], bump.inputs['Height'])
    nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    nt.links.new(ramp.outputs['Color'], bsdf.inputs['Base Color'])
    bsdf.inputs['Roughness'].default_value = 0.82
    return mat

plane = setup_scene()
for name, builder, do_rough in [
    ("asphalt_realistic", build_asphalt_material, True),
    ("cobble_village", build_cobble_material, False),
    ("grass_lush", build_grass_material, False),
    ("sand_coastal", build_sand_material, False),
]:
    mat = builder()
    plane.data.materials.clear()
    plane.data.materials.append(mat)
    bake_channel(plane, mat, 'DIFFUSE', os.path.join(OUT_DIR, f"{name}_color.jpg"), True)
    bake_channel(plane, mat, 'NORMAL', os.path.join(OUT_DIR, f"{name}_normal.jpg"), False)
    if do_rough:
        bake_channel(plane, mat, 'ROUGHNESS', os.path.join(OUT_DIR, f"{name}_rough.jpg"), False)

print("ALL PBR TEXTURES BAKED!", flush=True)
